import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import StatusSeal from './StatusSeal.jsx';

// O selo fica dentro do link do card da trilha: é lido junto com o nome do card
// ("... Situação: Indisponível"), sem região de anúncio própria.
test('displays an unavailable state rather than a pending trail on error', () => {
  const { container } = render(<StatusSeal error />);
  expect(container).toHaveTextContent('Situação: Indisponível');
  expect(screen.queryByText('Pendente')).not.toBeInTheDocument();
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
});

test('announces the pending state as part of the card name', () => {
  const { container } = render(<StatusSeal />);
  expect(container).toHaveTextContent('Situação: Pendente');
});
