import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { tutorialDoJogo } from './tutorialContent.js';
import TutorialControles from './TutorialControles.jsx';
import TutorialAjustes from './TutorialAjustes.jsx';
import TreinoQuiz from './treinos/TreinoQuiz.jsx';
import TreinoSwipe from './treinos/TreinoSwipe.jsx';
import TreinoOrdem from './treinos/TreinoOrdem.jsx';
import TreinoFlow from './treinos/TreinoFlow.jsx';
import TreinoCacaPalavras from './treinos/TreinoCacaPalavras.jsx';
import TreinoCruzadinha from './treinos/TreinoCruzadinha.jsx';
import { useFocusTrap } from '../../../../shared/hooks/useFocusTrap.js';
import './tutorial.css';

const TREINOS = {
  quiz: TreinoQuiz,
  swipe: TreinoSwipe,
  'ordem-correta': TreinoOrdem,
  flow: TreinoFlow,
  'caca-palavras': TreinoCacaPalavras,
  cruzadinha: TreinoCruzadinha,
};

const PASSOS = [
  { id: 'jogar', titulo: 'Como jogar', icone: 'fa6-solid:gamepad' },
  { id: 'controles', titulo: 'Seus controles', icone: 'fa6-solid:keyboard' },
  { id: 'ajustes', titulo: 'Do seu jeito', icone: 'fa6-solid:sliders' },
];

/**
 * Tutorial interativo da fase.
 *
 * - modo "intro": abre a fase. Com `compacto`, mostra só o resumo e o botão de começar
 *   (para quem escolheu ver o tutorial só na primeira vez), com opção de abrir o completo.
 * - modo "ajuda": janela aberta pelo botão "Como jogar" durante a partida (o cronômetro fica pausado).
 */
