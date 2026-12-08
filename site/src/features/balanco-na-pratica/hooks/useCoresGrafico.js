import { useContext } from 'react';
import { AccessibilityContext } from '../../../shared/contexts/AccessibilityContext.jsx';

/** Cores de texto, grade e destaque dos gráficos ECharts (desenhados em canvas, fora do CSS) para o tema ativo. */
const CORES = {
  default: { texto: '#374151', textoSuave: '#6b7280', grade: '#e5e7eb', destaque: '#2d6a4f', secundaria: '#9fb8ad' },
  dark: { texto: '#e2e8f0', textoSuave: '#cbd5e1', grade: '#334155', destaque: '#6ee7b7', secundaria: '#3f6b5a' },
  sepia: { texto: '#3b2e1e', textoSuave: '#5f4b32', grade: '#d4b886', destaque: '#2d6a4f', secundaria: '#b5a27a' },
  'contrast-dark': { texto: '#ffffff', textoSuave: '#ffffff', grade: '#666666', destaque: '#ffff00', secundaria: '#8a8a8a' },
  'contrast-light': { texto: '#000000', textoSuave: '#000000', grade: '#666666', destaque: '#00005c', secundaria: '#8a8a8a' },
};

export function useCoresGrafico() {
  const acessibilidade = useContext(AccessibilityContext);
  return CORES[acessibilidade?.theme] ?? CORES.default;
}
