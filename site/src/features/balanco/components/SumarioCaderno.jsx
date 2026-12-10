import { useEffect, useRef } from 'react';
import { Icon } from '@iconify/react';
import { BALANCO_CHAPTER_BY_ID, SECTION_SUMMARIES, SECTION_TITLES } from '../constants/sections.js';

// Sumário de um caderno. Abre na estante (antes da leitura) e durante a leitura.
export default function SumarioCaderno({ bookId, secaoAtual, lendo = false, onClose, onIrParaSecao, onBaixarPdf }) {
  const dialogRef = useRef(null);
  const caderno = bookId ? BALANCO_CHAPTER_BY_ID[bookId] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (caderno && !dialog.open) dialog.showModal();
    if (!caderno && dialog.open) dialog.close();
  }, [caderno]);

  return (
    <dialog
      ref={dialogRef}
      className="sumario-dialog"
      aria-labelledby="sumario-titulo"
      onClose={onClose}
      onClick={(event) => {
        // Clique no fundo escurecido fecha o sumário.
        if (event.target === dialogRef.current) dialogRef.current.close();
      }}
    >
      {caderno && (
        <div className="sumario-conteudo">
          <header className="sumario-cabeca">
            <div>
              <span className="sumario-volume">{caderno.volume} · Sumário</span>
              <h2 id="sumario-titulo">{caderno.title}</h2>
              <p>{caderno.description}</p>
            </div>
            <button type="button" className="sumario-fechar" onClick={() => dialogRef.current?.close()}>
              <Icon icon="fa6-solid:xmark" aria-hidden="true" />
              <span className="sr-only">Fechar sumário</span>
            </button>
          </header>

          <ol className="sumario-lista">
            {caderno.sections.map((secao, indice) => (
              <li key={secao}>
                <button
                  type="button"
                  aria-current={secaoAtual === secao ? 'location' : undefined}
                  onClick={() => onIrParaSecao(caderno.id, secao)}
                >
                  <span className="sumario-numero" aria-hidden="true">
                    {String(indice + 1).padStart(2, '0')}
                  </span>
                  <span className="sumario-texto">
                    <strong>{SECTION_TITLES[secao]}</strong>
                    <small>{SECTION_SUMMARIES[secao]}</small>
                  </span>
                  <Icon icon="fa6-solid:chevron-right" aria-hidden="true" className="sumario-seta" />
                </button>
              </li>
            ))}
          </ol>

          <footer className="sumario-acoes">
            {!lendo && (
              <button type="button" className="sumario-botao principal" onClick={() => onIrParaSecao(caderno.id, caderno.sections[0])}>
                <Icon icon="fa6-solid:book-open" aria-hidden="true" />
                Começar a leitura
              </button>
            )}
            <button type="button" className="sumario-botao" onClick={() => onBaixarPdf(caderno.id)}>
              <Icon icon="fa6-solid:file-pdf" aria-hidden="true" />
              Baixar este caderno em PDF
            </button>
          </footer>
        </div>
      )}
    </dialog>
  );
}
