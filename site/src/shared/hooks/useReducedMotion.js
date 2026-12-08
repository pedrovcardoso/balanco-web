import { useContext, useEffect, useState } from 'react';
import { AccessibilityContext } from '../contexts/AccessibilityContext.jsx';

// Verdadeiro quando o sistema pede menos movimento (prefers-reduced-motion) OU quando a
// pessoa ativou "Reduzir animações" no menu de acessibilidade do site.
export function useReducedMotion() {
  const [sistema, setSistema] = useState(false);
  const acessibilidade = useContext(AccessibilityContext);

  useEffect(() => {
    const consulta = matchMedia('(prefers-reduced-motion: reduce)');
    const atualizar = () => setSistema(consulta.matches);
    atualizar();
    consulta.addEventListener('change', atualizar);
    return () => consulta.removeEventListener('change', atualizar);
  }, []);

  return sistema || Boolean(acessibilidade?.reduceMotion);
}
