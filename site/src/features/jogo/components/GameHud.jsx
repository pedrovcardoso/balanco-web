import React from 'react';
import { Icon } from '@iconify/react';

function Indicador({ valor, rotulo, destaque = false }) {
  return (
    <div className="soft flex min-w-0 flex-col items-center justify-center rounded-[18px] border border-white/60 bg-[#fdf6e3]/80 px-2 py-1.5 text-center backdrop-blur-md">
      <dt className="order-2 text-[0.68rem] font-black uppercase leading-tight tracking-wide text-[#6b3a1f]">{rotulo}</dt>
      <dd className={`order-1 m-0 font-display text-lg font-bold leading-none ${destaque ? 'text-[#9e1f28]' : 'text-[#5d2b0a]'}`}>{valor}</dd>
    </div>
  );
}

export function GameHud({ title, subtitle, icon, hudState, tituloRef, onOpenHelp, onOpenExit }) {
  const { score = 0, attempts = 0, itemsCount = 0, hudLabels = {} } = hudState || {};

  return (
    <header className="topbar mb-1 grid gap-1.5 sm:mb-2 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
      <div className="brand soft flex min-w-0 items-center gap-2 rounded-3xl border border-white/60 bg-[#fdf6e3]/80 px-3 py-1.5 backdrop-blur-md">
        <div className="grid size-[38px] shrink-0 place-items-center rounded-[14px] border-2 border-[#f5a800] bg-gradient-to-br from-[#9e1f28] to-[#6f1620] text-lg text-white" aria-hidden="true">
          <Icon icon={icon || 'fa6-solid:gamepad'} />
        </div>
        <div className="min-w-0 flex-1">
          {/* Recebe o foco quando a partida começa, para o leitor de tela anunciar o jogo. */}
          <h1
            ref={tituloRef}
            tabIndex={-1}
            className="m-0 truncate font-display text-[clamp(1rem,3.2vw,1.4rem)] font-bold leading-tight text-[#5d2b0a] focus:outline-none"
          >
            {title || 'Jogo'}
          </h1>
          {subtitle && (
            <p className="m-0 mt-0.5 truncate text-xs font-black leading-tight text-[#6b3a1f] max-[560px]:hidden">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-1.5 sm:flex">
        <dl className="m-0 grid flex-1 grid-cols-3 gap-1.5 md:flex-none md:grid-cols-[repeat(3,minmax(4.5rem,auto))]" aria-label="Placar da partida">
          <Indicador valor={score} rotulo={hudLabels.score || 'nota'} />
          <Indicador valor={attempts} rotulo={hudLabels.attempts || 'tentativas'} />
          <Indicador valor={itemsCount} rotulo={hudLabels.itemsCount || 'itens'} destaque />
        </dl>

        <div className="grid grid-cols-2 gap-1.5 sm:flex">
          <button
            onClick={onOpenHelp}
            type="button"
            className="inline-flex min-h-[2.75rem] items-center justify-center gap-1.5 rounded-[16px] border border-[#5d2b0a]/15 bg-white/60 px-2.5 text-xs font-black text-[#6b3a1f] transition hover:bg-white sm:min-h-[3.25rem]"
          >
            <Icon icon="fa6-solid:circle-question" className="text-base" aria-hidden="true" />
            <span>Como jogar</span>
          </button>
          <button
            onClick={onOpenExit}
            type="button"
            className="inline-flex min-h-[2.75rem] items-center justify-center gap-1.5 rounded-[16px] border border-[#5d2b0a]/15 bg-white/60 px-2.5 text-xs font-black text-[#6b3a1f] transition hover:bg-white sm:min-h-[3.25rem]"
          >
            <Icon icon="fa6-solid:arrow-right-from-bracket" className="text-base" aria-hidden="true" />
            <span>Sair</span>
          </button>
        </div>
      </div>
    </header>
  );
}
