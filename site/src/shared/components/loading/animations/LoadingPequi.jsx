import { useId } from 'react';

// Pequizeiro bruto do cerrado ao fundo e dois pequis grandes em primeiro
// plano: a tampa de um deles levanta e mostra os quatro caroços.

// Galho afinando da base até a ponta, a partir de uma linha de pontos.
function galho(pontos, larguraBase, larguraPonta) {
  const esquerda = [];
  const direita = [];
  pontos.forEach(([x, y], i) => {
    const [ax, ay] = pontos[Math.max(0, i - 1)];
    const [bx, by] = pontos[Math.min(pontos.length - 1, i + 1)];
    const comprimento = Math.hypot(bx - ax, by - ay) || 1;
    const nx = -(by - ay) / comprimento;
    const ny = (bx - ax) / comprimento;
    const meia = (larguraBase + ((larguraPonta - larguraBase) * i) / (pontos.length - 1)) / 2;
    esquerda.push([x + nx * meia, y + ny * meia]);
    direita.push([x - nx * meia, y - ny * meia]);
  });
  const contorno = [...esquerda, ...direita.reverse()];
  return `M${contorno.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L')} Z`;
}

const GALHOS = [
  { p: [[52, 168], [55, 152], [50, 138], [56, 122], [53, 108], [60, 94]], b: 17, t: 9 },
  { p: [[54, 114], [44, 106], [32, 102], [22, 94], [10, 90]], b: 7, t: 2 },
  { p: [[55, 102], [46, 88], [43, 72], [33, 60], [26, 46]], b: 6.5, t: 2 },
  { p: [[60, 96], [65, 80], [59, 64], [65, 48], [72, 32]], b: 6.5, t: 2 },
  { p: [[61, 98], [74, 92], [88, 84], [100, 82], [114, 72], [128, 64]], b: 6, t: 2 },
  { p: [[57, 110], [74, 108], [92, 102], [106, 104], [122, 94], [140, 88]], b: 6, t: 2 },
  { p: [[88, 84], [92, 70], [100, 58]], b: 3, t: 1.4 },
  { p: [[33, 60], [22, 62], [14, 70]], b: 3, t: 1.4 },
];

// Tufos de folhinhas: cada tufo é um punhado de folhas pequenas giradas.
const TUFOS = [
  [10, 86], [18, 66], [26, 44], [40, 56], [44, 80], [56, 40], [70, 28],
  [86, 46], [100, 36], [102, 56], [116, 62], [120, 44], [132, 58], [142, 82],
  [58, 56], [80, 64], [30, 80], [112, 50], [88, 28], [128, 72],
];
const VERDES = ['#5d8a30', '#74a03c', '#8db24e'];

function folhasDoTufo(cx, cy, semente) {
  let s = semente;
  const sorteio = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  return Array.from({ length: 18 }, (_, i) => {
    const angulo = sorteio() * Math.PI * 2;
    const raio = 4 + sorteio() * 14;
    return {
      x: cx + Math.cos(angulo) * raio,
      y: cy + Math.sin(angulo) * raio * 0.75,
      giro: Math.round(sorteio() * 180),
      cor: VERDES[i % 3],
    };
  });
}

const FOLHAS = TUFOS.flatMap(([cx, cy], k) => folhasDoTufo(cx, cy, k * 97 + 13));
const FLORES = [[26, 48], [70, 30], [100, 38], [132, 60], [18, 68], [116, 46]];

