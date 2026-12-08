import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { CrosswordEngine } from './CrosswordEngine.jsx';

// Palavras que se cruzam com facilidade, para o gerador sempre montar a grade.
const phase = {
  id: 'teste',
  rows: ['RECEITA', 'DESPESA', 'TRIBUTO', 'CREDITO'].map((word, index) => ({
    id: index + 1,
    correctAnswer: word,
    prompt: `Pista ${word}`,
  })),
};

function grade() {
  return screen.getByRole('group', { name: /Grade da cruzadinha/ });
}

describe('CrosswordEngine: teclado', () => {
  it('Tab não fica preso na grade e Page Down troca de palavra', () => {
    render(<CrosswordEngine phase={phase} onUpdateHud={vi.fn()} onFeedback={vi.fn()} onComplete={vi.fn()} />);
    const anunciar = () => document.querySelector('.sr-only[aria-live="polite"]')?.textContent;
    const antes = anunciar();
    expect(antes).toMatch(/Pista /);

    const celula = grade().querySelector('button[tabindex="0"]');
    const tab = fireEvent.keyDown(celula, { key: 'Tab' });
    expect(tab).toBe(true); // o evento não foi cancelado

    fireEvent.keyDown(celula, { key: 'PageDown' });
    expect(anunciar()).not.toBe(antes);
  });

  it('ignora letras enquanto o jogo está pausado', () => {
    render(<CrosswordEngine phase={phase} paused onUpdateHud={vi.fn()} onFeedback={vi.fn()} onComplete={vi.fn()} />);
    const celula = grade().querySelector('button[tabindex="0"]');
    fireEvent.keyDown(celula, { key: 'a' });
    expect(celula.getAttribute('aria-label')).toMatch(/^Vazio/);
  });
});
