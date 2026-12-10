// PDFs dos cadernos, gerados por `npm run pdfs` (scripts/gerar-pdfs.mjs) e servidos de public/cadernos/.
// Este arquivo não usa nada do Vite para que o script de geração também possa importá-lo.

export const PASTA_DOS_PDFS = 'cadernos';

export const PDFS = [
  { chave: 'chapter-1', cadernos: ['chapter-1'], arquivo: 'balanco-cidadao-2025-vol-01.pdf' },
  { chave: 'chapter-2', cadernos: ['chapter-2'], arquivo: 'balanco-cidadao-2025-vol-02.pdf' },
  { chave: 'chapter-3', cadernos: ['chapter-3'], arquivo: 'balanco-cidadao-2025-vol-03.pdf' },
  {
    chave: 'todos',
    cadernos: ['chapter-1', 'chapter-2', 'chapter-3'],
    arquivo: 'balanco-cidadao-2025-cadernos-completos.pdf',
  },
];

export function pdfDosCadernos(bookIds) {
  const chave = bookIds.length === 1 ? bookIds[0] : 'todos';
  return PDFS.find((pdf) => pdf.chave === chave);
}
