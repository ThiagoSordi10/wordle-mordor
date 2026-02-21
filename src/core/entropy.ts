import { getPattern, formatPattern } from './pattern';
import type { WeightedWord } from './types';

/**
 * Informação (em bits) de um evento com probabilidade p: I = -log2(p).
 */
export function information(p: number): number {
  if (p <= 0) return 0;
  return -Math.log2(p);
}

/**
 * Dado um chute e a lista de candidatas (com pesos), retorna a distribuição de probabilidade
 * por padrão e a entropia esperada (expected information) do chute.
 * Probabilidades são calculadas com base nos pesos (frequência).
 */
export function getPatternDistribution(
  guess: string,
  weightedCandidates: readonly WeightedWord[]
): { distribution: Map<string, { probability: number; count: number }>; expectedInformation: number } {
  const totalWeight = weightedCandidates.reduce((s, w) => s + w.weight, 0);
  if (totalWeight <= 0) {
    return { distribution: new Map(), expectedInformation: 0 };
  }

  const patternToWeight = new Map<string, number>();
  const patternToCount = new Map<string, number>();

  for (const { word, weight } of weightedCandidates) {
    const pattern = getPattern(guess, word);
    const key = formatPattern(pattern);
    patternToWeight.set(key, (patternToWeight.get(key) ?? 0) + weight);
    patternToCount.set(key, (patternToCount.get(key) ?? 0) + 1);
  }

  let expectedInformation = 0;
  const distribution = new Map<string, { probability: number; count: number }>();

  for (const [key, weight] of patternToWeight) {
    const probability = weight / totalWeight;
    const count = patternToCount.get(key) ?? 0;
    distribution.set(key, { probability, count });
    expectedInformation += probability * information(probability);
  }

  return { distribution, expectedInformation };
}

/**
 * Dado um conjunto de candidatas (com pesos), calcula as melhores sugestões de chute
 * com base na entropia esperada. Retorna ordenado por entropia decrescente.
 * guessPool: palavras que podem ser chutadas (pode ser igual a weightedCandidates ou maior).
 */
export function getBestGuesses(
  weightedCandidates: readonly WeightedWord[],
  guessPool: readonly WeightedWord[],
  topN: number
): { word: string; expectedInformation: number; patternCount: number }[] {
  const results: { word: string; expectedInformation: number; patternCount: number }[] = [];

  for (const { word } of guessPool) {
    const { distribution, expectedInformation } = getPatternDistribution(word, weightedCandidates);
    results.push({
      word,
      expectedInformation,
      patternCount: distribution.size,
    });
  }

  results.sort((a, b) => b.expectedInformation - a.expectedInformation);
  return results.slice(0, topN);
}
