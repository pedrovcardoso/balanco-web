import { Icon } from '@iconify/react';
import BalancoBookCard from './BalancoBookCard.jsx';
import { BALANCO_CHAPTERS } from '../constants/sections.js';

export default function BalancoBookshelf({
  chaptersProgress = {},
  onSelectBook,
  onOpenSumario,
  onBaixarTodos,
}) {
  // Calcula estatísticas gerais
  const totalBooks = BALANCO_CHAPTERS.length;
  const readCount = BALANCO_CHAPTERS.filter((b) => chaptersProgress[b.id] === 'read').length;

  return (
    <div className="w-full max-w-4xl mx-auto my-0 px-0">
      {/* Container Principal da Livraria (Estilo Mapa Gamificado - sem shadow) */}
      <div className="relative bg-[#faebd7] border-4 border-[#c7a475] rounded-3xl p-4 sm:p-5 overflow-hidden">
        {/* Linha tracejada interna */}
        <div className="absolute inset-2 sm:inset-3 border-2 border-dashed border-[#d1b48c] rounded-2xl pointer-events-none" />

        {/* Status de Progresso Geral */}
        <div className="relative z-10 text-center mb-3">
          <h2 className="text-stone-800 text-lg sm:text-xl font-black">
            Escolha um caderno para iniciar a leitura
          </h2>
          <p className="text-stone-600 text-xs font-bold mt-0.5">
            Progresso da leitura: <span className="text-amber-800 font-extrabold">{readCount} de {totalBooks} cadernos concluídos</span>
          </p>

          {/* Barra de progresso da biblioteca */}
          <div className="w-44 sm:w-56 bg-stone-300/80 h-2.5 rounded-full mx-auto mt-1.5 overflow-hidden p-0.5 border border-amber-900/10">
            <div
              className="bg-emerald-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${(readCount / totalBooks) * 100}%` }}
            />
          </div>
        </div>

        {/* Grid dos Livros na Estante */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4 justify-items-center my-2 py-1">
          {BALANCO_CHAPTERS.map((book) => (
            <div key={book.id} data-book-id={book.id} className="flex flex-col items-center">
              <BalancoBookCard
                volume={book.volume}
                title={book.shelfTitle}
                icon={book.icon}
                themeColor={book.themeColor}
                status={chaptersProgress[book.id] || 'unread'}
                onClick={() => onSelectBook(book.id)}
              />
              <p className="text-stone-600 text-[11px] font-bold text-center mt-4 sm:mt-5 max-w-[190px] leading-tight">
                {book.description}
              </p>
              <button
                type="button"
                className="estante-sumario"
                onClick={() => onOpenSumario(book.id)}
                aria-label={`Ver sumário do ${book.volume}: ${book.shelfTitle}`}
              >
                <Icon icon="fa6-solid:list-ol" aria-hidden="true" />
                Ver sumário
              </button>
            </div>
          ))}
        </div>

        <div className="relative z-10 flex justify-center mt-3 mb-1">
          <button type="button" className="estante-pdf" onClick={onBaixarTodos}>
            <Icon icon="fa6-solid:file-pdf" aria-hidden="true" />
            Baixar os 3 cadernos em PDF
          </button>
        </div>
      </div>
    </div>
  );
}