export function GameTutorial({ phase, engineSlug, modo = 'intro', compacto = false, onComecar, onFechar }) {
  const tutorial = tutorialDoJogo(engineSlug);
  const Treino = TREINOS[engineSlug] ?? TreinoQuiz;
  const [passo, setPasso] = useState(0);
  const [treinoFeito, setTreinoFeito] = useState(false);
  const [expandido, setExpandido] = useState(!compacto);
  const tituloPassoRef = useRef(null);
  const dialogoRef = useRef(null);
  const primeiraRenderRef = useRef(true);
  const idTitulo = useId();
  const ehAjuda = modo === 'ajuda';

  useFocusTrap(dialogoRef, ehAjuda);

  // A cada troca de passo, o foco vai para o título do passo (leitor de tela anuncia onde está).
  useEffect(() => {
    if (primeiraRenderRef.current) { primeiraRenderRef.current = false; return; }
    tituloPassoRef.current?.focus({ preventScroll: false });
  }, [passo, expandido]);

  useEffect(() => {
    if (!ehAjuda) return undefined;
    // Se o Esc já foi usado pelo treino (cancelar caminho ou seleção), não fecha a janela.
    const aoTeclar = (event) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      event.preventDefault();
      onFechar?.();
    };
    document.addEventListener('keydown', aoTeclar);
    return () => document.removeEventListener('keydown', aoTeclar);
  }, [ehAjuda, onFechar]);

  const ultimo = passo === PASSOS.length - 1;

  const cabecalho = (
    <header className="flex items-start gap-3">
      <div className="tutorial-icone grid size-14 shrink-0 place-items-center rounded-[18px] border-2 border-[#f5a800] bg-gradient-to-br from-[#9e1f28] to-[#7a1620] text-2xl text-white shadow-md" aria-hidden="true">
        <Icon icon={tutorial.icone} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="m-0 text-[0.72rem] font-black uppercase tracking-wider text-[#9e1f28]">{tutorial.nome}</p>
        <h2 id={idTitulo} className="m-0 font-display text-[clamp(1.35rem,5vw,2rem)] font-bold leading-none text-[#5d2b0a]">
          {phase?.title || 'Fase de jogo'}
        </h2>
        {phase?.prompt && <p className="m-0 mt-1.5 text-sm font-bold leading-snug text-[#6b3a1f]">{phase.prompt}</p>}
      </div>
      {ehAjuda && (
        <button
          type="button"
          onClick={onFechar}
          aria-label="Fechar e voltar ao jogo"
          className="grid size-11 shrink-0 place-items-center rounded-2xl border border-[#5d2b0a]/15 bg-white/60 text-[#6b3a1f] hover:bg-white"
        >
          <Icon icon="fa6-solid:xmark" aria-hidden="true" />
        </button>
      )}
    </header>
  );

  const botaoComecar = (
    <button
      type="button"
      onClick={onComecar}
      className="tutorial-comecar flex min-h-12 flex-1 items-center justify-center gap-2 rounded-[19px] border-0 bg-gradient-to-br from-[#f5a800] to-[#c0272d] px-4 py-3 font-display text-lg font-extrabold text-white shadow-[0_6px_0_rgba(93,43,10,.2)] transition hover:brightness-105 active:translate-y-1"
    >
      <Icon icon="fa6-solid:play" aria-hidden="true" /> Começar missão
    </button>
  );

  const conteudoCompacto = (
    <div className="grid gap-4">
      {cabecalho}
      <p className="m-0 rounded-2xl bg-white/60 px-3 py-2.5 text-sm font-black leading-snug text-[#5d2b0a]">{tutorial.resumo}</p>
      <div className="flex flex-col gap-2 sm:flex-row">
        {botaoComecar}
        <button
          type="button"
          onClick={() => setExpandido(true)}
          className="flex min-h-12 items-center justify-center gap-2 rounded-[19px] border border-[#5d2b0a]/20 bg-white/60 px-4 text-sm font-black text-[#6b3a1f] hover:bg-white"
        >
          <Icon icon="fa6-solid:graduation-cap" aria-hidden="true" /> Ver o tutorial
        </button>
      </div>
    </div>
  );

  const conteudoCompleto = (
    <div className="grid gap-4">
      {cabecalho}

      {/* Indicador de passos: também é navegação (dá para pular direto para um passo). */}
      <nav aria-label="Passos do tutorial">
        <ol className="m-0 grid list-none grid-cols-3 gap-1.5 p-0">
          {PASSOS.map((item, indice) => {
            const atual = indice === passo;
            const feito = indice < passo || (indice === 0 && treinoFeito);
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => setPasso(indice)}
                  aria-current={atual ? 'step' : undefined}
                  className={`group flex w-full min-h-12 flex-col items-center gap-1 rounded-2xl px-1 py-1.5 text-[0.7rem] font-black leading-tight transition sm:flex-row sm:justify-center sm:text-xs ${
                    atual ? 'bg-[#5d2b0a] text-white shadow-md' : 'bg-white/55 text-[#6b3a1f] hover:bg-white'
                  }`}
                >
                  <span className={`grid size-6 place-items-center rounded-full text-[0.7rem] ${atual ? 'bg-[#f5a800] text-[#5d2b0a]' : feito ? 'bg-[#0f7a55] text-white' : 'bg-[#5d2b0a]/10'}`} aria-hidden="true">
                    {feito && !atual ? <Icon icon="fa6-solid:check" /> : indice + 1}
                  </span>
                  <span>
                    {item.titulo}
                    <span className="sr-only">{feito ? ' (feito)' : ''}, passo {indice + 1} de {PASSOS.length}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      <section key={PASSOS[passo].id} className="tutorial-passo grid gap-3" aria-labelledby={`${idTitulo}-passo`}>
        <h3
          id={`${idTitulo}-passo`}
          ref={tituloPassoRef}
          tabIndex={-1}
          className="m-0 flex items-center gap-2 font-display text-xl font-bold text-[#5d2b0a] focus:outline-none"
        >
          <Icon icon={PASSOS[passo].icone} className="text-[#9e1f28]" aria-hidden="true" />
          {PASSOS[passo].titulo}
        </h3>

        {passo === 0 && (
          <>
            <p className="m-0 text-sm font-black leading-snug text-[#5d2b0a]">{tutorial.resumo}</p>
            <ol className="m-0 grid list-none gap-1.5 p-0 sm:grid-cols-3">
              {tutorial.passos.map((item, indice) => (
                <li key={item.texto} className="tutorial-cartao flex items-start gap-2 rounded-2xl bg-white/65 p-2.5 text-xs font-black leading-snug text-[#5d2b0a]" style={{ '--atraso': `${indice * 90}ms` }}>
                  <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-[#fff2a8] text-[#9e1f28]" aria-hidden="true"><Icon icon={item.icone} /></span>
                  <span><span className="sr-only">{indice + 1}. </span>{item.texto}</span>
                </li>
              ))}
            </ol>
            <div className="rounded-3xl border-2 border-dashed border-[#f5a800]/60 bg-[#fffaf0]/80 p-3 sm:p-4">
              <p className="m-0 mb-2 inline-flex items-center gap-1.5 rounded-full bg-[#f5a800] px-2.5 py-1 text-[0.68rem] font-black uppercase tracking-wider text-[#5d2b0a]">
                <Icon icon="fa6-solid:dumbbell" aria-hidden="true" /> Treino rápido{treinoFeito ? ' · feito!' : ''}
              </p>
              <Treino onConcluir={() => setTreinoFeito(true)} />
            </div>
            <p className="m-0 flex items-start gap-2 text-xs font-bold leading-snug text-[#6b3a1f]">
              <Icon icon="fa6-solid:star" className="mt-0.5 shrink-0 text-[#f5a800]" aria-hidden="true" />
              {tutorial.pontuacao} Com 60 pontos ou mais você passa de fase.
            </p>
          </>
        )}
        {passo === 1 && <TutorialControles tutorial={tutorial} />}
        {passo === 2 && <TutorialAjustes tutorial={tutorial} />}
      </section>

      <footer className="grid gap-2">
        <div className="flex gap-2">
          {passo > 0 && (
            <button
              type="button"
              onClick={() => setPasso(passo - 1)}
              className="flex min-h-12 items-center justify-center gap-2 rounded-[19px] border border-[#5d2b0a]/20 bg-white/60 px-4 text-sm font-black text-[#6b3a1f] hover:bg-white"
            >
              <Icon icon="fa6-solid:arrow-left" aria-hidden="true" /> Voltar
            </button>
          )}
          {!ultimo ? (
            <button
              type="button"
              onClick={() => setPasso(passo + 1)}
              className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-[19px] bg-[#5d2b0a] px-4 text-base font-black text-white shadow-md hover:brightness-110"
            >
              Próximo: {PASSOS[passo + 1].titulo} <Icon icon="fa6-solid:arrow-right" aria-hidden="true" />
            </button>
          ) : ehAjuda ? (
            <button
              type="button"
              onClick={onFechar}
              className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-[19px] bg-gradient-to-br from-[#0f7a55] to-[#0b3f2d] px-4 text-base font-black text-white shadow-md"
            >
              <Icon icon="fa6-solid:play" aria-hidden="true" /> Voltar ao jogo
            </button>
          ) : botaoComecar}
        </div>
        {!ehAjuda && !ultimo && (
          <button
            type="button"
            onClick={onComecar}
            className="mx-auto min-h-11 rounded-xl px-3 text-sm font-black text-[#6b3a1f] underline decoration-2 underline-offset-4 hover:text-[#9e1f28]"
          >
            Já sei jogar: pular e começar
          </button>
        )}
      </footer>
    </div>
  );

  if (ehAjuda) {
    return (
      <div className="fixed inset-0 z-[90] grid place-items-center overflow-y-auto bg-[#233324]/45 p-3 backdrop-blur-sm">
        <div
          ref={dialogoRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={idTitulo}
          className="tutorial-cartao-principal my-auto max-h-[calc(100dvh-1.5rem)] w-[min(96vw,640px)] overflow-y-auto rounded-[30px] border border-white/70 bg-[#fdf6e3] p-4 shadow-2xl sm:p-6"
        >
          <p className="m-0 mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#5d2b0a] px-3 py-1 text-xs font-black text-white">
            <Icon icon="fa6-solid:pause" aria-hidden="true" /> Jogo pausado
          </p>
          {conteudoCompleto}
        </div>
      </div>
    );
  }

  return (
    <div className="relative z-30 flex justify-center p-2 sm:p-3">
      <div className="tutorial-cartao-principal soft relative w-[min(96vw,640px)] rounded-[34px] border border-white/70 bg-[#fdf6e3]/90 p-4 backdrop-blur-md sm:p-6">
        <Link
          to="/jogos"
          className="mb-3 inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[#5d2b0a]/15 bg-white/50 px-3 py-1.5 text-xs font-black text-[#6b3a1f] no-underline transition hover:bg-white/80"
        >
          <Icon icon="fa6-solid:arrow-left" aria-hidden="true" />
          Voltar ao mapa
        </Link>
        {expandido ? conteudoCompleto : conteudoCompacto}
      </div>
    </div>
  );
}
