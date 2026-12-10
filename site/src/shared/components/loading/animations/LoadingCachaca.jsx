import { useId } from 'react';

// Garrafa de cachaça e copo americano servido, com uma touceira de cana atrás.
// Só as folhas da cana balançam, cada uma em torno do ponto onde nasce.
const GARRAFA = 'M80.5 76 H87.5 V94 C87.5 101 98 104 98 114 V155 Q98 160 93 160 H75 Q70 160 70 155 V114 C70 104 80.5 101 80.5 94 Z';
const COPO = 'M105 124 L107.2 158 Q107.4 160 109.4 160 H126.6 Q128.6 160 128.8 158 L131 124 Z';

// Colmos do fundo para a frente: os de trás mais escuros, dão profundidade.
const COLMOS = [
  { x: 148, topo: 100, cor: '#87a63c' },
  { x: 104, topo: 74, cor: '#87a63c' },
  { x: 128, topo: 92, cor: '#93b145' },
  { x: 136, topo: 82, cor: '#9bb84a' },
  { x: 117, topo: 58, cor: '#a3c052' },
];

const FOLHAS = [
  // colmo 148
  { d: 'M148 102 Q162 86 186 84 Q164 92 149 110 Z', o: '148px 106px', t: '-0.3s', fundo: true },
  { d: 'M148 102 Q141 86 126 80 Q140 92 147 110 Z', o: '148px 106px', t: '-1.2s', fundo: true },
  // colmo 104
  { d: 'M104 76 Q90 58 66 58 Q89 64 104 84 Z', o: '104px 80px', t: '-2s', fundo: true },
  { d: 'M104 76 Q111 56 104 34 Q108 58 102 82 Z', o: '103px 80px', t: '-0.7s', fundo: true },
  // colmo 128
  { d: 'M128 94 Q140 76 162 72 Q143 82 129 102 Z', o: '128px 98px', t: '-1.6s', fundo: true },
  // colmo 136
  { d: 'M136 84 Q148 64 170 58 Q151 72 137 92 Z', o: '136px 88px', t: '-0.5s' },
  { d: 'M136 84 Q127 68 110 64 Q126 74 135 92 Z', o: '136px 88px', t: '-1.4s' },
  // colmo 117, o mais alto
  { d: 'M117 60 Q101 40 76 38 Q100 46 117 68 Z', o: '117px 64px', t: '0s' },
  { d: 'M117 60 Q129 34 154 28 Q132 44 118 68 Z', o: '117px 64px', t: '-0.9s' },
  { d: 'M117 60 Q122 36 113 12 Q119 38 115 64 Z', o: '116px 62px', t: '-1.8s' },
];

function Colmo({ x, topo, cor }) {
  const nos = [];
  for (let y = 146; y > topo + 8; y -= 16) nos.push(y);
  return (
    <g>
      <path d={`M${x} 160 V${topo}`} stroke={cor} strokeWidth="5" strokeLinecap="round" />
      <path d={`M${x + 1.2} 158 V${topo + 2}`} stroke="rgba(255, 255, 255, 0.3)" strokeWidth="1.2" />
      {nos.map((y) => <path key={y} d={`M${x - 2.8} ${y} H${x + 2.8}`} stroke="#6d8a2a" strokeWidth="1.6" strokeLinecap="round" />)}
    </g>
  );
}

