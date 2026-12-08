import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import mapaAreas from '@assets/images/balanco-na-pratica/mapa-areas.webp';
import { rotaDaArea, visualDaArea } from '../constants/areas.js';
import { formatCurrencyCompact } from '../utils/formatters.js';

// Nome e ícone acima da construção; a ponta encosta no ponto `pin`.
function Marcador({ area }) {
  const visual = visualDaArea(area.id);
  if (!visual.pin) return null;
  return (
    <Link
      to={rotaDaArea(area.id)}
      tabIndex={-1}
      className="group absolute flex -translate-x-1/2 -translate-y-full flex-col items-center no-underline hover:z-20 focus-visible:z-20"
      style={{ left: `${visual.pin.x}%`, top: `${visual.pin.y}%` }}
    >
      <span className="mb-0.5 w-max max-w-[6.5rem] rounded-lg bg-white/95 px-1.5 py-0.5 text-center text-[10px] font-black leading-[1.15] text-slate-900 shadow-sm ring-1 ring-black/5 sm:max-w-[7.5rem] sm:text-[11px]">
        {area.nome}
      </span>
      <span
        className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white text-white shadow-md transition-transform duration-200 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:scale-110 sm:h-9 sm:w-9"
        style={{ backgroundColor: visual.cor }}
      >
        <Icon icon={visual.icone} className="text-sm sm:text-base" aria-hidden="true" />
      </span>
      <span
        className="-mt-px h-0 w-0 border-x-[5px] border-t-[7px] border-x-transparent"
        style={{ borderTopColor: visual.cor }}
        aria-hidden="true"
      />
    </Link>
  );
}

function CartaoArea({ area }) {
  const visual = visualDaArea(area.id);
  return (
    <Link
      to={rotaDaArea(area.id)}
      className="group flex h-full items-center gap-2 rounded-xl bg-white/90 py-2 pl-2 pr-2 no-underline shadow-sm ring-1 ring-slate-900/5 transition-all hover:-translate-y-0.5 hover:shadow-md active:scale-[.99]"
      style={{ borderLeft: `4px solid ${visual.cor}` }}
    >
      <span
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white"
        style={{ backgroundColor: visual.cor }}
        aria-hidden="true"
      >
        <Icon icon={visual.icone} className="text-base" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-black leading-tight text-slate-900">{area.nome}</span>
        <span className="mt-0.5 block whitespace-nowrap text-xs font-bold leading-tight" style={{ color: visual.escuro }}>
          {formatCurrencyCompact(area.valorExecutado)}
        </span>
      </span>
    </Link>
  );
}

// Atalhos para os gráficos gerais, que ficam abaixo das áreas.
const GRAFICOS = [
  { id: 'secao-regioes', nome: 'Regiões', icone: 'fa6-solid:map-location-dot' },
  { id: 'secao-ods', nome: 'ODS', icone: 'fa6-solid:seedling' },
  { id: 'secao-funcoes', nome: 'Funções', icone: 'fa6-solid:chart-simple' },
  { id: 'secao-uos', nome: 'Órgãos', icone: 'fa6-solid:building-columns' },
];

function irPara(id) {
  const reduzir = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const alvo = document.getElementById(id);
  if (!alvo) return;
  alvo.scrollIntoView({ behavior: reduzir ? 'auto' : 'smooth', block: 'start' });
  alvo.setAttribute('tabindex', '-1');
  alvo.focus({ preventScroll: true });
}

