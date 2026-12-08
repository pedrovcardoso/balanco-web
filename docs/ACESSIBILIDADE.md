# Documentação de Acessibilidade — Balanço Cidadão

O site é usado principalmente no celular, pelo público em geral. Este documento descreve o painel de acessibilidade, como os temas, o modo leitura e a navegação por teclado funcionam por dentro, e as regras que todo componente novo precisa seguir para não quebrá-los.

Referências: **WCAG 2.2 nível AA** e **eMAG**.

- WCAG 2: https://www.w3.org/WAI/standards-guidelines/wcag/
- eMAG: https://www.gov.br/governodigital/pt-br/acessibilidade-e-usuario/acessibilidade-digital/modelo-de-acessibilidade

---

## 1. Visão geral

O painel de acessibilidade é uma janela lateral (drawer) aberta pelo botão **Acessibilidade** no cabeçalho ou por `Alt + 2`. As escolhas ficam salvas no `localStorage` e viram atributos no `<html>`. O CSS reage a esses atributos.

```
Painel  →  AccessibilityContext  →  <html data-theme="dark" data-reading-mode="true" ...>  →  themes.css / theme-palettes.css
```

Nenhuma página precisa saber qual tema está ativo. Basta usar classes do Tailwind e HTML semântico. As exceções estão na seção 6 (marcadores).

---

## 2. Arquivos

| Arquivo | Responsabilidade |
|---------|-----------------|
| [`AccessibilityContext.jsx`](../site/src/shared/contexts/AccessibilityContext.jsx) | Estado, persistência e atributos no `<html>` |
| [`AccessibilityDrawer.jsx`](../site/src/shared/components/a11y/AccessibilityDrawer.jsx) | O painel |
| [`themes.css`](../site/src/styles/themes.css) | Variáveis de cada tema, cores fixas, modo leitura, fontes e espaçamentos |
| [`theme-palettes.css`](../site/src/styles/theme-palettes.css) | Paleta do Tailwind refeita para cada tema. **Gerado**, não editar à mão |
| [`gerar-paletas-tema.mjs`](../site/scripts/gerar-paletas-tema.mjs) | Gera o arquivo acima: `node scripts/gerar-paletas-tema.mjs` (rodar de novo ao atualizar o Tailwind) |
| [`global.css`](../site/src/styles/global.css) | `.sr-only`, `.leitura-mostrar`, `scroll-padding`, rolagem suave |
| [`RouteAnnouncer.jsx`](../site/src/shared/components/a11y/RouteAnnouncer.jsx) | Título da aba e foco no `h1` a cada troca de página |
| [`SkipLink.jsx`](../site/src/shared/components/a11y/SkipLink.jsx) | Link "Pular para o conteúdo principal" |
| [`VLibrasWidget.jsx`](../site/src/shared/components/a11y/VLibrasWidget.jsx) e [`utils/vlibras.js`](../site/src/shared/utils/vlibras.js) | Carrega o VLibras e abre o tradutor pelo painel ou por `Alt + 3` |
| [`ReadingGuide.jsx`](../site/src/shared/components/a11y/ReadingGuide.jsx) | Régua e guia de leitura |
| [`SVGFilters.jsx`](../site/src/shared/components/a11y/SVGFilters.jsx) | Filtros de daltonismo |
| [`useReducedMotion.js`](../site/src/shared/hooks/useReducedMotion.js) | `true` se o sistema **ou** o painel pedem menos movimento |
| [`useFocusTrap.js`](../site/src/shared/hooks/useFocusTrap.js) | Prende o foco dentro de janelas modais |
| [`useCoresGrafico.js`](../site/src/features/balanco-na-pratica/hooks/useCoresGrafico.js) | Cores de texto e barras dos gráficos ECharts por tema |
| [`Header.jsx`](../site/src/shared/components/layout/Header.jsx) | Botão do painel e atalhos `Alt + 1/2/3` |

Chave no `localStorage`: `bc_a11y_preferences_v2`.

> [!IMPORTANT]
> O valor do contexto espalha as preferências na raiz: use `ctx.theme`, `ctx.readingMode`, `ctx.reduceMotion`. **Não existe** `ctx.settings.theme`. Esse engano já fez o "reduzir animações" e as cores dos gráficos pararem de funcionar.

---

## 3. O painel

Quatro abas:

