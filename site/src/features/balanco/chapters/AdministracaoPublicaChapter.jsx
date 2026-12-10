import { Icon } from '@iconify/react';
import BalancoPraticaBanner from '../components/BalancoPraticaBanner.jsx';
import JogoBolinhas from '../components/JogoBolinhas.jsx';
import NaPratica from '../components/NaPratica.jsx';

export default function AdministracaoPublicaChapter() {
  return (
    <>
    <section aria-labelledby={'admin-section-title'} className={'content-section admin-section'} id={'administracao-publica'}>
      <header className={'admin-heading'}>
        <span className={'section-tag'}>
          Conceito, estrutura e princípios
        </span>
        <h3 id={'admin-section-title'}>
          Administração Pública
        </h3>
      </header>
      <article aria-labelledby={'concept-title'} className={'concept-card'}>
        <div className={'concept-icon'}>
          <Icon icon="solar:eye-bold-duotone" aria-hidden="true"  />
        </div>
        <div>
          <h4 id={'concept-title'}>
            Conceito
          </h4>
          <p>
            Administração Pública é o conjunto de órgãos, entidades e servidores que trabalham para atender a população. O nome também vale para o próprio trabalho que eles fazem:
          </p>
          <ul>
            <li>prestar serviços, como saúde, educação e segurança;</li>
            <li>fiscalizar e fazer cumprir regras, como faz a vigilância sanitária;</li>
            <li>incentivar atividades úteis para todos, como pesquisa e cultura;</li>
            <li>atuar na economia quando a lei permite.</li>
          </ul>
        </div>
      </article>
      <div className={'admin-columns'}>
        <section aria-labelledby={'structure-title'} className={'structure-panel'}>
          <div className={'panel-title'}>
            <Icon icon="solar:buildings-2-bold-duotone" aria-hidden="true"  />
            <h4 id={'structure-title'}>
              Estrutura
            </h4>
          </div>
          <article className={'structure-item'}>
            <span className={'structure-label'}>
              Administração Direta
            </span>
            <p>
              Órgãos que fazem parte do próprio governo, como os ministérios, na União, e as secretarias de Estado, em Minas Gerais.
            </p>
          </article>
          <article className={'structure-item'}>
            <span className={'structure-label'}>
              Administração Indireta
            </span>
            <p>
              Entidades criadas pelo governo, mas com CNPJ, orçamento e gestão próprios, para cuidar de uma tarefa específica. São as autarquias, as fundações públicas, as empresas públicas e as sociedades de economia mista. Exemplos em Minas: o Instituto Estadual de Florestas (IEF) e a Fundação Hemominas.
            </p>
          </article>
        </section>
        <section aria-labelledby={'principles-title'} className={'principles-panel'}>
          <div className={'panel-title'}>
            <Icon icon="solar:lightbulb-bolt-bold-duotone" aria-hidden="true"  />
            <h4 id={'principles-title'}>
              Princípios
            </h4>
          </div>
          <p>
            De acordo com o artigo 37 da Constituição Federal, a Administração Pública deve seguir cinco pilares:
          </p>
          <ol aria-label={'Princípios constitucionais da Administração Pública'} className={'limpe-list'}>
            <li>
              <span aria-hidden={'true'}>
                L
              </span>
              <div>
                <strong>
                  Legalidade
                </strong>
                <p>
                  O governo só pode fazer o que a lei permite.
                </p>
              </div>
            </li>
            <li>
              <span aria-hidden={'true'}>
                I
              </span>
              <div>
                <strong>
                  Impessoalidade
                </strong>
                <p>
                  Tratar todos de forma igual, sem favorecer ninguém e sem usar o cargo para promover a própria imagem.
                </p>
              </div>
            </li>
            <li>
              <span aria-hidden={'true'}>
                M
              </span>
              <div>
                <strong>
                  Moralidade
                </strong>
                <p>
                  Agir com ética e honestidade, e não apenas dentro da lei.
                </p>
              </div>
            </li>
            <li>
              <span aria-hidden={'true'}>
                P
              </span>
              <div>
                <strong>
                  Publicidade
                </strong>
                <p>
                  Mostrar à população o que faz e quanto gasta.
                </p>
              </div>
            </li>
            <li>
              <span aria-hidden={'true'}>
                E
              </span>
              <div>
                <strong>
                  Eficiência
                </strong>
                <p>
                  Entregar o melhor resultado possível, sem desperdício.
                </p>
              </div>
            </li>
          </ol>
        </section>
      </div>

      <JogoBolinhas secao="administracao-publica" />
    </section>
    <section aria-labelledby={'government-title'} className={'content-section government-section'} id={'esferas-poderes'}>
      <header className={'government-heading'}>
        <span className={'section-tag'}>
          Organização do Estado
        </span>
        <h3 id={'government-title'}>
          Esferas da Administração Pública
        </h3>
        <p>
          O Brasil tem três níveis de governo, e cada um tem seus próprios poderes.
        </p>
      </header>
      <aside className={'federalism-note'}>
        <Icon icon="solar:lightbulb-bolt-bold-duotone" aria-hidden="true"  />
        <p>
          O Brasil tem três níveis de governo: federal, estadual e municipal. Cada um cuida de assuntos diferentes e tem autonomia, ou seja, toma as próprias decisões dentro do que a Constituição permite (artigo 18). A ideia é que cada problema seja resolvido pelo governo que está mais perto dele.
        </p>
      </aside>
      <div role={'list'} aria-label={'Três esferas da Administração Pública'} className={'spheres-grid'}>
        <article role={'listitem'} className={'sphere-card federal-card'}>
          <Icon icon="solar:flag-2-bold-duotone" aria-hidden="true"  />
          <span className={'sphere-level'}>
            Federal
          </span>
          <h4>
            União
          </h4>
          <p>
            Responsável por questões de interesse nacional, como defesa, emissão de moeda e relações exteriores.
          </p>
        </article>
        <article role={'listitem'} className={'sphere-card state-card'}>
          <Icon icon="solar:map-point-wave-bold-duotone" aria-hidden="true"  />
          <span className={'sphere-level'}>
            Estadual
          </span>
          <h4>
            Estados e Distrito Federal
          </h4>
          <p>
            Foca em interesses regionais, como segurança pública, saúde, educação e transporte intermunicipal.
          </p>
        </article>
        <article role={'listitem'} className={'sphere-card municipal-card'}>
          <Icon icon="solar:city-bold-duotone" aria-hidden="true"  />
          <span className={'sphere-level'}>
            Municipal
          </span>
          <h4>
            Municípios
          </h4>
          <p>
            Trata de questões locais, como transporte coletivo urbano, limpeza pública e educação infantil.
          </p>
        </article>
      </div>
      <section aria-labelledby={'powers-title'} className={'powers-panel'}>
        <div className={'powers-intro'}>
          <Icon icon="solar:pen-new-square-bold-duotone" aria-hidden="true"  />
          <div>
            <h4 id={'powers-title'}>
              Três Poderes
            </h4>
            <p>
              Para que tudo funcione com equilíbrio e justiça, o Estado é dividido em três poderes. Cada poder tem uma missão diferente, mas todos trabalham em harmonia para o bem da população.
            </p>
          </div>
        </div>
        <div className={'powers-list'}>
          <article>
            <span aria-hidden={'true'}>
              E
            </span>
            <div>
              <h5>
                Poder Executivo
              </h5>
              <p>
                Governa e administra.
              </p>
            </div>
          </article>
          <article>
            <span aria-hidden={'true'}>
              L
            </span>
            <div>
              <h5>
                Poder Legislativo
              </h5>
              <p>
                Cria as leis e fiscaliza.
              </p>
            </div>
          </article>
          <article>
            <span aria-hidden={'true'}>
              J
            </span>
            <div>
              <h5>
                Poder Judiciário
              </h5>
              <p>
                Garante que as leis sejam cumpridas.
              </p>
            </div>
          </article>
        </div>
      </section>
    </section>
    <section aria-labelledby={'state-powers-title'} className={'content-section state-powers-section'} id={'poderes-estado'}>
      <header className={'state-powers-heading'}>
        <span className={'section-tag'}>
          Independentes e harmônicos
        </span>
        <h3 id={'state-powers-title'}>
          Poderes do Estado
        </h3>
        <p>
          A Constituição divide o poder em três partes que não mandam uma na outra, mas trabalham juntas: Legislativo, Executivo e Judiciário (artigo 2º). Uma vigia a outra, para que ninguém concentre poder demais. Em Minas Gerais, são a Assembleia Legislativa (ALMG), o Governo do Estado e o Tribunal de Justiça (TJMG).
        </p>
      </header>
      <div className={'power-detail-list'}>
        <article className={'power-detail executive-detail'}>
          <div className={'power-detail-icon'}>
            <Icon icon="solar:buildings-3-bold-duotone" aria-hidden="true"  />
          </div>
          <div className={'power-detail-body'}>
            <span className={'power-kicker'}>
              Administração e execução
            </span>
            <h4>
              Poder Executivo
            </h4>
            <p>
              O Poder Executivo administra o Estado. Por meio do Poder Executivo são construídas escolas e hospitais; são cuidadas as estradas; são organizados os serviços de saúde; são pagos os servidores públicos; e são colocados em prática os programas de governo. Na esfera federal, o Poder Executivo é liderado pela Presidência da República; na estadual, pelos governos estaduais; e na municipal, pelas prefeituras.
            </p>
            <aside className={'everyday-example'}>
              <Icon icon="solar:map-point-bold-duotone" aria-hidden="true"  />
              <div>
                <strong>
                  Exemplos do cotidiano
                </strong>
                <ul>
                  <li>
                    Uma escola é reformada.
                  </li>
                  <li>
                    Um hospital recebe novos equipamentos.
                  </li>
                  <li>
                    Uma estrada é asfaltada.
                  </li>
                </ul>
                <p>
                  O Executivo transforma os planos em realidade.
                </p>
              </div>
            </aside>
          </div>
        </article>
        <article className={'power-detail legislative-detail'}>
          <div className={'power-detail-icon'}>
            <Icon icon="solar:document-text-bold-duotone" aria-hidden="true"  />
          </div>
          <div className={'power-detail-body'}>
            <span className={'power-kicker'}>
              Leis e fiscalização
            </span>
            <h4>
              Poder Legislativo
            </h4>
            <p>
              O Poder Legislativo cria as leis que organizam a vida da sociedade. Além disso, acompanha e fiscaliza o governo, verifica se o dinheiro público está sendo bem utilizado e se o governo está cumprindo as leis.
            </p>
            <aside className={'everyday-example'}>
              <Icon icon="solar:map-point-bold-duotone" aria-hidden="true"  />
              <div>
                <strong>
                  Exemplos do cotidiano
                </strong>
                <ul>
                  <li>
                    Uma lei é criada para melhorar a educação.
                  </li>
                  <li>
                    Os gastos do governo são analisados.
                  </li>
                </ul>
                <p>
                  O Legislativo representa a população e ajuda a garantir que tudo seja feito corretamente.
                </p>
              </div>
            </aside>
          </div>
        </article>
        <article className={'power-detail judiciary-detail'}>
          <div className={'power-detail-icon'}>
            <Icon icon="solar:scale-bold-duotone" aria-hidden="true"  />
          </div>
          <div className={'power-detail-body'}>
            <span className={'power-kicker'}>
              Direitos e justiça
            </span>
            <h4>
              Poder Judiciário
            </h4>
            <p>
              O Poder Judiciário resolve conflitos, garante que as leis sejam cumpridas, protege os direitos das pessoas e decide quando alguém age de forma errada.
            </p>
            <aside className={'everyday-example'}>
              <Icon icon="solar:map-point-bold-duotone" aria-hidden="true"  />
              <div>
                <strong>
                  Exemplos do cotidiano
                </strong>
                <ul>
                  <li>
                    Uma pessoa busca seus direitos na Justiça.
                  </li>
                  <li>
                    Crimes são julgados.
                  </li>
                </ul>
                <p>
                  O Judiciário existe para manter a ordem e a justiça na sociedade.
                </p>
              </div>
            </aside>
          </div>
        </article>
      </div>
      <JogoBolinhas secao="poderes-estado" />
    </section>
    <section aria-labelledby={'resource-title'} className={'content-section public-resource-section'} id={'recurso-publico'}>
      <header className={'resource-heading'}>
        <span className={'section-tag'}>
          Do plano à política pública
        </span>
        <h3 id={'resource-title'}>
          O Recurso Público
        </h3>
        <p>
          Para colocar os programas de governo em prática, o Estado precisa de dinheiro: o chamado recurso público. Esse dinheiro vem principalmente dos impostos que todos pagamos.
        </p>
      </header>
      <NaPratica titulo="O dinheiro não dá para tudo, então é preciso escolher">
        <p>
          Pense no orçamento de uma casa: com o mesmo salário, a família decide se troca a geladeira ou faz a reforma do banheiro. Fazer uma coisa quase sempre significa adiar outra.
        </p>
        <p>
          No Estado acontece o mesmo, em escala muito maior. A lista de necessidades (postos de saúde, escolas, estradas, segurança) é sempre maior do que o dinheiro arrecadado. Por isso, governar é definir prioridades, e o orçamento é o documento em que essas escolhas ficam registradas e podem ser conferidas por todos.
        </p>
      </NaPratica>
      <NaPratica titulo="Ninguém gasta o dinheiro público sem autorização" icone="solar:document-text-bold-duotone">
        <p>
          Desde a Magna Carta, na Inglaterra de 1215, vale uma regra que o Brasil também segue: o governo só pode cobrar impostos e gastar dinheiro com a autorização dos representantes do povo.
        </p>
        <p>
          Em Minas Gerais, quem dá essa autorização é a Assembleia Legislativa. O Governo prepara a proposta de orçamento, e os deputados estaduais discutem, mudam o que acharem necessário (por meio de emendas) e votam. Só depois disso o dinheiro pode ser gasto.
        </p>
      </NaPratica>
      <article aria-labelledby={'planning-title'} className={'planning-panel'}>
        <div className={'planning-visual'}>
          <Icon icon="solar:map-point-wave-bold-duotone" aria-hidden="true"  />
        </div>
        <div>
          <h4 id={'planning-title'}>
            Planejamento
          </h4>
          <p>
            Antes de gastar, é preciso planejar: decidir o que se quer fazer, para quem e quanto vai custar.
          </p>
        </div>
      </article>
      <div role={'list'} aria-label={'Fluxo de autorização do recurso público'} className={'resource-flow'}>
        <article role={'listitem'}>
          <span aria-hidden={'true'}>
            1
          </span>
          <Icon icon="solar:pen-new-square-bold-duotone" aria-hidden="true"  />
          <h4>
            <span className={'leitura-mostrar'}>Etapa 1: </span>
            Plano
          </h4>
          <p>
            O governo identifica a necessidade e decide o que fazer.
          </p>
        </article>
        <Icon icon="fa6-solid:arrow-right" aria-hidden="true"  />
        <article role={'listitem'}>
          <span aria-hidden={'true'}>
            2
          </span>
          <Icon icon="fa6-solid:file-circle-plus" aria-hidden="true"  />
          <h4>
            <span className={'leitura-mostrar'}>Etapa 2: </span>
            Projeto de lei
          </h4>
          <p>
            O plano vira uma proposta de lei e vai para a Assembleia Legislativa.
          </p>
        </article>
        <Icon icon="fa6-solid:arrow-right" aria-hidden="true"  />
        <article role={'listitem'}>
          <span aria-hidden={'true'}>
            3
          </span>
          <Icon icon="fa6-solid:circle-check" aria-hidden="true"  />
          <h4>
            <span className={'leitura-mostrar'}>Etapa 3: </span>
            Autorização
          </h4>
          <p>
            Após a aprovação, o recurso é autorizado e a política pública pode sair do papel.
          </p>
        </article>
      </div>
      <article aria-labelledby={'pte-title'} className={'pte-case'}>
        <div className={'pte-badge'}>
          <Icon icon="fa6-solid:bus" aria-hidden="true"  />
          <span>
            Exemplo real
          </span>
        </div>
        <div className={'pte-copy'}>
          <h4 id={'pte-title'}>
            Programa Estadual de Transporte Escolar — PTE/MG
          </h4>
          <p>
            Por meio do PTE/MG, a Secretaria de Estado de Educação repassa recursos aos municípios para garantir o transporte de estudantes da rede estadual que moram na zona rural.
          </p>
          <p>
            O programa existe desde 2015, mas o dinheiro dele precisa ser aprovado de novo todo ano pela Assembleia Legislativa. É assim com todo gasto público: a autorização vale por um ano de cada vez.
          </p>
        </div>
        <div className={'pte-investment'}>
          <small>
            Investimento em 2025
          </small>
          <strong>
            R$ 980,32 milhões
          </strong>
        </div>
      </article>

      <BalancoPraticaBanner
        title="Veja esse investimento na prática nos municípios!"
        description="No painel O Balanço na Prática, você pode navegar pelo mapa de Minas Gerais e conferir como os recursos de educação e transporte chegam à sua região."
        buttonText="Ver Dados Regionais"
      />
    </section>
    <section aria-labelledby={'budget-cycle-title'} className={'content-section budget-cycle-section'} id={'ciclo-orcamentario'}>
      <header className={'budget-cycle-heading'}>
        <span className={'section-tag'}>
          Planejar, aprovar, executar e controlar
        </span>
        <h3 id={'budget-cycle-title'}>
          O Ciclo Orçamentário
        </h3>
        <p>
          Todo ano, o orçamento passa por cinco etapas: planejar, aprovar, executar, controlar e prestar contas. É assim que as prioridades viram serviços, obras e programas que a sociedade pode acompanhar.
        </p>
      </header>
      <aside aria-labelledby={'pmdi-title'} className={'pmdi-note'}>
        <Icon icon="solar:map-point-wave-bold-duotone" aria-hidden="true"  />
        <div>
          <h4 id={'pmdi-title'}>
            Planejamento de longo prazo em Minas Gerais
          </h4>
          <p>
            A Constituição mineira prevê o Plano Mineiro de Desenvolvimento Integrado (PMDI). Ele responde à pergunta "aonde Minas quer chegar?" e define as grandes prioridades para muitos anos. Os planos menores, abaixo, seguem esse rumo.
          </p>
        </div>
      </aside>
      <ol aria-label={'Cinco etapas do ciclo orçamentário'} className={'budget-steps'}>
        <li className={'budget-step planning-step'}>
          <span className={'step-number'}>
            Etapa 01
          </span>
          <div className={'step-icon'}>
            <Icon icon="fa6-solid:calendar-check" aria-hidden="true"  />
          </div>
          <div className={'step-content'}>
            <h4>
              Planejamento e elaboração
            </h4>
            <p>
              O Governo faz as contas e monta a proposta usando três leis previstas na Constituição Federal (artigos 165 a 169). Elas funcionam como uma lente que vai aproximando: do plano de quatro anos ao detalhe de cada ano.
            </p>
            <div className={'budget-tools'}>
              <article>
                <strong>
                  PPA
                </strong>
                <span>
                  Plano Plurianual
                </span>
                <p>
                  É a visão de médio prazo. O governo planeja o que pretende realizar nos próximos quatro anos.
                </p>
              </article>
              <article>
                <strong>
                  LDO
                </strong>
                <span>
                  Lei de Diretrizes Orçamentárias
                </span>
                <p>
                  Escolhe, dentro do plano de quatro anos, o que é prioridade no ano seguinte e dá as regras para montar o orçamento.
                </p>
              </article>
              <article>
                <strong>
                  LOA
                </strong>
                <span>
                  Lei Orçamentária Anual
                </span>
                <p>
                  Detalha quanto será destinado, no ano seguinte, a hospitais, escolas, rodovias e outras ações.
                </p>
              </article>
            </div>
            <small>
              Em Minas Gerais, o PPA corresponde ao PPAG — Plano Plurianual de Ação Governamental.
            </small>
          </div>
        </li>
        <li className={'budget-step approval-step'}>
          <span className={'step-number'}>
            Etapa 02
          </span>
          <div className={'step-icon'}>
            <Icon icon="solar:document-text-bold-duotone" aria-hidden="true"  />
          </div>
          <div className={'step-content'}>
            <h4>
              Análise, debate e aprovação
            </h4>
            <p>
              O Governo não aprova o próprio plano. A proposta vai para a Assembleia Legislativa de Minas Gerais, onde os deputados estaduais analisam, debatem, propõem mudanças (as emendas) e votam.
            </p>
          </div>
        </li>
        <li className={'budget-step execution-step'}>
          <span className={'step-number'}>
            Etapa 03
          </span>
          <div className={'step-icon'}>
            <Icon icon="solar:wallet-money-bold-duotone" aria-hidden="true"  />
          </div>
          <div className={'step-content'}>
            <h4>
              Execução: o planejamento sai do papel
            </h4>
            <p>
              Com a lei aprovada e o ano começando, o orçamento sai do papel. O Governo arrecada impostos, como o ICMS e o IPVA, paga servidores e contas, compra medicamentos e faz obras, sempre dentro do que a LOA autorizou.
            </p>
            <p>
              Se algo muda no meio do ano, como uma enchente ou uma arrecadação menor que a prevista, o orçamento pode ser ajustado, mas com autorização da Assembleia, dada na própria LOA ou em uma nova lei. Só em emergências graves e imprevisíveis o Governo pode agir primeiro e prestar contas à Assembleia depois.
            </p>
          </div>
        </li>
        <li className={'budget-step control-step compact-budget-step'}>
          <span className={'step-number'}>
            Etapa 04
          </span>
          <div className={'step-icon'}>
            <Icon icon="solar:chart-2-bold-duotone" aria-hidden="true"  />
          </div>
          <div className={'step-content'}>
            <h4>
              Controle e avaliação
            </h4>
            <p>
              O Governo e os órgãos de controle acompanham se o dinheiro está sendo bem usado e se as ações estão dando resultado.
            </p>
            <p>
              A pergunta não é só "quanto foi gasto?", mas "o que mudou?": a vacina chegou ao posto? A escola passou a atender mais alunos? A viagem pela rodovia ficou mais rápida? Dados e indicadores ajudam a responder e a corrigir o que não funciona.
            </p>
            <div className={'evaluation-evidence'}>
              <span>
                <Icon icon="fa6-solid:database" aria-hidden="true"  />
                Dados
              </span>
              <span>
                <Icon icon="solar:chart-2-bold-duotone" aria-hidden="true"  />
                Indicadores
              </span>
              <span>
                <Icon icon="solar:chart-2-bold-duotone" aria-hidden="true"  />
                Resultados
              </span>
            </div>
          </div>
        </li>
        <li className={'budget-step accountability-step compact-budget-step'}>
          <span className={'step-number'}>
            Etapa 05
          </span>
          <div className={'step-icon'}>
            <Icon icon="solar:document-text-bold-duotone" aria-hidden="true"  />
          </div>
          <div className={'step-content'}>
            <h4>
              Prestação de contas
            </h4>
            <p>
              O Governo mostra o que arrecadou, o que gastou e o que entregou, para que a sociedade e os órgãos de controle possam conferir.
            </p>
            <p className={'next-chapter-note'}>
              <strong>
                Essas contas são organizadas em relatórios e demonstrativos, assunto do próximo caderno.
              </strong>
            </p>
          </div>
        </li>
      </ol>

      <NaPratica titulo="Programa é o objetivo; ação é o caminho" icone="solar:routing-bold-duotone">
        <p>
          O orçamento é organizado em <strong>programas</strong> (o resultado que se quer alcançar) e <strong>ações</strong> (o que será feito para chegar lá). Um bom programa quase nunca depende de uma ação só. Veja um exemplo:
        </p>
        <div className="na-pratica-destaque">Programa: reduzir a mortalidade infantil</div>
        <ul>
          <li>Ação 1: garantir exames de pré-natal para todas as gestantes;</li>
          <li>Ação 2: vacinar todos os recém-nascidos;</li>
          <li>Ação 3: melhorar a alimentação dos bebês.</li>
        </ul>
        <p>
          Cada ação tem uma meta (quantas gestantes, quantas vacinas) e um valor em reais. No fim do ano, dá para conferir as duas coisas: se as ações foram entregues e se o programa chegou ao resultado.
        </p>
      </NaPratica>

      <JogoBolinhas secao="ciclo-orcamentario" />
    </section>
    </>
  );
}
