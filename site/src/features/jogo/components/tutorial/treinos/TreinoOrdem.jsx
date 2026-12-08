import { useRef, useState } from 'react';
import { Icon } from '@iconify/react';
import { BotaoRepetir, TreinoMoldura } from './TreinoBase.jsx';
import { announceToSR } from '../../../../../lib/a11yUtils.js';

const ETAPAS = [
  { id: 'planejar', texto: 'Planejar: a lei do orçamento diz quanto gastar' },
  { id: 'executar', texto: 'Executar: o Estado compra e paga' },
  { id: 'prestar', texto: 'Prestar contas: o Balanço mostra o que foi feito' },
];
const EMBARALHADO = [ETAPAS[2], ETAPAS[0], ETAPAS[1]];

export default function TreinoOrdem({ onConcluir }) {
  const [mao, setMao] = useState(EMBARALHADO);
  const [lista, setLista] = useState([]);
  const [retorno, setRetorno] = useState(null);
  const [certo, setCerto] = useState(false);
  const listaRef = useRef(null);

  // Depois de mover, o foco acompanha a etapa (e não fica no botão da posição antiga).
  function focarEtapa(id, acao) {
    window.requestAnimationFrame(() => {
      const item = listaRef.current?.querySelector(`[data-etapa="${id}"]`);
      // O botão da mesma direção pode ter ficado desabilitado (etapa chegou na ponta): usa o outro.
      const alvo = item?.querySelector(`[data-acao="${acao}"]:not(:disabled)`) ?? item?.querySelector('button:not(:disabled)');
      alvo?.focus();
    });
  }

  function colocar(etapa) {
    const proxima = [...lista, etapa];
    setLista(proxima);
    setMao(mao.filter((item) => item.id !== etapa.id));
    setRetorno(null);
    announceToSR(`${etapa.texto} foi para a posição ${proxima.length} de ${ETAPAS.length}.`);
    if (mao.length > 1) window.requestAnimationFrame(() => document.querySelector('[data-treino-mao] button')?.focus());
    else focarEtapa(etapa.id, 'subir');
  }

  function mover(indice, direcao) {
    const alvo = indice + direcao;
    if (alvo < 0 || alvo >= lista.length) return;
    const proxima = [...lista];
    [proxima[indice], proxima[alvo]] = [proxima[alvo], proxima[indice]];
    setLista(proxima);
    setRetorno(null);
    announceToSR(`${proxima[alvo].texto} agora está na posição ${alvo + 1}.`);
    focarEtapa(proxima[alvo].id, direcao < 0 ? 'subir' : 'descer');
  }

  function conferir() {
    if (lista.length < ETAPAS.length) {
      setRetorno({ tipo: 'info', texto: 'Coloque as três etapas na lista antes de conferir.' });
      return;
    }
    const acertos = lista.filter((item, indice) => item.id === ETAPAS[indice].id).length;
    if (acertos === ETAPAS.length) {
      setCerto(true);
      setRetorno({ tipo: 'certo', texto: 'Perfeito! Primeiro se planeja, depois se executa e, no fim, se presta contas.' });
      onConcluir?.();
    } else {
      setRetorno({ tipo: 'erro', texto: `${acertos} de 3 no lugar certo. As corretas ganham ✓. Ajuste com as setas e confira de novo.` });
    }
  }

  function reiniciar() {
    setMao(EMBARALHADO);
    setLista([]);
    setRetorno(null);
    setCerto(false);
  }

  return (
    <TreinoMoldura enunciado="Treino: toque nas etapas na ordem em que acontecem. Ajuste com ↑ e ↓ (ou Alt + setas)." retorno={retorno}>
      <div data-treino-mao className="flex min-h-12 flex-wrap gap-2 rounded-2xl border border-dashed border-[#5d2b0a]/25 bg-white/35 p-2">
        {mao.length ? mao.map((etapa) => (
          <button
            key={etapa.id}
            type="button"
            onClick={() => colocar(etapa)}
            className="min-h-11 rounded-2xl border border-[#8b5e3c]/25 bg-white px-3 py-2 text-left text-xs font-black text-[#5d2b0a] shadow-sm transition hover:-translate-y-0.5"
          >
            {etapa.texto}
          </button>
        )) : <span className="self-center px-1 text-xs font-black text-[#5d2b0a]/70">Todas as etapas estão na lista.</span>}
      </div>

      <ol ref={listaRef} className="m-0 grid list-none gap-1.5 p-0" aria-label="Ordem escolhida">
        {lista.map((etapa, indice) => {
          const marcado = retorno && retorno.tipo !== 'info';
          const noLugar = etapa.id === ETAPAS[indice].id;
          return (
            <li
              key={etapa.id}
              data-etapa={etapa.id}
              onKeyDown={(event) => {
                if (!event.altKey) return;
                if (event.key === 'ArrowUp') { event.preventDefault(); mover(indice, -1); }
                if (event.key === 'ArrowDown') { event.preventDefault(); mover(indice, 1); }
              }}
              className={`grid grid-cols-[auto_1fr_auto] items-center gap-2 rounded-2xl border-2 bg-white/85 px-2 py-1.5 ${marcado ? (noLugar ? 'border-[#0f7a55]' : 'border-[#9e1f28]') : 'border-transparent'}`}
            >
              <span className="grid size-7 place-items-center rounded-lg bg-[#9e1f28] text-xs font-black text-white" aria-hidden="true">{indice + 1}</span>
              <span className="text-xs font-black text-[#5d2b0a]">
                <span className="sr-only">Posição {indice + 1}: </span>{etapa.texto}
                {marcado && (
                  <span className={`ml-1.5 inline-flex items-center gap-1 ${noLugar ? 'text-[#0f7a55]' : 'text-[#9e1f28]'}`}>
                    <Icon icon={noLugar ? 'fa6-solid:check' : 'fa6-solid:xmark'} aria-hidden="true" />
                    {noLugar ? 'no lugar' : 'fora do lugar'}
                  </span>
                )}
              </span>
              {!certo && (
                <span className="flex gap-1">
                  <button type="button" data-acao="subir" onClick={() => mover(indice, -1)} disabled={indice === 0} aria-label={`Subir: ${etapa.texto}`} className="grid size-9 place-items-center rounded-xl bg-[#fff7dc] text-[#5d2b0a] disabled:opacity-30">
                    <Icon icon="fa6-solid:arrow-up" aria-hidden="true" />
                  </button>
                  <button type="button" data-acao="descer" onClick={() => mover(indice, 1)} disabled={indice === lista.length - 1} aria-label={`Descer: ${etapa.texto}`} className="grid size-9 place-items-center rounded-xl bg-[#fff7dc] text-[#5d2b0a] disabled:opacity-30">
                    <Icon icon="fa6-solid:arrow-down" aria-hidden="true" />
                  </button>
                </span>
              )}
            </li>
          );
        })}
      </ol>

      {certo ? <BotaoRepetir onClick={reiniciar} /> : (
        <button type="button" onClick={conferir} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-[#0f7a55] to-[#0b3f2d] px-4 text-sm font-black text-white shadow-md">
          <Icon icon="fa6-solid:check-double" aria-hidden="true" /> Conferir ordem
        </button>
      )}
    </TreinoMoldura>
  );
}
