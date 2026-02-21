# Termo — Solver

Web app that suggests guesses for [Termo](https://term.ooo/) (Wordle in PT-BR) using **information theory** (entropy and expected information).

**Documentation (game rules + math):** [docs/TERMO_AND_THEORY.md](docs/TERMO_AND_THEORY.md)

---

## How to run

### Docker

```bash
docker build -t termo-solver .
docker run -p 8080:80 termo-solver
```

Open **http://localhost:8080**.

### Local (npm)

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (e.g. **http://localhost:5173**).

---

## Usage

1. See **suggested guesses** (by entropy) and the **number of candidates**.
2. Click a suggestion to view the **probability distribution** of patterns for that guess.
3. Enter the word you **actually guessed** in Termo, set each letter’s color (grey / yellow / green) by clicking the tiles, then click **Inserir**.
4. Repeat until you narrow down to one candidate or get the answer.

---

## Word list

The app ships with `public/palavras.json` (5-letter PT-BR words, normalized). To refresh from the [termo-dicionário](https://github.com/Legazim/termo-dicionario) source:

```bash
npm run build:words
```

(Requires Node and network access.)
