import { useEffect, useRef, useState } from 'react';

export const SEGUNDOS_AVISO = 5;

/**
 * Cronômetro de resposta usado pelo Quiz e pelo Swipe.
 *
 * - `segundos`: tempo total; `null` desliga o cronômetro (preferência "Sem limite").
 * - `ativo`: conta só enquanto verdadeiro (falso ao responder, ao pausar ou com o tutorial aberto).
 *   Pausar não zera: ao voltar, continua de onde parou.
 * - `reinicio`: qualquer valor que mude a cada pergunta; volta o tempo ao total.
 * - `onAviso`: chamado uma vez quando restam SEGUNDOS_AVISO segundos.
 * - `onFim`: chamado uma vez quando o tempo acaba.
 *
 * Devolve os segundos restantes (com décimos) ou `null` sem limite.
 */
export function useCountdown({ segundos, ativo, reinicio, onAviso, onFim }) {
  const [restante, setRestante] = useState(segundos);
  const restanteRef = useRef(segundos);
  const avisouRef = useRef(false);
  const callbacksRef = useRef({ onAviso, onFim });
  callbacksRef.current = { onAviso, onFim };

  useEffect(() => {
    restanteRef.current = segundos;
    avisouRef.current = false;
    setRestante(segundos);
  }, [segundos, reinicio]);

  useEffect(() => {
    if (segundos == null || !ativo || restanteRef.current <= 0) return undefined;
    let anterior = performance.now();
    const id = window.setInterval(() => {
      const agora = performance.now();
      // Usa o tempo real decorrido: o intervalo do navegador atrasa em abas em segundo plano.
      const proximo = Math.max(0, restanteRef.current - (agora - anterior) / 1000);
      anterior = agora;
      restanteRef.current = proximo;
      setRestante(proximo);

      if (!avisouRef.current && proximo <= SEGUNDOS_AVISO && segundos > SEGUNDOS_AVISO * 2) {
        avisouRef.current = true;
        callbacksRef.current.onAviso?.();
      }
      if (proximo <= 0) {
        window.clearInterval(id);
        callbacksRef.current.onFim?.();
      }
    }, 100);
    return () => window.clearInterval(id);
  }, [segundos, ativo, reinicio]);

  return segundos == null ? null : restante;
}
