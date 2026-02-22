import { useSolver } from './hooks/useSolver';
import { Board } from './components/Board';
import { Row } from './components/Row';
import { ProbabilityChart } from './components/ProbabilityChart';
import { GuessSuggestions } from './components/GuessSuggestions';
import styles from './App.module.css';

function App() {
  const {
    state,
    addGuess,
    removeLastGuess,
    reset,
    setSelectedGuessWord,
  } = useSolver();

  const {
    candidates,
    guessHistory,
    suggestions,
    selectedGuessDistribution,
    selectedGuessWord,
    loading,
    error,
  } = state;

  if (loading) {
    return (
      <div className={styles.app}>
        <header className={styles.header}>
          <h1>Termo — Solver</h1>
        </header>
        <p className={styles.loading}>Carregando lista de palavras…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.app}>
        <header className={styles.header}>
          <h1>Termo — Solver</h1>
        </header>
        <p className={styles.error}>Erro: {error}</p>
      </div>
    );
  }

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1>Termo — Solver</h1>
        <p className={styles.subtitle}>
          Teoria da informação · Entropia e informação esperada
        </p>
      </header>

      <main className={styles.main}>
        <section className={styles.stats}>
          <span>{candidates.length} candidatas</span>
          {guessHistory.length > 0 && (
            <button type="button" className={styles.undoBtn} onClick={removeLastGuess}>
              Desfazer último chute
            </button>
          )}
          <button type="button" className={styles.resetBtn} onClick={reset}>
            Reiniciar
          </button>
        </section>

        <section className={styles.history}>
          {guessHistory.map((g, i) => (
            <Row key={`${i}-${g.word}-${g.pattern.join('')}`} word={g.word} pattern={g.pattern} />
          ))}
        </section>

        <Board onConfirm={addGuess} />

        <div className={styles.panels}>
          <div className={styles.panel}>
            <GuessSuggestions
              suggestions={suggestions}
              selectedWord={selectedGuessWord}
              onSelect={(w) => setSelectedGuessWord(w || null)}
            />
          </div>
          <div className={styles.panel}>
            <ProbabilityChart
              distribution={selectedGuessDistribution}
              selectedGuessWord={selectedGuessWord}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
