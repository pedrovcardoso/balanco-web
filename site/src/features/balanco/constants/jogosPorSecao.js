// Fases da trilha de jogos ligadas a cada seção dos cadernos.
// Os ids são os de tb_phase (docs/plan/mysql_schema.sql).
export const JOGOS_POR_SECAO = Object.freeze({
  'administracao-publica': [{ id: '1', titulo: 'Caça-palavras: Princípios da Administração Pública' }],
  'poderes-estado': [{ id: '4', titulo: 'Quiz: Administração Pública' }],
  'ciclo-orcamentario': [
    { id: '2', titulo: 'Liga conceitos: Instrumentos de Planejamento' },
    { id: '3', titulo: 'Ordem correta: Ciclo Orçamentário' },
  ],
  'balanco-geral': [{ id: '13', titulo: 'Cruzadinha: Balanços e Demonstrativos' }],
  'receitas-despesas': [
    { id: '5', titulo: 'Liga conceitos: Receita, Despesa e Restos a Pagar' },
    { id: '6', titulo: 'Swipe: Despesa Corrente ou de Capital' },
    { id: '8', titulo: 'Verdadeiro ou falso: Receita e Despesa' },
  ],
  'conceitos-fiscais': [
    { id: '7', titulo: 'Cruzadinha: Termos Fiscais' },
    { id: '9', titulo: 'Ordem correta: Caminho do Documento' },
    { id: '10', titulo: 'Liga conceitos: Etapas da Despesa Pública' },
  ],
  rgf: [{ id: '16', titulo: 'Quiz: Balanços e Relatórios' }],
  'indices-constitucionais': [{ id: '11', titulo: 'Verdadeiro ou falso: Índices e Limites' }],
  'painel-indicadores': [{ id: '12', titulo: 'Quiz: Execução Orçamentária' }],
  'direitos-deveres': [{ id: '14', titulo: 'Verdadeiro ou falso: Direitos e Deveres' }],
  'controle-social': [{ id: '15', titulo: 'Liga conceitos: Direitos, Deveres e Controle' }],
});
