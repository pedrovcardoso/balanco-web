import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { ROUTES } from '../../../shared/constants/routes.js';
import { JOGOS_POR_SECAO } from '../constants/jogosPorSecao.js';
import { usePhaseAvailability } from '../hooks/usePhaseAvailability.js';

const SITUACAO = {
  completed: { texto: 'concluído', icone: 'fa6-solid:check' },
  available: { texto: 'disponível', icone: 'solar:gamepad-bold' },
  locked: { texto: 'bloqueado: jogue as fases anteriores', icone: 'fa6-solid:lock' },
  loading: { texto: 'disponível', icone: 'solar:gamepad-bold' },
};

function JogoBolinha({ id, titulo }) {
  const { status } = usePhaseAvailability(id);
  const situacao = SITUACAO[status] || SITUACAO.loading;
  const destino = status === 'locked' ? ROUTES.JOGOS : ROUTES.GAME(id);
  const rotulo = `Desafio: ${titulo} (${situacao.texto})`;

  return (
    <li>
      <Link to={destino} className="jogo-bolinha" data-status={status} aria-label={rotulo} title={rotulo}>
        <Icon icon={situacao.icone} aria-hidden="true" />
      </Link>
    </li>
  );
}

// Atalho discreto para as fases da trilha de jogos ligadas a uma seção do caderno.
export default function JogoBolinhas({ secao }) {
  const jogos = JOGOS_POR_SECAO[secao];
  if (!jogos?.length) return null;

  return (
    <nav className="jogo-bolinhas nao-imprimir" aria-label="Desafios desta seção na trilha de jogos">
      <ul>
        {jogos.map((jogo) => (
          <JogoBolinha key={jogo.id} {...jogo} />
        ))}
      </ul>
    </nav>
  );
}
