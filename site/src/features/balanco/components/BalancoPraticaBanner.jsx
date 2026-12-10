import React from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { ROUTES } from '../../../shared/constants/routes.js';

export default function BalancoPraticaBanner({
  title = 'Veja esses números na prática em Minas Gerais!',
  description = 'Descubra como os recursos públicos chegam ao seu município por meio de mapas interativos, notícias do ano e dados do SIGPLAN.',
  buttonText = 'Explorar O Balanço na Prática',
}) {
  return (
    <aside
      className="nao-imprimir my-7 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#eef9f6] via-[#e2f3ee] to-[#d4ece5] border-2 border-[#158066]/35 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs"
      aria-label="Ponte para a Trilha 3: O Balanço na Prática"
    >
      <div className="flex items-start gap-3.5 text-left w-full sm:w-auto">
        <div className="size-11 rounded-xl bg-[#0f6b55] text-white grid place-items-center shrink-0 text-xl shadow-xs mt-0.5">
          <Icon icon="solar:chart-2-bold-duotone" />
        </div>
        <div className="flex-1">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-[#0b4d3d] bg-[#c3e6dc] px-2.5 py-0.5 rounded-md mb-1">
            <Icon icon="fa6-solid:map-location-dot" />
            Trilha 3 · Entrega Real do Estado
          </span>
          <h4 className="text-sm sm:text-base font-black text-[#07362a] m-0 leading-tight">
            {title}
          </h4>
          <p className="text-xs text-[#0f5443] font-bold mt-1 mb-0 leading-snug max-w-xl">
            {description}
          </p>
        </div>
      </div>
      <Link
        to={ROUTES.DADOS}
        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0f6b55] hover:bg-[#0b5342] active:scale-95 text-white text-xs font-black no-underline shadow-md transition-all shrink-0 w-full sm:w-auto cursor-pointer"
      >
        <Icon icon="solar:eye-bold-duotone" className="text-sm" />
        <span>{buttonText}</span>
      </Link>
    </aside>
  );
}
