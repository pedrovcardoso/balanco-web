// Aparência e textos de cada área. O que entra em cada uma (funções orçamentárias e
// temas de notícia) fica no backend: backend/app/features/balanco_dados/areas.py.
//
// pin: ponto da construção onde a ponta do marcador encosta (em % da largura e da altura
// da imagem). Meio ambiente e economia ficam na diagonal para não cobrir vizinhos.
export const AREAS_VISUAL = {
  saude: {
    nome: 'Saúde',
    curto: 'Saúde',
    cor: '#b91c1c',
    escuro: '#7f1d1d',
    fundo: '#fef2f2',
    icone: 'fa6-solid:heart-pulse',
    pin: { x: 79, y: 19 },
    chamada: 'Do posto de saúde ao hospital regional',
  },
  educacao: {
    nome: 'Educação',
    curto: 'Educação',
    cor: '#c2410c',
    escuro: '#7c2d12',
    fundo: '#fff7ed',
    icone: 'fa6-solid:graduation-cap',
    pin: { x: 29, y: 18 },
    chamada: 'Da sala de aula à universidade',
  },
  'assistencia-social': {
    nome: 'Assistência social',
    curto: 'Social',
    cor: '#6d28d9',
    escuro: '#4c1d95',
    fundo: '#f5f3ff',
    icone: 'fa6-solid:people-group',
    pin: { x: 19, y: 38 },
    chamada: 'Proteção para quem mais precisa',
  },
  seguranca: {
    nome: 'Segurança',
    curto: 'Segurança',
    cor: '#1d4ed8',
    escuro: '#1e3a8a',
    fundo: '#eff6ff',
    icone: 'fa6-solid:shield-halved',
    pin: { x: 52, y: 40 },
    chamada: 'Polícia, bombeiros e defesa civil perto de você',
  },
  infraestrutura: {
    nome: 'Infraestrutura',
    curto: 'Infraestrutura',
    cor: '#0f766e',
    escuro: '#134e4a',
    fundo: '#f0fdfa',
    icone: 'fa6-solid:road-bridge',
    pin: { x: 82, y: 40 },
    chamada: 'Estradas, água, energia e cidades',
  },
  'meio-ambiente': {
    nome: 'Meio ambiente',
    curto: 'Meio ambiente',
    cor: '#15803d',
    escuro: '#14532d',
    fundo: '#f0fdf4',
    icone: 'fa6-solid:leaf',
    pin: { x: 26, y: 62 },
    chamada: 'Cuidar da natureza que nos sustenta',
  },
  economia: {
    nome: 'Economia',
    curto: 'Economia',
    cor: '#a16207',
    escuro: '#713f12',
    fundo: '#fefce8',
    icone: 'fa6-solid:chart-line',
    pin: { x: 87, y: 68 },
    chamada: 'Trabalho, produção e inovação',
  },
  'cultura-esporte-lazer': {
    nome: 'Cultura, esporte e lazer',
    curto: 'Cultura',
    cor: '#be185d',
    escuro: '#831843',
    fundo: '#fdf2f8',
    icone: 'fa6-solid:person-running',
    pin: { x: 45, y: 80 },
    chamada: 'Cultura, esporte e lazer para todos',
  },
};

// Foto do topo de cada área (site/src/assets/images/balanco-na-pratica/areas/<id>.webp),
// tirada de notícias da Agência Minas. Para trocar, substitua o arquivo e o crédito.
export const FOTOS_CREDITO = {
  saude: { credito: 'Fhemig / Divulgação', noticia: 'https://www.agenciaminas.mg.gov.br/noticia/hospital-regional-antonio-dias-vai-ampliar-assistencia-materno-infantil-com-16-novos-leitos' },
  educacao: { credito: 'Dirceu Aurélio / Imprensa MG', noticia: 'https://www.agenciaminas.mg.gov.br/noticia/governo-de-minas-abre-inscricoes-para-ampliar-cadastro-de-reserva-da-rede-estadual-de-ensino' },
  'assistencia-social': { credito: 'Sedese / Divulgação', noticia: 'https://www.agenciaminas.mg.gov.br/noticia/balanco-2023-2026-com-investimento-recorde-de-r-130-milhoes-governo-de-minas-fortalece-a-assistencia-social-em-todo-o-estado' },
  seguranca: { credito: 'PCMG / Divulgação', noticia: 'https://www.agenciaminas.mg.gov.br/noticia/governo-de-minas-nomeia-267-novos-policiais-civis' },
  infraestrutura: { credito: 'Fernando Michel / Imprensa MG', noticia: 'https://www.agenciaminas.mg.gov.br/noticia/ultimo-dos-24-novos-trens-do-metro-da-rmbh-esta-a-caminho-do-brasil' },
  'meio-ambiente': { credito: 'IEF / Divulgação', noticia: 'https://www.agenciaminas.mg.gov.br/noticia/parque-estadual-serra-da-boa-esperanca-inaugura-duas-novas-trilhas-no-sul-de-minas' },
  economia: { credito: 'McCain / Divulgação', noticia: 'https://www.agenciaminas.mg.gov.br/noticia/balanco-2023-2026-minas-gerais-atrai-r-307-bilhoes-em-investimentos-e-amplia-presenca-internacional-em-busca-de-novos-negocios' },
  'cultura-esporte-lazer': { credito: 'Paulo Lacerda / Secult-MG', noticia: 'https://www.agenciaminas.mg.gov.br/noticia/balanco-2023-2026-fundacao-clovis-salgado-renova-o-repertorio-de-operas-nacionais-com-producoes-originais-que-valorizam-a-mineiridade' },
};

export const AREAS_IDS = Object.keys(AREAS_VISUAL);

const PADRAO = {
  nome: '', curto: '', cor: '#0f766e', escuro: '#134e4a', fundo: '#f0fdfa',
  icone: 'fa6-solid:circle', pin: null, chamada: '',
};

export function visualDaArea(id) {
  return AREAS_VISUAL[id] ?? PADRAO;
}

export function rotaDaArea(id) {
  return `/dados/${id}`;
}
