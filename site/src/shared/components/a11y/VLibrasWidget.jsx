import { useEffect } from 'react';

// Tradutor de Libras do Governo Federal. Fica dentro de uma região própria
// (<aside>) para que leitores de tela o encontrem pela lista de regiões da página.
export default function VLibrasWidget() {
  useEffect(() => {
    if (document.querySelector('[data-vlibras-script]')) return;
    const script = document.createElement('script');
    script.src = 'https://vlibras.gov.br/app/vlibras-plugin.js';
    script.async = true;
    script.dataset.vlibrasScript = 'true';
    script.onload = () => window.VLibras && new window.VLibras.Widget('https://vlibras.gov.br/app');
    document.body.appendChild(script);
  }, []);

  return (
    <aside aria-label="Tradutor de Libras">
      <div vw="true" className="enabled">
        <div vw-access-button="true" className="active" />
        <div vw-plugin-wrapper="true">
          <div className="vw-plugin-top-wrapper" />
        </div>
      </div>
    </aside>
  );
}
