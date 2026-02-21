import styles from './GuessSuggestions.module.css';

interface Suggestion {
  word: string;
  expectedInformation: number;
  patternCount: number;
}

interface GuessSuggestionsProps {
  suggestions: Suggestion[];
  selectedWord: string | null;
  onSelect: (word: string) => void;
  disabled?: boolean;
}

export function GuessSuggestions({
  suggestions,
  selectedWord,
  onSelect,
  disabled,
}: GuessSuggestionsProps) {
  if (suggestions.length === 0) {
    return (
      <div className={styles.wrapper}>
        <h3 className={styles.title}>Melhores chutes (entropia)</h3>
        <p className={styles.empty}>Nenhuma candidata ou sugestão disponível.</p>
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      <h3 className={styles.title}>Melhores chutes (entropia)</h3>
      <p className={styles.subtitle}>
        Ordenados pela informação esperada (bits). Clique para ver a distribuição.
      </p>
      <ul className={styles.list}>
        {suggestions.map((s) => (
          <li key={s.word}>
            <button
              type="button"
              className={`${styles.item} ${selectedWord === s.word ? styles.selected : ''}`}
              onClick={() => !disabled && onSelect(s.word === selectedWord ? '' : s.word)}
              disabled={disabled}
            >
              <span className={styles.word}>{s.word.toUpperCase()}</span>
              <span className={styles.bits}>
                {s.expectedInformation.toFixed(2)} bits
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
