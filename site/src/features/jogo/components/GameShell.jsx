import React, { useState, useCallback, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { GameHud } from './GameHud';
import { GameFinish } from './GameFinish';
import { ExitGameModal } from './ExitGameModal';
import { GameTutorial } from './tutorial/GameTutorial.jsx';
import { ENGINE_REGISTRY } from '../engines';
import { registerGameAttempt, getNextPhaseForPhase, getGameMap } from '../services/jogoService';
import { saveStoredGamePhaseProgress } from '../../trilha-jogos/hooks/useGameMap';
import { useAuth } from '../../../shared/hooks/useAuth';
import { useReducedMotion } from '../../../shared/hooks/useReducedMotion.js';
import { useGamePreferences } from '../hooks/useGamePreferences.js';
import { tocarSom } from '../utils/gameSounds.js';
import { announceToSR } from '../../../lib/a11yUtils.js';

export function GameShell({ phase }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const reduzirMovimento = useReducedMotion();
  const { preferences, marcarTutorialVisto } = useGamePreferences();
  const [gameState, setGameState] = useState('INTRO'); // 'INTRO' | 'PLAYING' | 'FINISH'
  const [hudState, setHudState] = useState({
    score: 100,
    attempts: 0,
    itemsCount: 0,
    progress: 0,
    hudLabels: {},
  });
  const [feedbackEffect, setFeedbackEffect] = useState(null); // 'ok' | 'bad'
  const [finishResult, setFinishResult] = useState(null);
  const [isExitModalOpen, setIsExitModalOpen] = useState(false);
  const [ajudaAberta, setAjudaAberta] = useState(false);
  const feedbackTimerRef = useRef(null);
  const hudTituloRef = useRef(null);

  const engineSlug = phase?.engineSlug || 'quiz';
  const engineConfig = ENGINE_REGISTRY[engineSlug] || ENGINE_REGISTRY['quiz'];
  const EngineComponent = engineConfig?.component;
  // Com a ajuda ou o "Sair?" abertos, o jogo para: cronômetros e teclas dos motores ficam inativos.
  const pausado = ajudaAberta || isExitModalOpen;
  const tutorialCompacto = preferences.tutorial === 'primeira-vez' && Boolean(preferences.tutoriaisVistos[engineSlug]);

  useEffect(() => () => window.clearTimeout(feedbackTimerRef.current), []);

  // Ao começar, o foco vai para o título do jogo no placar (o tutorial some da tela).
  useEffect(() => {
    if (gameState !== 'PLAYING') return undefined;
    const frame = window.requestAnimationFrame(() => hudTituloRef.current?.focus());
    return () => window.cancelAnimationFrame(frame);
  }, [gameState]);

  function handleStart() {
    marcarTutorialVisto(engineSlug);
    setGameState('PLAYING');
  }

  const handleUpdateHud = useCallback((hudData) => {
    setHudState((prev) => ({ ...prev, ...hudData }));
  }, []);

  /**
   * Retorno de cada jogada, vindo dos motores.
   * `mensagem`: texto lido pelo leitor de tela (o padrão é "Resposta certa/errada").
   * `anunciar: false` quando o motor já anuncia por conta própria.
   */
  const handleFeedback = useCallback(({ correct, mensagem, anunciar = true }) => {
    setFeedbackEffect(correct ? 'ok' : 'bad');
    tocarSom(correct ? 'acerto' : 'erro', preferences.sons);
    if (anunciar) announceToSR(mensagem || (correct ? 'Resposta certa!' : 'Resposta errada.'));
    window.clearTimeout(feedbackTimerRef.current);
    feedbackTimerRef.current = window.setTimeout(() => setFeedbackEffect(null), 1100);
  }, [preferences.sons]);

  async function resolveNextPhaseId(currentPhaseId) {
    try {
      const nextData = await getNextPhaseForPhase(currentPhaseId);
      if (nextData?.publicPhaseId || nextData?.nextPhaseId || nextData?.phase_id || nextData?.id) {
        return nextData.publicPhaseId || nextData.nextPhaseId || nextData.phase_id || nextData.id;
      }
    } catch (err) {
      console.warn('[GameShell] getNextPhaseForPhase retornou nulo, buscando no mapa...', err);
    }

    try {
      const map = await getGameMap();
      if (Array.isArray(map)) {
        const idx = map.findIndex(
          (p) => String(p.publicPhaseId || p.phase_id || p.id) === String(currentPhaseId)
        );
        if (idx >= 0 && idx < map.length - 1) {
          const nextItem = map[idx + 1];
          return nextItem.publicPhaseId || nextItem.phase_id || nextItem.id;
        }
      }
    } catch (err) {
      console.warn('[GameShell] Erro ao buscar mapa para calcular próxima fase:', err);
    }
    return null;
  }

  async function handleComplete(gameResult) {
    const finalScore = gameResult.score ?? 100;
    const stars = finalScore >= 95 ? 3 : finalScore >= 80 ? 2 : finalScore >= 60 ? 1 : 0;

    // Salva progresso localmente para liberar no mapa de jogos
    saveStoredGamePhaseProgress(phase.id, {
      score: finalScore,
      stars,
      attempts: gameResult.attempts || 1,
    });

    if (finalScore >= 60) tocarSom('vitoria', preferences.sons);

    // ── IMPORTANTE: transição imediata para FINISH com isApiLoading: true ──
    // O confete começa antes de qualquer await (replicando o legado)
    const initialResult = {
      score: finalScore,
      stars,
      attempts: gameResult.attempts || 1,
      nextPhaseId: null,
      isApiLoading: true,
      saveError: null,
    };
    setFinishResult(initialResult);
    setGameState('FINISH');

    // ── API calls em background enquanto o confete toca ──
    const savePromise = user?.publicUserId || user?.id
      ? registerGameAttempt(phase.id, {
          score: finalScore,
          stars,
          timeSeconds: gameResult.timeSeconds || null,
          details: {
            attemptsUsed: gameResult.attempts || 1,
            correctCount: gameResult.correctCount,
            totalCount: gameResult.totalCount,
            answers: gameResult.answers,
          },
        })
      : Promise.resolve(null);

    const nextPromise = resolveNextPhaseId(phase.id);

    const [saveResult, nextResult] = await Promise.allSettled([savePromise, nextPromise]);

    const nextPhaseId = nextResult.status === 'fulfilled' ? nextResult.value : null;
    const saveError = saveResult.status === 'rejected' ? saveResult.reason : null;

    if (saveError) console.warn('[GameShell] Falha ao salvar tentativa:', saveError);

    // Atualiza o resultado: API concluída → remove spinner → exibe botões
    setFinishResult((prev) => ({
      ...prev,
      nextPhaseId,
      isApiLoading: false,
      saveError,
    }));
  }

  function handleRetry() {
    setGameState('PLAYING');
    setFinishResult(null);
  }

  function handleNextPhase(nextId) {
    if (nextId) {
      setGameState('INTRO');
      setFinishResult(null);
      navigate(`/jogos/${nextId}`);
    }
  }

  let arenaPulseClass = '';
  if (feedbackEffect === 'ok') arenaPulseClass = 'ring-4 ring-green-500/50';
  if (feedbackEffect === 'bad') arenaPulseClass = 'ring-4 ring-red-500/50';
  const pulso = reduzirMovimento ? '' : 'animate-pulse';

  return (
    <div className="relative z-[5] flex flex-col items-center justify-center p-1.5 sm:p-2">
      <section className="game flex w-full max-w-[980px] flex-col gap-2">
        {/* HUD (Oculto no modo Intro ou Finish) */}
        {gameState === 'PLAYING' && (
          <GameHud
            title={phase.title}
            subtitle={phase.subtitle}
            icon={engineConfig?.icon}
            hudState={hudState}
            tituloRef={hudTituloRef}
            onOpenHelp={() => setAjudaAberta(true)}
            onOpenExit={() => setIsExitModalOpen(true)}
          />
        )}

        {/* Arena Principal */}
        <section
          aria-label={gameState === 'PLAYING' ? 'Área do jogo' : undefined}
          className={`arena relative flex flex-1 flex-col overflow-hidden transition-all duration-300 ${
            gameState === 'PLAYING'
              ? `soft rounded-[30px] border border-white/60 bg-[#fdf6e3]/70 backdrop-blur-md ${arenaPulseClass}`
              : ''
          }`}
        >
          {/* Brilho de retorno sobre a arena */}
          {feedbackEffect === 'ok' && (
            <div className={`pointer-events-none absolute inset-0 z-[1] rounded-[30px] bg-green-500/15 ${pulso}`} />
          )}
          {feedbackEffect === 'bad' && (
            <div className={`pointer-events-none absolute inset-0 z-[1] rounded-[30px] bg-red-500/15 ${pulso}`} />
          )}
          {/* Selo com ícone e texto: o acerto/erro não depende só da cor do brilho.
              Fica oculto do leitor de tela, que já recebe o anúncio em texto. */}
          {feedbackEffect && (
            <div className="pointer-events-none absolute inset-x-0 top-2 z-[40] flex justify-center" aria-hidden="true">
              <span
                className={`jogo-selo inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-black text-white shadow-lg ${
                  feedbackEffect === 'ok' ? 'bg-[#0f7a55]' : 'bg-[#9e1f28]'
                }`}
              >
                <Icon icon={feedbackEffect === 'ok' ? 'fa6-solid:check' : 'fa6-solid:xmark'} />
                {feedbackEffect === 'ok' ? 'Certo!' : 'Não foi dessa vez'}
              </span>
            </div>
          )}
          {/* Barra de progresso da fase (Modo Jogando) */}
          {gameState === 'PLAYING' && (
            <div
              className="progress absolute bottom-0 left-0 right-0 z-[8] h-2 overflow-hidden bg-[#5d2b0a]/15"
              role="progressbar"
              aria-label="Progresso da fase"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={hudState.progress}
            >
              <div
                className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-[#f5a800] transition-all duration-300"
                style={{ width: `${hudState.progress}%` }}
              />
            </div>
          )}

          {/* Renderização condicional por estado */}
          {gameState === 'INTRO' && (
            <GameTutorial
              key={`${phase?.id}-${tutorialCompacto}`}
              phase={phase}
              engineSlug={engineSlug}
              compacto={tutorialCompacto}
              onComecar={handleStart}
            />
          )}

          {gameState === 'PLAYING' && EngineComponent && (
            <div className="arenaScroll overflow-y-auto px-1 py-3 sm:px-2 sm:py-4">
              <EngineComponent
                phase={phase}
                paused={pausado}
                preferences={preferences}
                onUpdateHud={handleUpdateHud}
                onFeedback={handleFeedback}
                onComplete={handleComplete}
              />
            </div>
          )}

          {gameState === 'FINISH' && (
            <GameFinish
              result={finishResult}
              onRetry={handleRetry}
              onNextPhase={handleNextPhase}
            />
          )}
        </section>
      </section>

      {ajudaAberta && (
        <GameTutorial
          phase={phase}
          engineSlug={engineSlug}
          modo="ajuda"
          onFechar={() => setAjudaAberta(false)}
        />
      )}

      {/* Modal de Saída */}
      <ExitGameModal isOpen={isExitModalOpen} onClose={() => setIsExitModalOpen(false)} />

      <style>{`
        @keyframes jogo-selo { from { opacity: 0; transform: translateY(-8px) scale(.9); } to { opacity: 1; transform: none; } }
        .jogo-selo { animation: jogo-selo .2s ease-out both; }
        html[data-reduce-motion="true"] .jogo-selo { animation: none; }
        @media (prefers-reduced-motion: reduce) { .jogo-selo { animation: none; } }
      `}</style>
    </div>
  );
}
