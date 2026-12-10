import { Icon } from '@iconify/react';

// Quadro de exemplo prático: leva o conceito da seção para uma situação concreta.
export default function NaPratica({ titulo, children, icone = 'solar:lightbulb-bolt-bold-duotone', rotulo = 'Na prática' }) {
  return (
    <aside className="na-pratica">
      <div className="na-pratica-cabeca">
        <Icon icon={icone} aria-hidden="true" />
        <span>{rotulo}</span>
      </div>
      <h4>{titulo}</h4>
      <div className="na-pratica-corpo">{children}</div>
    </aside>
  );
}
