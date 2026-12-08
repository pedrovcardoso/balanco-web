# Plano: acessibilidade e responsividade dos jogos

Objetivo: qualquer pessoa consegue jogar todas as fases da Trilha de Jogos, inclusive quem usa leitor de tela, quem não enxerga cores, quem joga só com teclado ou com acionador (deficiência motora), quem é surdo e quem precisa de mais tempo. Referências: WCAG 2.2 AA e eMAG, as mesmas de [`ACESSIBILIDADE.md`](../ACESSIBILIDADE.md).

Cada fase passa a abrir com um **tutorial interativo**: a pessoa treina a mecânica numa versão em miniatura, vê todas as formas de controle (toque, teclado, leitor de tela) e ajusta o jogo do seu jeito antes de começar.

---

## 1. Diagnóstico

### Em todos os jogos (`GameShell`, `GameHud`, `GameIntro`, `GameFinish`, `ExitGameModal`)

| # | Problema | Quem é afetado | Critério WCAG |
|---|----------|----------------|---------------|
| G1 | Quiz e Swipe têm cronômetro fixo (25 s e 12 s) sem como pausar, aumentar ou desligar | motora, visual, cognitiva, leitor de tela | 2.2.1 Tempo ajustável |
| G2 | Acerto e erro são mostrados só pelo brilho verde/vermelho da arena, sem texto nem anúncio | daltonismo, leitor de tela | 1.4.1 Uso de cor, 4.1.3 Mensagens de status |
| G3 | O foco se perde ao trocar de tela (intro → jogo → resultado) | teclado, leitor de tela | 2.4.3 Ordem do foco |
| G4 | Modal "Sair do jogo?" não prende o foco nem fecha com Esc | teclado, leitor de tela | 2.1.2, 2.4.3 |
| G5 | Barra de progresso sem nome nem valores mínimo e máximo | leitor de tela | 4.1.2 Nome, função, valor |
| G6 | Rótulos do placar com 8 px (`.52rem`) e contraste baixo | baixa visão | 1.4.3, 1.4.4 |
| G7 | "Reduzir animações" do painel do site não vale nos jogos (só o do sistema). O CSS de movimento reduzido da tela final aponta para uma classe que não existe | vestibular, epilepsia fotossensível | 2.3.3 |
| G8 | Instruções da intro são texto genérico, sem treino e sem falar de teclado ou leitor de tela | todos | 3.3.2 Rótulos ou instruções |

### Por jogo

| Jogo | Problemas |
|------|-----------|
| **Quiz** | Ao responder, os botões ficam desabilitados e o foco some. O resultado não é anunciado. Sem atalhos de teclado para as alternativas. O tempo esgota sem aviso. |
| **Swipe** | Já tem setas e botões. Falta só o tempo ajustável (G1). |
| **Ordem correta** | Ao mover ou colocar um card, o foco fica no botão da posição antiga, que agora mostra outro card. Certo e errado só por cor. Rótulos "Mover etapa 1" não dizem qual etapa. |
| **Flow (ligar conceitos)** | Desenhar um caminho num tabuleiro 5×5 é inviável para quem não enxerga e muito difícil com acionador. `role="grid"` sem linhas nem células (ARIA inválido). Caminho errado marcado só em vermelho. |
| **Caça-palavras** | As 165 letras entram todas na ordem do Tab. Seleção errada não dá retorno nenhum. Não há como "ler" uma linha inteira com leitor de tela. Janela de dica sem foco preso e sem Esc. A dica pisca mesmo com animações reduzidas. |
| **Cruzadinha** | **Armadilha de teclado**: o Tab foi capturado para trocar de palavra e não sai mais do tabuleiro. A pista da palavra ativa não é anunciada junto com a posição. Certo e errado só por cor. |

### Responsividade

- Placar com 4 colunas espremidas em telas abaixo de 360 px.
- Caça-palavras: letras com fonte de 8 px em telas pequenas.
- Tutorial e tela final com altura mínima fixa de 500 px, que corta em celular deitado.

---

## 2. Solução

### 2.1 Preferências dos jogos

Novo hook `useGamePreferences` (chave `bc_jogos_preferencias_v1` no `localStorage`), ajustado no próprio tutorial e pelo botão **Ajustes** durante a partida:

