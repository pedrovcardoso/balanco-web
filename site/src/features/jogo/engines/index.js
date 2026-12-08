import { QuizEngine } from './QuizEngine';
import { SwipeEngine } from './SwipeEngine';
import { WordSearchEngine } from './WordSearchEngine';
import { CrosswordEngine } from './CrosswordEngine';
import { MatchEngine } from './MatchEngine';
import { SortEngine } from './SortEngine';
import { TUTORIAIS } from '../components/tutorial/tutorialContent.js';

// Instruções, controles e treino de cada motor ficam em components/tutorial/tutorialContent.js.
const motor = (slug, component) => ({
  slug,
  name: TUTORIAIS[slug].nome,
  icon: TUTORIAIS[slug].icone,
  component,
});

export const ENGINE_REGISTRY = {
  quiz: motor('quiz', QuizEngine),
  swipe: motor('swipe', SwipeEngine),
  'caca-palavras': motor('caca-palavras', WordSearchEngine),
  cruzadinha: motor('cruzadinha', CrosswordEngine),
  flow: motor('flow', MatchEngine),
  'ordem-correta': motor('ordem-correta', SortEngine),
};
