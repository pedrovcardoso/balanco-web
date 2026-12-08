import { useCallback, useSyncExternalStore } from 'react';

// Preferências de acessibilidade dos jogos. Valem para todas as fases e ficam salvas no aparelho.
// O tutorial, o placar e os motores leem o mesmo store, então uma mudança vale na hora em todos.
const STORAGE_KEY = 'bc_jogos_preferencias_v1';

export const TEMPO_OPCOES = {
  normal: { rotulo: 'Normal', descricao: 'O tempo previsto para a fase.', multiplicador: 1 },
  dobro: { rotulo: 'Dobro do tempo', descricao: 'Mais calma para ler e responder.', multiplicador: 2 },
  livre: { rotulo: 'Sem limite', descricao: 'O cronômetro some. Responda no seu ritmo.', multiplicador: null },
};

export const DEFAULT_PREFERENCES = {
  tempo: 'normal', // chave de TEMPO_OPCOES
  sons: false, // sons de acerto e erro (só reforço: tudo continua escrito e anunciado)
  flowModo: 'tabuleiro', // 'tabuleiro' | 'lista'
  tutorial: 'sempre', // 'sempre' | 'primeira-vez'
  tutoriaisVistos: {}, // { [engineSlug]: true }
};

let estado = carregar();
const ouvintes = new Set();

function carregar() {
  try {
    const salvo = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (salvo && typeof salvo === 'object') return { ...DEFAULT_PREFERENCES, ...salvo };
  } catch {
    // Preferências corrompidas ou localStorage indisponível: usa o padrão.
  }
  return DEFAULT_PREFERENCES;
}

function salvar(proximo) {
  estado = proximo;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(proximo));
  } catch {
    // Sem localStorage (modo privado): vale só nesta visita.
  }
  ouvintes.forEach((ouvinte) => ouvinte());
}

function assinar(ouvinte) {
  ouvintes.add(ouvinte);
  return () => ouvintes.delete(ouvinte);
}

const lerEstado = () => estado;

export function useGamePreferences() {
  const preferences = useSyncExternalStore(assinar, lerEstado, lerEstado);

  const setPreference = useCallback((chave, valor) => {
    salvar({ ...estado, [chave]: valor });
  }, []);

  const marcarTutorialVisto = useCallback((engineSlug) => {
    if (estado.tutoriaisVistos[engineSlug]) return;
    salvar({ ...estado, tutoriaisVistos: { ...estado.tutoriaisVistos, [engineSlug]: true } });
  }, []);

  return { preferences, setPreference, marcarTutorialVisto };
}

/** Segundos para responder conforme a preferência; `null` quando não há limite. */
export function tempoAjustado(segundosBase, tempo) {
  const multiplicador = (TEMPO_OPCOES[tempo] ?? TEMPO_OPCOES.normal).multiplicador;
  return multiplicador == null ? null : Math.round(segundosBase * multiplicador);
}

// Só para testes: volta ao estado salvo no localStorage.
export function __recarregarPreferencias() {
  estado = carregar();
  ouvintes.forEach((ouvinte) => ouvinte());
}
