import { useEffect, useState } from 'react';
import { LOADING_ANIMATIONS, ANIMATION_KEYS } from './animations/index.js';
import Loading from './Loading.jsx';
import { DEFAULT_MESSAGES } from '../../hooks/useLoadingProgress.js';

// O que cada animação representa para Minas Gerais.
const SIGNIFICADOS = {
  mapa: 'Minas Gerais tem 853 municípios, mais do que qualquer outro estado do Brasil. O mapa desenha as 13 regiões intermediárias do IBGE, a mesma divisão usada nos dados do Balanço Cidadão.',
  'trem-serras': 'As ferrovias ligaram as cidades mineiras ao resto do país e escoaram ouro, café e minério pelas serras. Hoje trens turísticos, como a Maria Fumaça entre São João del-Rei e Tiradentes, mantêm viva essa memória.',
  cafe: 'Minas é o maior produtor de café do Brasil, que por sua vez é o maior produtor do mundo. O cafezinho passado na hora é símbolo da hospitalidade mineira.',
  historico: 'Ouro Preto, Diamantina e Congonhas guardam o barroco do ciclo do ouro: igrejas, ladeiras de pedra, sinos e as obras de Aleijadinho. Ouro Preto foi a primeira cidade brasileira declarada Patrimônio Mundial pela UNESCO.',
  queijo: 'O modo artesanal de fazer o queijo Minas é patrimônio cultural do Brasil, e o pão de queijo é a receita mineira mais conhecida do país.',
  'rio-sao-francisco': 'O Velho Chico nasce na Serra da Canastra, em Minas, e atravessa cinco estados até o mar. Pela tradição, as carrancas nas proas dos barcos espantam os maus espíritos das águas.',
  pampulha: 'A Igreja de São Francisco de Assis, de Oscar Niemeyer, é a joia do Conjunto Moderno da Pampulha, em Belo Horizonte, Patrimônio Mundial desde 2016. Tem painel de azulejos de Portinari e jardins de Burle Marx.',
  cachaca: 'Minas é referência em cachaça de alambique, feita da cana-de-açúcar e muitas vezes envelhecida em barris de madeira. Salinas, no norte do estado, é conhecida como a capital da cachaça.',
  'doce-de-leite': 'Doce de leite feito no tacho de cobre, mexido por horas com colher de pau até dar o ponto: receita das fazendas mineiras que passa de geração em geração.',
  pequi: 'O pequi é o fruto do cerrado, que cobre boa parte do norte e do noroeste de Minas. Perfuma o arroz com pequi e é fonte de renda para muitas famílias. Cuidado ao morder: o caroço tem espinhos por dentro.',
};

export default function LoadingShowcase() {
  // Estado de progresso independente para cada card da vitrine
  const [cardsProgress, setCardsProgress] = useState(() =>
    ANIMATION_KEYS.map((key, idx) => ({
      key,
      progress: Math.min(idx * 12, 35),
      messageIndex: idx % DEFAULT_MESSAGES.length,
    }))
  );

  useEffect(() => {
    const intervals = cardsProgress.map((item, idx) => {
      return setInterval(() => {
        setCardsProgress((prev) => {
          const next = [...prev];
          const current = next[idx];
          let updated =
            current.progress + (1.6 + Math.random() * 3.2) * (current.progress > 78 ? 0.58 : 1);
          let nextMsgIdx = current.messageIndex;

          if (updated >= 100) {
            updated = 0;
            nextMsgIdx = (nextMsgIdx + 1) % DEFAULT_MESSAGES.length;
          }

          next[idx] = {
            ...current,
            progress: updated,
            messageIndex: nextMsgIdx,
          };
          return next;
        });
      }, 620 + idx * 90);
    });

    return () => {
      intervals.forEach((id) => clearInterval(id));
    };
  }, []);

  return (
    <section
      className="loading-showcase-container"
      aria-label="Opções de carregamento temáticas de Minas Gerais"
    >
      <header className="loading-showcase-header">
        <h2>Opções de Animação de Carregamento</h2>
        <p>Temas culturais e históricos de Minas Gerais para o Balanço Cidadão</p>
      </header>

      <ol className="loading-showcase-lista">
        {cardsProgress.map(({ key, progress, messageIndex }) => (
          <li key={key} className="loading-showcase-linha">
            <Loading
              animation={key}
              progress={progress}
              message={DEFAULT_MESSAGES[messageIndex]}
              fullScreen={false}
            />
            <div className="loading-showcase-texto">
              <h3>{LOADING_ANIMATIONS[key].title}</h3>
              <p>{SIGNIFICADOS[key] || 'Um símbolo de Minas Gerais.'}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

