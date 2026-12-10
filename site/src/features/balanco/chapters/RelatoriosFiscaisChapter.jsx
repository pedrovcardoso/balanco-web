import { Icon } from '@iconify/react';
import BalancoPraticaBanner from '../components/BalancoPraticaBanner.jsx';
import CaminhoDespesaTrilha from '../components/CaminhoDespesaTrilha.jsx';
import JogoBolinhas from '../components/JogoBolinhas.jsx';
import NaPratica from '../components/NaPratica.jsx';
export default function RelatoriosFiscaisChapter() {
  return (
    <>
    <section aria-labelledby={'balance-title'} className={'content-section balance-section'} id={'balanco-geral'}>
      <header className={'balance-heading'}>
        <span className={'section-tag'}>
          Prestação de contas
        </span>
        <h3 id={'balance-title'}>
          Balanço Geral do Estado
        </h3>
        <p>
          É a prestação de contas anual do Governo de Minas, preparada pela Contadoria-Geral do Estado.
        </p>
      </header>
      <div className={'balance-intro'}>
        <div className={'balance-icon'}>
          <Icon icon="fa6-solid:clock" aria-hidden="true"  />
        </div>
        <div>
          <p>
            O Balanço Geral do Estado reúne, de forma organizada:
          </p>
          <ul>
            <li>
              tudo o que o Estado arrecadou;
            </li>
            <li>
              tudo o que foi gasto;
            </li>
            <li>
              onde o dinheiro foi aplicado;
            </li>
            <li>
              o que o Estado tem (bens e direitos, o chamado ativo) e o que ele deve (dívidas e obrigações, o passivo).
            </li>
          </ul>
        </div>
      </div>
      <NaPratica titulo="Como o extrato e a declaração de bens de uma família">
        <p>
          O extrato do banco mostra o dinheiro que entrou e saiu no mês. A declaração de bens mostra o que a família tem (casa, carro, poupança) e o que deve (financiamento, cartão).
        </p>
        <p>
          O Balanço Geral faz as duas coisas para o Estado inteiro: mostra o que entrou e saiu durante o ano e a situação do patrimônio no dia 31 de dezembro.
        </p>
      </NaPratica>
      <div className={'transparency-message'}>
        <Icon icon="solar:eye-bold-duotone" aria-hidden="true"  />
        <div>
          <h4>
            Transparência que se transforma em cidadania
          </h4>
          <p>
            O Balanço mostra se os recursos públicos foram utilizados com responsabilidade e permite que qualquer pessoa acompanhe e fiscalize a gestão.
          </p>
        </div>
      </div>
      <a aria-describedby={'balance-link-note'} className={'balance-access'} href={'https://www.fazenda.mg.gov.br/governo/contadoria_geral/relatorio_contabil/'} rel={'noopener noreferrer'} target={'_blank'}>
        <Icon icon="fa6-solid:link" aria-hidden="true"  />
        <span>
          <strong>
            Acessar o Balanço Geral do Estado de Minas Gerais
          </strong>
          <small id={'balance-link-note'}>
            O endereço será aberto em uma nova guia.
          </small>
        </span>
        <Icon icon="fa6-solid:arrow-up-right-from-square" aria-hidden="true"  />
      </a>
      <JogoBolinhas secao="balanco-geral" />
    </section>
    <section aria-labelledby={'revenue-title'} className={'content-section revenue-section'} id={'receitas-despesas'}>
      <header className={'revenue-heading'}>
        <span className={'section-tag'}>
          Você sabia?
        </span>
        <h3 id={'revenue-title'}>
          Arrecadação e despesa
        </h3>
        <p>
          Receita é o dinheiro que entra nos cofres do Estado. Despesa é o dinheiro que sai para manter os serviços públicos e fazer investimentos.
        </p>
      </header>
      <div className={'money-concepts'}>
        <article className={'money-card income-card'}>
          <Icon icon="solar:wallet-money-bold-duotone" aria-hidden="true"  />
          <div>
            <span>
              Arrecadação
            </span>
            <p>
              É o dinheiro que entra para o Estado: impostos (como ICMS e IPVA), taxas, repasses da União e rendimentos de aplicações. Cada centavo recebido precisa ser registrado e classificado.
            </p>
          </div>
        </article>
        <article className={'money-card expense-card'}>
          <Icon icon="solar:wallet-money-bold-duotone" aria-hidden="true"  />
          <div>
            <span>
              Despesa
            </span>
            <p>
              É o uso desse dinheiro: pagar professores, médicos e policiais, comprar remédios, manter escolas funcionando e fazer obras.
            </p>
          </div>
        </article>
      </div>
      <div role={'list'} aria-label={'Resumo das receitas e despesas de Minas Gerais em 2025'} className={'fiscal-numbers'}>
        <article role={'listitem'}>
          <span className={'metric-label'}>
            Receitas em 2025
          </span>
          <strong>
            R$ 132,67 bilhões
          </strong>
          <ul>
            <li>
              Impostos e taxas: R$ 73,43 bilhões
            </li>
            <li>
              Transferências correntes: R$ 24,27 bilhões
            </li>
            <li>
              Receita patrimonial: R$ 8,34 bilhões
            </li>
          </ul>
        </article>
        <article role={'listitem'}>
          <span className={'metric-label'}>
            Despesas em 2025
          </span>
          <strong>
            R$ 131,56 bilhões
          </strong>
          <small className={'metric-note'}>
            Principais gastos do dia a dia (despesas correntes):
          </small>
          <ul>
            <li>
              Pessoal e encargos sociais: R$ 83,06 bilhões — 69,6%
            </li>
            <li>
              Juros e encargos da dívida: R$ 3,42 bilhões — 2,87%
            </li>
            <li>
              Outras despesas correntes: R$ 32,89 bilhões — 27,6%
            </li>
          </ul>
        </article>
      </div>
      <aside className={'surplus-callout'}>
        <Icon icon="solar:chart-2-bold-duotone" aria-hidden="true"  />
        <div>
          <small>
            Resultado orçamentário de 2025
          </small>
          <strong>
            Superávit de R$ 1,11 bilhão
          </strong>
          <p>
            Minas Gerais arrecadou mais do que gastou.
          </p>
        </div>
      </aside>

      <NaPratica titulo="Gasto do dia a dia ou investimento?" icone="solar:wallet-money-bold-duotone">
        <div className="na-pratica-duas">
          <div>
            <strong>Despesa corrente</strong>
            <p>Mantém o serviço funcionando: salário da professora, merenda, conta de luz do hospital, combustível da viatura.</p>
          </div>
          <div>
            <strong>Despesa de capital</strong>
            <p>Aumenta o patrimônio do Estado: construir um hospital, comprar ambulâncias, asfaltar uma rodovia.</p>
          </div>
        </div>
        <p>
          A diferença importa por causa da chamada regra de ouro: o Estado pode pegar empréstimo para investir, mas não para pagar as despesas do dia a dia. É como uma família que financia a casa própria, mas não deveria pegar empréstimo para pagar a conta do supermercado.
        </p>
      </NaPratica>

      <NaPratica titulo="Como o Estado sabe quanto vai arrecadar?" icone="solar:chart-2-bold-duotone">
        <p>
          O orçamento é feito antes de o ano começar, então a receita é uma previsão. Para fazê-la, o Estado olha quanto arrecadou nos anos anteriores, a inflação, o crescimento da economia e as mudanças nas leis de impostos.
        </p>
        <p>
          A Lei de Responsabilidade Fiscal proíbe inflar essa previsão para que caibam mais gastos no papel. Durante o ano, a arrecadação real é comparada com a prevista a cada dois meses e, se vier menor, os gastos precisam ser ajustados.
        </p>
        <p>
          Também entra na conta o dinheiro que o Estado decide <strong>não</strong> cobrar, como isenções e outros benefícios fiscais. Eles precisam estar previstos em lei, e a Lei de Diretrizes Orçamentárias publica uma estimativa de quanto deixam de entrar.
        </p>
      </NaPratica>

      <JogoBolinhas secao="receitas-despesas" />
    </section>
    <section aria-labelledby={'fiscal-title'} className={'content-section fiscal-concepts-section'} id={'conceitos-fiscais'}>
      <header className={'fiscal-heading'}>
        <span className={'section-tag'}>
          Glossário fiscal
        </span>
        <h3 id={'fiscal-title'}>
          Conceitos importantes
        </h3>
        <p>
          Palavras que aparecem nos relatórios do governo, explicadas de um jeito simples.
        </p>
      </header>

      {/* TRILHA DIDÁTICA INTERATIVA EM 3 PASSOS (EMPENHO, LIQUIDAÇÃO E PAGAMENTO) */}
      <CaminhoDespesaTrilha />

      <dl className={'fiscal-glossary'}>
        <div>
          <dt>
            <Icon icon="solar:document-text-bold-duotone" aria-hidden="true"  />
            Despesas obrigatórias
          </dt>
          <dd>
            Gastos que o Estado é obrigado por lei a fazer, sem poder escolher: salários, aposentadorias, repasses aos municípios e os valores mínimos de saúde e educação. Sobra pouco espaço para decidir o resto.
          </dd>
        </div>
        <div>
          <dt>
            <Icon icon="fa6-solid:coins" aria-hidden="true"  />
            Dívida pública
          </dt>
          <dd>
            Tudo o que o Estado deve a terceiros: empréstimos, financiamentos, títulos públicos e precatórios (dívidas que a Justiça mandou pagar).
          </dd>
        </div>
        <div>
          <dt>
            <Icon icon="solar:calendar-bold-duotone" aria-hidden="true"  />
            Restos a pagar
          </dt>
          <dd>
            Contas que o Estado assumiu (empenhou) em um ano, mas só vai pagar no ano seguinte. Exemplo: uma reforma contratada em novembro e entregue em fevereiro.
          </dd>
        </div>
        <div>
          <dt>
            <Icon icon="fa6-solid:calculator" aria-hidden="true"  />
            Receita Corrente Líquida — RCL
          </dt>
          <dd>
            É a receita do Estado depois de descontar o que, por lei, já não pertence a ele, como a parte do ICMS e do IPVA que vai para os municípios.
          </dd>
          <p>
            Funciona como a "renda líquida" do Estado. É a régua usada para medir os limites da Lei de Responsabilidade Fiscal: com pessoal, dívida e outros.
          </p>
        </div>
      </dl>
      <JogoBolinhas secao="conceitos-fiscais" />
    </section>
    <section aria-labelledby={'rgf-title'} className={'content-section rgf-section'} id={'rgf'}>
      <header className={'rgf-heading'}>
        <span className={'section-tag'}>
          Lei de Responsabilidade Fiscal
        </span>
        <h3 id={'rgf-title'}>
          Relatório de Gestão Fiscal
        </h3>
        <p>
          O RGF mostra se o governo está respeitando os limites que a lei impõe para gastar e se endividar.
        </p>
      </header>
      <div className={'rgf-overview'}>
        <div className={'rgf-law'}>
          <Icon icon="solar:document-text-bold-duotone" aria-hidden="true"  />
          <div>
            <h4>
              Obrigatório pela LRF
            </h4>
            <p>
              A Lei de Responsabilidade Fiscal (Lei Complementar nº 101/2000) obriga o Estado a publicar o RGF a cada quatro meses.
            </p>
          </div>
        </div>
        <p>
          O relatório funciona como um check-up das contas: confere cinco pontos em que a lei põe limites para proteger o dinheiro público.
        </p>
      </div>
      <div role={'list'} aria-label={'Aspectos acompanhados pelo Relatório de Gestão Fiscal'} className={'rgf-checks'}>
        <article role={'listitem'}>
          <Icon icon="solar:users-group-rounded-bold-duotone" aria-hidden="true"  />
          <span>
            Despesa com pessoal
          </span>
        </article>
        <article role={'listitem'}>
          <Icon icon="fa6-solid:coins" aria-hidden="true"  />
          <span>
            Dívida pública
          </span>
        </article>
        <article role={'listitem'}>
          <Icon icon="solar:wallet-money-bold-duotone" aria-hidden="true"  />
          <span>
            Operações de crédito
          </span>
        </article>
        <article role={'listitem'}>
          <Icon icon="fa6-solid:shield-halved" aria-hidden="true"  />
          <span>
            Garantias concedidas
          </span>
        </article>
        <article role={'listitem'}>
          <Icon icon="solar:wallet-money-bold-duotone" aria-hidden="true"  />
          <span>
            Disponibilidade de caixa
          </span>
        </article>
      </div>
      <aside className={'rgf-citizenship'}>
        <Icon icon="solar:eye-bold-duotone" aria-hidden="true"  />
        <p>
          Como o relatório é público, qualquer pessoa pode conferir se o governo está cuidando bem das contas, e isso vale para todos os governos, de qualquer partido.
        </p>
      </aside>
      <NaPratica titulo="RREO e RGF: os dois boletins da Lei de Responsabilidade Fiscal" icone="solar:document-text-bold-duotone">
        <div className="na-pratica-duas">
          <div>
            <strong>RREO, a cada 2 meses</strong>
            <p>Relatório Resumido da Execução Orçamentária. Mostra se a arrecadação e os gastos estão no ritmo planejado na LOA.</p>
          </div>
          <div>
            <strong>RGF, a cada 4 meses</strong>
            <p>Relatório de Gestão Fiscal. Mostra se os limites de pessoal, dívida, garantias e crédito estão sendo respeitados.</p>
          </div>
        </div>
        <p>
          Uma comparação simples: o RREO é como acompanhar o extrato do mês; o RGF é como conferir se as parcelas e o cartão ainda cabem na renda.
        </p>
      </NaPratica>
      <a aria-describedby={'rgf-link-note'} className={'rgf-access'} href={'https://www.fazenda.mg.gov.br/governo/contadoria_geral/gestaofiscal/2025/3quadrimestre2025.pdf'} rel={'noopener noreferrer'} target={'_blank'}>
        <Icon icon="solar:document-text-bold-duotone" aria-hidden="true"  />
        <span>
          <strong>
            Acessar o Relatório de Gestão Fiscal de 2025
          </strong>
          <small id={'rgf-link-note'}>
            Arquivo PDF aberto em uma nova guia.
          </small>
        </span>
        <Icon icon="fa6-solid:arrow-up-right-from-square" aria-hidden="true"  />
      </a>
      <JogoBolinhas secao="rgf" />
    </section>
    <section aria-labelledby={'rgf-personnel-title'} className={'content-section rgf-concepts-section'} id={'rgf-pessoal'}>
      <header className={'rgf-concepts-heading'}>
        <span className={'section-tag'}>
          RGF — Conceitos
        </span>
        <h3 id={'rgf-personnel-title'}>
          Despesa com pessoal
        </h3>
        <p>
          Quanto da renda do Estado vai para pagar servidores, aposentados e pensionistas? Três números ajudam a responder.
        </p>
      </header>
      <div className={'formula-cards'}>
        <article className={'formula-card gross-card'}>
          <div className={'formula-icon'}>
            <Icon icon="solar:users-group-rounded-bold-duotone" aria-hidden="true"  />
          </div>
          <span className={'formula-code'}>
            DB
          </span>
          <h4>
            Despesa Bruta com Pessoal
          </h4>
          <p>
            Total gasto com servidores ativos, aposentadorias, pensões, gratificações e encargos previdenciários.
          </p>
          <aside>
            <strong>
              Por que importa?
            </strong>
            <p>
              A lei limita esse gasto. Se o limite é ultrapassado, o Estado sofre restrições, como não poder contratar nem dar aumentos.
            </p>
          </aside>
        </article>
        <article className={'formula-card excluded-card'}>
          <div className={'formula-icon'}>
            <Icon icon="fa6-solid:filter" aria-hidden="true"  />
          </div>
          <span className={'formula-code'}>
            DNC
          </span>
          <h4>
            Despesas Não Computadas
          </h4>
          <p>
            Gastos com pessoal que a lei manda deixar fora da conta do limite, como indenizações por demissão e programas de demissão voluntária.
          </p>
          <aside>
            <strong>
              Por que importa?
            </strong>
            <p>
              As despesas existem, mas não são consideradas para verificar o limite legal.
            </p>
          </aside>
        </article>
        <article className={'formula-card net-card'}>
          <div className={'formula-icon'}>
            <Icon icon="fa6-solid:calculator" aria-hidden="true"  />
          </div>
          <span className={'formula-code'}>
            DL
          </span>
          <h4>
            Despesa Líquida com Pessoal
          </h4>
          <p>
            É a despesa bruta com pessoal menos as despesas não computadas.
          </p>
          <div role={'group'} aria-label={'Despesa líquida igual a despesa bruta menos despesas não computadas'} className={'formula'}>
            DL = DB − DNC
          </div>
          <aside>
            <strong>
              Por que importa?
            </strong>
            <p>
              Esse valor é comparado com a Receita Corrente Líquida para ver se o limite foi respeitado.
            </p>
          </aside>
        </article>
      </div>
      <NaPratica titulo="O sinal amarelo e o sinal vermelho" icone="fa6-solid:traffic-light">
        <p>
          Pela Lei de Responsabilidade Fiscal, o Poder Executivo de um estado pode gastar com pessoal até <strong>49% da Receita Corrente Líquida</strong>. Esse é o sinal vermelho.
        </p>
        <p>
          Antes dele há um sinal amarelo, o <strong>limite prudencial</strong>: 95% do teto, ou seja, <strong>46,55%</strong>. Quem passa dele já fica proibido de dar aumentos, criar cargos e fazer novas contratações, salvo exceções previstas em lei. É um freio para que o gasto não chegue ao limite máximo.
        </p>
      </NaPratica>
    </section>
    <section aria-labelledby={'rgf-debt-title'} className={'content-section rgf-concepts-section debt-section'} id={'rgf-divida'}>
      <header className={'rgf-concepts-heading'}>
        <span className={'section-tag'}>
          RGF — Conceitos
        </span>
        <h3 id={'rgf-debt-title'}>
          Dívida consolidada
        </h3>
        <p>
          Quanto o Estado deve a longo prazo e quanto já tem guardado para abater essa dívida.
        </p>
      </header>
      <div className={'formula-cards'}>
        <article className={'formula-card consolidated-card'}>
          <div className={'formula-icon'}>
            <Icon icon="solar:document-text-bold-duotone" aria-hidden="true"  />
          </div>
          <span className={'formula-code'}>
            DC
          </span>
          <h4>
            Dívida Consolidada
          </h4>
          <p>
            Todas as dívidas com prazo de pagamento maior que 12 meses: empréstimos, financiamentos, parcelamentos e precatórios.
          </p>
          <aside>
            <strong>
              Por que importa?
            </strong>
            <p>
              Mostra o tamanho do estoque da dívida governamental.
            </p>
          </aside>
        </article>
        <article className={'formula-card deductions-card'}>
          <div className={'formula-icon'}>
            <Icon icon="fa6-solid:vault" aria-hidden="true"  />
          </div>
          <span className={'formula-code'}>
            D
          </span>
          <h4>
            Deduções
          </h4>
          <p>
            Valor que o Estado possui em caixa ou em aplicações financeiras e que pode ser considerado para pagar suas obrigações.
          </p>
          <aside>
            <strong>
              Por que importa?
            </strong>
            <p>
              Ajuda a calcular quanto o governo efetivamente deve, considerando os recursos disponíveis.
            </p>
          </aside>
        </article>
        <article className={'formula-card liquid-debt-card'}>
          <div className={'formula-icon'}>
            <Icon icon="solar:chart-2-bold-duotone" aria-hidden="true"  />
          </div>
          <span className={'formula-code'}>
            DCL
          </span>
          <h4>
            Dívida Consolidada Líquida
          </h4>
          <p>
            É a dívida consolidada menos as deduções permitidas.
          </p>
          <div role={'group'} aria-label={'Dívida consolidada líquida igual a dívida consolidada menos deduções'} className={'formula'}>
            DCL = DC − D
          </div>
          <aside>
            <strong>
              Por que importa?
            </strong>
            <p>
              É o principal número para medir o endividamento. Para os estados, o Senado Federal fixou um limite: a dívida líquida não pode passar de 2 vezes a Receita Corrente Líquida (200%).
            </p>
          </aside>
        </article>
      </div>
    </section>
    <section aria-labelledby={'rgf-guarantees-title'} className={'content-section rgf-concepts-section guarantees-section'} id={'rgf-garantias'}>
      <header className={'rgf-concepts-heading'}>
        <span className={'section-tag'}>
          RGF — Conceitos
        </span>
        <h3 id={'rgf-guarantees-title'}>
          Garantias e operações de crédito
        </h3>
        <p>
          Quando o Estado é fiador de alguém, como ele se protege e quando ele mesmo pega dinheiro emprestado.
        </p>
      </header>
      <div className={'formula-cards'}>
        <article className={'formula-card guarantees-card'}>
          <div className={'formula-icon'}>
            <Icon icon="fa6-solid:shield" aria-hidden="true"  />
          </div>
          <span className={'formula-code'}>
            GC
          </span>
          <h4>
            Garantias Concedidas
          </h4>
          <p>
            É quando o Estado vira fiador: promete pagar a dívida de outra entidade, como um município ou uma empresa estatal, se ela não pagar. É como ser fiador do aluguel de alguém.
          </p>
          <aside>
            <strong>
              Por que importa?
            </strong>
            <p>
              A concessão de garantia representa risco potencial para as contas públicas.
            </p>
          </aside>
        </article>
        <article className={'formula-card counter-card'}>
          <div className={'formula-icon'}>
            <Icon icon="fa6-solid:shield-halved" aria-hidden="true"  />
          </div>
          <span className={'formula-code'}>
            CR
          </span>
          <h4>
            Contragarantias Recebidas
          </h4>
          <p>
            É o que o Estado exige em troca para ser fiador: uma segurança para recuperar o dinheiro, caso precise pagar a dívida de outra entidade.
          </p>
          <aside>
            <strong>
              Por que importa?
            </strong>
            <p>
              Reduzem o risco de prejuízo aos cofres públicos.
            </p>
          </aside>
        </article>
        <article className={'formula-card credit-card'}>
          <div className={'formula-icon'}>
            <Icon icon="solar:wallet-money-bold-duotone" aria-hidden="true"  />
          </div>
          <span className={'formula-code'}>
            OC
          </span>
          <h4>
            Operações de Crédito
          </h4>
          <p>
            São os empréstimos e financiamentos que o próprio Estado contrata, por exemplo, com bancos públicos ou internacionais para fazer uma obra.
          </p>
          <aside>
            <strong>
              Por que importa?
            </strong>
            <p>
              O dinheiro entra agora, mas terá de ser pago depois, com juros, inclusive por governos futuros.
            </p>
          </aside>
        </article>
      </div>
    </section>
    <section aria-labelledby={'rgf-cash-title'} className={'content-section rgf-concepts-section cash-section'} id={'rgf-caixa'}>
      <header className={'rgf-concepts-heading'}>
        <span className={'section-tag'}>
          RGF — Conceitos
        </span>
        <h3 id={'rgf-cash-title'}>
          Disponibilidade de caixa
        </h3>
        <p>
          No último dia do ano, o dinheiro em caixa é suficiente para pagar as contas que ficaram pendentes?
        </p>
      </header>
      <div className={'formula-cards cash-formula-cards'}>
        <article className={'formula-card gross-cash-card'}>
          <div className={'formula-icon'}>
            <Icon icon="solar:wallet-money-bold-duotone" aria-hidden="true"  />
          </div>
          <span className={'formula-code'}>
            CB
          </span>
          <h4>
            Disponibilidade de Caixa Bruta
          </h4>
          <p>
            Todo o dinheiro que o Estado tem em caixa e nas contas bancárias em 31 de dezembro.
          </p>
          <aside>
            <strong>
              Por que importa?
            </strong>
            <p>
              Mostra quanto o governo possui disponível.
            </p>
          </aside>
        </article>
        <article className={'formula-card payable-card'}>
          <div className={'formula-icon'}>
            <Icon icon="solar:document-text-bold-duotone" aria-hidden="true"  />
          </div>
          <span className={'formula-code'}>
            OP
          </span>
          <h4>
            Obrigações a Pagar
          </h4>
          <p>
            Contas assumidas no ano que ainda não foram pagas até 31 de dezembro.
          </p>
          <div className={'cash-types'}>
            <strong>
              Tipos
            </strong>
            <ul>
              <li>
                Restos a pagar processados: o serviço ou produto já foi entregue e conferido; falta só pagar.
              </li>
              <li>
                Restos a pagar não processados: a entrega ainda não aconteceu.
              </li>
            </ul>
          </div>
          <aside>
            <strong>
              Por que importa?
            </strong>
            <p>
              Mostra quanto ficou pendente para pagamento no ano seguinte.
            </p>
          </aside>
        </article>
        <article className={'formula-card liquid-cash-card'}>
          <div className={'formula-icon'}>
            <Icon icon="fa6-solid:calculator" aria-hidden="true"  />
          </div>
          <span className={'formula-code'}>
            CL
          </span>
          <h4>
            Disponibilidade de Caixa Líquida
          </h4>
          <p>
            É o dinheiro que sobra depois de separar o necessário para pagar as contas pendentes.
          </p>
          <div role={'group'} aria-label={'Caixa líquido igual a caixa bruto menos obrigações a pagar'} className={'formula'}>
            CL = CB − OP
          </div>
          <div className={'cash-warning'}>
            <Icon icon="fa6-solid:triangle-exclamation" aria-hidden="true"  />
            <p>
              <strong>
                Atenção:
              </strong>
              quando o resultado é negativo, existem mais contas pendentes do que recursos disponíveis.
            </p>
          </div>
          <aside>
            <strong>
              Por que importa?
            </strong>
            <p>
              Mostra se o governo deixou dinheiro suficiente para quitar as obrigações já assumidas.
            </p>
          </aside>
        </article>
      </div>
    </section>
    <section aria-labelledby={'function-expenses-title'} className={'content-section function-expenses-section'} id={'despesas-funcao'}>
      <header className={'function-heading'}>
        <span className={'section-tag'}>
          Destino do recurso público
        </span>
        <h3 id={'function-expenses-title'}>
          Execução das Despesas por Função
        </h3>
        <p>
          Separar as despesas por função mostra em que área o dinheiro foi usado (saúde, educação, segurança), não importa qual órgão fez a compra.
        </p>
      </header>
      <article className={'function-explanation'}>
        <Icon icon="solar:map-point-wave-bold-duotone" aria-hidden="true"  />
        <div>
          <h4>
            O foco está na finalidade
          </h4>
          <p>
            Imagine que o governo compre uma frota de ambulâncias por meio de um órgão de infraestrutura. Como as ambulâncias atendem diretamente à saúde, a despesa recebe a classificação de
            <strong>
              Função Saúde
            </strong>
            .
          </p>
          <p>
            Assim dá para saber quanto foi de fato para cada área, mesmo quando várias secretarias trabalham juntas.
          </p>
        </div>
      </article>
      <div role={'list'} aria-label={'Principais despesas por função em Minas Gerais em 2025'} className={'function-values'}>
        <article role={'listitem'}>
          <Icon icon="fa6-solid:graduation-cap" aria-hidden="true"  />
          <span>
            Educação
          </span>
          <strong>
            R$ 21,301 bilhões
          </strong>
        </article>
        <article role={'listitem'}>
          <Icon icon="fa6-solid:heart-pulse" aria-hidden="true"  />
          <span>
            Saúde
          </span>
          <strong>
            R$ 18,340 bilhões
          </strong>
        </article>
        <article role={'listitem'}>
          <Icon icon="fa6-solid:user-shield" aria-hidden="true"  />
          <span>
            Segurança Pública
          </span>
          <strong>
            R$ 25,378 bilhões
          </strong>
        </article>
        <article role={'listitem'}>
          <Icon icon="solar:users-group-rounded-bold-duotone" aria-hidden="true"  />
          <span>
            Previdência Social
          </span>
          <strong>
            R$ 25,818 bilhões
          </strong>
        </article>
        <article role={'listitem'}>
          <Icon icon="solar:document-text-bold-duotone" aria-hidden="true"  />
          <span>
            Encargos Especiais <small>(dívidas e outros compromissos)</small>
          </span>
          <strong>
            R$ 8,479 bilhões
          </strong>
        </article>
        <article role={'listitem'}>
          <Icon icon="fa6-solid:flask" aria-hidden="true"  />
          <span>
            Ciência e Tecnologia
          </span>
          <strong>
            R$ 615,85 milhões
          </strong>
        </article>
        <article role={'listitem'}>
          <Icon icon="fa6-solid:bus" aria-hidden="true"  />
          <span>
            Transporte
          </span>
          <strong>
            R$ 1,728 bilhão
          </strong>
        </article>
        <article role={'listitem'}>
          <Icon icon="solar:pallete-2-bold-duotone" aria-hidden="true"  />
          <span>
            Cultura
          </span>
          <strong>
            R$ 381,15 milhões
          </strong>
        </article>
        <article role={'listitem'}>
          <Icon icon="fa6-solid:droplet" aria-hidden="true"  />
          <span>
            Saneamento
          </span>
          <strong>
            R$ 81,008 milhões
          </strong>
        </article>
      </div>
      <BalancoPraticaBanner
        title="Esses números viram hospitais, escolas e patrulhas"
        description="Em O Balanço na Prática você vê, no mapa de Minas, como os recursos de cada área chegam à sua região."
        buttonText="Ver as entregas por região"
      />
    </section>
    <section aria-labelledby={'constitutional-title'} className={'content-section constitutional-section'} id={'indices-constitucionais'}>
      <header className={'constitutional-heading'}>
        <span className={'section-tag'}>
          Investimentos mínimos obrigatórios
        </span>
        <h3 id={'constitutional-title'}>
          Índices Constitucionais
        </h3>
        <p>
          A Constituição do Brasil e a de Minas obrigam o Estado a aplicar um valor mínimo em algumas áreas essenciais, todo ano, qualquer que seja o governo.
        </p>
      </header>
      <div className={'constitutional-copy'}>
        <p>
          Funciona como um "piso": a lei separa uma fatia da arrecadação para saúde, educação e pesquisa, e o governo não pode gastar menos que isso.
        </p>
        <p>
          A lei também diz o que conta para o piso. Uma campanha de propaganda, por exemplo, não pode ser registrada como gasto em saúde ou educação só para atingir o mínimo.
        </p>
      </div>
      <ol className={'constitutional-index-list'}>
        <li>
          <Icon icon="fa6-solid:heart-pulse" aria-hidden="true"  />
          <span>
            Ações e Serviços Públicos de Saúde
          </span>
        </li>
        <li>
          <Icon icon="fa6-solid:graduation-cap" aria-hidden="true"  />
          <span>
            Manutenção e Desenvolvimento do Ensino
          </span>
        </li>
        <li>
          <Icon icon="fa6-solid:graduation-cap" aria-hidden="true"  />
          <span>
            Valorização de Profissionais da Educação
          </span>
        </li>
        <li>
          <Icon icon="fa6-solid:flask" aria-hidden="true"  />
          <span>
            Pesquisa e Tecnologia
          </span>
        </li>
      </ol>
      <JogoBolinhas secao="indices-constitucionais" />
    </section>
    <section aria-labelledby={'social-index-title'} className={'content-section social-index-section'} id={'saude-educacao'}>
      <header className={'social-index-heading'}>
        <span className={'section-tag'}>
          Aplicação em 2025
        </span>
        <h3 id={'social-index-title'}>
          Saúde e educação
        </h3>
        <p>
          Quanto Minas aplicou nas duas áreas em 2025 e se cumpriu o mínimo exigido.
        </p>
      </header>
      <div className={'social-index-grid'}>
        <article className={'social-index-card health-index'}>
          <div className={'social-index-icon'}>
            <Icon icon="fa6-solid:heart-pulse" aria-hidden="true"  />
          </div>
          <span className={'index-code'}>
            ASPS
          </span>
          <h4>
            Índice da Saúde
          </h4>
          <p className={'index-name'}>
            Ações e Serviços Públicos de Saúde
          </p>
          <p>
            Garante que uma parte dos impostos vá para a saúde da população: hospitais, medicamentos, vacinas e profissionais.
          </p>
          <dl>
            <div>
              <dt>
                Base legal
              </dt>
              <dd>
                Artigo 198 da Constituição Federal e Lei Complementar nº 141/2012.
              </dd>
            </div>
            <div>
              <dt>
                Aplicação mínima
              </dt>
              <dd>
                12% das receitas de impostos e transferências.
              </dd>
            </div>
          </dl>
          <div className={'index-result'}>
            <small>
              Aplicado em 2025
            </small>
            <strong>
              R$ 11,52 bilhões
            </strong>
            <span>
              12,3% da arrecadação de impostos e transferências
            </span>
          </div>
        </article>
        <article className={'social-index-card education-index'}>
          <div className={'social-index-icon'}>
            <Icon icon="fa6-solid:graduation-cap" aria-hidden="true"  />
          </div>
          <span className={'index-code'}>
            MDE
          </span>
          <h4>
            Índice da Educação
          </h4>
          <p className={'index-name'}>
            Manutenção e Desenvolvimento do Ensino
          </p>
          <p>
            Garante dinheiro para as escolas funcionarem: professores, material didático, transporte escolar e manutenção dos prédios.
          </p>
          <dl>
            <div>
              <dt>
                Base legal
              </dt>
              <dd>
                Artigo 212 da Constituição Federal e Lei nº 9.394/1996 — LDB.
              </dd>
            </div>
            <div>
              <dt>
                Aplicação mínima
              </dt>
              <dd>
                25% das receitas de impostos e transferências.
              </dd>
            </div>
          </dl>
          <div className={'index-result'}>
            <small>
              Aplicado em 2025
            </small>
            <strong>
              R$ 23,93 bilhões
            </strong>
            <span>
              25,5% da arrecadação de impostos e transferências
            </span>
          </div>
        </article>
      </div>
    </section>
    <section aria-labelledby={'fundeb-research-title'} className={'content-section social-index-section'} id={'fundeb-pesquisa'}>
      <header className={'social-index-heading'}>
        <span className={'section-tag'}>
          Aplicação em 2025
        </span>
        <h3 id={'fundeb-research-title'}>
          Educação, pesquisa e inovação
        </h3>
        <p>
          Dois outros mínimos: um para pagar os profissionais da educação básica e outro para a pesquisa científica em Minas.
        </p>
      </header>
      <div className={'social-index-grid'}>
        <article className={'social-index-card fundeb-index'}>
          <div className={'social-index-icon'}>
            <Icon icon="fa6-solid:graduation-cap" aria-hidden="true"  />
          </div>
          <span className={'index-code'}>
            FUNDEB
          </span>
          <h4>
            Valorização dos Profissionais da Educação
          </h4>
          <p className={'index-name'}>
            Fundo de Manutenção e Desenvolvimento da Educação Básica
          </p>
          <p>
            O FUNDEB é um fundo que reúne dinheiro para a educação básica. A lei exige que pelo menos 70% dele vá para o salário de quem trabalha na educação básica, como professores.
          </p>
          <dl>
            <div>
              <dt>
                Base legal
              </dt>
              <dd>
                Artigo 212-A, inciso XI, da Constituição Federal e Lei nº 14.113/2020 — Novo FUNDEB.
              </dd>
            </div>
            <div>
              <dt>
                Aplicação mínima
              </dt>
              <dd>
                70% dos recursos recebidos do FUNDEB.
              </dd>
            </div>
          </dl>
          <div className={'index-result'}>
            <small>
              Aplicado em 2025
            </small>
            <strong>
              R$ 12,57 bilhões
            </strong>
            <span>
              97,5% dos recursos recebidos do FUNDEB
            </span>
          </div>
        </article>
        <article className={'social-index-card research-index'}>
          <div className={'social-index-icon'}>
            <Icon icon="fa6-solid:flask" aria-hidden="true"  />
          </div>
          <span className={'index-code'}>
            FAPEMIG
          </span>
          <h4>
            Pesquisa e Inovação
          </h4>
          <p className={'index-name'}>
            Fundação de Amparo à Pesquisa do Estado de Minas Gerais
          </p>
          <p>
            Regra própria de Minas Gerais: uma parte da receita vai para a FAPEMIG financiar pesquisas e projetos de ciência e inovação no Estado.
          </p>
          <dl>
            <div>
              <dt>
                Base legal
              </dt>
              <dd>
                Artigo 212 da Constituição do Estado de Minas Gerais e Decreto nº 47.937/2020.
              </dd>
            </div>
            <div>
              <dt>
                Aplicação mínima
              </dt>
              <dd>
                1% da Receita Corrente Ordinária do Estado.
              </dd>
            </div>
          </dl>
          <div className={'index-result'}>
            <small>
              Repassado em 2025
            </small>
            <strong>
              R$ 573,67 milhões
            </strong>
            <span>
              100,56% do valor mínimo destinado à pesquisa
            </span>
          </div>
        </article>
      </div>
    </section>
    <section aria-labelledby={'dashboard-title'} className={'content-section indicators-dashboard-section'} id={'painel-indicadores'}>
      <header className={'dashboard-heading'}>
        <span className={'section-tag'}>
          Para ficar de olho
        </span>
        <h3 id={'dashboard-title'}>
          Painel de indicadores
        </h3>
        <p>
          Os principais números deste caderno num só lugar. As cores funcionam como um semáforo.
        </p>
      </header>
      <div role={'list'} aria-label={'Legenda de situação dos indicadores'} className={'status-legend'}>
        <span role={'listitem'} className={'status-ok'}>
          <Icon icon="fa6-solid:circle-check" aria-hidden="true"  />
          Dentro do limite legal
        </span>
        <span role={'listitem'} className={'status-warning'}>
          <Icon icon="fa6-solid:circle-exclamation" aria-hidden="true"  />
          No limite prudencial
        </span>
        <span role={'listitem'} className={'status-danger'}>
          <Icon icon="fa6-solid:circle-xmark" aria-hidden="true"  />
          Fora do limite legal
        </span>
      </div>
      <div className={'dashboard-grid'}>
        <div className={'dashboard-column'}>
          <article className={'dashboard-card compact-metric'}>
            <Icon icon="solar:wallet-money-bold-duotone" aria-hidden="true"  />
            <span>
              Receita Corrente Líquida
            </span>
            <strong>
              R$ 111,74 bilhões
            </strong>
          </article>
          <article className={'dashboard-card cash-summary'}>
            <h4>
              Disponibilidade de caixa
            </h4>
            <dl>
              <div>
                <dt>
                  Caixa bruta
                </dt>
                <dd>
                  R$ 21,13 bi
                </dd>
              </div>
              <div>
                <dt>
                  Obrigações financeiras e restos a pagar não processados
                </dt>
                <dd>
                  R$ 15,81 bi
                </dd>
              </div>
              <div>
                <dt>
                  Caixa líquida
                </dt>
                <dd>
                  R$ 5,32 bi
                </dd>
              </div>
            </dl>
          </article>
          <article className={'dashboard-card indicator-summary'}>
            <Icon icon="solar:users-group-rounded-bold-duotone" aria-hidden="true"  />
            <div>
              <span>
                Gastos com pessoal
              </span>
              <strong>
                R$ 53,87 bi
              </strong>
              <small>
                48,22% da RCL
              </small>
            </div>
            <span className={'indicator-status prudent'}>
              <span className={'sr-only'}>
                Situação: no limite prudencial
              </span>
              <Icon icon="fa6-solid:circle-exclamation" aria-hidden="true"  />
            </span>
          </article>
          <article className={'dashboard-card budget-chart-card'}>
            <h4>
              Balanço orçamentário
            </h4>
            <div aria-label={'Receitas realizadas de 132,67 bilhões de reais; despesas realizadas de 131,56 bilhões; superávit orçamentário de 1,11 bilhão.'} className={'accessible-bars'} role={'img'} data-leitura-conteudo>
              <div>
                <span>
                  Receitas
                </span>
                <i style={{ '--bar': '100%' }}></i>
                <strong>
                  132,67
                </strong>
              </div>
              <div>
                <span>
                  Despesas
                </span>
                <i style={{ '--bar': '99.16%' }}></i>
                <strong>
                  131,56
                </strong>
              </div>
              <div className={'surplus-bar'}>
                <span>
                  Superávit
                </span>
                <i style={{ '--bar': '8%' }}></i>
                <strong>
                  1,11
                </strong>
              </div>
            </div>
            <small>
              Valores em bilhões de reais
            </small>
          </article>
        </div>
        <div className={'dashboard-column'}>
          <article className={'dashboard-card compact-metric'}>
            <Icon icon="solar:document-text-bold-duotone" aria-hidden="true"  />
            <span>
              Restos a Pagar
            </span>
            <strong>
              R$ 16,55 bilhões
            </strong>
          </article>
          <article className={'dashboard-card indicator-summary'}>
            <Icon icon="fa6-solid:coins" aria-hidden="true"  />
            <div>
              <span>
                Dívida Consolidada Líquida
              </span>
              <strong>
                R$ 187,10 bi
              </strong>
              <small>
                167,46% da RCL
              </small>
            </div>
            <span className={'indicator-status ok'}>
              <span className={'sr-only'}>
                Situação: dentro do limite legal
              </span>
              <Icon icon="fa6-solid:circle-check" aria-hidden="true"  />
            </span>
          </article>
          <article className={'dashboard-card social-results'}>
            <h4>
              Índices constitucionais
            </h4>
            <div>
              <Icon icon="fa6-solid:graduation-cap" aria-hidden="true"  />
              <span>
                Manutenção e Desenvolvimento do Ensino
                <small>
                  R$ 23,93 bi · 25,5%
                </small>
              </span>
              <b className={'status-ok'}>
                <span className={'sr-only'}>
                  Dentro do limite legal
                </span>
                <Icon icon="fa6-solid:circle-check" aria-hidden="true"  />
              </b>
            </div>
            <div>
              <Icon icon="fa6-solid:graduation-cap" aria-hidden="true"  />
              <span>
                Profissionais da Educação Básica
                <small>
                  R$ 12,57 bi · 97,5%
                </small>
              </span>
              <b className={'status-ok'}>
                <span className={'sr-only'}>
                  Dentro do limite legal
                </span>
                <Icon icon="fa6-solid:circle-check" aria-hidden="true"  />
              </b>
            </div>
            <div>
              <Icon icon="fa6-solid:heart-pulse" aria-hidden="true"  />
              <span>
                Ações e Serviços Públicos de Saúde
                <small>
                  R$ 11,52 bi · 12,3%
                </small>
              </span>
              <b className={'status-ok'}>
                <span className={'sr-only'}>
                  Dentro do limite legal
                </span>
                <Icon icon="fa6-solid:circle-check" aria-hidden="true"  />
              </b>
            </div>
            <div>
              <Icon icon="fa6-solid:flask" aria-hidden="true"  />
              <span>
                Pesquisa e Inovação
                <small>
                  R$ 573,67 mi · 100,56%
                </small>
              </span>
              <b className={'status-ok'}>
                <span className={'sr-only'}>
                  Dentro do limite legal
                </span>
                <Icon icon="fa6-solid:circle-check" aria-hidden="true"  />
              </b>
            </div>
          </article>
        </div>
      </div>
      <NaPratica titulo="Gastar todo o orçamento não é o mesmo que entregar resultado" icone="solar:target-bold-duotone">
        <p>
          Um erro comum é medir a gestão só pelo ritmo do gasto: se o dinheiro foi todo usado, tudo correu bem. Mas o que importa para a população é o que esse dinheiro produziu.
        </p>
        <ul>
          <li>Quantos alunos aprenderam a ler na idade certa?</li>
          <li>As filas de cirurgia diminuíram?</li>
          <li>As mortes nas rodovias caíram?</li>
        </ul>
        <p>
          Os números deste painel mostram que as contas estão em ordem. O próximo passo, e é aí que entra o controle social, é perguntar se cada real virou serviço de qualidade.
        </p>
      </NaPratica>
      <BalancoPraticaBanner
        title="Acompanhe os indicadores de Minas ao longo do tempo"
        description="O painel de O Balanço na Prática mostra a evolução dos números fiscais e das entregas do Estado em mapas e gráficos."
        buttonText="Abrir o painel de dados"
      />
      <JogoBolinhas secao="painel-indicadores" />
    </section>
    </>
  );
}
