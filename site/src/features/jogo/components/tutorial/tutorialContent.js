// Conteúdo do tutorial de cada tipo de jogo: o que fazer e todas as formas de controle.
// `teclas[].codigos` são valores de `event.key`: o teste de teclado acende a tecla quando apertada.

const TAB = { rotulo: 'Tab', codigos: ['Tab'] };
const ENTER = { rotulo: 'Enter', codigos: ['Enter'] };
const ESPACO = { rotulo: 'Espaço', codigos: [' '] };
const ESC = { rotulo: 'Esc', codigos: ['Escape'] };
const SETAS = { rotulo: '← ↑ → ↓', codigos: ['ArrowLeft', 'ArrowUp', 'ArrowRight', 'ArrowDown'] };

export const TUTORIAIS = {
  quiz: {
    nome: 'Quiz de múltipla escolha',
    icone: 'fa6-solid:circle-question',
    resumo: 'Leia a pergunta e escolha a alternativa certa. Depois de responder, você vê a explicação.',
    passos: [
      { icone: 'fa6-solid:book-open', texto: 'Leia a pergunta com calma.' },
      { icone: 'fa6-solid:hand-pointer', texto: 'Escolha uma das alternativas.' },
      { icone: 'fa6-solid:lightbulb', texto: 'Leia a explicação e vá para a próxima.' },
    ],
    pontuacao: 'Cada erro tira pontos da nota. Se o tempo acabar, conta como erro.',
    temTempo: true,
    controles: {
      toque: [
        'Toque na alternativa para responder.',
        'Toque em "Ir para a próxima" para continuar.',
      ],
      teclado: [
        { teclas: [{ rotulo: '1', codigos: ['1'] }, { rotulo: '2', codigos: ['2'] }, { rotulo: '3', codigos: ['3'] }, { rotulo: '4', codigos: ['4'] }], acao: 'Responde a 1ª, 2ª, 3ª ou 4ª alternativa' },
        { teclas: [{ rotulo: 'A', codigos: ['a', 'A'] }, { rotulo: 'B', codigos: ['b', 'B'] }, { rotulo: 'C', codigos: ['c', 'C'] }, { rotulo: 'D', codigos: ['d', 'D'] }], acao: 'O mesmo, pela letra da alternativa' },
        { teclas: [TAB], acao: 'Passa de uma alternativa para outra' },
        { teclas: [ENTER, ESPACO], acao: 'Confirma a alternativa ou o botão em foco' },
      ],
      leitor: [
        'A pergunta é lida assim que aparece, com o número dela.',
        'Ao responder, você ouve se acertou e qual era a alternativa certa.',
        'Faltando 5 segundos, um aviso é lido.',
      ],
    },
  },
  swipe: {
    nome: 'Classificação rápida',
    icone: 'fa6-solid:arrows-left-right',
    resumo: 'Um card aparece por vez. Mande para a esquerda ou para a direita conforme a classificação certa.',
    passos: [
      { icone: 'fa6-solid:id-card', texto: 'Leia o card do meio.' },
      { icone: 'fa6-solid:arrows-left-right', texto: 'Escolha o lado: cada lado é uma classificação.' },
      { icone: 'fa6-solid:lightbulb', texto: 'Veja se acertou e siga para o próximo.' },
    ],
    pontuacao: 'Cada erro tira pontos da nota. Se o tempo acabar, conta como erro.',
    temTempo: true,
    controles: {
      toque: [
        'Arraste o card para o lado da classificação.',
        'Ou toque no botão do lado escolhido, embaixo do card.',
      ],
      teclado: [
        { teclas: [{ rotulo: '←', codigos: ['ArrowLeft'] }], acao: 'Classifica com a opção da esquerda' },
        { teclas: [{ rotulo: '→', codigos: ['ArrowRight'] }], acao: 'Classifica com a opção da direita' },
        { teclas: [TAB], acao: 'Passa pelos botões das opções' },
        { teclas: [ENTER, ESPACO], acao: 'Confirma o botão em foco' },
      ],
      leitor: [
        'O texto do card e as duas opções são lidos juntos.',
        'Depois de escolher, você ouve sua escolha e a classificação certa.',
        'Faltando 5 segundos, um aviso é lido.',
      ],
    },
  },
  'ordem-correta': {
    nome: 'Ordem correta',
    icone: 'fa6-solid:arrow-down-1-9',
    resumo: 'Coloque as etapas na sequência em que acontecem e confira.',
    passos: [
      { icone: 'fa6-solid:hand-pointer', texto: 'Toque numa etapa para colocá-la no próximo espaço livre.' },
      { icone: 'fa6-solid:arrows-up-down', texto: 'Use as setas de cada etapa para ajustar a posição.' },
      { icone: 'fa6-solid:check-double', texto: 'Confira. As posições certas ficam marcadas com ✓.' },
    ],
    pontuacao: 'Acertar de primeira vale 100. Cada nova tentativa vale um pouco menos.',
    temTempo: false,
    controles: {
      toque: [
        'Toque numa etapa disponível para colocá-la na lista.',
        'Use ↑ e ↓ ao lado de cada etapa para mudar a posição, e ✕ para devolver.',
      ],
      teclado: [
        { teclas: [TAB], acao: 'Passa pelas etapas e pelos botões' },
        { teclas: [ENTER, ESPACO], acao: 'Coloca a etapa ou aciona o botão em foco' },
        { teclas: [{ rotulo: 'Alt + ↑', codigos: ['ArrowUp'] }, { rotulo: 'Alt + ↓', codigos: ['ArrowDown'] }], acao: 'Com o foco numa etapa da lista, sobe ou desce a etapa' },
      ],
      leitor: [
        'Cada etapa é lida com a posição dela: "Etapa 2 de 5".',
        'Ao mover, você ouve para qual posição a etapa foi.',
        'Ao conferir, você ouve quantas estão no lugar certo.',
      ],
    },
  },
  flow: {
    nome: 'Ligar conceitos',
    icone: 'fa6-solid:bezier-curve',
    resumo: 'Ligue cada conceito colorido à letra da sua definição. No tabuleiro, os caminhos precisam cobrir todos os quadrados.',
    passos: [
      { icone: 'fa6-solid:book-open', texto: 'Leia as definições, cada uma com uma letra.' },
      { icone: 'fa6-solid:route', texto: 'Ligue o conceito à letra certa.' },
      { icone: 'fa6-solid:table-cells', texto: 'No tabuleiro, cubra todos os quadrados com os caminhos.' },
    ],
    pontuacao: 'Cada ligação errada tira 10 pontos.',
    temTempo: false,
    temModoLista: true,
    controles: {
      toque: [
        'Encoste no conceito colorido e arraste, quadrado por quadrado, até a letra.',
        'Prefere não desenhar? Em "Do seu jeito", escolha "Escolher numa lista".',
      ],
      teclado: [
        { teclas: [SETAS], acao: 'Anda pelos quadrados do tabuleiro' },
        { teclas: [ENTER, ESPACO], acao: 'Começa o caminho num conceito' },
        { teclas: [SETAS], acao: 'Com o caminho começado, cada seta estende o caminho' },
        { teclas: [ESC], acao: 'Cancela o caminho que está desenhando' },
      ],
      leitor: [
        'Recomendado: no passo "Do seu jeito", escolha "Escolher numa lista".',
        'Na lista, cada conceito tem um menu com as letras das definições.',
        'Ao acertar, o caminho é desenhado sozinho no tabuleiro.',
      ],
    },
  },
  'caca-palavras': {
    nome: 'Caça-palavras',
    icone: 'fa6-solid:magnifying-glass',
    resumo: 'Encontre na grade os termos da lista. As palavras estão na horizontal (da esquerda para a direita) ou na vertical (de cima para baixo).',
    passos: [
      { icone: 'fa6-solid:list', texto: 'Veja a lista de termos acima da grade.' },
      { icone: 'fa6-solid:hand-pointer', texto: 'Marque a primeira letra e depois a última.' },
      { icone: 'fa6-solid:lightbulb', texto: 'Travou? A dica mostra onde uma palavra começa.' },
    ],
    pontuacao: 'Cada dica tira 10 pontos.',
    temTempo: false,
    controles: {
      toque: [
        'Arraste o dedo da primeira até a última letra da palavra.',
        'Ou toque na primeira letra e depois na última.',
      ],
      teclado: [
        { teclas: [SETAS], acao: 'Anda pelas letras da grade' },
        { teclas: [ENTER, ESPACO], acao: 'Marca a primeira letra e, depois, a última' },
        { teclas: [{ rotulo: 'L', codigos: ['l', 'L'] }], acao: 'Lê em voz alta a linha inteira da letra em foco' },
        { teclas: [{ rotulo: 'C', codigos: ['c', 'C'] }], acao: 'Lê a coluna inteira da letra em foco' },
        { teclas: [ESC], acao: 'Desfaz a primeira letra marcada' },
      ],
      leitor: [
        'Use L e C para ouvir a linha ou a coluna e achar a palavra mais rápido.',
        'Cada letra é lida com a linha e a coluna dela.',
        'Ao achar uma palavra, você ouve o termo e o significado.',
      ],
    },
  },
  cruzadinha: {
    nome: 'Palavras cruzadas',
    icone: 'fa6-solid:table-cells',
    resumo: 'Leia cada pista e escreva a resposta nos quadrinhos. Acentos e espaços não entram.',
    passos: [
      { icone: 'fa6-solid:list-ol', texto: 'Escolha uma pista da lista ou toque num quadrinho.' },
      { icone: 'fa6-solid:keyboard', texto: 'Digite a resposta: o cursor anda sozinho.' },
      { icone: 'fa6-solid:check', texto: 'Palavra certa fica verde com ✓; errada, vermelha com ✗.' },
    ],
    pontuacao: 'Cada dica preenche uma letra e tira 10 pontos.',
    temTempo: false,
    controles: {
      toque: [
        'Toque num quadrinho ou numa pista para escolher a palavra.',
        'Use o teclado da tela, embaixo da grade, para escrever.',
      ],
      teclado: [
        { teclas: [{ rotulo: 'A–Z', codigos: 'abcdefghijklmnopqrstuvwxyz'.split('') }], acao: 'Escreve a letra e avança' },
        { teclas: [{ rotulo: '⌫', codigos: ['Backspace', 'Delete'] }], acao: 'Apaga e volta uma letra' },
        { teclas: [SETAS], acao: 'Anda pelas letras da palavra' },
        { teclas: [{ rotulo: 'Page ↑', codigos: ['PageUp'] }, { rotulo: 'Page ↓', codigos: ['PageDown'] }], acao: 'Vai para a palavra anterior ou a próxima' },
        { teclas: [ENTER], acao: 'Num cruzamento, troca entre horizontal e vertical' },
        { teclas: [TAB], acao: 'Sai da grade e vai para a lista de pistas' },
      ],
      leitor: [
        'Ao entrar numa palavra, você ouve o número, a direção e a pista.',
        'Cada quadrinho é lido com a letra que já tem ou "vazio".',
        'Ao completar uma palavra, você ouve se ela está certa.',
      ],
    },
  },
};

export function tutorialDoJogo(engineSlug) {
  return TUTORIAIS[engineSlug] ?? TUTORIAIS.quiz;
}
