import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { ROUTES } from '../../shared/constants/routes.js';
import { Loading } from '../../shared/components/loading/index.js';
import { useLoadingProgress } from '../../shared/hooks/useLoadingProgress.js';
import AchievementCard from '../../shared/components/ui/AchievementCard.jsx';
import { useTrailProgress } from './hooks/useTrailProgress.js';
import ChartsSection from './components/ChartsSection.jsx';
import AreasExplorer from './components/AreasExplorer.jsx';
import {
  getResumoBalanco,
  getExecucaoRegioes,
  getMunicipios,
  getPopulacao,
  getExecucaoOds,
  getFuncoes,
  getUos,
  getAreas,
} from './services/dadosService.js';
import { loadAndRegisterRegionsMap } from './services/mapService.js';

// Cada mensagem corresponde a uma etapa real de `carregarDados`.
const LOADING_MESSAGES = [
  'Batendo na porta do SIGPLAN, o sistema onde o Estado planeja e acompanha seus programas...',
  'Fazendo oito consultas de uma vez: regiões, municípios, população, ODS, funções, órgãos e áreas...',
  'Somando milhões e bilhões sem calculadora de bolso...',
  'Desenhando as 13 regiões de Minas no mapa (o Triângulo sempre dá trabalho)...',
  'Alinhando os gastos aos Objetivos de Desenvolvimento Sustentável da ONU...',
  'Montando os gráficos interativos. Depois pode clicar em tudo!',
];

const INITIAL_DATA = {
  resumo: null,
  regioes: [],
  municipios: [],
  populacao: [],
  ods: [],
  funcoes: [],
  uos: [],
  areas: null,
};

export default function BalancoNaPraticaPage() {
  const [dados, setDados] = useState(INITIAL_DATA);
  const [error, setError] = useState(null);
  const [fadeState, setFadeState] = useState('loading');
  const { claimed, claiming, restoring, restoreError, retryRestore, claimMedal } = useTrailProgress();

  const {
    progress: loadingProgress,
    message: loadingMessage,
    status: loadingStatus,
    setProgress: setLoadingProgress,
  } = useLoadingProgress({
    initialProgress: 10,
    messages: LOADING_MESSAGES,
  });

  async function carregarDados() {
    setFadeState('loading');
    setError(null);
    setLoadingProgress(10, LOADING_MESSAGES[0]);

    try {
      setLoadingProgress(15, LOADING_MESSAGES[1]);

      // Cada consulta que responde avança a barra (15% → 55%); na metade, troca a mensagem.
      const consultas = [
        getResumoBalanco,
        getExecucaoRegioes,
        getMunicipios,
        getPopulacao,
        getExecucaoOds,
        getFuncoes,
        getUos,
        getAreas,
      ];
      let respondidas = 0;
      // Usa Promise.allSettled para garantir que falhas/timeouts individuais em endpoints secundários não travem a página
      const results = await Promise.allSettled(
        consultas.map((consulta) => consulta().finally(() => {
          respondidas += 1;
          setLoadingProgress(
            15 + (respondidas / consultas.length) * 40,
            LOADING_MESSAGES[respondidas > consultas.length / 2 ? 2 : 1],
          );
        })),
      );

      const [resumoRes, regioesRes, municipiosRes, populacaoRes, odsRes, funcoesRes, uosRes, areasRes] = results;

      const failed = [resumoRes, regioesRes, municipiosRes, odsRes, funcoesRes, uosRes]
        .find((result) => result.status === 'rejected');
      if (failed) throw failed.reason;
      if (!resumoRes.value?.quantidadeProgramas) {
        throw new Error('Não há dados de execução SIGPLAN disponíveis. Execute a carga de dados e tente novamente.');
      }

      const resumo = resumoRes.status === 'fulfilled' ? resumoRes.value : null;
      const regioes = regioesRes.status === 'fulfilled' ? regioesRes.value : [];
      const municipios = municipiosRes.status === 'fulfilled' ? municipiosRes.value : [];
      const populacao = populacaoRes.status === 'fulfilled' ? populacaoRes.value : [];
      const ods = odsRes.status === 'fulfilled' ? odsRes.value : [];
      const funcoes = funcoesRes.status === 'fulfilled' ? funcoesRes.value : [];
      const uos = uosRes.status === 'fulfilled' ? uosRes.value : [];
      // Opcional: se falhar, a página segue só com os gráficos.
      const areas = areasRes.status === 'fulfilled' ? areasRes.value : null;

      setLoadingProgress(65, LOADING_MESSAGES[3]);

      try {
        await loadAndRegisterRegionsMap(municipios);
      } catch (mapErr) {
        console.warn('Não foi possível carregar as divisões do mapa:', mapErr);
      }

      setLoadingProgress(80, LOADING_MESSAGES[4]);
      setDados({ resumo, regioes, municipios, populacao, ods, funcoes, uos, areas });
      setLoadingProgress(100, LOADING_MESSAGES[5]);

      window.setTimeout(() => setFadeState('fading'), 200);
      window.setTimeout(() => setFadeState('ready'), 550);
    } catch (err) {
      // Mensagens técnicas (rede, protocolo, status HTTP) viram uma orientação simples.
      const detalhe = err?.response?.data?.detail || err?.response?.data?.message;
      setError(detalhe || 'Verifique sua conexão com a internet e tente novamente em alguns instantes.');
      setFadeState('ready');
    }
  }

  useEffect(() => {
    carregarDados();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (fadeState !== 'ready' || restoring) {
    return (
      <Loading
        animation="random"
        progress={loadingProgress}
        message={loadingMessage}
        status={loadingStatus}
        className={fadeState === 'fading' ? 'loading-fade-out' : ''}
      />
    );
  }

  return (
    <div className="content-fade-in mx-auto max-w-4xl min-w-0 w-full overflow-x-hidden px-3 sm:px-4 py-4 sm:py-6">
      <nav className="mb-3 flex items-center gap-2">
        <Link
          to={ROUTES.HOME}
          className="inline-flex items-center gap-2 rounded-full border-2 border-teal-800/30 bg-teal-50 px-3 py-1.5 text-xs font-black text-teal-950 shadow-xs no-underline transition-all hover:bg-teal-100 sm:px-3.5"
        >
          <Icon icon="fa6-solid:arrow-left" aria-hidden="true" />
          Voltar para início
        </Link>
      </nav>


      {error && (
        <h1 className="mb-4 text-2xl font-black text-slate-900">Balanço na Prática</h1>
      )}

      {!error && (
        <AreasExplorer
          areas={dados.areas?.areas}
        />
      )}

      <ChartsSection
        resumo={dados.resumo}
        regioes={dados.regioes}
        municipios={dados.municipios}
        populacao={dados.populacao}
        ods={dados.ods}
        funcoes={dados.funcoes}
        uos={dados.uos}
        error={error}
        onRetry={carregarDados}
      />

      {restoreError ? (
        <div role="alert" className="mt-8 rounded-xl border-2 border-red-300 bg-red-50 p-4 text-sm font-bold text-red-800">
          {restoreError}
          <button type="button" onClick={retryRestore} className="ml-2 underline">Tentar novamente</button>
        </div>
      ) : <AchievementCard
        id="achievementBalancoNaPratica"
        kicker="Trilha 3 Concluída"
        title="Balanço na Prática"
        description="Você explorou dados reais da execução orçamentária do estado de Minas Gerais!"
        medalIcon="fa6-solid:chart-pie"
        reachedEnd={!error && Boolean(dados.resumo?.quantidadeProgramas)}
        claimed={claimed}
        loading={claiming}
        onClaim={claimMedal}
      />}
    </div>
  );
}
