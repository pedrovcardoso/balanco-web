import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Icon } from '@iconify/react';
import { useCountdown, SEGUNDOS_AVISO } from '../hooks/useCountdown.js';
import { tempoAjustado } from '../hooks/useGamePreferences.js';
import { tocarSom } from '../utils/gameSounds.js';
import { announceToSR } from '../../../lib/a11yUtils.js';

function parseJson(value, fallback) {
  if (value == null || value === '') return fallback;
  if (typeof value === 'object') return value;
  try { return JSON.parse(value); } catch { return fallback; }
}

function normalizeQuestions(phase) {
  return (phase?.rows || [])
    .map((row, index) => {
      const metadata = parseJson(row.metadataJson ?? row.metadata_json ?? row.metadata, {});
      const rawOptions = row.options ?? row.optionsJson ?? row.options_json ?? metadata.options ?? [];
      const options = parseJson(rawOptions, []);
      const rawAnswer = metadata.answer ?? row.correctAnswer ?? row.correct_answer ?? 0;
      let answer = Number(rawAnswer);
      if (!Number.isFinite(answer)) {
        answer = options.findIndex((option) =>
          String(option?.text ?? option) === String(rawAnswer)
        );
      }
      return {
        id: row.id ?? row.questionId ?? `question-${index}`,
        prompt: row.prompt ?? metadata.prompt ?? `Pergunta ${index + 1}`,
        options: Array.isArray(options) ? options.map((option) => option?.text ?? option) : [],
        answer: Math.max(0, answer),
        explanation: row.simpleExplanation ?? row.simple_explanation ?? metadata.explanation ?? '',
      };
    })
    .filter((item) => item.prompt && item.options.length >= 2);
}

function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

const LETTERS = ['A', 'B', 'C', 'D', 'E'];

