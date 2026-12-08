import { useId } from 'react';
import { Icon } from '@iconify/react';
import { TEMPO_OPCOES, useGamePreferences } from '../../hooks/useGamePreferences.js';
import { tocarSom } from '../../utils/gameSounds.js';
import { useAccessibility } from '../../../../shared/hooks/useAccessibility.js';

// Grupo de opções acessível: radios nativos estilizados como cartões.
function GrupoOpcoes({ titulo, icone, descricao, nome, opcoes, valor, onChange }) {
  const id = useId();
  return (
    <fieldset className="m-0 grid gap-2 rounded-3xl border border-white/70 bg-white/45 p-3">
      <legend className="sr-only">{titulo}</legend>
      <div className="flex items-start gap-2.5" aria-hidden="true">
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#9e1f28] text-white"><Icon icon={icone} /></span>
        <span>
          <span className="block font-display text-base font-bold leading-tight text-[#5d2b0a]">{titulo}</span>
          {descricao && <span className="block text-xs font-bold leading-snug text-[#6b3a1f]">{descricao}</span>}
        </span>
      </div>
      {descricao && <p className="sr-only">{descricao}</p>}
      <div className={`grid gap-1.5 ${opcoes.length > 2 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
        {opcoes.map((opcao) => {
          const marcada = valor === opcao.valor;
          return (
            <label
              key={opcao.valor}
              htmlFor={`${id}-${opcao.valor}`}
              className={`relative flex min-h-12 cursor-pointer flex-col justify-center rounded-2xl border-2 px-3 py-2 transition focus-within:ring-4 focus-within:ring-[#f5a800]/50 ${
                marcada ? 'border-[#0f7a55] bg-[#e3f5ea]' : 'border-transparent bg-white/75 hover:border-[#f5a800]/60'
              }`}
            >
              <input
                id={`${id}-${opcao.valor}`}
                type="radio"
                name={nome}
                value={opcao.valor}
                checked={marcada}
                onChange={() => onChange(opcao.valor)}
                className="sr-only"
              />
              <span className="flex items-center gap-1.5 text-sm font-black text-[#5d2b0a]">
                <Icon icon={marcada ? 'fa6-solid:circle-check' : 'fa6-regular:circle'} className={marcada ? 'text-[#0f7a55]' : 'text-[#5d2b0a]/40'} aria-hidden="true" />
                {opcao.rotulo}
              </span>
              {opcao.descricao && <span className="mt-0.5 pl-5 text-[0.72rem] font-bold leading-snug text-[#6b3a1f]">{opcao.descricao}</span>}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

export default function TutorialAjustes({ tutorial }) {
  const { preferences, setPreference } = useGamePreferences();
  const a11y = useAccessibility();

  return (
    <div className="grid gap-2.5">
      <p className="m-0 text-sm font-black leading-snug text-[#5d2b0a]">
        Estas escolhas ficam salvas neste aparelho e valem para todos os jogos. Dá para mudar a qualquer hora no botão
        <span className="mx-1 inline-flex items-center gap-1 rounded-lg bg-white/80 px-1.5 py-0.5 text-xs"><Icon icon="fa6-solid:circle-question" aria-hidden="true" />Como jogar</span>
        durante a partida.
      </p>

      <GrupoOpcoes
        titulo="Tempo para responder"
        icone="fa6-solid:clock"
        descricao={tutorial.temTempo ? 'Este jogo tem cronômetro em cada pergunta.' : 'Vale para o Quiz e a Classificação rápida, que têm cronômetro.'}
        nome="tempo"
        valor={preferences.tempo}
        onChange={(valor) => setPreference('tempo', valor)}
        opcoes={Object.entries(TEMPO_OPCOES).map(([valor, opcao]) => ({ valor, rotulo: opcao.rotulo, descricao: opcao.descricao }))}
      />

      {tutorial.temModoLista && (
        <GrupoOpcoes
          titulo="Forma de ligar os conceitos"
          icone="fa6-solid:bezier-curve"
          descricao="Escolher numa lista é o mais fácil com leitor de tela, acionador ou tremor nas mãos."
          nome="flowModo"
          valor={preferences.flowModo}
          onChange={(valor) => setPreference('flowModo', valor)}
          opcoes={[
            { valor: 'tabuleiro', rotulo: 'Desenhar no tabuleiro', descricao: 'O quebra-cabeça completo.' },
            { valor: 'lista', rotulo: 'Escolher numa lista', descricao: 'O caminho é desenhado para você.' },
          ]}
        />
      )}

      <GrupoOpcoes
        titulo="Sons de acerto e erro"
        icone="fa6-solid:volume-high"
        descricao="Um reforço para quem não está olhando a tela. Tudo continua escrito, então quem não ouve não perde nada."
        nome="sons"
        valor={preferences.sons ? 'sim' : 'nao'}
        onChange={(valor) => {
          setPreference('sons', valor === 'sim');
          // Amostra para a pessoa saber como soa.
          if (valor === 'sim') { tocarSom('acerto', true); window.setTimeout(() => tocarSom('erro', true), 450); }
        }}
        opcoes={[{ valor: 'nao', rotulo: 'Desligados' }, { valor: 'sim', rotulo: 'Ligados' }]}
      />

      <GrupoOpcoes
        titulo="Mostrar este tutorial"
        icone="fa6-solid:graduation-cap"
        nome="tutorial"
        valor={preferences.tutorial}
        onChange={(valor) => setPreference('tutorial', valor)}
        opcoes={[
          { valor: 'sempre', rotulo: 'Em toda fase' },
          { valor: 'primeira-vez', rotulo: 'Só na primeira vez de cada jogo' },
        ]}
      />

      <div className="flex flex-wrap items-center gap-2 rounded-3xl border border-dashed border-[#5d2b0a]/25 px-3 py-2.5 text-xs font-bold leading-snug text-[#6b3a1f]">
        <Icon icon="fa6-solid:universal-access" className="text-base" aria-hidden="true" />
        <span className="flex-1">Tamanho da letra, cores, animações reduzidas e Libras ficam no painel de acessibilidade do site.</span>
        {a11y?.openDrawer && (
          <button
            type="button"
            onClick={a11y.openDrawer}
            className="min-h-10 rounded-xl bg-white px-3 text-xs font-black text-[#5d2b0a] shadow-sm hover:bg-[#fff7dc]"
          >
            Abrir o painel
          </button>
        )}
      </div>
    </div>
  );
}