| Aba | Recursos |
|-----|----------|
| **Navegação** | Destacar links e botões, régua de leitura, guia de linha, **modo leitura**, cursor grande, ocultar imagens, **reduzir animações**, leitor de voz (TTS) |
| **Texto** | Tamanho (80% a 150%), espaçamento entre linhas (5 níveis), entre letras (5 níveis), fonte (Nunito, Atkinson Hyperlegible, Lexend, OpenDyslexic) |
| **Cores** | Tema (Padrão, Escuro, Sépia, Alto contraste escuro, Alto contraste claro), filtros de daltonismo (opcionais, clicar de novo desliga), inverter cores, monocromático |
| **Atalhos** | Lista de atalhos e botão **Abrir o VLibras** |

### Atalhos de teclado

| Atalho | Ação |
|--------|------|
| `Alt + 1` | Vai para o conteúdo principal (`#main-content`) |
| `Alt + 2` | Abre o painel de acessibilidade |
| `Alt + 3` | Abre o VLibras |
| `Esc` | Fecha painel, menus, janelas e dicas |
| `Tab` / `Shift + Tab` | Avança / volta entre elementos |

Os atalhos usam `event.code` (`Digit1`), não `event.key`, porque no Mac o `Alt + 1` produz "¡".

---

## 4. Temas de cor

Cada tema troca duas coisas:

1. **A paleta do Tailwind** (`theme-palettes.css`): no escuro, `bg-white`, `bg-slate-50`, `text-slate-900` etc. passam a apontar para cores escuras e claras invertidas, com contraste de pelo menos 4,5:1. Por isso qualquer card feito com classes do Tailwind já acompanha o tema sem regra extra.
2. **Variáveis da página** (`themes.css`): `--a11y-bg`, `--a11y-surface`, `--a11y-text`, `--a11y-text-2`, `--a11y-border`, `--a11y-link`, `--a11y-focus`.

O que **não** passa pela paleta e precisa de cuidado:

- **Cores arbitrárias** (`bg-[#fdf6e3]`, `text-[#5d2b0a]`) e **cores inline** (`style={{ color }}`). O `themes.css` trata fundos claros arbitrários como superfície do tema e textos com cor fixa como texto do tema. Se o elemento precisa manter a cor (capa de livro, selo, botão de área), use `data-cor-fixa` (seção 6).
- **Gráficos em canvas** (ECharts): não leem CSS. Use `useCoresGrafico()` para as cores de texto, grade e barras, e inclua `cores` nas dependências do `useMemo` da opção.
- **CSS próprio de página** (`balanco.css`, `historia.css`, `.page-shell` da trilha): tem regras específicas em `themes.css`. Ao criar uma cor nova nesses arquivos, confira nos cinco temas.

---

## 5. Modo leitura

Ativado por `html[data-reading-mode='true']`. Afeta só o `#main-content`: cabeçalho, rodapé e painel continuam iguais.

O objetivo é transformar a página num texto corrido de uma coluna, nas cores do tema ativo, como um artigo:

- **Some**: cenário, fundo animado, ícones e enfeites (`aria-hidden="true"`), `img`, `svg`, `canvas`, `[role=img]`, bordas, sombras e fundos de cards.
- **Vira bloco**: `div`, `section`, `li`, cards e grades viram blocos empilhados, alinhados à esquerda, sem posicionamento absoluto, colunas ou alturas fixas.
- **Fica em linha**: `span`, `strong`, `small`, `em` etc. viram texto corrido dentro do parágrafo, com espaço entre eles. Quebras `<br>` dentro de títulos e parágrafos são ignoradas.
- **Espaço**: blocos irmãos ganham `1rem` entre si; itens de `role="list"` ganham `1.25rem`.
- **Continuam funcionando**: links, botões, campos e grupos de botões (`role="group"`, `tablist`, `radiogroup`), que ficam lado a lado.
- **Botão só com ícone** e `aria-label`: o nome aparece como texto.
- **Tabelas**: largura total, com linhas separadas.

Fica a critério do componente decidir o que é imagem de conteúdo e o que precisa de texto extra. Para isso existem os marcadores da próxima seção.

---

## 6. Marcadores para quem escreve componentes

