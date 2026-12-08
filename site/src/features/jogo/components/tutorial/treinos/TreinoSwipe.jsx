import { useEffect, useRef, useState } from 'react';
import { Icon } from '@iconify/react';
import { BotaoRepetir, TreinoMoldura } from './TreinoBase.jsx';
import { useReducedMotion } from '../../../../../shared/hooks/useReducedMotion.js';

const CARD = 'Comprar uma ambulância nova para o SAMU';
const ESQUERDA = 'Despesa corrente';
const DIREITA = 'Despesa de capital';
const CERTO = 'direita';
const LIMIAR = 70;

export default function TreinoSwipe({ onConcluir }) {
  const [escolha, setEscolha] = useState(null);
  const [deslocamento, setDeslocamento] = useState(0);
  const inicioRef = useRef(null);
  const reduzir = useReducedMotion();
  const acertou = escolha === CERTO;

  function classificar(lado) {
    if (acertou) return;
    setEscolha(lado);
    setDeslocamento(0);
    if (lado === CERTO) onConcluir?.();
  }

  useEffect(() => {
    function aoTeclar(event) {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.target.closest?.('[role="tab"], [role="radio"]')) return;
      if (event.key === 'ArrowLeft') { event.preventDefault(); classificar('esquerda'); }
      if (event.key === 'ArrowRight') { event.preventDefault(); classificar('direita'); }
    }
    window.addEventListener('keydown', aoTeclar);
    return () => window.removeEventListener('keydown', aoTeclar);
  });

  function aoPressionar(event) {
    if (acertou || event.button !== 0) return;
    inicioRef.current = event.clientX;
    event.currentTarget.setPointerCapture?.(event.pointerId);
  }

  function aoMover(event) {
    if (inicioRef.current == null) return;
    setDeslocamento(Math.max(-160, Math.min(160, event.clientX - inicioRef.current)));
  }

  function aoSoltar() {
    if (inicioRef.current == null) return;
    inicioRef.current = null;
    if (Math.abs(deslocamento) >= LIMIAR) classificar(deslocamento > 0 ? 'direita' : 'esquerda');
    else setDeslocamento(0);
  }

  const retorno = escolha == null
    ? null
    : acertou
      ? { tipo: 'certo', texto: 'Isso! Comprar equipamento é investimento: despesa de capital. Salários e contas do dia a dia são despesas correntes.' }
      : { tipo: 'erro', texto: 'Ainda não. Despesa corrente é o gasto do dia a dia, como salários e contas de luz. Uma ambulância nova fica anos em uso. Tente o outro lado.' };

  const inclinacao = reduzir ? 0 : deslocamento / 12;

  return (
    <TreinoMoldura enunciado="Treino: arraste o card, toque num botão ou use as setas ← e →." retorno={retorno}>
      <div className="relative rounded-3xl border border-white/70 bg-white/30 p-3">
        <div className="pointer-events-none absolute inset-x-4 top-1/2 flex -translate-y-1/2 justify-between text-[0.7rem] font-black uppercase tracking-wide text-[#5d2b0a]/60" aria-hidden="true">
          <span className={deslocamento < -30 ? 'opacity-100' : 'opacity-0'}>← {ESQUERDA}</span>
          <span className={deslocamento > 30 ? 'opacity-100' : 'opacity-0'}>{DIREITA} →</span>
        </div>
        <div
          onPointerDown={aoPressionar}
          onPointerMove={aoMover}
          onPointerUp={aoSoltar}
          onPointerCancel={() => { inicioRef.current = null; setDeslocamento(0); }}
          className={`relative mx-auto grid min-h-[120px] max-w-[300px] touch-none select-none place-items-center rounded-[20px] border border-white/90 bg-gradient-to-br from-white via-[#fff8df] to-[#f7e9b9] px-5 py-6 text-center font-display text-lg font-bold leading-tight text-[#5d2b0a] shadow-lg ${acertou ? '' : 'cursor-grab active:cursor-grabbing'}`}
          style={{
            transform: `translateX(${deslocamento}px) rotate(${inclinacao}deg)`,
            transition: inicioRef.current == null && !reduzir ? 'transform 180ms ease' : 'none',
          }}
          aria-hidden="true"
        >
          {CARD}
        </div>
      </div>
      <p className="sr-only">Card: {CARD}. Escolha {ESQUERDA} ou {DIREITA}.</p>
      <div className="grid grid-cols-2 gap-2" role="group" aria-label="Classificar o card">
        {[['esquerda', ESQUERDA, 'fa6-solid:arrow-left'], ['direita', DIREITA, 'fa6-solid:arrow-right']].map(([lado, rotulo, icone]) => {
          const marcado = escolha === lado;
          const estado = marcado
            ? lado === CERTO ? 'border-[#0f7a55] bg-[#e3f5ea]' : 'border-[#9e1f28] bg-[#fde8e6]'
            : 'border-[#5d2b0a]/20 bg-[#fff7dc]/90 hover:bg-white';
          return (
            <button
              key={lado}
              type="button"
              onClick={() => classificar(lado)}
              aria-pressed={marcado}
              className={`flex min-h-12 items-center justify-center gap-2 rounded-2xl border-2 px-2 text-sm font-black text-[#5d2b0a] shadow-sm transition ${estado} ${lado === 'direita' ? 'flex-row-reverse' : ''}`}
            >
              <Icon icon={icone} aria-hidden="true" />
              <span>{rotulo}</span>
            </button>
          );
        })}
      </div>
      {acertou && <BotaoRepetir onClick={() => setEscolha(null)} />}
    </TreinoMoldura>
  );
}
