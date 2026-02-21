/**
 * Normaliza para comparação no jogo: minúsculas e sem acentos.
 */
export function normalizeWord(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '');
}

/**
 * Verifica se é uma palavra válida para o jogo (exatamente 5 letras a-z).
 */
export function isValidWordForm(s: string): boolean {
  return /^[a-z]{5}$/.test(s);
}
