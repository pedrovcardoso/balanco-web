import { useRef, useState } from 'react';
import { Icon } from '@iconify/react';
import { BotaoRepetir, TreinoMoldura } from './TreinoBase.jsx';

const RESPOSTA = 'TREM';
const PISTA = 'Meio de transporte sobre trilhos, e também o jeito mineiro de chamar qualquer coisa (4 letras)';
const TECLAS = ['T', 'R', 'E', 'M', 'A', 'O', 'S', 'U'];

export default function TreinoCruzadinha({ onConcluir }) {
  const [letras, setLetras] = useState(Array(RESPOSTA.length).fill(''));
  const [posicao, setPosicao] = useState(0);
  const [retorno, setRetorno] = useState(null);
  const celulasRef = useRef([]);
  const completa = letras.every(Boolean);
  const certa = completa && letras.join('') === RESPOSTA;

  function focar(indice) {
    const alvo = Math.max(0, Math.min(RESPOSTA.length - 1, indice));
    setPosicao(alvo);
    window.requestAnimationFrame(() => celulasRef.current[alvo]?.focus());
  }

  function avaliar(proximas) {
    if (!proximas.every(Boolean)) { setRetorno(null); return; }
    if (proximas.join('') === RESPOSTA) {
      setRetorno({ tipo: 'certo', texto: 'TREM! Palavra certa fica verde com ✓. Uai, que trem bão.' });
      onConcluir?.();
    } else {
      setRetorno({ tipo: 'erro', texto: `${proximas.join('')} não confere. Palavra errada fica vermelha com ✗. Apague e tente de novo.` });
    }
  }

  function escrever(letra) {
    if (certa) return;
    const proximas = [...letras];
    proximas[posicao] = letra;
    setLetras(proximas);
    avaliar(proximas);
    if (posicao < RESPOSTA.length - 1) focar(posicao + 1);
    else focar(posicao);
  }

  function apagar() {
    if (certa) return;
    const proximas = [...letras];
    // Se a casa atual está vazia, apaga a anterior (como no jogo).
    const alvo = proximas[posicao] ? posicao : Math.max(0, posicao - 1);
    proximas[alvo] = '';
    setLetras(proximas);
    setRetorno(null);
    focar(alvo);
  }

  function aoTeclar(event) {
    if (/^[a-zA-Z]$/.test(event.key)) { event.preventDefault(); escrever(event.key.toUpperCase()); }
    else if (event.key === 'Backspace' || event.key === 'Delete') { event.preventDefault(); apagar(); }
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') { event.preventDefault(); focar(posicao - 1); }
    else if (event.key === 'ArrowRight' || event.key === 'ArrowDown') { event.preventDefault(); focar(posicao + 1); }
  }

  const estado = !completa ? 'neutro' : certa ? 'certo' : 'errado';

  return (
    <TreinoMoldura enunciado="Treino: toque num quadrinho e digite, ou use as letras abaixo." retorno={retorno}>
      <p className="m-0 flex items-start gap-2 rounded-2xl bg-white/70 px-3 py-2 text-sm font-black leading-snug text-[#5d2b0a]">
        <span className="grid size-6 shrink-0 place-items-center rounded-lg bg-[#9e1f28] text-xs text-white" aria-hidden="true">1</span>
        <span><span className="sr-only">Pista 1, horizontal: </span>{PISTA}</span>
      </p>

      <div role="group" aria-label="Palavra 1, horizontal, 4 letras" className="flex items-center justify-center gap-1.5" onKeyDown={aoTeclar}>
        {letras.map((letra, indice) => (
          <button
            key={indice}
            ref={(elemento) => { celulasRef.current[indice] = elemento; }}
            type="button"
            tabIndex={indice === posicao ? 0 : -1}
            onClick={() => focar(indice)}
            onFocus={() => setPosicao(indice)}
            aria-label={`Letra ${indice + 1} de 4: ${letra || 'vazia'}`}
            className={`relative grid size-12 place-items-center rounded-xl border-2 font-display text-xl font-bold uppercase shadow-sm transition focus:outline-none ${
              estado === 'certo' ? 'border-[#16a34a] bg-[#dcfce7] text-[#14532d]'
                : estado === 'errado' ? 'border-[#dc2626] bg-[#fee2e2] text-[#7f1d1d]'
                  : indice === posicao ? 'border-[#f5a800] bg-[#fff2a8] ring-4 ring-[#f5a800]/30' : 'border-[#5d2b0a]/20 bg-white text-[#5d2b0a]'
            }`}
          >
            {letra}
          </button>
        ))}
        {completa && (
          <Icon
            icon={certa ? 'fa6-solid:circle-check' : 'fa6-solid:circle-xmark'}
            className={`text-2xl ${certa ? 'text-[#16a34a]' : 'text-[#dc2626]'}`}
            aria-hidden="true"
          />
        )}
      </div>

      <div className="flex flex-wrap justify-center gap-1" aria-label="Teclado da tela">
        {TECLAS.map((tecla) => (
          <button
            key={tecla}
            type="button"
            tabIndex={-1}
            onClick={() => escrever(tecla)}
            className="grid h-10 w-9 place-items-center rounded-lg border border-[#5d2b0a]/15 bg-[#fff7dc] font-display text-sm font-bold text-[#5d2b0a] shadow-[0_3px_0_rgba(93,43,10,.14)] active:translate-y-0.5 active:shadow-none"
          >
            {tecla}
          </button>
        ))}
        <button type="button" tabIndex={-1} onClick={apagar} className="inline-flex h-10 items-center gap-1 rounded-lg bg-[#5d2b0a]/10 px-2.5 text-xs font-black text-[#5d2b0a]">
          <Icon icon="fa6-solid:delete-left" aria-hidden="true" /> Apagar
        </button>
      </div>

      {certa && <BotaoRepetir onClick={() => { setLetras(Array(RESPOSTA.length).fill('')); setRetorno(null); focar(0); }} />}
    </TreinoMoldura>
  );
}
