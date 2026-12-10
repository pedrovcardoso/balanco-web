// Gera os PDFs dos cadernos do Balanço Cidadão em public/cadernos/ (o site só faz o download).
//
//   npm run pdfs
//
// Rode de novo sempre que mudar o texto dos capítulos, a capa ou os créditos, e faça commit dos PDFs.
// Na primeira vez, instale o navegador: npx playwright install chromium
//
// O QR code e o endereço dos créditos apontam para VITE_SITE_URL (padrão: o site publicado).
//
// Como funciona: sobe o servidor do Vite, abre a rota interna /balanco/pdf no Chromium e gera o PDF
// duas vezes. Na primeira, lê em que página caiu cada seção (os links do sumário viram destinos
// nomeados no PDF). Na segunda, o sumário já sai com os números de página. Por fim, cabeçalho e rodapé:
// o Chrome não sabe omitir o cabeçalho só na primeira página de cada volume, então eles são gerados
// à parte (também pelo Chrome, com a fonte do site) e sobrepostos a cada página com o pdf-lib.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PDFDocument, PDFName, PDFString } from 'pdf-lib';
import { chromium } from 'playwright';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';
import { createServer } from 'vite';
import { PASTA_DOS_PDFS, PDFS } from '../src/features/balanco/constants/pdfs.js';
import { BALANCO_CHAPTER_BY_ID } from '../src/features/balanco/constants/sections.js';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DESTINO = path.join(RAIZ, 'public', PASTA_DOS_PDFS);
process.env.VITE_SITE_URL ||= 'https://lepipe.org/balanco-web2/';

const TITULO_DO_CABECALHO = 'Balanço Cidadão MG 2026';
const OPCOES_PDF = { preferCSSPageSize: true, printBackground: true, outline: true, tagged: true };

async function lerDocumento(bytes) {
  return getDocument({ data: new Uint8Array(bytes), verbosity: 0 }).promise;
}

// Página (1, 2, 3...) em que começa cada destino do sumário.
async function paginasDosDestinos(doc, alvos) {
  const paginas = {};
  for (const alvo of alvos) {
    const destino = await doc.getDestination(alvo);
    if (!destino) throw new Error(`O PDF não tem o destino "#${alvo}". A seção existe no capítulo?`);
    paginas[alvo] = (await doc.getPageIndex(destino[0])) + 1;
  }
  return paginas;
}

const escapar = (texto) => texto.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);

// O que vai no alto e no pé de cada página. Capa: nada. Folha de rosto e créditos: só o rodapé.
// Páginas dos volumes: rodapé e, menos na primeira página de cada volume, o cabeçalho com o nome dele.
function margensDasPaginas(cadernos, paginas, total) {
  const inicios = cadernos.map((id) => ({ caderno: BALANCO_CHAPTER_BY_ID[id], inicio: paginas[BALANCO_CHAPTER_BY_ID[id].sections[0]] }));
  return Array.from({ length: total }, (_, i) => {
    const numero = i + 1;
    if (numero === 1) return null;
    const volume = numero < paginas.creditos ? inicios.filter((v) => v.inicio <= numero).at(-1) : null;
    const cabecalho = volume && numero > volume.inicio ? `${volume.caderno.volume} · ${volume.caderno.title}` : null;
    return { numero, cabecalho };
  });
}

function htmlDasMargens(margens, fonte, site) {
  const folhas = margens
    .map((m) =>
      !m
        ? '<div class="folha"></div>'
        : `<div class="folha">${
            m.cabecalho ? `<div class="cabecalho"><b>${escapar(m.cabecalho)}</b><span>${TITULO_DO_CABECALHO}</span></div>` : ''
          }<div class="rodape"><span class="site">${escapar(site)}</span><span class="numero">${m.numero}</span></div></div>`,
    )
    .join('');
  return `<!doctype html><meta charset="utf-8"><style>
    @font-face { font-family: Nunito; src: url(data:font/ttf;base64,${fonte}); font-weight: 200 1000; }
    @page { size: A4; margin: 0; }
    body { margin: 0; font-family: Nunito, sans-serif; color: #8b7355; font-size: 7.5pt; }
    .folha { position: relative; width: 210mm; height: 297mm; break-after: page; overflow: hidden; }
    .cabecalho, .rodape { position: absolute; left: 13mm; right: 13mm; display: flex; justify-content: space-between; align-items: baseline; }
    .cabecalho { top: 7.5mm; padding-bottom: 1.5mm; border-bottom: 0.25mm solid #e5d6bd; letter-spacing: 0.02em; }
    .cabecalho b { color: #6b4728; font-weight: 800; }
    .rodape { bottom: 7mm; }
    .numero { color: #8b6914; font-size: 9pt; font-weight: 800; }
  </style>${folhas}`;
}

// Sobrepõe cabeçalho e rodapé às páginas e torna o endereço do rodapé clicável.
// A fonte do site vai embutida (data URL): a página das margens não é servida pelo Vite.
let nunito;
async function fonteNunito() {
  nunito ??= (await readFile(path.join(RAIZ, 'src/assets/fonts/nunito/Nunito-wght.ttf'))).toString('base64');
  return nunito;
}