| Marcador | Quando usar | Exemplo no código |
|----------|-------------|-------------------|
| `data-cor-fixa` | O fundo deve ter a mesma cor em todos os temas. O texto dentro também é preservado | Capas dos livros do Balanço, botão "Resgatar medalha", "Próxima área" |
| `data-fundo-area` | Fundo pintado com a cor da área (inline) que deve virar a superfície do tema | Ícones e números da página da área |
| `data-leitura-imagem` | A imagem conta a história e **fica** no modo leitura | Páginas da HQ, foto de capa da área |
| `figure` + `figcaption` | Imagem com legenda também fica no modo leitura | — |
| `data-leitura-conteudo` (em `role="img"`) | Um "gráfico" feito de texto que deve aparecer como texto no modo leitura | Barras do capítulo de Relatórios Fiscais |
| `.leitura-mostrar` | Texto oculto na tela (como `.sr-only`), mas mostrado no modo leitura. Use para dar contexto que o layout visual dava | "Etapa 1:", "ODS 3:", lista de dados dos gráficos |
| `aria-hidden="true"` | Enfeites, números decorativos, ícones. Some do leitor de tela **e** do modo leitura | Números das etapas, fitas das medalhas |
| `role="list"` / `role="listitem"` | Grades de cards que são, na verdade, uma lista | Esferas de governo, números fiscais |
| `data-animated-background` | Fundo animado: para com "reduzir animações" e some no modo leitura | `AnimatedBackground.jsx` |
| `data-site-header` / `data-site-footer` | Cabeçalho e rodapé fora das regras de página | `Header.jsx`, `Footer.jsx` |

Regras práticas:

- Número e rótulo que formam uma frase ("R$ 612" + "per capita em Minas") devem estar no **mesmo parágrafo**, como `<strong>` e `<span>` com classe `block`. Assim o modo leitura e o leitor de tela leem "R$ 612 per capita em Minas".
- Em JSX, escreva `{' '}` antes de um `<br />` dentro de títulos. Sem isso, as palavras se juntam no modo leitura ("BalançoCidadão").
- Não use `aria-label` em `div` ou `span` sem papel; o leitor de tela ignora. Dê um papel (`role="group"`, `role="list"`) ou use um título.
- Todo gráfico (`role="img"`) precisa de uma alternativa em texto com os números. Em Balanço em Dados use [`DadosDoGrafico`](../site/src/features/balanco-na-pratica/components/DadosDoGrafico.jsx): fica oculto na tela, é lido pelo leitor de tela e aparece no modo leitura.
- Para alternar uma versão do componente no modo leitura (como a HQ), leia `useContext(AccessibilityContext)?.readingMode`. Exemplo: `FlipBook.jsx` troca o livro animado por [`QuadrinhosLeitura.jsx`](../site/src/features/historia/components/QuadrinhosLeitura.jsx), com as páginas em sequência e as falas em texto.

---

## 7. Movimento reduzido

"Reduzir animações" no painel **ou** `prefers-reduced-motion` no sistema:

- `html[data-reduce-motion='true']` zera transições e animações CSS.
- O fundo animado para (`data-animated-background`).
- A rolagem suave é desligada.
- Componentes com animação em JavaScript devem usar `useReducedMotion()`, que considera as duas fontes.
- Classes `motion-safe:` do Tailwind só olham o sistema. Para efeitos importantes, prefira `useReducedMotion()`.

---

## 8. Navegação por teclado e leitor de tela

### Entre páginas

O site é uma SPA. Sem ajuda, o leitor de tela não percebe a troca de página e o foco fica no link clicado. O `RouteAnnouncer`, a cada troca de rota:

1. Volta a rolagem para o topo.
2. Espera o `h1` da nova página aparecer (até 5 s, porque várias páginas carregam dados).
3. Atualiza o título da aba: `<h1> · Balanço Cidadão`.
4. Põe o foco no `h1` (com `tabindex="-1"`). O leitor de tela anuncia o título.

No primeiro carregamento o foco não é movido. **Toda página precisa de um único `h1`** dentro de `#main-content`.

### Foco visível e não coberto

- O cabeçalho é fixo e o botão do VLibras flutua no rodapé. `scroll-padding-top: 5rem` e `scroll-padding-bottom: 5.5rem` em `html` fazem o navegador rolar o elemento focado para fora dessas áreas (WCAG 2.4.11).
- O anel de foco usa `--a11y-focus` em cada tema.

### Padrões por componente

