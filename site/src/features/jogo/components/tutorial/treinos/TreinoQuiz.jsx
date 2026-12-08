import { useEffect, useState } from 'react';
import { Icon } from '@iconify/react';
import { BotaoRepetir, TreinoMoldura } from './TreinoBase.jsx';

const PERGUNTA = 'Qual é a capital de Minas Gerais?';
const OPCOES = ['Uberlândia', 'Belo Horizonte', 'Juiz de Fora'];
const CERTA = 1;
const LETRAS = ['A', 'B', 'C'];

export default function TreinoQuiz({ onConcluir }) {
  const [escolha, setEscolha] = useState(null);
  const acertou = escolha === CERTA;

  function responder(indice) {
    if (acertou) return;
    setEscolha(indice);
    if (indice === CERTA) onConcluir?.();
  }

  // Mesmos atalhos do jogo: 1–3 ou A–C.
  useEffect(() => {
    function aoTeclar(event) {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.target.closest?.('input, textarea, [role="tab"]')) return;
      const indice = ['1', '2', '3'].indexOf(event.key) >= 0
        ? Number(event.key) - 1
        : LETRAS.indexOf(event.key.toUpperCase());
      if (indice >= 0 && indice < OPCOES.length) {
        event.preventDefault();
        responder(indice);
      }
    }
    window.addEventListener('keydown', aoTeclar);
    return () => window.removeEventListener('keydown', aoTeclar);
  });

  const retorno = escolha == null
    ? null
    : acertou
      ? { tipo: 'certo', texto: 'Isso! Belo Horizonte é a capital desde 1897. No jogo, depois de responder aparece uma explicação.' }
      : { tipo: 'erro', texto: `${OPCOES[escolha]} não é a capital, mas é uma cidade importante. Tente outra alternativa.` };

  return (
    <TreinoMoldura enunciado="Treino: responda tocando, clicando ou apertando 1, 2, 3 (ou A, B, C)." retorno={retorno}>
      <fieldset className="m-0 grid gap-2 border-0 p-0">
        <legend className="mb-2 font-display text-lg font-bold leading-tight text-[#5d2b0a]">{PERGUNTA}</legend>
        {OPCOES.map((opcao, indice) => {
          const marcada = escolha === indice;
          const estado = marcada
            ? acertou ? 'border-[#0f7a55] bg-[#e3f5ea]' : 'border-[#9e1f28] bg-[#fde8e6]'
            : 'border-white/80 bg-white/70 hover:border-[#f5a800]';
          return (
            <button
              key={opcao}
              type="button"
              onClick={() => responder(indice)}
              aria-pressed={marcada}
              className={`grid min-h-12 grid-cols-[auto_1fr_auto] items-center gap-2 rounded-2xl border-2 px-3 py-2 text-left text-sm font-black text-[#5d2b0a] shadow-sm transition ${estado}`}
            >
              <span className="grid size-8 place-items-center rounded-xl bg-[#9e1f28] text-white" aria-hidden="true">{LETRAS[indice]}</span>
              <span><span className="sr-only">Alternativa {LETRAS[indice]}: </span>{opcao}</span>
              {marcada && (
                <Icon
                  icon={acertou ? 'fa6-solid:circle-check' : 'fa6-solid:circle-xmark'}
                  className={acertou ? 'text-[#0f7a55]' : 'text-[#9e1f28]'}
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </fieldset>
      {acertou && <BotaoRepetir onClick={() => setEscolha(null)} />}
    </TreinoMoldura>
  );
}
