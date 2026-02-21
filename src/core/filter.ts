import { matchesPattern } from './pattern';
import type { Pattern, Word } from './types';

/**
 * Filtra a lista de palavras candidatas mantendo apenas as que são consistentes
 * com todos os chutes e padrões já observados.
 */
export function filterCandidates(
  candidates: readonly Word[],
  guessResults: readonly { word: Word; pattern: Pattern }[]
): Word[] {
  let result = [...candidates];
  for (const { word: guess, pattern } of guessResults) {
    result = result.filter((c) => matchesPattern(c, guess, pattern));
  }
  return result;
}