export default function LoadingCachaca() {
  const id = `cachaca${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  return (
    <div className="mg-cachaca-scene" aria-label="Garrafa de cachaça e copo americano servido, com pés de cana balançando ao fundo">
      <svg className="cachaca-svg" viewBox="0 0 210 184" aria-hidden="true">
        <defs>
          <linearGradient id={`${id}-garrafa`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#c9801c" />
            <stop offset="0.4" stopColor="#efb546" />
            <stop offset="1" stopColor="#b8701a" />
          </linearGradient>
          <linearGradient id={`${id}-dose`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#d8901f" />
            <stop offset="0.45" stopColor="#f2c048" />
            <stop offset="1" stopColor="#cf861c" />
          </linearGradient>
          <linearGradient id={`${id}-vidro`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="rgba(255, 255, 255, 0.4)" />
            <stop offset="0.5" stopColor="rgba(255, 255, 255, 0)" />
            <stop offset="1" stopColor="rgba(255, 255, 255, 0.25)" />
          </linearGradient>
          <clipPath id={`${id}-copo`}>
            <path d={COPO} />
          </clipPath>
        </defs>

        {/* Sombra única que assenta o conjunto */}
        <ellipse cx="110" cy="161" rx="62" ry="5" fill="rgba(110, 70, 30, 0.18)" />

        {/* Touceira de cana ao fundo */}
        {COLMOS.map((colmo) => <Colmo key={colmo.x} {...colmo} />)}
        {FOLHAS.map(({ d, o, t, fundo }) => (
          <path key={d} className={`cachaca-folha${fundo ? ' fundo' : ''}`} d={d} style={{ transformOrigin: o, animationDelay: t }} />
        ))}

        {/* Copo americano com um dedo de cachaça; fundo leitoso para a cana não aparecer através do vidro */}
        <path d={COPO} fill="#f7efe2" opacity="0.85" />
        <g clipPath={`url(#${id}-copo)`}>
          <rect x="103" y="143" width="30" height="18" fill={`url(#${id}-dose)`} />
          <ellipse cx="118" cy="143" rx="12" ry="1.6" fill="#fbe08f" />
          {/* Facetas: faixas claras e escuras alternadas */}
          <path d="M106.6 134 H110.8 L111.2 155 H107.6 Z M115 134 H119.2 L119.1 155 H115.4 Z M123.4 134 H127.6 L126.6 155 H123 Z" fill="rgba(255, 255, 255, 0.16)" />
          <path d="M110.8 134 H115 L115.4 155 H111.2 Z M119.2 134 H123.4 L123 155 H119.1 Z" fill="rgba(120, 95, 70, 0.08)" />
          <rect x="103" y="155" width="30" height="6" fill="rgba(230, 220, 205, 0.55)" />
        </g>
        <path d={COPO} fill={`url(#${id}-vidro)`} stroke="#9c8e80" strokeWidth="1.2" strokeLinejoin="round" />
        <ellipse cx="118" cy="124" rx="13" ry="2" fill="rgba(255, 255, 255, 0.45)" stroke="#9c8e80" strokeWidth="1.1" />
        <path d="M106.2 134 H129.8 M107.6 155 Q118 156.6 128.4 155" stroke="#b3a598" strokeWidth="0.9" fill="none" />
        <path d="M110.8 134 L111.2 155 M115 134 L115.4 155 M119.2 134 L119.1 155 M123.4 134 L123 155" stroke="rgba(156, 142, 128, 0.45)" strokeWidth="0.7" />
        <path d="M107.6 127.5 L108.6 152" stroke="rgba(255, 255, 255, 0.95)" strokeWidth="1.6" strokeLinecap="round" />

        {/* Garrafa de cachaça */}
        <g style={{ filter: 'drop-shadow(0 4px 3px rgba(84, 53, 26, 0.15))' }}>
          <path d={GARRAFA} fill={`url(#${id}-garrafa)`} stroke="#7a4a1c" strokeWidth="1.3" strokeLinejoin="round" />
          <rect x="79.5" y="71" width="9" height="6" rx="1.4" fill="#b88a5a" stroke="#7a4a1c" strokeWidth="0.8" />
          <rect x="80.5" y="86" width="7" height="5" fill="#2f6b3a" />
          <rect x="72.5" y="122" width="23" height="26" rx="2" fill="#fbf1da" stroke="#7a4a1c" strokeWidth="0.8" />
          <rect x="72.5" y="126" width="23" height="3" fill="#2f6b3a" />
          <path d="M77 135 H91 M79 139 H89 M80.5 143 H87.5" stroke="#7a4a1c" strokeWidth="1" strokeLinecap="round" />
          <path d="M74.5 116 V151" stroke="rgba(255, 245, 220, 0.75)" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M82.5 79 V92" stroke="rgba(255, 245, 220, 0.6)" strokeWidth="1.4" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}
