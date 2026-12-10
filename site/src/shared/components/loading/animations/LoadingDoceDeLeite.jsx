import { useId } from 'react';

// Tacho de cobre com doce de leite; a colher de pau mexe em círculos,
// pingando um fio grosso de doce, e a superfície gira no mesmo sentido.
export default function LoadingDoceDeLeite() {
  const id = `doce${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  return (
    <div className="mg-doce-scene" aria-label="Animação de um tacho de cobre com doce de leite sendo mexido com colher de pau">
      <svg className="doce-svg" viewBox="0 0 210 184" aria-hidden="true">
        <defs>
          <linearGradient id={`${id}-cobre`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#8a4520" />
            <stop offset="0.32" stopColor="#e39a5a" />
            <stop offset="0.58" stopColor="#c8743a" />
            <stop offset="1" stopColor="#7a3c18" />
          </linearGradient>
          <linearGradient id={`${id}-dentro`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6e3415" />
            <stop offset="1" stopColor="#b8652e" />
          </linearGradient>
          <radialGradient id={`${id}-doce`} cx="0.42" cy="0.38" r="0.75">
            <stop offset="0" stopColor="#c98445" />
            <stop offset="0.6" stopColor="#a2602a" />
            <stop offset="1" stopColor="#7d4519" />
          </radialGradient>
          <linearGradient id={`${id}-madeira`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#d9a86b" />
            <stop offset="0.5" stopColor="#f0c992" />
            <stop offset="1" stopColor="#c08a4e" />
          </linearGradient>
          <clipPath id={`${id}-superficie`}>
            <ellipse cx="105" cy="95" rx="52" ry="11.5" />
          </clipPath>
        </defs>

        <ellipse cx="105" cy="146" rx="62" ry="7" fill="rgba(110, 60, 25, 0.16)" />

        {/* Alças */}
        <path d="M37 80 C23 78 21 96 37 96" fill="none" stroke="#7a3c18" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M173 80 C187 78 189 96 173 96" fill="none" stroke="#7a3c18" strokeWidth="4.5" strokeLinecap="round" />

        {/* Corpo do tacho */}
        <path d="M35 86 C38 118 70 140 105 140 C140 140 172 118 175 86 Z" fill={`url(#${id}-cobre)`} />
        <path d="M50 104 C60 120 76 129 92 132" stroke="rgba(255, 232, 200, 0.55)" strokeWidth="3" fill="none" strokeLinecap="round" />

        {/* Boca: parede de cobre por dentro e o doce cremoso */}
        <ellipse cx="105" cy="86" rx="68" ry="20" fill={`url(#${id}-dentro)`} />
        <ellipse cx="105" cy="95" rx="52" ry="11.5" fill={`url(#${id}-doce)`} />
        <g clipPath={`url(#${id}-superficie)`}>
          {/* Dobras do doce, achatadas em perspectiva, girando com a colher */}
          <g transform="translate(105 95) scale(1 0.22)">
            <g className="doce-dobras">
              <path className="clara" d="M-6 -4 C8 -14 24 -2 20 14 C14 34 -18 34 -28 14 C-40 -10 -16 -38 14 -38 C44 -38 60 -10 52 18" />
              <path className="escura" d="M-14 6 C-20 -10 -2 -24 16 -22 C34 -20 42 0 34 16 M-46 -6 C-40 -40 20 -54 46 -32" />
            </g>
          </g>
          <ellipse cx="84" cy="90" rx="14" ry="2.4" fill="rgba(255, 238, 214, 0.55)" />
          <ellipse cx="128" cy="99.5" rx="8" ry="1.3" fill="rgba(255, 238, 214, 0.3)" />
        </g>

        {/* Borda do tacho */}
        <ellipse cx="105" cy="86" rx="68" ry="20" fill="none" stroke="#c8743a" strokeWidth="5" />
        <path d="M46 78 Q70 68 105 67" stroke="rgba(255, 232, 200, 0.7)" strokeWidth="2" fill="none" strokeLinecap="round" />

        {/* Colher de pau mexendo em círculos, pingando doce */}
        <g className="doce-colher-x">
          <g className="doce-colher-y">
            {/* A concha fica mergulhada: só o cabo sai do doce */}
            <ellipse cx="106" cy="97.5" rx="7.5" ry="2.6" fill="#8f5122" />
            <path d="M103.5 95.4 L147.5 26.4 A3 3 0 0 1 152.5 29.6 L108.5 98.6 Z" fill={`url(#${id}-madeira)`} stroke="#9c6a36" strokeWidth="0.8" strokeLinejoin="round" />
            <path d="M107 95 L149.4 28.6" stroke="rgba(150, 100, 50, 0.3)" strokeWidth="0.7" />
            <path d="M105.2 93 L146.6 28" stroke="rgba(255, 245, 225, 0.55)" strokeWidth="1" strokeLinecap="round" />
            <path d="M99 97.5 A7 2.6 0 0 0 113 97.5 Q106 99.6 99 97.5 Z" fill="#a2602a" />
          </g>
        </g>
      </svg>
    </div>
  );
}