| Preferência | Opções | Padrão |
|-------------|--------|--------|
| Tempo para responder | Normal · Dobro do tempo · Sem limite | Normal |
| Sons de acerto e erro | Ligado · Desligado | Desligado |
| Flow: forma de ligar | Desenhar no tabuleiro · Escolher numa lista | Tabuleiro |
| Mostrar tutorial | Sempre · Só na primeira vez de cada tipo de jogo | Sempre |

Os sons são só um reforço: toda informação continua visível na tela e é anunciada ao leitor de tela (surdos não perdem nada).

### 2.2 Tutorial interativo (`GameTutorial`)

Substitui a `GameIntro`. Três passos, com indicador de progresso, navegação por botões, setas e Esc para pular:

1. **Como jogar**: uma miniatura funcional do jogo, com conteúdo de Minas Gerais. A pessoa joga uma rodada de treino e recebe retorno na hora. Treinos:
   - Quiz: uma pergunta de 3 alternativas.
   - Swipe: um card para classificar (arrastar, botões ou setas).
   - Ordem correta: três etapas para ordenar.
   - Flow: ligar dois conceitos às definições.
   - Caça-palavras: achar uma palavra numa grade 5×5.
   - Cruzadinha: preencher uma palavra de 5 letras.
2. **Seus controles**: abas *Toque*, *Teclado* e *Leitor de tela* com os controles daquele jogo. Na aba Teclado, as teclas acendem quando a pessoa as aperta: dá para testar antes de jogar.
3. **Do seu jeito**: as preferências da seção 2.1, com explicação curta de cada uma.

Durante a partida, o botão **Como jogar** no placar reabre o tutorial e **pausa o cronômetro**.

### 2.3 Correções na casca (`GameShell` e componentes)

- Foco vai para o título do jogo ao começar e para o resultado ao terminar (G3).
- Toda resposta é anunciada em texto ("Resposta certa!", "Ainda não, a certa era...") numa região `aria-live` da arena, além do brilho com ícone ✓/✗ (G2).
- `ExitGameModal` e janela de dica usam `useFocusTrap` e fecham com Esc (G4).
- Barra de progresso com `aria-label`, `aria-valuemin` e `aria-valuemax` (G5).
- Placar com rótulos de no mínimo 11 px e grade que se reorganiza em telas pequenas (G6).
- Animações respeitam `useReducedMotion` (sistema **ou** painel do site) (G7).

### 2.4 Correções por jogo

| Jogo | Correção |
|------|----------|
| Quiz | Tempo ajustável e pausável; aviso aos 5 s; atalhos `1`–`4` e `A`–`D`; foco vai para o retorno da resposta e depois para a próxima pergunta. |
| Swipe | Tempo ajustável e pausável; aviso aos 5 s. |
| Ordem correta | Foco acompanha o card movido; rótulos com o texto da etapa; ✓/✗ e texto além da cor; anúncio de cada movimento. |
| Flow | **Modo lista**: para cada conceito, a pessoa escolhe a letra da definição. Ao acertar, o caminho da solução é desenhado sozinho no tabuleiro. Mantém o objetivo pedagógico (associar conceito e definição) sem exigir o quebra-cabeça espacial. ARIA corrigido (`role="grid"` com linhas e células) e caminho errado com marcação além da cor. |
| Caça-palavras | Tabindex itinerante (um Tab entra no tabuleiro, setas andam dentro); tecla `L` lê a linha e `C` a coluna da letra em foco; retorno quando a seleção não forma palavra; janela de dica acessível; dica sem piscar com animações reduzidas. |
| Cruzadinha | Tab volta a sair do tabuleiro; troca de palavra com `Page Up`/`Page Down` ou pela lista de pistas; anúncio inclui a pista; ✓/✗ além da cor. |

---

## 3. Entrega

Branch `feat/acessibilidade-jogos`, a partir do `main`, em commits separados:

1. Este plano.
2. Preferências dos jogos + tutorial interativo.
3. Correções na casca dos jogos.
4. Correções em cada jogo.
5. Seção "Jogos" em `ACESSIBILIDADE.md`.

### Como testar

- Teclado: jogar cada fase só com Tab, setas, Enter, Espaço e Esc.
- Leitor de tela: NVDA + Firefox no Windows e TalkBack + Chrome no Android.
- Celular de 320 px de largura, em pé e deitado, e zoom de 200%.
- Painel de acessibilidade: "Reduzir animações", tema escuro e alto contraste.
