/**
 * Converte os PNGs pesados do site em WebP, no tamanho em que são exibidos (2x para telas retina).
 *
 * Para cada pasta configurada, todo .png vira .webp (o PNG é apagado; o original continua no
 * histórico do git). Rodar de novo só processa PNGs novos, então dá para soltar uma imagem nova
 * na pasta e executar outra vez.
 *
 * Uso (dentro de site/): node scripts/otimizar-imagens.mjs
 */
import { readdir, stat, unlink } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const PASTAS = [
  {
    // Animações do loading: exibidas em caixas de até 140x112 px.
    pasta: 'src/assets/images/loading',
    caixa: { width: 280, height: 224 },
    qualidade: 82,
  },
  {
    // Páginas da HQ: o livro mostra cada página com até 510 px de largura.
    pasta: 'src/assets/images/historia',
    caixa: { width: 1100, height: 1556 },
    qualidade: 78,
  },
  {
    // Fotos e ilustrações do Balanço: exibidas com até ~760 px (tapetes: 1200 px).
    pasta: 'src/assets/images/balanco',
    caixa: { width: 1400, height: 1400 },
    qualidade: 80,
  },
];

const kb = (bytes) => `${Math.round(bytes / 1024)} KB`;

async function main() {
  let antes = 0;
  let depois = 0;

  for (const { pasta, caixa, qualidade } of PASTAS) {
    const dir = path.join(RAIZ, pasta);
    const pngs = (await readdir(dir)).filter((nome) => nome.toLowerCase().endsWith('.png'));

    for (const nome of pngs) {
      const origem = path.join(dir, nome);
      const destino = origem.replace(/\.png$/i, '.webp');
      const tamanhoOrigem = (await stat(origem)).size;

      await sharp(origem)
        .resize({ ...caixa, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: qualidade, alphaQuality: 90, effort: 6, smartSubsample: true })
        .toFile(destino);
      await unlink(origem);

      const tamanhoDestino = (await stat(destino)).size;
      antes += tamanhoOrigem;
      depois += tamanhoDestino;
      console.log(`${pasta}/${nome}: ${kb(tamanhoOrigem)} → ${kb(tamanhoDestino)}`);
    }
  }

  if (antes) {
    console.log(`\nTotal: ${kb(antes)} → ${kb(depois)} (${Math.round((1 - depois / antes) * 100)}% menor)`);
  } else {
    console.log('Nenhum PNG novo para converter.');
  }
}

main().catch((erro) => {
  console.error(erro);
  process.exit(1);
});
