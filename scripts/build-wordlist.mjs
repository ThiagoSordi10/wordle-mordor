#!/usr/bin/env node
/**
 * Baixa a lista do repositório termo-dicionario (IME-USP) e gera public/palavras.json.
 * Uso: node scripts/build-wordlist.mjs
 */
const URL = 'https://raw.githubusercontent.com/Legazim/termo-dicionario/main/termo.txt';
const OUT = new URL('../public/palavras.json', import.meta.url);

function normalize(word) {
  return word
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '');
}

function isValid(w) {
  return /^[a-z]{5}$/.test(w);
}

const res = await fetch(URL);
const text = await res.text();
const words = [...new Set(text.split(/\s+/).map(normalize).filter(isValid))];
const data = { words };
await import('fs').then((fs) => fs.promises.writeFile(OUT, JSON.stringify(data, null, 0), 'utf8'));
console.log(`Escrito ${words.length} palavras em public/palavras.json`);