export default function LoadingPequi() {
  const id = `pequi${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  return (
    <div className="mg-pequi-scene" aria-label="Animação de um pequizeiro e de um pequi se abrindo para cima e mostrando os quatro caroços amarelos">
      <svg className="pequi-svg" viewBox="0 0 210 184" aria-hidden="true">
        <defs>
          <linearGradient id={`${id}-tronco`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#4a3424" />
            <stop offset="0.45" stopColor="#7a5a3e" />
            <stop offset="1" stopColor="#4a3424" />
          </linearGradient>
          <radialGradient id={`${id}-casca`} cx="0.35" cy="0.3" r="0.85">
            <stop offset="0" stopColor="#8fb04a" />
            <stop offset="0.6" stopColor="#5f8a2c" />
            <stop offset="1" stopColor="#3d6418" />
          </radialGradient>
          <radialGradient id={`${id}-caroco`} cx="0.38" cy="0.3" r="0.75">
            <stop offset="0" stopColor="#ffd45e" />
            <stop offset="0.6" stopColor="#f2ab22" />
            <stop offset="1" stopColor="#d98a12" />
          </radialGradient>
        </defs>

        {/* Chão de capim seco */}
        <ellipse cx="105" cy="168" rx="104" ry="10" fill="#e2cf9c" />
        <path className="pequi-capim" d="M20 168 l2 -7 l2 7 M34 169 l-1 -6 l3 6 M78 168 l2 -6 l2 6 M196 168 l2 -6 l2 6" />

        {/* Pequizeiro ao fundo: galhos que afinam, retorcidos */}
        <g fill={`url(#${id}-tronco)`}>
          {GALHOS.map(({ p, b, t }) => <path key={`${p[0]}-${p[1]}`} d={galho(p, b, t)} />)}
          <path d="M42 168 Q48 160 50 152 L58 152 Q62 162 70 168 Z" />
        </g>
        <path d="M52 164 C51 150 55 140 52 126 M57 160 C59 148 55 136 58 122" stroke="#3a2818" strokeWidth="1" fill="none" opacity="0.55" />

        {/* Copa: tufos de folhinhas e algumas flores */}
        <g className="pequi-copa">
          {/* Massa de folhagem por baixo de cada tufo */}
          {TUFOS.map(([cx, cy]) => <ellipse key={`m${cx}-${cy}`} cx={cx} cy={cy} rx="12" ry="9" fill="#46702a" />)}
          {/* Folhas em formato de amêndoa por cima */}
          {FOLHAS.map(({ x, y, giro, cor }, i) => (
            <path key={i} d="M-5.5 0 Q0 -3.4 5.5 0 Q0 3.4 -5.5 0 Z" fill={cor} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${giro})`} />
          ))}
          {FLORES.map(([cx, cy]) => (
            <g key={`f${cx}-${cy}`}>
              <circle cx={cx} cy={cy} r="2.6" fill="#fffaf0" />
              <circle cx={cx} cy={cy} r="1" fill="#f2c94e" />
            </g>
          ))}
        </g>

        {/* Pequis grandes, em primeiro plano */}
        <g transform="translate(64 43) scale(0.8)">
          <ellipse cx="112" cy="156" rx="70" ry="6" fill="rgba(70, 60, 20, 0.22)" />

          {/* Pequi inteiro */}
          <circle cx="72" cy="118" r="36" fill={`url(#${id}-casca)`} />
          <path d="M72 82 C70 76 72 70 76 66" stroke="#6b4a2b" strokeWidth="3.4" fill="none" strokeLinecap="round" />
          <ellipse cx="72" cy="83" rx="5" ry="2" fill="#4a6b1e" />
          <path d="M50 104 Q56 94 66 90" stroke="rgba(255, 255, 255, 0.3)" strokeWidth="3" fill="none" strokeLinecap="round" />

          {/* Pequi em destaque: base com o corte e os caroços */}
          <path d="M110.3 116 A30 30 0 0 0 169.7 116 Z" fill={`url(#${id}-casca)`} />
          <ellipse cx="140" cy="116" rx="29.7" ry="13" fill="#4e7a24" />
          <ellipse cx="140" cy="116.5" rx="26" ry="11" fill="#ead690" />
          <circle cx="132" cy="109.5" r="7.4" fill={`url(#${id}-caroco)`} />
          <circle cx="148" cy="109.5" r="7.4" fill={`url(#${id}-caroco)`} />
          <circle cx="131" cy="119.5" r="8.2" fill={`url(#${id}-caroco)`} />
          <circle cx="149" cy="119.5" r="8.2" fill={`url(#${id}-caroco)`} />
          <g fill="rgba(255, 255, 255, 0.7)">
            <ellipse cx="129" cy="106.5" rx="2.2" ry="1.3" />
            <ellipse cx="145" cy="106.5" rx="2.2" ry="1.3" />
            <ellipse cx="128" cy="116.5" rx="2.4" ry="1.4" />
            <ellipse cx="146" cy="116.5" rx="2.4" ry="1.4" />
          </g>

          {/* Tampa: levanta e inclina para trás, a partir da borda esquerda */}
          <g className="pequi-tampa">
            <path d="M110.3 116 A30 30 0 0 1 169.7 116 Q140 142 110.3 116 Z" fill={`url(#${id}-casca)`} />
            <path d="M110.3 116 Q140 142 169.7 116" stroke="#3d6418" strokeWidth="1.2" fill="none" />
            <path d="M140 87 C139 81 141 76 145 73" stroke="#6b4a2b" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M120 100 Q126 92 134 89" stroke="rgba(255, 255, 255, 0.3)" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          </g>

          <g className="pequi-brilho">
            <path d="M178 96 v-9 M173.5 91.5 h9 M164 82 v-7 M160.5 78.5 h7" />
          </g>
        </g>
      </svg>
    </div>
  );
}
