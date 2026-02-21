/**
 * Estado de cada letra no feedback do Termo.
 * Cinza = não está na palavra; Amarelo = está na palavra, posição errada; Verde = posição correta.
 */
export type TileState = 'absent' | 'present' | 'correct';

/**
 * Padrão de 5 tiles (feedback de um chute).
 */
export type Pattern = readonly [TileState, TileState, TileState, TileState, TileState];

/**
 * Palavra normalizada: 5 letras minúsculas, sem acento.
 */
export type Word = string;

/**
 * Dados de uma tentativa: palavra chutada e o padrão de cores retornado pelo jogo.
 */
export interface GuessResult {
  word: Word;
  pattern: Pattern;
}

/**
 * Candidata com peso (para entropia refinada por frequência).
 */
export interface WeightedWord {
  word: Word;
  weight: number;
}

/**
 * Distribuição de probabilidade por padrão (para um dado chute).
 */
export interface PatternDistribution {
  pattern: Pattern;
  probability: number;
  candidateCount: number;
  informationBits: number;
}

/**
 * Sugestão de chute com sua entropia esperada.
 */
export interface GuessSuggestion {
  word: Word;
  expectedInformation: number;
  patternCount: number;
}
