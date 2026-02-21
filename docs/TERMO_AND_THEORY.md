# Termo (Wordle) and Information-Theory Solver

This document describes the game **Termo** (Brazilian Portuguese Wordle) and the **mathematics** used by this solver: information theory, entropy, and word-frequency weighting.

---

## What is Wordle / Termo?

Wordle is a 5-letter word game that went viral in 2022. **Termo** is the Brazilian Portuguese version (e.g. [term.ooo](https://term.ooo/)).

- You have **six guesses** to find the daily secret word.
- Each guess is a 5-letter word. After submitting, each tile gets a **color**:
  - **Grey**: the letter is **not** in the secret word.
  - **Yellow**: the letter **is** in the secret word but in a **different position**.
  - **Green**: the letter is **correct** and in the **right position**.

So each guess gives you a pattern of five colors (e.g. grey–yellow–grey–green–grey). The goal is to use these patterns to narrow down the set of possible secret words until you find it.

---

## First Naive Ideas

A simple idea is to use **letter frequencies**: in Portuguese (or English), some letters appear more often. Picking words rich in frequent letters (e.g. A, E, O, S, R in PT-BR) tends to give more green/yellow feedback and thus more information. That is only a heuristic; it does not tell us *how much* information a guess gives on average.

---

## Patterns and Probability

For a fixed **guess** and a fixed **list of candidate words** (possible secrets):

- Each candidate would produce a **pattern** (the five colors) if it were the secret.
- So each guess induces a **partition** of the candidate set: all candidates that yield the same pattern belong to the same “bucket.”

If we assume a **probability distribution** over the candidates (e.g. uniform, or weighted by word frequency), we can assign a **probability** to each pattern:

- \( p(x) = \) (total probability mass of candidates that yield pattern \( x \)).

So we get a **probability distribution over patterns** for that guess. The “better” guesses tend to spread probability more evenly across many patterns (flatter distribution) rather than concentrating it on a few.

---

## Information Theory Basics

- **Information** (Shannon) of an outcome with probability \( p \) is  
  **\( I = -\log_2(p) \)**  
  (measured in **bits**). Unlikely outcomes carry more information.

- **Expected information** of a random pattern (for a given guess) is the **entropy**:  
  **\( H = \mathbb{E}[I] = \sum_x p(x)\,(-\log_2 p(x)) \)**  
  where the sum is over all patterns \( x \) that can occur for that guess.

So:

- **Entropy** measures how much information we **expect** to get from that guess.
- Higher entropy ≈ more “balanced” distribution over patterns ≈ guess is more informative on average.

We **rank guesses by entropy**: choose the guess with **maximum entropy** (or, in practice, among a subset of candidates for speed).

---

## Refined Entropy: Word Frequency

If we assume that not all words are equally likely to be the secret (e.g. common words are more likely), we give each candidate a **weight** (e.g. from letter frequencies in the language, or from a word-frequency list).

- Probabilities over candidates are then **proportional to these weights** (normalized so they sum to 1).
- Pattern probabilities \( p(x) \) are computed from these weighted candidates.
- Entropy is still \( H = \sum_x p(x)\,(-\log_2 p(x)) \), but now with the **refined** \( p(x) \).

So the solver prefers guesses that are informative **with respect to the current weighted candidate set**, favoring answers that are more plausible in the language.

---

## How This Solver Uses It

1. **Candidate set**: Starts from a word list (e.g. 5-letter PT-BR words). After each guess, candidates that are **inconsistent** with the reported pattern are removed.
2. **Weights**: Candidates are weighted (e.g. by letter frequency in Portuguese) so that more common words have higher probability.
3. **Entropy**: For (a subset of) possible next guesses, we compute the pattern distribution over the **current weighted candidates** and then the entropy. We suggest guesses with **highest entropy**.
4. **UI**: You enter the word you guessed and the five colors (grey / yellow / green). The app filters candidates and updates suggestions and the probability chart in real time.

For full formulas and implementation details, see the code in `src/core/` (entropy, pattern generation, and filtering).
