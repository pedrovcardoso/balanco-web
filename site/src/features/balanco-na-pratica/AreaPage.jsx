import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { useLocalStorage } from '../../shared/hooks/useLocalStorage.js';
import { ROUTES } from '../../shared/constants/routes.js';
import { AREAS_IDS, FOTOS_CREDITO, rotaDaArea, visualDaArea } from './constants/areas.js';
import { getArea, getMunicipios, getPopulacao } from './services/dadosService.js';
import { loadAndRegisterRegionsMap } from './services/mapService.js';
import RegioesAreaMapa from './components/RegioesAreaMapa.jsx';
import { calcPercent, formatCurrencyCompact, formatNumber } from './utils/formatters.js';
import { Loading } from '../../shared/components/loading/index.js';
import { useLoadingProgress } from '../../shared/hooks/useLoadingProgress.js';

const ENTREGAS_INICIAIS = 5;

// Cada mensagem corresponde a uma etapa real do carregamento (ver `carregar` em AreaPage).
const AREA_MESSAGES = [
  'Perguntando ao SIGPLAN quanto foi previsto e executado nesta área...',
  'Juntando as notícias de entregas da Agência Minas...',
  'Contando a população dos 853 municípios, um por um, sem pular nenhum...',
  'Pintando o mapa: quanto mais escura a região, mais recursos ela recebeu nesta área...',
  'Revelando a foto da área, quase saindo do forno...',
  'Pronto! Trem bão demais.',
];
const FOTOS = import.meta.glob('../../assets/images/balanco-na-pratica/areas/*.webp', { eager: true, import: 'default' });
const fotoDaArea = (id) => FOTOS[`../../assets/images/balanco-na-pratica/areas/${id}.webp`];