| Componente | Comportamento |
|------------|---------------|
| Painel, login, janelas de fase, medalha, conquista e exclusão de conta | `role="dialog"`, `aria-modal`, foco preso (`useFocusTrap`), `Esc` fecha e o foco volta ao botão que abriu |
| Menu do perfil | Padrão disclosure (botão com `aria-expanded`, sem `role="menu"`). `Esc` fecha e devolve o foco ao botão |
| Cards de ODS | Cada card é focável. A dica abre com foco, passar o mouse ou `Enter`. `Esc` esconde a dica sem tirar o foco (WCAG 1.4.13) |
| Estante do Balanço | Abrir um livro leva o foco ao título do capítulo. "Voltar para a estante" devolve o foco ao livro aberto |
| Trilha de jogos | Selo da seção e fases ficam na ordem do DOM, então o `Tab` segue a trilha. O nome da fase inclui as estrelas ("2 de 3 estrelas") |
| HQ (História) | Setas do teclado viram páginas só quando o foco está no livro ou nos controles dele, não em qualquer lugar da página |
| Mapa de áreas (`/dados`) | Os pinos no desenho são só visuais (`aria-hidden`). A navegação é pela lista de áreas logo abaixo, que tem os mesmos links |
| Mapa de regiões | Botão "Ver tabela das regiões" mostra os valores em tabela |

---

## 9. VLibras

O plugin do Governo Federal é carregado em todas as páginas. A versão atual desenha o botão flutuante (mãozinha azul, **lado direito**) dentro de um **shadow DOM** em `#vlibras-access-wrapper`. O `[vw-access-button]` do nosso HTML é só o ponto de montagem e não abre nada. Para abrir o tradutor por código, use `abrirVLibras()` de [`utils/vlibras.js`](../site/src/shared/utils/vlibras.js).

Limitação conhecida: o plugin cria um elemento focável vazio (`#vlibras-access-wrapper`) no fim da ordem do `Tab`. Ele é de terceiros e não foi alterado.

---

## 10. Como testar uma página

Faça em celular (ou emulação de 390 px) e em 320 px de largura.

1. **axe** (extensão axe DevTools ou Lighthouse): zero violações sérias ou críticas nos cinco temas e no modo leitura. A violação moderada `region` vem do VLibras e pode ser ignorada.
2. **Temas**: percorra a página inteira em Escuro, Sépia e nos dois Alto contraste. Procure cards que ficaram claros no escuro, texto ilegível e gráficos com texto escuro sobre fundo escuro.
3. **Modo leitura**: o texto deve ler de cima a baixo como um artigo. Procure texto centralizado, palavras coladas, número separado do seu rótulo, itens sem espaço entre si, informação que só existia num gráfico ou imagem.
4. **Teclado**: só com `Tab`, `Shift + Tab`, `Enter`, `Espaço` e `Esc`. Todo controle precisa ser alcançável, ter foco visível, não ficar escondido sob o cabeçalho, e a ordem deve seguir a leitura. Janelas devem prender o foco e devolvê-lo ao fechar.
5. **Troca de página**: ao navegar, o título da aba muda e o foco vai para o `h1`.
6. **Reduzir animações**: nada se move, incluindo o fundo.
7. **Rolagem horizontal**: em 320 px não pode haver rolagem lateral.

---

## 11. Checklist de publicação

- [ ] Um único `h1` dentro de `#main-content`, títulos em ordem lógica
- [ ] Imagens informativas com `alt`; decorativas com `alt=""` ou `aria-hidden`
- [ ] Imagem que conta a história tem `data-leitura-imagem` ou legenda
- [ ] Gráficos têm alternativa em texto com os números
- [ ] Cores arbitrárias ou inline conferidas nos cinco temas; `data-cor-fixa` só onde a cor precisa ficar
- [ ] Número e rótulo no mesmo parágrafo
- [ ] Botões são `<button>`; links têm texto descritivo; botões só com ícone têm `aria-label`
- [ ] Tudo funciona pelo teclado, com foco visível e não coberto
- [ ] Janelas: `role="dialog"`, foco preso, `Esc` fecha, foco volta
- [ ] Campos com `<label>`; erros com `aria-invalid` e texto
- [ ] Nada depende só de cor
- [ ] Animações respeitam `useReducedMotion()`
- [ ] Sem rolagem horizontal em 320 px

---

## 12. O que o painel não substitui

