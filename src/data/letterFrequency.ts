/**
 * Frequência aproximada das letras em português brasileiro (baseado em fontes como Wikipedia).
 * Usado para ponderar palavras quando não há lista de frequência de palavras.
 */
export const LETTER_FREQUENCY_PT_BR: Record<string, number> = {
  a: 14.63,
  e: 12.57,
  o: 10.73,
  s: 7.81,
  r: 6.53,
  i: 6.18,
  n: 5.05,
  d: 4.99,
  m: 4.74,
  c: 3.88,
  u: 3.5,
  t: 3.5,
  l: 2.78,
  p: 2.52,
  v: 1.67,
  g: 1.3,
  b: 1.04,
  h: 1.01,
  f: 0.8,
  q: 0.52,
  z: 0.46,
  j: 0.4,
  x: 0.21,
  k: 0.02,
  w: 0.02,
  y: 0.01,
};

/**
 * Peso de uma palavra com base na soma das frequências das letras (não duplicadas, ou duplicadas com peso menor).
 * Palavras com letras mais comuns em PT-BR recebem peso maior (mais prováveis de ser a resposta).
 */
export function wordWeightByLetterFrequency(word: string): number {
  let sum = 0;
  const seen = new Set<string>();
  for (const c of word.toLowerCase()) {
    const freq = LETTER_FREQUENCY_PT_BR[c] ?? 0.01;
    // Opção: contar cada letra uma vez para não favorecer demais palavras repetidas
    if (!seen.has(c)) {
      seen.add(c);
      sum += freq;
    }
    sum += freq * 0.2; // pequeno bônus por repetição
  }
  return Math.max(0.01, sum);
}
