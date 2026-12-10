import React from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { usePhaseAvailability } from '../hooks/usePhaseAvailability.js';

export default function QuizChallengeBanner({
  phaseId,
  title,
  engineName = 'Desafio',
  icon = 'solar:gamepad-bold-duotone',
  description,
}) {
  const { status, bestStars, bestScore, loading } = usePhaseAvailability(phaseId);

  const phaseTitle = title || 'Desafio da Trilha';
  const isCompleted = status === 'completed';
  const isAvailable = status === 'available';
  const isLocked = status === 'locked';

  return (
    <div
      className={`my-6 w-full max-w-[900px] mx-auto rounded-3xl border-3 p-4 sm:p-5 transition-all duration-200 ${
        isCompleted
          ? 'bg-gradient-to-r from-[#edf9f3] via-[#e5f6ed] to-[#f2fbf6] border-[#1b8a5a] shadow-[6px_6px_0_#156f48]'
          : isAvailable
          ? 'bg-gradient-to-r from-[#fff9e8] via-[#fff4d6] to-[#fffaed] border-[#f5a800] shadow-[6px_6px_0_#d97706]'
          : 'bg-gradient-to-r from-[#fbf8f2] via-[#f7f2e7] to-[#faf6ed] border-[#c2aa82] shadow-[6px_6px_0_#a8906a]'
      }`}
      aria-label={`Desafio de fixação: ${phaseTitle}`}
    >
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        {/* Lado Esquerdo: Ícone 3D em Destaque + Textos */}
        <div className="flex items-start sm:items-center gap-4 flex-1">
          {/* Token Visual 3D Lúdico */}
          <div
            className={`size-14 sm:size-16 rounded-2xl grid place-items-center shrink-0 text-2xl sm:text-3xl transition-transform hover:scale-105 ${
              isCompleted
                ? 'bg-gradient-to-br from-emerald-400 to-emerald-600 text-white shadow-[0_5px_0_#065f46]'
                : isAvailable
                ? 'bg-gradient-to-br from-amber-400 via-amber-500 to-orange-500 text-stone-950 shadow-[0_5px_0_#b45309]'
                : 'bg-gradient-to-br from-stone-300 to-stone-400 text-stone-700 shadow-[0_5px_0_#78716c]'
            }`}
          >
            <Icon icon={isLocked ? 'solar:lock-bold-duotone' : icon} />
          </div>

          <div className="flex-1 min-w-0">
            {/* Header com Tag de Trilha e Motor */}
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase tracking-wider ${
                  isCompleted
                    ? 'bg-emerald-200/80 text-emerald-900 border border-emerald-400/60'
                    : isAvailable
                    ? 'bg-amber-300/80 text-amber-950 border border-amber-500/60'
                    : 'bg-stone-200 text-stone-700 border border-stone-300'
                }`}
              >
                <Icon icon="solar:gamepad-bold-duotone" className="text-xs" />
                {isCompleted ? 'Desafio Conquistado' : 'Desafio no Mapa de Jogos'}
              </span>

              <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-white/90 border border-stone-300/80 text-stone-800">
                {engineName}
              </span>
            </div>

            {/* Título do Desafio */}
            <h4 className="text-base sm:text-lg font-black text-[#3d1a00] m-0 leading-tight">
              {phaseTitle}
            </h4>

            {/* Descrição e Status */}
            <p className="text-xs sm:text-sm text-stone-700 font-medium mt-1 mb-0 leading-relaxed">
              {isLocked
                ? 'Esta fase está na trilha de jogos! Jogue as fases anteriores para desbloquear seu desafio.'
                : isCompleted
                ? `Parabéns! Você já venceu esta etapa${bestStars ? ` com ${bestStars} estrela(s)` : ''}. Que tal jogar novamente para aperfeiçoar seu recorde?`
                : description || 'Teste seus conhecimentos sobre o que acabou de ler e avance na trilha de jogos!'}
            </p>

            {/* Feedback de Estrelas / Pontos */}
            {!loading && isCompleted && (
              <div className="mt-1.5 flex items-center gap-1 text-amber-500 text-sm">
                {[1, 2, 3].map((s) => (
                  <Icon
                    key={s}
                    icon={s <= (bestStars || 0) ? 'fa6-solid:star' : 'fa6-regular:star'}
                  />
                ))}
                {bestScore > 0 && (
                  <span className="ml-1.5 text-xs font-bold text-emerald-800">
                    {bestScore} pts
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Lado Direito: Botão Chamativo de Jogo 3D */}
        <div className="w-full md:w-auto shrink-0 flex items-center justify-end pt-1 md:pt-0">
          {isLocked ? (
            <Link
              to="/jogos"
              className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-stone-200 hover:bg-stone-300 active:translate-y-1 text-stone-800 text-xs font-black uppercase tracking-wider no-underline border-2 border-stone-300 shadow-[0_4px_0_#a8a29e] active:shadow-none transition-all cursor-pointer"
            >
              <Icon icon="solar:map-point-wave-bold-duotone" className="text-base text-stone-700" />
              <span>Ver no Mapa</span>
            </Link>
          ) : isCompleted ? (
            <Link
              to={`/jogos/${phaseId}`}
              className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-b from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 active:translate-y-1 text-white text-xs sm:text-sm font-black uppercase tracking-wider no-underline shadow-[0_5px_0_#065f46] active:shadow-none transition-all cursor-pointer"
            >
              <Icon icon="solar:restart-bold" className="text-base" />
              <span>Jogar Novamente</span>
            </Link>
          ) : (
            <Link
              to={`/jogos/${phaseId}`}
              className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-b from-amber-400 via-amber-500 to-orange-500 hover:brightness-110 active:translate-y-1 text-stone-950 text-xs sm:text-sm font-black uppercase tracking-wider no-underline shadow-[0_5px_0_#b45309] active:shadow-none transition-all cursor-pointer"
            >
              <Icon icon="solar:play-bold" className="text-base" />
              <span>Jogar Desafio</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