function normalizarRegiao(valor) {
  return String(valor ?? '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/regiao (geografica )?intermediaria de/gi, '')
    .trim()
    .toLowerCase();
}

// População por região intermediária: soma dos municípios de cada uma.
function populacaoPorRegiao(municipios, populacao) {
  const porMunicipio = new Map(populacao.map((m) => [String(m.municipioIbgeCod ?? '').replace(/\D/g, ''), Number(m.populacao) || 0]));
  const totais = new Map();
  municipios.forEach((m) => {
    const chave = normalizarRegiao(m.regiao);
    const cod = String(m.municipioIbgeCod ?? '').replace(/\D/g, '');
    totais.set(chave, (totais.get(chave) || 0) + (porMunicipio.get(cod) || 0));
  });
  return totais;
}

function formatarData(iso, mes = 'long') {
  return new Date(`${iso}T12:00:00`).toLocaleDateString('pt-BR', { day: 'numeric', month: mes });
}

function Secao({ id, icone, cor, titulo, apoio, children }) {
  return (
    <section aria-labelledby={id} className="mt-6 rounded-[1.75rem] bg-white p-4 shadow-sm ring-1 ring-slate-900/5 sm:p-6">
      <Titulo id={id} icone={icone} cor={cor} apoio={apoio}>{titulo}</Titulo>
      {children}
    </section>
  );
}

function Titulo({ id, icone, cor, children, apoio }) {
  return (
    <div className="mb-4">
      <h2 id={id} className="m-0 flex items-center gap-2 text-xl font-black text-slate-900 sm:text-2xl">
        <Icon icon={icone} style={{ color: cor }} aria-hidden="true" />
        {children}
      </h2>
      {apoio && <p className="m-0 mt-1 text-sm leading-6 text-slate-600">{apoio}</p>}
    </div>
  );
}

function Hero({ area, visual, ano }) {
  const pct = calcPercent(area.valorExecutado, area.valorPrevisto) ?? 0;
  const foto = fotoDaArea(area.id);
  const credito = FOTOS_CREDITO[area.id];
  return (
    <header data-cor-fixa className="relative overflow-hidden rounded-[2rem] text-white shadow-lg motion-safe:animate-[slideUp_.35s_ease-out]" style={{ backgroundColor: visual.escuro }}>
      <div className="relative h-52 sm:h-72">
        {/* A foto fica no modo leitura: mostra a área e dá sentido ao crédito "Foto: ...". */}
        {foto && <img src={foto} alt="" data-leitura-imagem className="h-full w-full object-cover" />}
        {/* A cor da área sobe só na base da foto, onde começa o texto. */}
        <div
          className="absolute inset-x-0 bottom-0 h-3/5"
          style={{ background: `linear-gradient(180deg, transparent 0%, ${visual.escuro}cc 55%, ${visual.escuro} 100%)` }}
          aria-hidden="true"
        />
      </div>
      <div className="relative -mt-20 px-5 pb-6 sm:-mt-24 sm:px-8 sm:pb-8">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl shadow-md ring-2 ring-white/40" style={{ backgroundColor: visual.cor }} aria-hidden="true">
          <Icon icon={visual.icone} className="text-xl" />
        </span>
        <h1 className="m-0 mt-3 text-3xl font-black leading-none drop-shadow sm:text-5xl">{area.nome}</h1>
        <p className="m-0 mt-2 text-base font-semibold leading-6 text-white">{visual.chamada}</p>

        <div className="mt-5 rounded-2xl bg-white/10 p-4 ring-1 ring-white/20">
          <p className="m-0 text-xs font-bold uppercase tracking-widest text-white">Executado em {ano}</p>
          <p className="m-0 text-4xl font-black leading-tight sm:text-5xl">{formatCurrencyCompact(area.valorExecutado)}</p>
          <div
            className="mt-3 h-3 overflow-hidden rounded-full bg-white/30"
            role="progressbar"
            aria-valuenow={pct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Percentual executado do previsto"
          >
            <div className="h-full rounded-full bg-white motion-safe:transition-[width] motion-safe:duration-700" style={{ width: `${Math.min(pct, 100)}%` }} />
          </div>
          <p className="m-0 mt-2 text-sm font-semibold text-white">
            {pct}% dos {formatCurrencyCompact(area.valorPrevisto)} previstos
          </p>
        </div>
      </div>
      {credito && (
        <a
          href={credito.noticia}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute right-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white no-underline hover:bg-black/75"
        >
          Foto: {credito.credito}<span className="sr-only"> (abre a notícia em nova aba)</span>
        </a>
      )}
    </header>
  );
}

function Numeros({ area, visual, populacaoTotal }) {
  const porPessoa = populacaoTotal ? area.valorExecutado / populacaoTotal : null;
  const pctMunicipios = area.totalMunicipios ? calcPercent(area.municipiosAtendidos, area.totalMunicipios) : null;
  const itens = [
    porPessoa != null && {
      icone: 'fa6-solid:user', valor: porPessoa.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }),
      rotulo: 'per capita em Minas',
    },
    { icone: 'fa6-solid:list-check', valor: formatNumber(area.quantidadeAcoes), rotulo: 'ações no orçamento' },
    { icone: 'fa6-solid:newspaper', valor: formatNumber(area.quantidadeNoticias), rotulo: 'notícias no ano' },
    pctMunicipios != null && {
      icone: 'fa6-solid:city',
      valor: `${pctMunicipios}%`,
      rotulo: `dos municípios atendidos (${formatNumber(area.municipiosAtendidos)} de ${formatNumber(area.totalMunicipios)})`,
    },
  ].filter(Boolean);

  return (
    <section aria-label="Em números" className="mt-4">
      <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-4">
        {itens.map((item) => (
          <li key={item.rotulo} className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-900/5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg" data-fundo-area style={{ backgroundColor: visual.fundo, color: visual.cor }} aria-hidden="true">
              <Icon icon={item.icone} />
            </span>
            {/* Um parágrafo só: no modo leitura e no leitor de tela fica "R$ 612 per capita em Minas". */}
            <p className="m-0 mt-2">
              <strong className="block text-2xl font-black text-slate-900">{item.valor}</strong>{' '}
              <span className="block text-xs font-semibold leading-4 text-slate-600">{item.rotulo}</span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Imagem({ noticia, className }) {
  const [falhou, setFalhou] = useState(false);
  if (!noticia.imagem || falhou) {
    return <div className={`${className} flex items-center justify-center bg-slate-100 text-slate-400`} aria-hidden="true"><Icon icon="fa6-solid:image" className="text-2xl" /></div>;
  }
  return (
    <img
      src={noticia.imagem}
      srcSet={`${noticia.imagem} 600w, ${noticia.imagemGrande} 1200w`}
      sizes="(min-width: 768px) 600px, 100vw"
      alt=""
      loading="lazy"
      onError={() => setFalhou(true)}
      className={`${className} object-cover`}
    />
  );
}

function Entregas({ area, visual }) {
  const [quantas, setQuantas] = useState(ENTREGAS_INICIAIS);
  const [destaque, ...demais] = area.entregas;
  if (!destaque) return null;
  const visiveis = demais.slice(0, quantas - 1);

  return (
    <Secao id="entregas" icone="fa6-solid:box-open" cor={visual.cor} titulo="Entregas na vida real" apoio="O que foi inaugurado, entregue ou ampliado, segundo a Agência Minas.">

      <a href={destaque.url} target="_blank" rel="noopener noreferrer" className="group block overflow-hidden rounded-3xl bg-white no-underline shadow-md ring-1 ring-slate-900/5">
        <div className="relative">
          <Imagem noticia={destaque} className="aspect-[16/10] w-full transition-transform duration-500 motion-safe:group-hover:scale-[1.03]" />
          <span className="absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-black text-white shadow" style={{ backgroundColor: visual.cor }}>
            Mais recente · {formatarData(destaque.data)}
          </span>
        </div>
        <div className="p-4 sm:p-5">
          <h3 className="m-0 text-lg font-black leading-snug text-slate-900 sm:text-xl">{destaque.titulo}</h3>
          {destaque.subtitulo && <p className="m-0 mt-2 line-clamp-3 text-sm leading-6 text-slate-600">{destaque.subtitulo}</p>}
          <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-black" style={{ color: visual.cor }}>
            Ler notícia completa <Icon icon="fa6-solid:arrow-up-right-from-square" className="text-xs" aria-hidden="true" />
            <span className="sr-only">(abre em nova aba)</span>
          </span>
        </div>
      </a>

      <ul className="m-0 mt-3 list-none space-y-3 p-0">
        {visiveis.map((noticia) => (
          <li key={noticia.url}>
            <a href={noticia.url} target="_blank" rel="noopener noreferrer" className="flex gap-3 overflow-hidden rounded-2xl bg-white p-2.5 no-underline shadow-sm ring-1 ring-slate-900/5 transition-shadow hover:shadow-md">
              <Imagem noticia={noticia} className="h-24 w-24 shrink-0 rounded-xl sm:h-28 sm:w-40" />
              <span className="min-w-0 py-0.5">
                <span className="text-[11px] font-black uppercase tracking-wider" style={{ color: visual.cor }}>{formatarData(noticia.data, 'short')}</span>
                <span className="mt-0.5 line-clamp-3 block text-sm font-bold leading-5 text-slate-900">{noticia.titulo}</span>
                <span className="sr-only">(abre em nova aba)</span>
              </span>
            </a>
          </li>
        ))}
      </ul>

      {demais.length > visiveis.length && (
        <button
          type="button"
          onClick={() => setQuantas((n) => n + 4)}
          className="mt-3 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl border-2 bg-white text-sm font-black"
          style={{ borderColor: visual.cor, color: visual.cor }}
        >
          Ver mais entregas <Icon icon="fa6-solid:chevron-down" aria-hidden="true" />
        </button>
      )}
    </Secao>
  );
}

function Acoes({ area, visual }) {
  const maior = area.acoes[0]?.valorExecutado || 1;
  return (
    <Secao id="acoes" icone="fa6-solid:coins" cor={visual.cor} titulo="Para onde foi o dinheiro" apoio="As ações do orçamento com mais recursos executados e o que entregaram.">
      <ol className="m-0 list-none space-y-3 p-0">
        {area.acoes.map((acao, i) => {
          const pct = calcPercent(acao.valorExecutado, acao.valorPrevisto) ?? 0;
          return (
            <li key={acao.nome} className="rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-900/5">
              <div className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-black" data-fundo-area style={{ backgroundColor: visual.fundo, color: visual.escuro }} aria-hidden="true">
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="m-0 text-base font-black leading-5 text-slate-900">{acao.nome}</h3>
                  <p className="m-0 mt-0.5 text-xs text-slate-600">{acao.orgao}</p>
                  <p className="m-0 mt-3 text-xl font-black text-slate-900">{formatCurrencyCompact(acao.valorExecutado)}</p>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
                    <div className="h-full rounded-full" style={{ width: `${(acao.valorExecutado / maior) * 100}%`, backgroundColor: visual.cor }} />
                  </div>
                  <p className="m-0 mt-1 text-xs font-semibold text-slate-600">{pct}% do previsto para a ação</p>
                  {acao.entregaQuantidade > 1 && acao.entregaUnidade && (
                    <p className="m-0 mt-3 flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-bold" data-fundo-area style={{ backgroundColor: visual.fundo, color: visual.escuro }}>
                      <Icon icon="fa6-solid:circle-check" aria-hidden="true" />
                      {formatNumber(acao.entregaQuantidade)} {acao.entregaUnidade}
                    </p>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </Secao>
  );
}

const formatarPerCapita = (valor) => (valor == null || Number.isNaN(valor)
  ? '–'
  : Number(valor).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }));

const MODOS = [
  { id: 'total', nome: 'Total', formatar: formatCurrencyCompact },
  { id: 'percapita', nome: 'Per capita', formatar: formatarPerCapita },
];

function Regioes({ area, visual, populacaoRegiao }) {
  const [regiao, setRegiao] = useLocalStorage('bc:balanco-na-pratica:regiao', '');
  const [modoId, setModoId] = useLocalStorage('bc:balanco-na-pratica:modo-regiao', 'total');
  const [tabelaAberta, setTabelaAberta] = useState(false);
  const temPopulacao = populacaoRegiao.size > 0;
  const modo = MODOS.find((m) => m.id === (temPopulacao ? modoId : 'total')) ?? MODOS[0];

  const valorDa = (r) => {
    if (modo.id === 'total') return r.valorExecutado;
    const pop = populacaoRegiao.get(normalizarRegiao(r.regiao));
    return pop ? r.valorExecutado / pop : null;
  };
  // "Todo o estado" não tem população própria, então sai da lista no modo per capita.
  const lista = area.regioes
    .filter((r) => modo.id === 'total' || r.regiao !== 'Todo o estado')
    .map((r) => ({ ...r, valor: valorDa(r) }))
    .filter((r) => r.valor != null)
    .sort((a, b) => b.valor - a.valor);
  const opcoes = lista.filter((r) => r.regiao !== 'Todo o estado');
  const maior = lista[0]?.valor || 1;
  const escolhida = opcoes.find((r) => r.regiao === regiao);
  const posicao = escolhida ? opcoes.indexOf(escolhida) + 1 : null;

  return (
    <Secao id="regioes" icone="fa6-solid:location-dot" cor={visual.cor} titulo="Na sua região" apoio="Toque numa região do mapa para ver os detalhes. Quanto mais escura, mais recursos executados.">
      <div>
        {temPopulacao && (
          <div role="group" aria-label="Como comparar as regiões" className="mb-3 grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1">
            {MODOS.map((m) => {
              const ativo = m.id === modo.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={ativo}
                  onClick={() => setModoId(m.id)}
                  className={`min-h-[40px] rounded-lg text-sm font-black transition-colors ${ativo ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
                  style={ativo ? { color: visual.escuro } : undefined}
                >
                  {m.nome}
                </button>
              );
            })}
          </div>
        )}
        <RegioesAreaMapa
          regioes={opcoes}
          cor={visual.cor}
          escuro={visual.escuro}
          fundo={visual.fundo}
          selecionada={regiao}
          formatar={modo.formatar}
          onSelecionar={(nome) => setRegiao((atual) => (atual === nome ? '' : nome))}
        />
        <div aria-live="polite">
          {escolhida && (
            <div className="mt-4 rounded-2xl p-4" data-fundo-area style={{ backgroundColor: visual.fundo }}>
              <p className="m-0 text-sm font-semibold" style={{ color: visual.escuro }}>Em {escolhida.regiao}</p>
              <p className="m-0 text-3xl font-black text-slate-900">
                {modo.formatar(escolhida.valor)}
                {modo.id === 'percapita' && <span className="text-base font-bold text-slate-600"> per capita</span>}
              </p>
              <p className="m-0 mt-1 text-sm text-slate-700">
                {posicao}ª de {opcoes.length} regiões em {modo.id === 'total' ? 'valor executado' : 'valor per capita'} nesta área.
              </p>
            </div>
          )}
        </div>

        <button
          type="button"
          aria-expanded={tabelaAberta}
          aria-controls="tabela-regioes"
          onClick={() => setTabelaAberta((aberta) => !aberta)}
          className="mt-4 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border-2 border-slate-200 bg-white text-sm font-black text-slate-800 transition-colors hover:bg-slate-50"
        >
          <Icon icon="fa6-solid:table-list" aria-hidden="true" />
          {tabelaAberta ? 'Ocultar tabela das regiões' : 'Ver tabela das regiões'}
          <Icon icon="fa6-solid:chevron-down" className={`transition-transform ${tabelaAberta ? 'rotate-180' : ''}`} aria-hidden="true" />
        </button>

        {tabelaAberta && (
          <ul id="tabela-regioes" className="m-0 mt-3 list-none space-y-1 p-0">
            {lista.map((r) => {
              const ativa = r.regiao === regiao;
              const selecionavel = r.regiao !== 'Todo o estado';
              const conteudo = (
                <>
                  <span className="flex justify-between gap-2 text-sm">
                    <span className={ativa ? 'font-black text-slate-900' : 'font-semibold text-slate-700'}>{r.regiao}</span>
                    <span className="font-black text-slate-900">{modo.formatar(r.valor)}</span>
                  </span>
                  <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
                    <span className="block h-full rounded-full" style={{ width: `${(r.valor / maior) * 100}%`, backgroundColor: ativa ? visual.escuro : visual.cor, opacity: regiao && !ativa ? 0.45 : 1 }} />
                  </span>
                </>
              );
              return (
                <li key={r.regiao}>
                  {selecionavel ? (
                    <button
                      type="button"
                      aria-pressed={ativa}
                      onClick={() => setRegiao(ativa ? '' : r.regiao)}
                      className={`block w-full rounded-xl px-2 py-1.5 text-left ${ativa ? 'ring-2' : 'hover:bg-slate-50'}`}
                      data-fundo-area={ativa || undefined}
                      style={ativa ? { '--tw-ring-color': visual.cor, backgroundColor: visual.fundo } : undefined}
                    >
                      {conteudo}
                    </button>
                  ) : (
                    <div className="px-2 py-1.5">{conteudo}</div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </Secao>
  );
}

function OutrasAreas({ atual }) {
  const indice = AREAS_IDS.indexOf(atual);
  const proxima = AREAS_IDS[(indice + 1) % AREAS_IDS.length];
  const visual = visualDaArea(proxima);
  return (
    <nav aria-label="Outras áreas" className="mt-12">
      <Link
        to={rotaDaArea(proxima)}
        data-cor-fixa
        className="flex items-center gap-4 rounded-3xl p-5 text-white no-underline shadow-lg transition-transform hover:-translate-y-0.5"
        style={{ background: `linear-gradient(135deg, ${visual.cor}, ${visual.escuro})` }}
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/20" aria-hidden="true">
          <Icon icon={visual.icone} className="text-xl" />
        </span>
        <span className="flex-1">
          <span className="block text-xs font-bold uppercase tracking-widest text-white/80">Próxima área</span>
          <span className="block text-xl font-black">{visual.nome}</span>
        </span>
        <Icon icon="fa6-solid:arrow-right" className="text-xl" aria-hidden="true" />
      </Link>

      <ul className="m-0 mt-4 flex list-none flex-wrap justify-center gap-2 p-0">
        {AREAS_IDS.filter((id) => id !== atual && id !== proxima).map((id) => {
          const v = visualDaArea(id);
          return (
            <li key={id}>
              <Link to={rotaDaArea(id)} className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-white px-3 text-sm font-bold text-slate-800 no-underline shadow-sm ring-1 ring-slate-900/5">
                <Icon icon={v.icone} style={{ color: v.cor }} aria-hidden="true" />
                {v.curto}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

// Espera a foto do topo decodificar para a página não aparecer com um buraco no lugar dela.
function precarregarImagem(url) {
  if (!url) return Promise.resolve();
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = resolve;
    img.onerror = resolve;
    img.src = url;
  });
}

export default function AreaPage() {
  const { areaId } = useParams();
  const visual = visualDaArea(areaId);
  const [estado, setEstado] = useState({ area: null, populacao: 0, populacaoRegiao: new Map(), erro: null });
  const [fadeState, setFadeState] = useState('loading'); // 'loading' | 'fading' | 'ready'

  const {
    progress: loadingProgress,
    message: loadingMessage,
    status: loadingStatus,
    setProgress: setLoadingProgress,
  } = useLoadingProgress({ initialProgress: 5, messages: AREA_MESSAGES });

  useEffect(() => {
    let ativo = true;
    const timers = [];
    window.scrollTo({ top: 0 });
    setFadeState('loading');
    setEstado({ area: null, populacao: 0, populacaoRegiao: new Map(), erro: null });
    setLoadingProgress(10, AREA_MESSAGES[0]);

    async function carregar() {
      // Cada resposta que chega avança a barra; a mensagem acompanha a etapa real.
      let concluidas = 0;
      const etapa = (promessa) => promessa.finally(() => {
        concluidas += 1;
        if (ativo) setLoadingProgress(10 + concluidas * 15, AREA_MESSAGES[Math.min(concluidas, 2)]);
      });
      const [area, populacao, municipios] = await Promise.allSettled([
        etapa(getArea(areaId)),
        etapa(getPopulacao()),
        etapa(getMunicipios()),
      ]);
      if (!ativo) return;

      if (area.status !== 'fulfilled') {
        setEstado({
          area: null, populacao: 0, populacaoRegiao: new Map(),
          erro: area.reason?.response?.status === 404 ? 'Área não encontrada.' : 'Não foi possível carregar os dados desta área. Verifique sua conexão e tente novamente.',
        });
        setFadeState('ready');
        return;
      }

      const pop = populacao.status === 'fulfilled' ? populacao.value : [];
      const total = pop.reduce((soma, m) => soma + (Number(m.populacao) || 0), 0);
      const populacaoRegiao = municipios.status === 'fulfilled' && pop.length
        ? populacaoPorRegiao(municipios.value, pop)
        : new Map();

      setLoadingProgress(65, AREA_MESSAGES[3]);
      // O mapa fica em cache depois da primeira vez; se falhar, o componente do mapa tenta de novo.
      if (municipios.status === 'fulfilled') {
        await loadAndRegisterRegionsMap(municipios.value).catch(() => {});
      }
      if (!ativo) return;

      setLoadingProgress(85, AREA_MESSAGES[4]);
      await precarregarImagem(fotoDaArea(area.value.id));
      if (!ativo) return;

      setEstado({ area: area.value, populacao: total, populacaoRegiao, erro: null });
      setLoadingProgress(100, AREA_MESSAGES[5]);
      timers.push(window.setTimeout(() => ativo && setFadeState('fading'), 200));
      timers.push(window.setTimeout(() => ativo && setFadeState('ready'), 550));
    }

    carregar();
    return () => {
      ativo = false;
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [areaId, setLoadingProgress]);

  const { area, populacao, populacaoRegiao, erro } = estado;

  if (fadeState !== 'ready') {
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
    <div className="mx-auto w-full min-w-0 max-w-3xl px-3 py-4 sm:px-4 sm:py-6">
      <Link
        to={ROUTES.BALANCO_NA_PRATICA}
        className="mb-3 inline-flex min-h-[40px] items-center gap-2 rounded-full bg-white px-4 text-sm font-black text-slate-800 no-underline shadow-sm ring-1 ring-slate-900/10"
      >
        <Icon icon="fa6-solid:map" aria-hidden="true" /> Todas as áreas
      </Link>

      {erro && (
        <>
          <h1 className="mb-3 text-2xl font-black text-slate-900">{visual.nome || 'Área'}</h1>
          <div role="alert" className="rounded-2xl border-2 border-red-300 bg-red-50 p-4 text-sm font-bold text-red-800">
            {erro}
          </div>
        </>
      )}
      {area && (
        <div className="content-fade-in">
          <Hero area={area} visual={visual} ano={area.ano} />
          <Numeros area={area} visual={visual} populacaoTotal={populacao} />

          <Entregas area={area} visual={visual} />
          <Acoes area={area} visual={visual} />
          <Regioes area={area} visual={visual} populacaoRegiao={populacaoRegiao} />
          <OutrasAreas atual={area.id} />

          <Link
            to={ROUTES.BALANCO_NA_PRATICA}
            className="mt-6 flex min-h-[52px] items-center justify-center gap-2 rounded-2xl bg-white text-base font-black text-slate-900 no-underline shadow-sm ring-1 ring-slate-900/10 transition-colors hover:bg-slate-50"
          >
            <Icon icon="fa6-solid:map" aria-hidden="true" /> Voltar para o mapa
          </Link>

          <p className="mx-auto m-0 mt-6 w-fit rounded-2xl bg-white/90 px-4 py-2 text-center text-xs leading-5 text-slate-700 shadow-sm">
            Fontes: SIGPLAN/MG (execução de {area.ano}) e Agência Minas.
          </p>
        </div>
      )}
    </div>
  );
}
