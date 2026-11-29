import { useEffect, useState } from 'react';
import { getGameMap } from '../../jogo/services/jogoService.js';
import { useAuth } from '../../../shared/hooks/useAuth.js';

let cachedMapPromise = null;

function getStoredProgress() {
  try {
    return JSON.parse(localStorage.getItem('bc_game_progress') || '{}');
  } catch {
    return {};
  }
}

export function usePhaseAvailability(phaseIdentifier) {
  const { user, isGuest } = useAuth();
  const [phaseInfo, setPhaseInfo] = useState({
    status: 'loading', // 'loading' | 'available' | 'completed' | 'locked'
    bestScore: 0,
    bestStars: 0,
    phase: null,
    isUnlocked: false,
    loading: true,
  });

  useEffect(() => {
    let active = true;

    async function evaluatePhase() {
      try {
        if (!cachedMapPromise) {
          cachedMapPromise = getGameMap().catch((err) => {
            console.warn('[usePhaseAvailability] Erro ao carregar mapa, usando fallback:', err);
            return [];
          });
        }

        const rawRows = await cachedMapPromise;
        if (!active) return;

        const localProgress = user && !isGuest ? {} : getStoredProgress();

        // Ordena fases pela ordem do jogo
        const sorted = [...(rawRows || [])].sort(
          (a, b) =>
            Number(a.sectionOrder || 0) - Number(b.sectionOrder || 0) ||
            Number(a.phaseOrder || 0) - Number(b.phaseOrder || 0) ||
            Number(a.id || 0) - Number(b.id || 0),
        );

        // Calcula status encadeado
        const processedRows = sorted.map((row) => {
          const pId = String(row.publicPhaseId || row.gamePhaseId || row.id || row.slug || '');
          const local = localProgress[pId] || localProgress[String(row.id)];

          let status = row.status || 'locked';
          let bestScore = Number(row.bestScore || 0);
          let bestStars = Number(row.bestStars || 0);

          if (local) {
            bestScore = Math.max(bestScore, Number(local.bestScore || 0));
            bestStars = Math.max(bestStars, Number(local.bestStars || 0));
            if (local.completed || bestStars >= 1 || bestScore >= 60) {
              status = 'completed';
            }
          }

          if (bestStars >= 1 || bestScore >= 60) {
            status = 'completed';
          }

          return {
            ...row,
            status,
            bestScore,
            bestStars,
          };
        });

        // Aplica lógica de desbloqueio sequencial
        for (let i = 0; i < processedRows.length; i++) {
          if (i === 0) {
            if (processedRows[i].status !== 'completed') {
              processedRows[i].status = 'available';
            }
          } else {
            const prev = processedRows[i - 1];
            const prevDone =
              prev.status === 'completed' ||
              Number(prev.bestStars || 0) >= 1 ||
              Number(prev.bestScore || 0) >= 60;

            if (prevDone && processedRows[i].status !== 'completed') {
              processedRows[i].status = 'available';
            }
          }
        }

        // Procura a fase solicitada
        const targetStr = String(phaseIdentifier);
        const match = processedRows.find(
          (row) =>
            String(row.id) === targetStr ||
            String(row.gamePhaseId) === targetStr ||
            String(row.publicPhaseId) === targetStr ||
            String(row.slug) === targetStr,
        );

        if (match) {
          const isDone = match.status === 'completed';
          const isAvailable = match.status === 'available';
          setPhaseInfo({
            status: isDone ? 'completed' : isAvailable ? 'available' : 'locked',
            bestScore: match.bestScore || 0,
            bestStars: match.bestStars || 0,
            phase: match,
            isUnlocked: isDone || isAvailable,
            loading: false,
          });
        } else {
          // Se for a primeira fase e o mapa não carregou, permite acesso como fallback
          const isFirst = targetStr === '1' || targetStr.includes('caca-palavras');
          setPhaseInfo({
            status: isFirst ? 'available' : 'locked',
            bestScore: 0,
            bestStars: 0,
            phase: null,
            isUnlocked: isFirst,
            loading: false,
          });
        }
      } catch {
        if (!active) return;
        const isFirst = String(phaseIdentifier) === '1';
        setPhaseInfo({
          status: isFirst ? 'available' : 'locked',
          bestScore: 0,
          bestStars: 0,
          phase: null,
          isUnlocked: isFirst,
          loading: false,
        });
      }
    }

    evaluatePhase();

    return () => {
      active = false;
    };
  }, [phaseIdentifier, user, isGuest]);

  return phaseInfo;
}
