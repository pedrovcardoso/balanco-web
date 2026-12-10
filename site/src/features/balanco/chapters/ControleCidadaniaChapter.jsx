import { Icon } from '@iconify/react';
import BalancoPraticaBanner from '../components/BalancoPraticaBanner.jsx';
import JogoBolinhas from '../components/JogoBolinhas.jsx';
import NaPratica from '../components/NaPratica.jsx';
export default function ControleCidadaniaChapter() {
  return (
    <>
    <section aria-labelledby={'control-title'} className={'content-section control-accountability-section'} id={'controle-accountability'}>
      <header className={'control-heading'}>
        <span className={'section-tag'}>
          Quem controla a Administração Pública?
        </span>
        <h3 id={'control-title'}>
          Controle interno e controle externo
        </h3>
        <p>
          O governo é fiscalizado por dentro e por fora. Os dois controles se completam para evitar erros, conferir resultados e proteger o dinheiro público.
        </p>
      </header>
      <div className={'control-compare'}>
        <article className={'control-card internal-control'}>
          <div className={'control-icon'}>
            <Icon icon="fa6-solid:shield-halved" aria-hidden="true"  />
          </div>
          <span className={'control-label'}>
            Dentro da própria estrutura
          </span>
          <h4>
            Controle interno
          </h4>
          <p>
            É feito pelo próprio governo, para achar e corrigir problemas antes que virem prejuízo. No Poder Executivo de Minas, quem coordena esse trabalho é a Controladoria-Geral do Estado (CGE-MG).
          </p>
          <ul>
            <li>
              orienta gestores e unidades;
            </li>
            <li>
              realiza auditorias e avaliações;
            </li>
            <li>
              monitora riscos e recomendações;
            </li>
            <li>
              apoia a integridade e a prevenção de irregularidades.
            </li>
          </ul>
        </article>
        <article className={'control-card external-control'}>
          <div className={'control-icon'}>
            <Icon icon="solar:scale-bold-duotone" aria-hidden="true"  />
          </div>
          <span className={'control-label'}>
            Fiscalização institucional independente
          </span>
          <h4>
            Controle externo
          </h4>
          <p>
            É feito por quem está fora do governo: o Poder Legislativo, com a ajuda do Tribunal de Contas. Em Minas, são a Assembleia Legislativa e o Tribunal de Contas do Estado (TCE-MG). Eles conferem se o dinheiro foi gasto dentro da lei, sem desperdício e com resultado.
          </p>
          <ul>
            <li>
              examina contas e atos de gestão;
            </li>
            <li>
              realiza auditorias e inspeções;
            </li>
            <li>
              emite determinações e recomendações;
            </li>
            <li>
              produz informações para o Legislativo e para a sociedade.
            </li>
          </ul>
        </article>
      </div>
      <aside className={'accountability-note'}>
        <Icon icon="solar:document-text-bold-duotone" aria-hidden="true"  />
        <div>
          <h4>
            Accountability
          </h4>
          <p>
            Palavra em inglês sem tradução exata no português. Quer dizer que quem cuida do dinheiro público tem o dever de mostrar o que fez, explicar por que decidiu assim, apresentar os resultados e responder por erros ou irregularidades.
          </p>
        </div>
      </aside>
    </section>
    <section aria-labelledby={'rights-title'} className={'content-section rights-section'} id={'direitos-deveres'}>
      <header className={'rights-heading'}>
        <span className={'section-tag'}>
          Responsabilidade compartilhada
        </span>
        <h3 id={'rights-title'}>
          Direitos e deveres
        </h3>
        <p>
          Para os serviços públicos funcionarem bem, o Estado e cada cidadão têm a sua parte.
        </p>
      </header>
      <div className={'rights-grid'}>
        <article className={'responsibility-card state-responsibility'}>
          <Icon icon="solar:buildings-2-bold-duotone" aria-hidden="true"  />
          <h4>
            Deveres do Estado
          </h4>
          <ul>
            <li>
              prestar serviços públicos e implementar políticas;
            </li>
            <li>
              agir conforme a lei, com impessoalidade, ética, transparência e eficiência;
            </li>
            <li>
              publicar informações compreensíveis e acessíveis;
            </li>
            <li>
              proteger direitos e tratar as pessoas com igualdade;
            </li>
            <li>
              prestar contas e corrigir falhas identificadas.
            </li>
          </ul>
        </article>
        <article className={'responsibility-card citizen-rights'}>
          <Icon icon="fa6-solid:hand-sparkles" aria-hidden="true"  />
          <h4>
            Direitos da pessoa cidadã
          </h4>
          <ul>
            <li>
              ter acesso às informações públicas, exceto as que a lei manda manter em sigilo;
            </li>
            <li>
              receber serviços adequados e atendimento respeitoso;
            </li>
            <li>
              participar das decisões e da avaliação das políticas públicas;
            </li>
            <li>
              apresentar pedidos, reclamações, sugestões, elogios e denúncias;
            </li>
            <li>
              acompanhar receitas, despesas, contratos e resultados.
            </li>
          </ul>
        </article>
        <article className={'responsibility-card citizen-duties'}>
          <Icon icon="solar:users-group-rounded-bold-duotone" aria-hidden="true"  />
          <h4>
            Deveres da pessoa cidadã
          </h4>
          <ul>
            <li>
              respeitar direitos coletivos e o patrimônio público;
            </li>
            <li>
              cumprir obrigações previstas em lei;
            </li>
            <li>
              usar os canais públicos com responsabilidade e boa-fé;
            </li>
            <li>
              verificar informações antes de compartilhá-las;
            </li>
            <li>
              participar e colaborar com o controle social.
            </li>
          </ul>
        </article>
      </div>
      <JogoBolinhas secao="direitos-deveres" />
    </section>
    <section aria-labelledby={'social-control-title'} className={'content-section social-control-section'} id={'controle-social'}>
      <header className={'social-control-heading'}>
        <span className={'section-tag'}>
          Informação em ação
        </span>
        <h3 id={'social-control-title'}>
          Ferramentas de controle social
        </h3>
        <p>
          Controle social é quando a própria sociedade acompanha e cobra o governo: as decisões, os gastos e os resultados.
        </p>
      </header>
      <div className={'social-tools-grid'}>
        <article className={'social-tool-card'}>
          <Icon icon="solar:document-text-bold-duotone" aria-hidden="true"  />
          <h4>
            Relatórios contábeis e fiscais
          </h4>
          <p>
            O Balanço Geral, o RREO e o RGF mostram quanto entrou, quanto saiu, quanto o Estado deve e se os limites da lei foram cumpridos.
          </p>
          <span>
            Use para comparar planejamento, execução e resultado.
          </span>
        </article>
        <article className={'social-tool-card'}>
          <Icon icon="solar:eye-bold-duotone" aria-hidden="true"  />
          <h4>
            Lei de Acesso à Informação — LAI
          </h4>
          <p>
            Garante a qualquer pessoa o direito de pedir informações públicas, sem precisar explicar o motivo. O governo tem até 20 dias para responder, prazo que pode ser prorrogado uma vez, por mais 10 dias, com justificativa.
          </p>
          <span>
            Use quando a informação não estiver disponível ou precisar de detalhamento.
          </span>
        </article>
        <article className={'social-tool-card'}>
          <Icon icon="solar:chart-2-bold-duotone" aria-hidden="true"  />
          <h4>
            Portal da Transparência
          </h4>
          <p>
            É onde o governo publica dados por conta própria, sem ninguém pedir: receitas, despesas, salários, contratos, convênios e resultados.
          </p>
          <span>
            Use para pesquisar, filtrar, comparar e baixar dados.
          </span>
        </article>
        <article className={'social-tool-card'}>
          <Icon icon="solar:chat-round-dots-bold-duotone" aria-hidden="true"  />
          <h4>
            Ouvidoria
          </h4>
          <p>
            É o canal para falar com o governo sobre um serviço ou o atendimento de um servidor: reclamar, pedir, sugerir, elogiar ou denunciar.
          </p>
          <span>
            Use para comunicar experiências, propor melhorias ou informar possíveis irregularidades.
          </span>
        </article>
      </div>
      <div role={'list'} aria-label={'Etapas sugeridas para exercer o controle social'} className={'social-control-flow'}>
        <span role={'listitem'}>
          <b>
            1
          </b>{' '}
          Identifique a questão
        </span>
        <Icon icon="fa6-solid:arrow-right" aria-hidden="true"  />
        <span role={'listitem'}>
          <b>
            2
          </b>{' '}
          Consulte dados públicos
        </span>
        <Icon icon="fa6-solid:arrow-right" aria-hidden="true"  />
        <span role={'listitem'}>
          <b>
            3
          </b>{' '}
          Compare metas e resultados
        </span>
        <Icon icon="fa6-solid:arrow-right" aria-hidden="true"  />
        <span role={'listitem'}>
          <b>
            4
          </b>{' '}
          Use o canal adequado
        </span>
        <Icon icon="fa6-solid:arrow-right" aria-hidden="true"  />
        <span role={'listitem'}>
          <b>
            5
          </b>{' '}
          Acompanhe a resposta
        </span>
      </div>
      <NaPratica titulo="Os cinco passos, num caso do dia a dia" icone="solar:map-point-bold-duotone">
        <p>
          Imagine que a reforma da escola estadual do seu bairro foi anunciada, mas a obra parou.
        </p>
        <ol>
          <li><strong>Identifique a questão:</strong> a obra está parada há quanto tempo? Qual é o nome da escola?</li>
          <li><strong>Consulte dados públicos:</strong> no Portal da Transparência, procure o contrato da reforma, a empresa e quanto já foi pago.</li>
          <li><strong>Compare metas e resultados:</strong> o prazo do contrato já venceu? Foi pago mais do que o que está construído?</li>
          <li><strong>Use o canal adequado:</strong> se faltar informação, faça um pedido pela LAI; se houver problema, registre na Ouvidoria.</li>
          <li><strong>Acompanhe a resposta:</strong> guarde o número de protocolo e cobre dentro do prazo.</li>
        </ol>
      </NaPratica>
      <NaPratica titulo="Conselhos, planos e fundos: o “CPF” da participação" icone="solar:users-group-rounded-bold-duotone">
        <p>
          Em áreas como saúde, educação e assistência social, a participação da sociedade tem três peças que andam juntas:
        </p>
        <ul>
          <li><strong>Conselhos:</strong> grupos com representantes do governo e da sociedade que acompanham os gastos e a qualidade do serviço. Exemplos: os conselhos de saúde e o conselho de acompanhamento do FUNDEB.</li>
          <li><strong>Planos:</strong> documentos com as metas de longo prazo de cada área, como o Plano Estadual de Educação.</li>
          <li><strong>Fundos:</strong> contas separadas, em que o dinheiro só pode ser usado naquela área, o que facilita conferir o destino.</li>
        </ul>
        <p>
          As reuniões dos conselhos costumam ser abertas ao público. Participar é uma das formas mais diretas de acompanhar o dinheiro da sua cidade e do seu Estado.
        </p>
      </NaPratica>
      <BalancoPraticaBanner
        title="Comece pelos dados abertos"
        description="Em O Balanço na Prática você encontra os números de Minas em mapas e gráficos, um bom ponto de partida para acompanhar o seu município."
        buttonText="Explorar os dados"
      />
      <JogoBolinhas secao="controle-social" />
    </section>
    </>
  );
}
