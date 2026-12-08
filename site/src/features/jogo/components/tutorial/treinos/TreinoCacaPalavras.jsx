import { useRef, useState } from 'react';
import { BotaoRepetir, TreinoMoldura } from './TreinoBase.jsx';
import { announceToSR } from '../../../../../lib/a11yUtils.js';

const GRADE = ['QUEJO', 'TREMB', 'MINAS', 'UAIOP', 'CAFEX'].map((linha) => linha.split(''));
const PALAVRA = 'MINAS';
const N = 5;

// Mesma regra do jogo: só da esquerda para a direita ou de cima para baixo.
function celulasEntre([c0, r0], [c1, r1]) {
  if (r0 === r1 && c1 >= c0) return Array.from({ length: c1 - c0 + 1 }, (_, i) => [c0 + i, r0]);
  if (c0 === c1 && r1 >= r0) return Array.from({ length: r1 - r0 + 1 }, (_, i) => [c0, r0 + i]);
  return [];
}

const contem = (lista, [c, r]) => lista.some(([lc, lr]) => lc === c && lr === r);

export default function TreinoCacaPalavras({ onConcluir }) {
  const [foco, setFoco] = useState([0, 0]);
  const [inicio, setInicio] = useState(null);
  const [selecao, setSelecao] = useState([]);
  const [achada, setAchada] = useState([]);
  const [retorno, setRetorno] = useState(null);
  const gradeRef = useRef(null);
  const arrasteRef = useRef(null);

  function finalizar(celulas) {
    const texto = celulas.map(([c, r]) => GRADE[r][c]).join('');
    setInicio(null);
    setSelecao([]);
    if (texto === PALAVRA) {
      setAchada(celulas);
      setRetorno({ tipo: 'certo', texto: 'Achou MINAS! No jogo, cada termo achado mostra o significado dele.' });
      onConcluir?.();
    } else {
      setRetorno({ tipo: 'erro', texto: `"${texto}" não é a palavra. Procure MINAS: dica, aperte L em cada linha para ouvi-la.` });
    }
  }

  function ativar(celula) {
    if (achada.length) return;
    if (!inicio) {
      setInicio(celula);
      setSelecao([celula]);
      setRetorno({ tipo: 'info', texto: `Primeira letra marcada: ${GRADE[celula[1]][celula[0]]}. Agora marque a última.` });
      return;
    }
    const celulas = celulasEntre(inicio, celula);
    if (!celulas.length) {
      setInicio(null);
      setSelecao([]);
      setRetorno({ tipo: 'erro', texto: 'A última letra precisa estar à direita ou abaixo da primeira.' });
      return;
    }
    finalizar(celulas);
  }

  function mover(proximo) {
    setFoco(proximo);
    gradeRef.current?.querySelector(`[data-letra="${proximo.join(':')}"]`)?.focus();
  }

  function aoTeclar(event, [c, r]) {
    const passo = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
    if (passo) {
      event.preventDefault();
      mover([Math.max(0, Math.min(N - 1, c + passo[0])), Math.max(0, Math.min(N - 1, r + passo[1]))]);
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      ativar([c, r]);
    } else if (event.key.toLowerCase() === 'l') {
      event.preventDefault();
      announceToSR(`Linha ${r + 1}: ${GRADE[r].join(', ')}`);
      setRetorno({ tipo: 'info', texto: `Linha ${r + 1}: ${GRADE[r].join(' ')}` });
    } else if (event.key.toLowerCase() === 'c') {
      event.preventDefault();
      const coluna = GRADE.map((linha) => linha[c]);
      announceToSR(`Coluna ${c + 1}: ${coluna.join(', ')}`);
      setRetorno({ tipo: 'info', texto: `Coluna ${c + 1}: ${coluna.join(' ')}` });
    } else if (event.key === 'Escape' && inicio) {
      event.preventDefault();
      setInicio(null);
      setSelecao([]);
      setRetorno({ tipo: 'info', texto: 'Seleção desfeita.' });
    }
  }

  function celulaDoPonteiro(event) {
    const alvo = document.elementFromPoint(event.clientX, event.clientY)?.closest?.('[data-letra]');
    if (!alvo || !gradeRef.current?.contains(alvo)) return null;
    return alvo.dataset.letra.split(':').map(Number);
  }

  return (
    <TreinoMoldura
      enunciado="Treino: ache a palavra MINAS. Arraste da primeira até a última letra, ou marque as duas. No teclado: setas, Enter e L para ouvir a linha."
      retorno={retorno}
    >
      <div
        ref={gradeRef}
        role="grid"
        aria-label="Grade de treino, 5 por 5"
        className="mx-auto grid w-full max-w-[230px] touch-none select-none gap-1 rounded-2xl border border-white/70 bg-[#fff7dc]/50 p-1.5 shadow-md"
        onPointerDown={(event) => {
          const celula = celulaDoPonteiro(event);
          if (!celula || achada.length) return;
          event.preventDefault();
          event.currentTarget.setPointerCapture?.(event.pointerId);
          arrasteRef.current = { inicio: celula, celulas: [celula] };
          setSelecao([celula]);
        }}
        onPointerMove={(event) => {
          if (!arrasteRef.current) return;
          const celula = celulaDoPonteiro(event);
          const celulas = celula ? celulasEntre(arrasteRef.current.inicio, celula) : [];
          if (celulas.length) {
            arrasteRef.current.celulas = celulas;
            setSelecao(celulas);
          }
        }}
        onPointerUp={() => {
          const arraste = arrasteRef.current;
          arrasteRef.current = null;
          if (!arraste) return;
          if (arraste.celulas.length > 1) finalizar(arraste.celulas);
          else ativar(arraste.inicio);
        }}
      >
        {GRADE.map((linha, r) => (
          <div key={r} role="row" className="grid grid-cols-5 gap-1">
            {linha.map((letra, c) => {
              const ponto = [c, r];
              const naSelecao = contem(selecao, ponto);
              const naAchada = contem(achada, ponto);
              const ehFoco = foco[0] === c && foco[1] === r;
              return (
                <div key={c} role="gridcell">
                  <button
                    type="button"
                    data-letra={`${c}:${r}`}
                    tabIndex={ehFoco ? 0 : -1}
                    onFocus={() => setFoco(ponto)}
                    onKeyDown={(event) => aoTeclar(event, ponto)}
                    aria-label={`${letra}, linha ${r + 1}, coluna ${c + 1}${inicio && inicio[0] === c && inicio[1] === r ? ', primeira letra marcada' : ''}${naAchada ? ', parte de MINAS' : ''}`}
                    className={`grid aspect-square w-full place-items-center rounded-lg font-display text-base font-bold shadow-sm transition focus:outline-none focus-visible:ring-4 focus-visible:ring-[#f5a800] ${
                      naAchada ? 'bg-[#16a34a] text-white' : naSelecao ? 'bg-gradient-to-br from-blue-500 to-purple-600 text-white' : 'bg-white/80 text-[#5d2b0a]'
                    }`}
                  >
                    {letra}
                  </button>
                </div>
              );
            })}
          </div>
        ))}
      </div>
      {achada.length > 0 && <BotaoRepetir onClick={() => { setAchada([]); setRetorno(null); }} />}
    </TreinoMoldura>
  );
}