async function aplicarMargens(navegador, bytes, margens, site) {
  const pagina = await navegador.newPage();
  await pagina.setContent(htmlDasMargens(margens, await fonteNunito(), site), { waitUntil: 'networkidle' });
  const carregou = await pagina.evaluate(async () => {
    await document.fonts.ready;
    return document.fonts.check('800 9pt Nunito');
  });
  if (!carregou) console.warn('  atenção: a fonte Nunito não carregou no cabeçalho/rodapé');
  const caixa = await pagina.evaluate(() => {
    const el = document.querySelector('.site');
    if (!el) return null;
    const r = el.getBoundingClientRect();
    const folha = el.closest('.folha').getBoundingClientRect();
    return { x: r.left - folha.left, y: r.top - folha.top, w: r.width, h: r.height };
  });
  const sobreposicao = await pagina.pdf({ preferCSSPageSize: true, printBackground: true });
  await pagina.close();

  const doc = await PDFDocument.load(bytes);
  const camadas = await doc.embedPdf(sobreposicao, margens.map((_, i) => i));
  doc.getPages().forEach((page, i) => {
    if (!margens[i]) return;
    page.drawPage(camadas[i]);
    if (!caixa) return;
    const pt = 0.75; // 1 px CSS = 0,75 pt
    const altura = page.getHeight();
    const link = doc.context.obj({
      Type: 'Annot',
      Subtype: 'Link',
      Rect: [caixa.x * pt, altura - (caixa.y + caixa.h) * pt, (caixa.x + caixa.w) * pt, altura - caixa.y * pt],
      Border: [0, 0, 0],
      A: { Type: 'Action', S: 'URI', URI: PDFString.of(site) },
    });
    page.node.addAnnot(doc.context.register(link));
  });
  doc.setTitle(doc.getTitle() || 'Balanço Cidadão', { showInWindowTitleBar: true });
  doc.catalog.set(PDFName.of('PageMode'), PDFName.of('UseOutlines'));
  return doc.save();
}

async function esperarPagina(page) {
  await page.waitForSelector('#caderno-impressao');
  await page.evaluate(async () => {
    await document.fonts.ready;
    const imagens = [...document.querySelectorAll('#caderno-impressao img')];
    await Promise.all(imagens.map((img) => img.decode().catch(() => {})));
  });
}

async function gerar(navegador, page, base, { cadernos, arquivo }) {
  const alvos = [...cadernos.flatMap((id) => BALANCO_CHAPTER_BY_ID[id].sections), 'creditos'];
  await page.goto(`${base}balanco/pdf?cadernos=${cadernos.join(',')}`, { waitUntil: 'networkidle' });
  await esperarPagina(page);

  // Nada pode ser mais largo que a área útil da folha (184 mm), senão o Chrome encolhe o PDF inteiro.
  await page.setViewportSize({ width: 695, height: 1000 });
  const largos = await page.evaluate(() =>
    [...document.querySelectorAll('.impressao-capitulo, .impressao-rosto, .impressao-creditos')]
      .filter((el) => el.scrollWidth > el.clientWidth + 1)
      .map((el) => el.className),
  );
  if (largos.length) console.warn(`  atenção: conteúdo mais largo que a página em ${largos.join(', ')}`);

  const rascunho = await lerDocumento(await page.pdf(OPCOES_PDF));
  const paginas = await paginasDosDestinos(rascunho, alvos);

  await page.evaluate((numeros) => window.__definirPaginas(numeros), paginas);
  await page.waitForFunction(() => !document.querySelector('.sumario-pagina.pendente'));
  const semMargens = await page.pdf(OPCOES_PDF);
  const total = (await lerDocumento(semMargens)).numPages;
  const site = process.env.VITE_SITE_URL;
  const bytes = await aplicarMargens(navegador, semMargens, margensDasPaginas(cadernos, paginas, total), site);

  // Confere se, com os números no sumário, nada mudou de página (e se os destinos sobreviveram).
  const final = await lerDocumento(bytes);
  const conferencia = await paginasDosDestinos(final, alvos);
  const mudou = alvos.filter((alvo) => conferencia[alvo] !== paginas[alvo]);
  if (mudou.length) throw new Error(`Sumário desatualizado em ${arquivo}: ${mudou.join(', ')}`);
  if (paginas.creditos !== final.numPages) throw new Error(`Os créditos não são a última página de ${arquivo}`);

  await writeFile(path.join(DESTINO, arquivo), bytes);
  console.log(`  ${arquivo}: ${final.numPages} páginas, ${(bytes.length / 1024 / 1024).toFixed(1)} MB`);
}

const servidor = await createServer({ root: RAIZ, logLevel: 'warn', server: { port: 0, strictPort: false } });
await servidor.listen();
const base = servidor.resolvedUrls.local[0];
const navegador = await chromium.launch();

try {
  await mkdir(DESTINO, { recursive: true });
  console.log(`Gerando PDFs (QR code para ${process.env.VITE_SITE_URL})`);
  const page = await navegador.newPage();
  await page.emulateMedia({ media: 'print' });
  for (const pdf of PDFS) await gerar(navegador, page, base, pdf);
} finally {
  await navegador.close();
  await servidor.close();
}
