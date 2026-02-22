import { normalizeWord, isValidWordForm } from '../core/normalize';
import { wordWeightByLetterFrequency } from './letterFrequency';
import type { WeightedWord } from '../core/types';

export interface WordListData {
  words: string[];
  weighted: WeightedWord[];
}

/**
 * Carrega lista de palavras do endpoint público (JSON no build ou URL).
 * O JSON esperado: { "words": string[] } com palavras de 5 letras (podem ter acento; serão normalizadas).
 */
export async function loadWordList(url: string = '/palavras.json'): Promise<WordListData> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Falha ao carregar palavras: ${res.status}`);
  const data = await res.json();
  const raw = data.words ?? data;
  if (!Array.isArray(raw)) {
    throw new Error('Invalid word list: expected an array of words');
  }
  const words = (raw as string[])
    .map(normalizeWord)
    .filter(isValidWordForm);
  const unique = [...new Set(words)];

  const weighted: WeightedWord[] = unique.map((word) => ({
    word,
    weight: wordWeightByLetterFrequency(word),
  }));

  return { words: unique, weighted };
}
