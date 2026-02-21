import { useCallback, useEffect, useMemo, useState } from 'react';
import { filterCandidates } from '../core/filter';
import { getPatternDistribution, getBestGuesses } from '../core/entropy';
import type { GuessResult, Pattern, WeightedWord } from '../core/types';

export interface UseSolverState {
  /** Candidatas atuais (após filtrar por histórico) */
  candidates: WeightedWord[];
  /** Histórico de chutes com padrões */
  guessHistory: GuessResult[];
  /** Melhores próximos chutes (por entropia) */
  suggestions: { word: string; expectedInformation: number; patternCount: number }[];
  /** Distribuição do chute selecionado (para gráfico) */
  selectedGuessDistribution: Map<string, { probability: number; count: number }> | null;
  /** Palavra do chute cuja distribuição está sendo exibida */
  selectedGuessWord: string | null;
  /** Carregando lista de palavras */
  loading: boolean;
  /** Erro ao carregar */
  error: string | null;
}

const TOP_SUGGESTIONS = 10;
const MAX_GUESS_POOL = 800; // amostra para não travar a UI

export function useSolver(wordListUrl: string = '/palavras.json') {
  const [allWeighted, setAllWeighted] = useState<WeightedWord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [guessHistory, setGuessHistory] = useState<GuessResult[]>([]);
  const [selectedGuessWord, setSelectedGuessWord] = useState<string | null>(null);

  useEffect(() => {
    import('../data/loadWords').then(({ loadWordList }) => {
      loadWordList(wordListUrl)
        .then(({ weighted }) => {
          setAllWeighted(weighted);
          setError(null);
        })
        .catch((e) => setError(e instanceof Error ? e.message : String(e)))
        .finally(() => setLoading(false));
    });
  }, [wordListUrl]);

  const candidates = useMemo(() => {
    if (guessHistory.length === 0) return allWeighted;
    const words = filterCandidates(
      allWeighted.map((w) => w.word),
      guessHistory
    );
    return allWeighted.filter((w) => words.includes(w.word));
  }, [allWeighted, guessHistory]);

  const suggestions = useMemo(() => {
    if (candidates.length === 0) return [];
    const pool =
      candidates.length > MAX_GUESS_POOL
        ? candidates
            .slice()
            .sort(() => Math.random() - 0.5)
            .slice(0, MAX_GUESS_POOL)
        : candidates;
    return getBestGuesses(candidates, pool, TOP_SUGGESTIONS);
  }, [candidates]);

  const selectedGuessDistribution = useMemo(() => {
    if (!selectedGuessWord || candidates.length === 0) return null;
    const { distribution } = getPatternDistribution(selectedGuessWord, candidates);
    return distribution;
  }, [selectedGuessWord, candidates]);

  const addGuess = useCallback((word: string, pattern: Pattern) => {
    setGuessHistory((prev) => [...prev, { word: word.toLowerCase(), pattern }]);
  }, []);

  const removeLastGuess = useCallback(() => {
    setGuessHistory((prev) => prev.slice(0, -1));
  }, []);

  const reset = useCallback(() => {
    setGuessHistory([]);
    setSelectedGuessWord(null);
  }, []);

  const state: UseSolverState = {
    candidates,
    guessHistory,
    suggestions,
    selectedGuessDistribution: selectedGuessDistribution ?? null,
    selectedGuessWord,
    loading,
    error,
  };

  return {
    state,
    addGuess,
    removeLastGuess,
    reset,
    setSelectedGuessWord,
  };
}
