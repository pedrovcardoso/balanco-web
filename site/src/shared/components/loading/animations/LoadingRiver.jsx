import { useId } from 'react';
import carrancaImg from '@assets/images/loading/carranca.webp?inline';
import canoaImg from '@assets/images/loading/canoa.webp?inline';

// Onda que se repete sem emenda: começa um período antes da borda esquerda,
// e a animação a desliza exatamente um período para a direita, sem "pulo".
function onda(y, amplitude, periodo) {
  const meio = periodo / 2;
  const repeticoes = Math.ceil(210 / periodo) + 1;
  let d = `M${-periodo} ${y} q${meio / 2} ${-amplitude} ${meio} 0`;
  for (let i = 0; i < repeticoes * 2 - 1; i += 1) d += ` t${meio} 0`;
  return `${d} V184 H${-periodo} Z`;
}

function Camada({ className, y, amplitude, periodo, cor }) {
  return (
    <svg className={`rio-camada ${className}`} viewBox="0 0 210 184" aria-hidden="true">
      <path className="rio-onda" d={onda(y, amplitude, periodo)} fill={cor} style={{ '--periodo': `${periodo}px` }} />
    </svg>
  );
}

// Buriti, a palmeira das veredas do São Francisco.
function Buriti({ x, altura, escala = 1 }) {
  const topo = 112 - altura;
  return (
    <g transform={`translate(${x} 0)`}>
      <path d={`M0 112 Q1.5 ${topo + altura / 2} 0.5 ${topo}`} stroke="#5d6b3a" strokeWidth={1.6 * escala} fill="none" />
      <g transform={`translate(0.5 ${topo}) scale(${escala})`} fill="#4f7c3f">
        <path d="M0 0 Q-9 -3 -14 3 Q-7 -1 0 0" />
        <path d="M0 0 Q9 -3 14 3 Q7 -1 0 0" />
        <path d="M0 0 Q-6 -8 -12 -6 Q-5 -4 0 0" />
        <path d="M0 0 Q6 -8 12 -6 Q5 -4 0 0" />
        <path d="M0 0 Q-1 -9 2 -12 Q1 -6 0 0" />
      </g>
    </g>
  );
}

export default function LoadingRiver() {
  const id = `rio${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  return (
    <div className="mg-river-scene" aria-label="Animação de uma canoa navegando no Rio São Francisco, vigiada por uma carranca">
      {/* Fundo: céu, sol, pássaros, margem com buritis e o rio */}
      <svg className="rio-fundo" viewBox="0 0 210 184" aria-hidden="true">
        <defs>
          <linearGradient id={`${id}-ceu`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f6c978" />
            <stop offset="1" stopColor="#fbe8bf" />
          </linearGradient>
          <linearGradient id={`${id}-agua`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8fcfc4" />
            <stop offset="1" stopColor="#2f8c98" />
          </linearGradient>
        </defs>
        <rect width="210" height="114" fill={`url(#${id}-ceu)`} />
        <circle className="rio-sol" cx="160" cy="44" r="16" />
        <g className="rio-passaros">
          <path className="rio-passaro" d="M0 0 q4 -4 8 0 q4 -4 8 0" />
          <path className="rio-passaro p2" d="M14 8 q3 -3 6 0 q3 -3 6 0" />
        </g>
        <path d="M0 104 C30 96 60 102 92 97 C128 92 160 100 210 95 V114 H0 Z" fill="#c7b77a" opacity="0.55" />
        <path d="M0 110 C40 106 80 109 120 107 C160 105 190 108 210 106 V114 H0 Z" fill="#7ea153" />
        <Buriti x={118} altura={20} />
        <Buriti x={132} altura={26} escala={1.15} />
        <Buriti x={190} altura={17} escala={0.85} />
        <rect y="113" width="210" height="71" fill={`url(#${id}-agua)`} />
        {/* Reflexo do sol tremulando na água */}
        <g className="rio-brilhos">
          <path className="b1" d="M150 122 H170" />
          <path className="b2" d="M146 130 H160 M166 130 H176" />
          <path className="b3" d="M152 139 H172" />
        </g>
      </svg>

      <Camada className="c1" y={120} amplitude={2.2} periodo={42} cor="#a8dccf" />

      {/* Canoa: atravessa a cena (fora) e balança nas ondas (dentro) */}
      <div className="rio-canoa-trajeto">
        <div className="rio-canoa-balanco">
          <span className="rio-rastro r1" />
          <span className="rio-rastro r2" />
          <img className="rio-canoa" src={canoaImg} alt="" loading="eager" />
        </div>
      </div>

      <Camada className="c2" y={144} amplitude={3} periodo={56} cor="#3a9aa4" />

      {/* Carranca, a guardiã do Velho Chico */}
      <div className="rio-carranca">
        <img src={carrancaImg} alt="" loading="eager" />
      </div>

      <Camada className="c3" y={160} amplitude={3.6} periodo={70} cor="#1d6a80" />
    </div>
  );
}
