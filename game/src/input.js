// The Vowel Thief — input: keyboard first, mouse second.
//
// The whole game is typing, so the keyboard path is the real one: letters
// go to the input, Enter submits, H asks for a hint. The mouse only exists
// for the three buttons, so a player who hates keyboards can still play.
// One guard matters: while the game is over, no key does anything — a
// stray Enter on the end screen must never restart a run by accident.

import { submitGuess, useHint, HINT_COST } from './thief.js';

export function bindInput(state, hooks) {
  const input = document.getElementById('guess');
  const form = document.getElementById('guess-form');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (state.over) return;
    const value = input.value;
    if (!value.trim()) return;
    const result = submitGuess(state, value);
    input.value = '';
    hooks.afterGuess(result);
  });

  document.getElementById('btn-hint').addEventListener('click', () => {
    if (state.over) return;
    const idx = useHint(state);
    hooks.afterHint(idx);
  });

  // H anywhere on the page buys a hint, except while the player is typing
  // in the guess box (there H is just a letter of the word).
  document.addEventListener('keydown', (event) => {
    if (state.over) return;
    if ((event.key === 'h' || event.key === 'H') && document.activeElement !== input) {
      event.preventDefault();
      const idx = useHint(state);
      hooks.afterHint(idx);
    }
  });

  // Keep the letters-only habit visible: strip anything that is not a
  // letter as it is typed, so a stray digit never becomes a wrong guess.
  input.addEventListener('input', () => {
    input.value = input.value.replace(/[^a-zA-Z]/g, '');
  });

  return {
    focus() {
      input.focus();
    },
    clear() {
      input.value = '';
    },
  };
}

export { HINT_COST };
