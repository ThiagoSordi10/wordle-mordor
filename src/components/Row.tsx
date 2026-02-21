import type { Pattern, TileState } from '../core/types';
import styles from './Row.module.css';

interface RowProps {
  word: string;
  pattern: Pattern;
  onTileClick?: (index: number) => void;
  interactive?: boolean;
}

const stateToLabel: Record<TileState, string> = {
  absent: 'Ausente',
  present: 'Presente',
  correct: 'Correto',
};

export function Row({ word, pattern, onTileClick, interactive }: RowProps) {
  return (
    <div className={styles.row}>
      {[0, 1, 2, 3, 4].map((i) => (
        <button
          key={i}
          type="button"
          className={`${styles.tile} ${styles[pattern[i]]} ${interactive ? styles.interactive : ''}`}
          onClick={() => interactive && onTileClick?.(i)}
          title={interactive ? stateToLabel[pattern[i]] : undefined}
          aria-label={`${word[i] ?? ''} ${stateToLabel[pattern[i]]}`}
        >
          {(word[i] ?? '').toUpperCase()}
        </button>
      ))}
    </div>
  );
}