O painel melhora a experiência, mas não corrige HTML mal estruturado. Ele não substitui `<label>` em formulários, textos alternativos, hierarquia de títulos, contraste no design original, navegação por teclado dos componentes, mensagens de erro acessíveis nem semântica correta de botões, links, listas e tabelas.

---

## 13. Jogos

Os jogos da trilha (`site/src/features/jogo/`) seguem as mesmas regras do site e têm algumas peças próprias. O diagnóstico e as decisões estão em [`docs/plan/acessibilidade-jogos.md`](plan/acessibilidade-jogos.md).

### Tutorial de cada fase

Toda fase abre com `GameTutorial` (`components/tutorial/`), em três passos:

1. **Como jogar**: um treino interativo do jogo (`treinos/`), sem valer pontos.
2. **Controles**: abas com toque, teclado e leitor de tela. No teclado dá para apertar as teclas e ver qual ação cada uma faz.
3. **Ajustes**: tempo, sons, modo do jogo de ligar e o botão que abre o painel de acessibilidade do site.

O texto e os controles de cada jogo ficam em `tutorialContent.js`. **Quem muda um controle no jogo muda também esse arquivo.** Durante a partida, o botão "Como jogar" do placar abre o mesmo tutorial como janela (foco preso, `Esc` fecha) e pausa o jogo.

### Preferências dos jogos

Ficam em `useGamePreferences` (chave `bc_jogos_preferencias_v1` no `localStorage`):

| Preferência | Opções | Efeito |
| --- | --- | --- |
| `tempo` | normal, dobro, livre | Multiplica o tempo das perguntas ou remove o limite (WCAG 2.2.1) |
| `sons` | ligado/desligado | Sons de acerto, erro, aviso e vitória. Começa desligado; tudo que soa também aparece na tela |
| `flowModo` | tabuleiro, lista | No jogo de ligar, troca o desenho de caminhos por seletores |
| `tutorial` | sempre, primeira vez | Se o tutorial já visto aparece completo ou resumido |

### Contrato da casca com os jogos

`GameShell` passa para cada engine:

- `paused`: verdadeiro com a ajuda ou a janela de saída abertas. A engine não aceita jogadas e o cronômetro (`useCountdown`) para.
- `preferences`: as preferências acima. Para tempo, use `tempoAjustado(segundos, preferences.tempo)`.
- `onFeedback({ correct, mensagem, anunciar })`: mostra o selo "Certo!"/"Não foi dessa vez" com ícone, toca o som e lê `mensagem` no leitor de tela. Use `anunciar: false` quando a própria engine já anuncia (por exemplo, por um `Toast`).

### Controles por jogo

| Jogo | Teclado | Leitor de tela e alternativas |
| --- | --- | --- |
| Quiz | `1`–`9` ou `A`–`E` escolhem; `Enter` avança | Foco vai para a pergunta; o retorno diz a resposta certa e a explicação |
| Classificação | `←`/`→` classificam | Botões visíveis fazem o mesmo que arrastar |
| Ordenação | `Alt`+`↑`/`↓` movem o item | Botões Subir/Descer; cada movimento é anunciado; ✓/✗ além da cor |
| Ligação | Setas andam, `Enter` liga | Modo lista com um seletor por conceito |
| Caça-palavras | Setas andam, `Enter` marca início e fim, `L`/`C` leem linha e coluna, `Esc` desfaz | Um só `Tab` entra na grade (tabindex itinerante) |
| Cruzadinha | Letras escrevem, setas andam, `Page Up`/`Page Down` trocam de palavra, `Enter` troca a direção no cruzamento | `Tab` sai para a lista de pistas; a pista é anunciada; palavra certa ou errada é falada e marcada com ✓/✗ |

### Ao criar ou mudar um jogo

- [ ] Toda jogada tem caminho por teclado e por botão, sem exigir arrastar
- [ ] Respeita `paused` e o tempo de `useCountdown`
- [ ] Acerto e erro chegam por `onFeedback` (ou por anúncio próprio, com `anunciar: false`)
- [ ] Estado nunca só por cor: ícone, texto ou ✓/✗
- [ ] Sem `Tab` capturado; grades usam tabindex itinerante
- [ ] Animações e pulsos desligados com movimento reduzido
- [ ] `tutorialContent.js` e o treino do tutorial batem com os controles reais
- [ ] Testado em 320 px de largura
