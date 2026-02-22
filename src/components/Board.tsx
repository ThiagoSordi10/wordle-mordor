import { useState } from 'react';
import type { Pattern, TileState } from '../core/types';
import { normalizeWord } from '../core/normalize';
import { toPattern } from '../core/pattern';
import { Row } from './Row';
import styles from './Board.module.css';

const NEXT_STATE: Record<TileState, TileState> = {
  absent: 'present',
  present: 'correct',
  correct: 'absent',
};

const initialPattern: Pattern = ['absent', 'absent', 'absent', 'absent', 'absent'];

interface BoardProps {
  onConfirm: (word: string, pattern: Pattern) => void;
  disabled?: boolean;
}

export function Board({ onConfirm, disabled }: BoardProps) {
  const [word, setWord] = useState('');
  const [pattern, setPattern] = useState<Pattern>(initialPattern);

  const normalized = normalizeWord(word).replace(/[^a-z]/g, '').slice(0, 5);
  const canSubmit = normalized.length === 5 && !disabled;

  const cycleTile = (index: number) => {
    setPattern((prev) => {
      const next = [...prev] as TileState[];
      next[index] = NEXT_STATE[next[index]];
      return toPattern(next);
    });
  };

  const handleSubmit = () => {
    if (!canSubmit) return;
    const w = normalized.slice(0, 5);
    onConfirm(w, pattern);
    setWord('');
    setPattern(initialPattern);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit();
      return;
    }
    if (e.key === 'Backspace' && word.length > 0 && !(e.target as HTMLInputElement).value) {
      setWord((w) => w.slice(0, -1));
    }
  };

  return (
    <div className={styles.board}>
      <div className={styles.inputRow}>
        <input
          type="text"
          className={styles.wordInput}
          value={word}
          onChange={(e) => setWord(e.target.value.slice(0, 5).replace(/[^a-zA-Zà-úÀ-ÚçÇ\s]/g, ''))}
          onKeyDown={handleKeyDown}
          placeholder="Digite uma palavra"
          maxLength={5}
          disabled={disabled}
          autoComplete="off"
          aria-label="Palavra do chute"
        />
        <button
          type="button"
          className={styles.submitBtn}
          onClick={handleSubmit}
          disabled={!canSubmit}
        >
          Inserir
        </button>
      </div>
      {normalized.length === 5 && (
        <div className={styles.colorSection}>
          <p className={styles.hint}>Clique em cada letra para definir a cor que o Termo mostrou:</p>
          <Row
            word={normalized.padEnd(5)}
            pattern={pattern}
            onTileClick={cycleTile}
            interactive
          />
          <p className={styles.legend}>
            <span className={styles.legendItem} data-state="absent">Cinza</span> = não está na palavra ·{' '}
            <span className={styles.legendItem} data-state="present">Amarelo</span> = está na palavra, posição errada ·{' '}
            <span className={styles.legendItem} data-state="correct">Verde</span> = posição correta
          </p>
        </div>
      )}
    </div>
  );
}
