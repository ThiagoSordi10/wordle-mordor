import type { Pattern, TileState, Word } from './types';

const WORD_LENGTH = 5;

/** Casts a 5-element TileState array to Pattern (for TypeScript). */
export function toPattern(arr: TileState[]): Pattern {
  return arr as unknown as Pattern;
}

/**
 * Gera o padrão de cores que o jogo retornaria se a palavra secreta fosse `answer`
 * e o jogador chutasse `guess`.
 * Regras: verde = letra certa na posição; amarelo = letra na palavra mas em outra posição; cinza = letra não está.
 */
export function getPattern(guess: Word, answer: Word): Pattern {
  const pattern: TileState[] = ['absent', 'absent', 'absent', 'absent', 'absent'];
  const answerCounts = new Map<string, number>();
  for (let i = 0; i < WORD_LENGTH; i++) {
    const c = answer[i];
    answerCounts.set(c, (answerCounts.get(c) ?? 0) + 1);
  }

  // Primeiro passada: marcar verdes e descontar do contador
  for (let i = 0; i < WORD_LENGTH; i++) {
    if (guess[i] === answer[i]) {
      pattern[i] = 'correct';
      answerCounts.set(guess[i], (answerCounts.get(guess[i]) ?? 0) - 1);
    }
  }

  // Segunda passada: marcar amarelos (só se ainda houver ocorrências na resposta)
  for (let i = 0; i < WORD_LENGTH; i++) {
    if (pattern[i] === 'correct') continue;
    const c = guess[i];
    const remaining = answerCounts.get(c) ?? 0;
    if (remaining > 0) {
      pattern[i] = 'present';
      answerCounts.set(c, remaining - 1);
    }
  }

  return toPattern(pattern);
}

/**
 * Converte string de padrão (ex: "GYXGG") para tipo Pattern.
 * G = green/correct, Y = yellow/present, X = grey/absent.
 */
export function parsePatternString(s: string): Pattern | null {
  if (s.length !== WORD_LENGTH) return null;
  const out: TileState[] = [];
  for (let i = 0; i < WORD_LENGTH; i++) {
    const c = s[i].toUpperCase();
    if (c === 'G') out.push('correct');
    else if (c === 'Y') out.push('present');
    else if (c === 'X') out.push('absent');
    else return null;
  }
  return toPattern(out);
}

/**
 * Formata um Pattern para exibição (G/Y/X).
 */
export function formatPattern(p: Pattern): string {
  return p.map((t) => (t === 'correct' ? 'G' : t === 'present' ? 'Y' : 'X')).join('');
}

/**
 * Verifica se uma palavra candidata é consistente com o par (chute, padrão).
 */
export function matchesPattern(candidate: Word, guess: Word, pattern: Pattern): boolean {
  const produced = getPattern(guess, candidate);
  return produced.every((t, i) => t === pattern[i]);
}
