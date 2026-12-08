// Gera src/styles/theme-palettes.css: cada tema de acessibilidade redefine a paleta do
// Tailwind (--color-*), então todo bg-*, text-*, border-* e ring-* acompanha o tema.
// Rodar depois de atualizar o Tailwind: node scripts/gerar-paletas-tema.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const temaTailwind = readFileSync(join(dirname(require.resolve('tailwindcss/package.json')), 'theme.css'), 'utf8');

const cores = Object.fromEntries([...temaTailwind.matchAll(/--color-([a-z]+-\d+):\s*([^;]+);/g)].map((m) => [m[1], m[2]]));
const TONS = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950'];
const NEUTRAS = new Set(['slate', 'gray', 'zinc', 'neutral', 'stone', 'taupe', 'mauve', 'mist', 'olive']);
const familias = [...new Set(Object.keys(cores).map((k) => k.replace(/-\d+$/, '')))].sort();
const SEPIA = Object.fromEntries(TONS.map((t, i) => [t, ['#fbf0d9', '#f4e4c1', '#e8d3a9', '#d4b886', '#8a6d45',
  '#735a36', '#6f5536', '#5f4b32', '#4a3a26', '#3b2e1e', '#2a2015'][i]]));

// Escuro: tons claros (fundos) viram escuros e tons médios/escuros (textos) viram claros.
// Os médios (400-600) sobem para 300-400 para manter 4,5:1 sobre o fundo escuro.
const ESCURO_PARA = { 50: '950', 100: '900', 200: '800', 300: '700', 400: '300', 500: '300', 600: '400',
  700: '300', 800: '200', 900: '100', 950: '50' };

const bloco = (comentario, seletor, linhas) => `/* ${comentario} */\n${seletor} {\n${linhas.map((l) => `  ${l}\n`).join('')}}\n`;
const escuro = (t) => Number(t) >= 400;

const temas = [
  // Escuro: escala invertida (ver ESCURO_PARA); branco vira a superfície dos cards.
  bloco('Modo escuro', "html[data-theme='dark']", [
    '--color-white: #1e293b;', '--color-black: #f8fafc;',
    ...familias.flatMap((f) => TONS.map((t) => [t, `${f}-${ESCURO_PARA[t]}`])
      .filter(([, alvo]) => cores[alvo]).map(([t, alvo]) => `--color-${f}-${t}: ${cores[alvo]};`)),
  ]),
  // Sépia: neutros viram tons de papel e marrom; nas cores, os fundos claros (50-200) viram
  // papel e os tons de borda, ícone e texto (300+) continuam identificando cada seção.
  bloco('Sépia', "html[data-theme='sepia']", [
    '--color-white: #fdf6e7;', '--color-black: #2a2015;',
    ...familias.filter((f) => NEUTRAS.has(f)).flatMap((f) => TONS.map((t) => `--color-${f}-${t}: ${SEPIA[t]};`)),
    ...familias.filter((f) => !NEUTRAS.has(f)).flatMap((f) => ['50', '100', '200'].map((t) => `--color-${f}-${t}: ${SEPIA[t]};`)),
  ]),
  // Alto contraste escuro: tons claros -> preto; escuros -> branco (neutros) ou amarelo (cores).
  bloco('Alto contraste escuro', "html[data-theme='contrast-dark']", [
    '--color-white: #000000;', '--color-black: #ffffff;',
    ...familias.flatMap((f) => TONS.map((t) => `--color-${f}-${t}: ${escuro(t) ? (NEUTRAS.has(f) ? '#ffffff' : '#ffff00') : '#000000'};`)),
  ]),
  // Alto contraste claro: tons claros -> branco; escuros -> preto (neutros) ou azul-marinho (cores).
  bloco('Alto contraste claro', "html[data-theme='contrast-light']", [
    '--color-white: #ffffff;', '--color-black: #000000;',
    ...familias.flatMap((f) => TONS.map((t) => `--color-${f}-${t}: ${escuro(t) ? (NEUTRAS.has(f) ? '#000000' : '#00005c') : '#ffffff'};`)),
  ]),
];

writeFileSync(join(raiz, 'src/styles/theme-palettes.css'),
  `/* Gerado por scripts/gerar-paletas-tema.mjs. Não edite à mão. */\n\n${temas.join('\n')}`);
console.log(`${familias.length} famílias de cor em 4 temas`);
