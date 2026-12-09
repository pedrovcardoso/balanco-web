import { useId } from 'react';

// Igreja São Francisco de Assis (Pampulha, Niemeyer), vista da lagoa.
// As abóbadas são parábolas de verdade: Q com controle em y = 2·topo − base.
const BASE = 124;
const arco = (x1, x2, topo) => `Q${(x1 + x2) / 2} ${2 * topo - BASE} ${x2} ${BASE}`;

const ABOBADAS_MENORES = [
  [112, 134],
  [134, 156],
  [156, 178],
  [178, 200],
];

function Igreja({ id }) {
  return (
    <g>
      {/* Campanário: trapézio invertido com brises */}
      <g className={`pampulha-peca pampulha-torre`}>
        <path className="pampulha-torre-corpo" d="M22 124 L30 124 L37 52 L15 56 Z" />
        <g clipPath={`url(#${id}-torre)`} className="pampulha-brises">
          {Array.from({ length: 9 }, (_, i) => (
            <path key={i} d={`M10 ${62 + i * 7} H42`} />
          ))}
        </g>
      </g>

      {/* Cruz no alto do campanário */}
      <path className={`pampulha-peca pampulha-cruz`} d="M26 54 V36 M21 41 H31" />

      {/* Marquise inclinada ligando a torre à nave */}
      <path className={`pampulha-peca pampulha-marquise`} d="M33 87 L62 95 L62 100 L33 92 Z" />

      {/* Abóbadas menores com o painel de azulejos */}
      {ABOBADAS_MENORES.map(([x1, x2], i) => (
        <g key={x1} className={`pampulha-peca pampulha-abobada a${i + 1}`}>
          <path className="pampulha-concreto" d={`M${x1} ${BASE} ${arco(x1, x2, 99)} Z`} />
          <path className="pampulha-azulejo" fill={`url(#${id}-azulejo)`} d={`M${x1 + 3} ${BASE} ${arco(x1 + 3, x2 - 3, 105)} Z`} />
        </g>
      ))}

      {/* Nave: a grande abóbada parabólica */}
      <g className={`pampulha-peca pampulha-nave`}>
        <path className="pampulha-concreto" d={`M56 ${BASE} ${arco(56, 118, 46)} Z`} />
        <path className="pampulha-vidro" d={`M63 ${BASE} ${arco(63, 111, 56)} Z`} />
        <path className="pampulha-caixilho" d="M73 124 V78 M87 124 V58 M101 124 V78 M65 104 H109 M69 84 H105" />
      </g>
    </g>
  );
}

export default function LoadingPampulha() {
  const id = `pmp${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  return (
    <div className="mg-pampulha-scene" aria-label="Animação da Igrejinha da Pampulha sendo construída à beira da lagoa">
      <svg className="pampulha-svg" viewBox="0 0 210 184" aria-hidden="true">
        <defs>
          <linearGradient id={`${id}-ceu`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9fd0e6" />
            <stop offset="1" stopColor="#eaf5f0" />
          </linearGradient>
          <linearGradient id={`${id}-agua`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6fb6c4" />
            <stop offset="1" stopColor="#2b7389" />
          </linearGradient>
          <linearGradient id={`${id}-desbota`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          {/* Azulejos azul e branco, à moda do painel de Portinari */}
          <pattern id={`${id}-azulejo`} width="6" height="6" patternUnits="userSpaceOnUse">
            <rect width="6" height="6" fill="#f4f8fc" />
            <path d="M0 0 H3 V3 H0 Z M3 3 H6 V6 H3 Z" fill="#2f5fa7" />
            <circle cx="4.5" cy="1.5" r="0.8" fill="#8fb3e0" />
            <circle cx="1.5" cy="4.5" r="0.8" fill="#8fb3e0" />
          </pattern>
          <clipPath id={`${id}-torre`}>
            <path d="M22 124 L30 124 L37 52 L15 56 Z" />
          </clipPath>
          <clipPath id={`${id}-lagoa`}>
            <rect x="0" y="127" width="210" height="57" />
          </clipPath>
          <mask id={`${id}-mascara`}>
            <rect x="0" y="127" width="210" height="57" fill={`url(#${id}-desbota)`} />
          </mask>
        </defs>

        {/* Céu, sol e nuvem */}
        <rect width="210" height="128" fill={`url(#${id}-ceu)`} />
        <circle className="pampulha-sol" cx="176" cy="30" r="13" />
        <g className="pampulha-nuvem">
          <ellipse cx="40" cy="26" rx="17" ry="5.5" />
          <ellipse cx="50" cy="22" rx="10" ry="6" />
        </g>

        {/* Serra do Curral ao fundo e a margem gramada */}
        <path className="pampulha-serra" d="M0 112 C22 100 40 104 62 98 C84 92 104 101 128 96 C152 91 176 99 210 94 V128 H0 Z" />
        <path className="pampulha-margem" d="M0 121 C40 118 90 120 130 119 C165 118 190 120 210 119 V128 H0 Z" />

        <Igreja id={id} />

        {/* Lagoa com o reflexo da igreja */}
        <rect y="127" width="210" height="57" fill={`url(#${id}-agua)`} />
        <g clipPath={`url(#${id}-lagoa)`}>
          <g className="pampulha-reflexo" mask={`url(#${id}-mascara)`}>
            <g transform="translate(0 254) scale(1 -1)">
              <Igreja id={id} />
            </g>
          </g>
        </g>
        <g className="pampulha-ondas">
          <path className="o1" d="M18 140 H52 M120 136 H150" />
          <path className="o2" d="M70 152 H108 M150 160 H188" />
          <path className="o3" d="M28 170 H60 M96 176 H128" />
        </g>
      </svg>
    </div>
  );
}
