import { Icon } from '@iconify/react';
import { EQUIPE } from '../../../shared/constants/creditos.js';

const CARD = 'team-card relative rounded-3xl border-[3px] border-[#8b6914] bg-[linear-gradient(135deg,rgba(255,255,255,.94),rgba(253,246,227,.92))] p-4 shadow-md';
const TITULO = 'relative z-[1] flex items-center gap-2 font-display text-xl font-black text-[#3d1a00]';
const PESSOA = 'rounded-2xl border-2 border-[rgba(139,94,60,.14)] bg-white/90 px-3 py-2.5 text-xs font-black text-[#4b2a12] shadow-sm';
const REVISOR = 'rounded-xl border-2 border-[rgba(139,94,60,.14)] bg-white/90 px-3 py-2 text-xs font-black text-[#4b2a12]';

function BlocoRevisao({ titulo, nomes }) {
  return (
    <div className="review-block rounded-2xl border-2 border-[rgba(139,94,60,.16)] bg-white/80 p-3.5">
      <h4 className="m-0 font-display text-sm font-bold text-[#2d6a4f]">{titulo}</h4>
      <ul className="person-grid mt-2 grid grid-cols-1 gap-2 list-none p-0">
        {nomes.map((nome) => (
          <li key={nome} className={REVISOR}>
            {nome}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function TeamSection() {
  return (
    <section
      aria-labelledby="equipe-title"
      className="team-section relative mt-6 overflow-hidden rounded-[28px] border-[3px] border-[#8b6914] bg-[linear-gradient(135deg,rgba(253,246,227,.98),rgba(245,230,192,.96)_55%,rgba(237,217,163,.96))] p-4 md:p-6 shadow-[0_14px_38px_rgba(28,44,30,.22),inset_0_1px_0_rgba(255,255,255,.85)]"
    >
      <div className="section-header relative z-[1] mb-4 text-left">
        <p className="page-eyebrow mb-1 text-xs font-black uppercase tracking-widest text-[#9b6b2a]">
          Equipe
        </p>
        <h2
          className="relative z-[1] my-1 font-display text-2xl md:text-3xl font-black text-[#3d1a00]"
          id="equipe-title"
        >
          Créditos do projeto
        </h2>
      </div>
      <div className="team-grid relative z-[1] grid grid-cols-1 md:grid-cols-2 gap-4">
        <article className={CARD}>
          <h3 className={TITULO}>
            <Icon aria-hidden="true" icon="fa6-solid:pen-ruler" />
            Elaboração
          </h3>
          <ul className="role-list relative z-[1] mt-3 grid gap-2 list-none p-0">
            {EQUIPE.elaboracao.map(({ nome, papel }) => (
              <li key={nome} className="rounded-2xl border-2 border-[rgba(139,94,60,.14)] bg-white/90 p-3 font-black text-[#4b2a12]">
                <strong className="block text-[#3d1a00]">{nome}</strong>
                <span className="mt-0.5 block text-xs text-[#8b5e3c]">{papel}</span>
              </li>
            ))}
          </ul>
        </article>
        <article className={CARD}>
          <h3 className={TITULO}>
            <Icon aria-hidden="true" icon="fa6-solid:users-gear" />
            Equipe Técnica
          </h3>
          <ul className="person-grid relative z-[1] mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 list-none p-0">
            {EQUIPE.equipeTecnica.map((nome) => (
              <li key={nome} className={PESSOA}>
                {nome}
              </li>
            ))}
          </ul>
        </article>
        <article className={`${CARD} col-span-1 md:col-span-2`}>
          <h3 className={TITULO}>
            <Icon aria-hidden="true" icon="fa6-solid:circle-check" />
            Revisões
          </h3>
          <div className="review-split relative z-[1] mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
            <BlocoRevisao titulo="Revisão Técnica" nomes={EQUIPE.revisaoTecnica} />
            <BlocoRevisao titulo="Revisão Final" nomes={EQUIPE.revisaoFinal} />
          </div>
        </article>
      </div>
    </section>
  );
}
