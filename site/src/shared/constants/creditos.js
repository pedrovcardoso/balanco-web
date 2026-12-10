// Créditos e informações institucionais do Balanço Cidadão.
// Fonte única: a página Saiba mais (/creditos) e a última página do PDF dos cadernos leem daqui.

export const SOBRE_O_PROJETO = Object.freeze([
  'O Balanço Cidadão aproxima a sociedade das informações públicas sobre arrecadação, despesas, investimentos e resultados do Estado de Minas Gerais, com linguagem simples, recursos visuais e uma narrativa lúdica.',
  'O projeto une educação fiscal, transparência pública e cidadania, para incentivar o acompanhamento das contas públicas e a participação social.',
]);

export const EQUIPE = Object.freeze({
  elaboracao: [
    { nome: 'Pedro Henrique Vieira Cardoso', papel: 'Web developer e design' },
    { nome: 'Michelle Souza do Espírito Santo', papel: 'História em Quadrinhos e Design Editorial' },
    { nome: 'Higor Alfredo Damaso da Silva', papel: 'Conteúdo Técnico e Revisão Textual' },
    { nome: 'Emília Vieira de Oliveira', papel: 'Revisão Ortográfica Final' },
  ],
  equipeTecnica: [
    'Bruno de Castro Santos',
    'Higor Alfredo Damaso da Silva',
    'Lecimaire Alzira Senra Soares',
    'Marcos Vinicius de Souza',
    'Michelle Souza do Espírito Santo',
    'Nelma Barbonaglia da Silva',
    'Philipp Augusto Krammer Soares',
    'Ricardo Augusto Zadra',
    'Roberto Ulisses Marques',
  ],
  revisaoTecnica: ['Túlio Amorim Corrêa Garcias', 'Dênis Robinson de Amorim Paixão'],
  revisaoFinal: ['Fábio Rodrigo Amaral de Assunção'],
});

export const PUBLICACOES = Object.freeze([
  {
    titulo: 'Balanço Geral do Estado',
    descricao: 'Consulta técnica completa das contas públicas estaduais.',
    url: 'https://www.fazenda.mg.gov.br/governo/contadoria_geral/relatorio_contabil/balanco_2025/',
  },
  {
    titulo: 'Outras edições do Balanço Cidadão',
    descricao: 'Histórico de publicações em linguagem acessível sobre as contas públicas.',
    url: 'https://www.fazenda.mg.gov.br/governo/contadoria_geral/relatorio_contabil/balanco_cidadao-00001/',
  },
  {
    titulo: 'Outros demonstrativos da Contadoria',
    descricao: 'Documentos de acompanhamento fiscal, contábil, orçamentário e financeiro.',
    url: 'https://www.fazenda.mg.gov.br/governo/contadoria_geral/',
  },
]);

// Endereço do site impresso no PDF e no QR code. Em produção, defina VITE_SITE_URL com o endereço
// público definitivo; sem ela, usa o endereço de onde a página foi aberta.
export function enderecoDoSite() {
  const configurado = import.meta.env.VITE_SITE_URL;
  if (configurado) return configurado;
  return new URL(import.meta.env.BASE_URL || '/', window.location.origin).href;
}
