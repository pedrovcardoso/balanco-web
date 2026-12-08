import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, expect, test, vi } from 'vitest';
import { GameTutorial } from './GameTutorial.jsx';
import { AccessibilityProvider } from '../../../../shared/contexts/AccessibilityContext.jsx';
import { __recarregarPreferencias } from '../../hooks/useGamePreferences.js';

const phase = { id: 'f1', title: 'Receitas do Estado', prompt: 'Teste seus conhecimentos.' };

function renderizar(props = {}) {
  return render(
    <MemoryRouter>
      <AccessibilityProvider>
        <GameTutorial phase={phase} engineSlug="quiz" onComecar={vi.fn()} {...props} />
      </AccessibilityProvider>
    </MemoryRouter>,
  );
}

beforeEach(() => {
  localStorage.clear();
  __recarregarPreferencias();
});

test('mostra os três passos e avança até os ajustes', () => {
  renderizar();
  expect(screen.getByRole('heading', { name: 'Receitas do Estado' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Como jogar' })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /Próximo: Seus controles/ }));
  expect(screen.getByRole('heading', { name: 'Seus controles' })).toHaveFocus();
  expect(screen.getByRole('tab', { name: /Teclado/ })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /Próximo: Do seu jeito/ }));
  expect(screen.getByRole('radio', { name: /Sem limite/ })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /Começar missão/ })).toBeInTheDocument();
});

test('o treino do quiz dá retorno em texto e aceita atalho de teclado', () => {
  renderizar();
  fireEvent.keyDown(window, { key: '1' });
  expect(screen.getByRole('status')).toHaveTextContent(/não é a capital/);
  fireEvent.keyDown(window, { key: 'b' });
  expect(screen.getByRole('status')).toHaveTextContent(/Belo Horizonte é a capital/);
  expect(screen.getByText(/Treino rápido · feito!/)).toBeInTheDocument();
});

test('a escolha de tempo fica salva para os próximos jogos', () => {
  renderizar();
  fireEvent.click(screen.getByRole('button', { name: /Do seu jeito/ }));
  fireEvent.click(screen.getByRole('radio', { name: /Dobro do tempo/ }));
  expect(JSON.parse(localStorage.getItem('bc_jogos_preferencias_v1')).tempo).toBe('dobro');
});

test('versão compacta tem começar e abre o tutorial completo', () => {
  const onComecar = vi.fn();
  renderizar({ compacto: true, onComecar });
  expect(screen.queryByRole('navigation', { name: 'Passos do tutorial' })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /Ver o tutorial/ }));
  expect(screen.getByRole('navigation', { name: 'Passos do tutorial' })).toBeInTheDocument();
});

test('no modo ajuda é uma janela modal que fecha com Esc', () => {
  const onFechar = vi.fn();
  renderizar({ modo: 'ajuda', onFechar });
  expect(screen.getByRole('dialog', { name: 'Receitas do Estado' })).toBeInTheDocument();
  expect(screen.getByText('Jogo pausado')).toBeInTheDocument();
  fireEvent.keyDown(document, { key: 'Escape' });
  expect(onFechar).toHaveBeenCalled();
});
