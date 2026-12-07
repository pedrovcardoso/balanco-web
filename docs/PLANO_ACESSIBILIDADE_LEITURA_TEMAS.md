# Plano de Implementação: Acessibilidade 100% — Modo Leitura e Temas de Cores

**Branch:** `feat/acessibilidade-leitura-temas`  
**Objetivo:** Corrigir de forma definitiva o **Modo Leitura** e os **Temas de Cores** trabalhando **página por página**, garantindo que não haja elementos quebrados, textos ilegíveis ou layouts desorganizados.

---

## 1. Diagnóstico Real (Visualizado nas Telas)

1. **Modo Leitura atual não é "Plain Text":**
   - Mantém a imagem de fundo da paisagem, deixando textos escuros sobre o verde da grama (baixo contraste).
   - Mantém cards coloridos, zigue-zague e posicionamentos (`position`, `grid`, `transform`), apenas removendo o fundo do container pai.
   - **O que deve ser:** Layout 100% linear, fundo sólido limpo (respeitando o tema ativo), sem paisagens/imagens decorativas, sem `position` ou deslocamentos laterais — apenas hierarquia limpa de títulos, parágrafos, listas e links (`h1-h6`, `p`, `span`, `strong`, `em`, `ul/li`, `a`).

2. **Temas de Cores (Escuro, Sépia, Alto Contraste) incompletos:**
   - No Modo Escuro, apenas o fundo da página (`#0f172a`) e o `header` mudam; os cards internos continuam bege/brancos com texto escuro.
   - No `header`, a imagem/texto da marca **Governo de Minas | SCCG** fica escura sobre o fundo escuro, perdendo contraste.
   - **O que deve ser:** Cada página e componente deve ter seus estilos mapeados para o tema ativo (via variáveis CSS + regras específicas por página).

---

## 2. Estratégia de Implementação

### Frente A: Modo Leitura ("Plain Text" Estruturado)
Em `themes.css` (`html[data-reading-mode='true']`):
- [ ] **A.1 Fundo sólido e remoção de cenário:** Remover `background-image` de `body`, `#root`, `.home-page`, etc., aplicando fundo sólido do tema ativo.
- [ ] **A.2 Reset de layout e posicionamento:**
  - Forçar `position: static !important`, `transform: none !important`, `float: none !important` dentro de `#main-content`.
  - Converter `grid` e `flex` decorativos em fluxo vertical simples (`display: block !important`), exceto controles essenciais de formulário/botões.
  - Remover bordas, sombras, cantos arredondados e cores de fundo de cards (`border: none`, `box-shadow: none`, `background: transparent`).
- [ ] **A.3 Tipografia e links puros:**
  - Apenas hierarquia clara de texto (`h1..h6`, `p`, `li`, `strong`, `em`), links sublinhados e botões simples e legíveis.
  - Cores herdadas das variáveis do tema ativo (funciona em Padrão, Escuro, Sépia e Alto Contraste).

### Frente B: Temas de Cores — Página por Página
- [ ] **B.1 Layout Global (`Header`, `Footer`, `AccessibilityDrawer`):**
  - Corrigir contraste da logo **Governo de Minas | SCCG** no Modo Escuro e Alto Contraste Escuro (filtro `brightness(0) invert(1)` ou versão clara).
  - Garantir que todos os botões, inputs e links do cabeçalho/rodapé sigam os tokens do tema.
- [ ] **B.2 Página Inicial (`HomePage` / Trilha do Tesouro):**
  - Adaptar cards das etapas (`01` a `05`), card final (`Cidadão Fiscal Nota A!`), badges (`Pendente`), trilha pontilhada e placa de boas-vindas para Escuro, Sépia e Alto Contraste.
- [ ] **B.3 Página do Balanço (`BalancoPage` e Capítulos 1, 2 e 3):**
  - Adaptar `balanco.css` (fundo de caderno pautado, `.fiscal-glossary`, `.pte-case`, `.concept-card`, `CaminhoDespesaTrilha`, `QuizChallengeBanner`) para todos os temas.
- [ ] **B.4 Demais Páginas (`HistoriaPage`, `DadosPage` / Balanço na Prática, `TrilhaJogosPage`, `ConquistasPage`, `SaibaMaisPage`):**
  - Revisar e aplicar tokens de tema em cada uma individualmente, incluindo gráficos e modais.

---

## 3. Ordem de Execução Sugerida

1. **Passo 1:** Corrigir `Header` (logo no modo escuro) + `themes.css` base (variáveis de tema + Modo Leitura "plain text" real).
2. **Passo 2:** Ajustar **Página Inicial (`HomePage`)** para 100% de compatibilidade com Modo Leitura e todos os Temas de Cores.
3. **Passo 3:** Ajustar **Página do Balanço (`BalancoPage`)** e capítulos.
4. **Passo 4:** Ajustar **História**, **Balanço na Prática (`/dados`)**, **Jogos** e **Saiba Mais**.
5. **Passo 5:** Validação visual e contraste WCAG 2.1 AA/AAA em todas as telas.