export function QuizEngine({ phase, paused = false, preferences = {}, onUpdateHud, onFeedback, onComplete }) {
  const configuredCount = Number(phase?.metadata?.count || phase?.config?.count || 8);
  const configuredTime = Number(phase?.metadata?.time || phase?.config?.time || 25);
  const segundos = tempoAjustado(configuredTime, preferences.tempo);
  const items = useMemo(() => {
    return shuffle(normalizeQuestions(phase))
      .slice(0, configuredCount)
      .map((item) => {
        const options = shuffle(item.options.map((text, originalIndex) => ({ text, originalIndex })));
        return { ...item, options, correctIndex: options.findIndex((o) => o.originalIndex === item.answer) };
      });
  }, [phase, configuredCount]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [sequence, setSequence] = useState(0);
  const [locked, setLocked] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [reviewReady, setReviewReady] = useState(false);
  const [answers, setAnswers] = useState([]);
  const promptRef = useRef(null);
  const nextButtonRef = useRef(null);
  const reviewTimerRef = useRef(null);

  useEffect(() => {
    setCurrentIndex(0); setWrongCount(0); setSequence(0);
    setLocked(false); setSelectedOption(null); setReviewReady(false); setAnswers([]);
  }, [phase?.id]);

  useEffect(() => () => window.clearTimeout(reviewTimerRef.current), []);

  const timeLeft = useCountdown({
    segundos,
    ativo: items.length > 0 && !locked && !reviewReady && !paused,
    reinicio: `${phase?.id}-${currentIndex}`,
    onAviso: () => {
      announceToSR(`Faltam ${SEGUNDOS_AVISO} segundos.`);
      tocarSom('aviso', preferences.sons);
    },
    onFim: () => answer(-1, true),
  });

  const score = items.length ? Math.max(0, Math.round(100 - wrongCount * (100 / items.length))) : 0;

  useEffect(() => {
    if (!items.length) return;
    onUpdateHud?.({
      score,
      attempts: `${Math.min(currentIndex + 1, items.length)}/${items.length}`,
      itemsCount: sequence,
      progress: Math.round((currentIndex / items.length) * 100),
      hudLabels: { score: 'nota', attempts: 'questão', itemsCount: 'sequência' },
    });
  }, [currentIndex, items.length, onUpdateHud, score, sequence]);

  // Pergunta nova: o foco vai para o enunciado, e o leitor de tela lê "Questão 2 de 8" e a pergunta.
  useEffect(() => {
    if (currentIndex === 0) return undefined;
    const frame = window.requestAnimationFrame(() => promptRef.current?.focus());
    return () => window.cancelAnimationFrame(frame);
  }, [currentIndex]);

  // Depois de responder, os botões ficam desabilitados: o foco vai para "Ir para a próxima".
  useEffect(() => {
    if (reviewReady) nextButtonRef.current?.focus();
  }, [reviewReady]);

  function answer(selectedIndex, timedOut = false) {
    if (locked || reviewReady || !items.length) return;
    setLocked(true);
    setSelectedOption(selectedIndex);
    const item = items[currentIndex];
    const correct = !timedOut && selectedIndex === item.correctIndex;
    const nextAnswers = [...answers, {
      question: item.prompt, selectedIndex, correctIndex: item.correctIndex, timedOut, correct,
    }];
    setAnswers(nextAnswers);
    if (correct) setSequence((value) => value + 1);
    else { setSequence(0); setWrongCount((value) => value + 1); }

    const certa = `${LETTERS[item.correctIndex]}, ${item.options[item.correctIndex]?.text}`;
    const explicacao = item.explanation ? ` ${item.explanation}` : '';
    onFeedback?.({
      correct,
      mensagem: correct
        ? `Resposta certa!${explicacao}`
        : timedOut
          ? `Tempo esgotado. A resposta certa era ${certa}.${explicacao}`
          : `Resposta errada. A certa era ${certa}.${explicacao}`,
    });
    reviewTimerRef.current = window.setTimeout(() => setReviewReady(true), 500);
  }

  // Atalhos: 1–5 ou A–E respondem a alternativa correspondente.
  useEffect(() => {
    if (!items.length || locked || paused) return undefined;
    function onKeyDown(event) {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.target.closest?.('input, textarea, select, [contenteditable="true"]')) return;
      const total = items[currentIndex]?.options.length ?? 0;
      const byNumber = /^[1-9]$/.test(event.key) ? Number(event.key) - 1 : -1;
      const byLetter = LETTERS.indexOf(event.key.toUpperCase());
      const index = byNumber >= 0 ? byNumber : byLetter;
      if (index >= 0 && index < total) {
        event.preventDefault();
        answer(index);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  function next() {
    if (!reviewReady) return;
    if (currentIndex >= items.length - 1) {
      const finalWrong = wrongCount + (answers.at(-1)?.correct === false && answers.length < items.length ? 1 : 0);
      const finalScore = Math.max(0, Math.round(100 - finalWrong * (100 / items.length)));
      onComplete?.({
        score: finalScore,
        attempts: items.length,
        correctCount: items.length - finalWrong,
        totalCount: items.length,
        answers,
      });
      return;
    }
    setCurrentIndex((value) => value + 1);
    setLocked(false); setSelectedOption(null); setReviewReady(false);
  }

  if (!items.length) {
    return (
      <div className="mx-auto w-[min(92vw,520px)] rounded-2xl border border-red-200 bg-red-50 p-5 text-center font-black text-red-800" role="alert">
        Esta fase não possui perguntas válidas. Verifique as opções e a resposta correta cadastradas.
      </div>
    );
  }

  const currentItem = items[currentIndex];
  const lastAnswer = answers[currentIndex];
  const timerPercent = segundos ? Math.max(0, (timeLeft / segundos) * 100) : 100;
  const urgente = segundos != null && timeLeft <= SEGUNDOS_AVISO;

  return (
    <article className="relative mx-auto flex min-h-[360px] w-[min(94vw,620px)] flex-col justify-center gap-4 px-3 pb-16 pt-12 sm:px-6">
      {segundos != null ? (
        <div
          className={`absolute right-2 top-2 grid size-14 place-items-center rounded-full shadow-lg ${urgente ? 'ring-4 ring-[#9e1f28]/40' : ''}`}
          style={{ background: `conic-gradient(${urgente ? '#9e1f28' : '#f5a800'} ${timerPercent}%, rgba(255,255,255,.35) 0)` }}
          role="timer"
          aria-label={`Tempo restante: ${Math.ceil(timeLeft)} segundos${paused ? ', pausado' : ''}`}
        >
          <span className="grid size-[44px] place-items-center rounded-full bg-[#fff7dc] font-bold leading-none text-[#5d2b0a]" aria-hidden="true">
            {paused ? <Icon icon="fa6-solid:pause" /> : Math.ceil(timeLeft)}
          </span>
        </div>
      ) : (
        <div className="absolute right-2 top-3 inline-flex items-center gap-1.5 rounded-full bg-[#fff7dc] px-3 py-1.5 text-xs font-black text-[#5d2b0a] shadow-md">
          <Icon icon="fa6-solid:infinity" aria-hidden="true" /> Sem limite de tempo
        </div>
      )}

      <h2
        ref={promptRef}
        tabIndex={-1}
        className="m-0 grid gap-2 focus:outline-none"
      >
        <span className="inline-flex self-start justify-self-start rounded-full bg-[#9e1f28]/90 px-3 py-1.5 text-xs font-black uppercase text-white">
          questão {currentIndex + 1} de {items.length}
          <span className="sr-only">:</span>
        </span>
        <span className="font-display text-[clamp(1.2rem,5.5vw,2.1rem)] font-bold leading-tight text-[#5d2b0a]">{currentItem.prompt}</span>
      </h2>

      <div className="grid gap-2.5" role="group" aria-label="Alternativas">
        {currentItem.options.map((option, index) => {
          const isCorrect = index === currentItem.correctIndex;
          const isSelected = index === selectedOption;
          const state = locked
            ? isCorrect ? 'bg-green-100 border-green-600' : isSelected ? 'bg-red-100 border-red-600' : 'opacity-60'
            : 'bg-[#fff7dc]/65 border-[#fff7dc]/80 hover:border-[#f5a800]';
          return (
            <button key={`${option.originalIndex}-${index}`} disabled={locked} onClick={() => answer(index)} type="button"
              className={`grid min-h-12 grid-cols-[auto_1fr_auto] items-center gap-2 rounded-[20px] border-2 px-3.5 py-3 text-left font-black text-[#5d2b0a] shadow-md transition focus:outline-none focus-visible:ring-4 focus-visible:ring-[#f5a800]/60 ${state}`}>
              <span className="grid size-8 place-items-center rounded-xl bg-[#9e1f28] text-white" aria-hidden="true">{LETTERS[index] || index + 1}</span>
              <span>
                <span className="sr-only">Alternativa {LETTERS[index] || index + 1}: </span>
                {option.text}
                {locked && isCorrect && <span className="sr-only"> (resposta certa)</span>}
                {locked && isSelected && !isCorrect && <span className="sr-only"> (sua resposta)</span>}
              </span>
              {locked && isCorrect && <Icon icon="fa6-solid:circle-check" className="text-green-700" aria-hidden="true" />}
              {locked && isSelected && !isCorrect && <Icon icon="fa6-solid:circle-xmark" className="text-red-700" aria-hidden="true" />}
            </button>
          );
        })}
      </div>

      {locked && (
        <div className={`flex items-start gap-2 rounded-2xl border px-3 py-2.5 text-sm font-black leading-snug ${lastAnswer?.correct ? 'border-green-600/40 bg-green-50 text-green-900' : 'border-red-600/40 bg-red-50 text-red-900'}`}>
          <Icon icon={lastAnswer?.correct ? 'fa6-solid:circle-check' : 'fa6-solid:circle-xmark'} className="mt-0.5 shrink-0" aria-hidden="true" />
          <span>
            {lastAnswer?.correct ? 'Certo! ' : lastAnswer?.timedOut ? 'O tempo acabou. ' : 'Não foi dessa vez. '}
            {currentItem.explanation}
          </span>
        </div>
      )}
      {reviewReady && (
        <button ref={nextButtonRef} onClick={next} type="button" className="min-h-12 rounded-[18px] bg-[#0f7a55] px-4 py-3 font-black text-white shadow-md focus:outline-none focus-visible:ring-4 focus-visible:ring-[#f5a800]/60">
          {currentIndex === items.length - 1 ? 'Ver resultado' : 'Ir para a próxima'}
        </button>
      )}
      {!locked && (
        <p className="m-0 text-center text-xs font-bold text-[#6b3a1f]">
          Dica: aperte 1 a {currentItem.options.length} ou a letra da alternativa.
        </p>
      )}
    </article>
  );
}