function MaisGraficos() {
  // Enquanto o bloco de gráficos não aparece na tela, um botão fixo avisa que há mais abaixo.
  const ref = useRef(null);
  const [visto, setVisto] = useState(false);
  useEffect(() => {
    if (!ref.current || !('IntersectionObserver' in window)) return undefined;
    const observador = new IntersectionObserver(([entrada]) => {
      if (entrada.isIntersecting) { setVisto(true); observador.disconnect(); }
    }, { threshold: 0.2 });
    observador.observe(ref.current);
    return () => observador.disconnect();
  }, []);

  return (
    <>
    {!visto && (
      <button
        type="button"
        onClick={() => irPara('mais-graficos')}
        className="fixed bottom-4 left-1/2 z-30 inline-flex min-h-[44px] -translate-x-1/2 items-center gap-2 rounded-full bg-teal-700 px-4 text-sm font-black text-white shadow-xl ring-2 ring-white/80"
      >
        Gráficos do orçamento
        <Icon icon="fa6-solid:arrow-down" className="motion-safe:animate-bounce" aria-hidden="true" />
      </button>
    )}
    <nav id="mais-graficos" ref={ref} aria-labelledby="mais-graficos-titulo" className="relative mt-5 scroll-mt-4 rounded-2xl bg-white/90 p-4 text-slate-900 shadow-sm ring-1 ring-teal-900/10">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700" aria-hidden="true">
          <Icon icon="fa6-solid:chart-pie" className="text-lg" />
        </span>
        <div className="min-w-0">
          <h2 id="mais-graficos-titulo" className="m-0 text-base font-black leading-tight">O orçamento inteiro em gráficos</h2>
          <p className="m-0 mt-0.5 text-[13px] leading-snug text-slate-600">
            Mais abaixo: execução por região, ODS, funções e órgãos do Estado.
          </p>
        </div>
      </div>
      <ul className="m-0 mt-3 grid list-none grid-cols-4 gap-2 p-0">
        {GRAFICOS.map((g) => (
          <li key={g.id}>
            <a
              href={`#${g.id}`}
              onClick={(e) => { e.preventDefault(); irPara(g.id); }}
              className="flex min-h-[56px] flex-col items-center justify-center gap-1 rounded-xl bg-teal-50 px-1 text-center text-[11px] font-black text-teal-900 no-underline ring-1 ring-teal-900/10 transition-colors hover:bg-teal-100"
            >
              <Icon icon={g.icone} className="text-base" aria-hidden="true" />
              {g.nome}
            </a>
          </li>
        ))}
      </ul>
    </nav>
    </>
  );
}

export default function AreasExplorer({ areas }) {
  if (!areas?.length) return null;

  return (
    <section
      aria-labelledby="areas-titulo"
      className="relative mb-8 overflow-hidden rounded-[2rem] bg-gradient-to-b from-sky-100 via-emerald-50 to-amber-50 px-3 pb-5 pt-6 ring-1 ring-slate-900/5 sm:px-6"
    >
      <div className="pointer-events-none absolute -left-10 top-10 h-24 w-48 rounded-full bg-white/70 blur-2xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-6 top-32 h-20 w-40 rounded-full bg-white/60 blur-2xl" aria-hidden="true" />

      <div className="relative text-center">
        <p className="m-0 text-[11px] font-black uppercase tracking-[0.18em] text-teal-800">Trilha 3 · Balanço na Prática</p>
        <h1 id="areas-titulo" className="m-0 mt-1 text-2xl font-black leading-tight text-slate-900 sm:text-3xl">
          Onde o orçamento vira entrega
        </h1>
        <p className="mx-auto m-0 mt-2 max-w-md text-sm leading-6 text-slate-700">
          Toque em um lugar do mapa para ver quanto foi investido, as principais ações e o que chegou à
          população.
        </p>
      </div>

      <div className="relative mt-4 grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-center">
        <div className="relative mx-auto w-full max-w-[440px] px-2 pt-4">
          <img
            src={mapaAreas}
            alt="Ilustração de Minas Gerais com escola, hospital, centro social, delegacia, obras, parque solar, indústria e estádio."
            width="532"
            height="756"
            className="block h-auto w-full drop-shadow-[0_18px_24px_rgba(15,23,42,0.25)]"
          />
          {/* Os pinos repetem os cartões abaixo do mapa: ficam para toque e mouse; teclado e
              leitores de tela usam os cartões (uma parada por área, não duas). */}
          <div className="absolute inset-x-2 bottom-0 top-4" aria-hidden="true">
            {areas.map((area) => <Marcador key={area.id} area={area} />)}
          </div>
        </div>

        <ul className="m-0 grid list-none grid-cols-2 gap-2 p-0">
          {areas.map((area) => (
            <li key={area.id}><CartaoArea area={area} /></li>
          ))}
        </ul>
      </div>

      <MaisGraficos />
    </section>
  );
}
