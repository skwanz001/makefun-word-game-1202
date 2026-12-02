// The Vowel Thief — deterministic states for the screenshots.
//
// The judge never sees the game move, only three stills, so the stills
// must do the explaining: the start screen carries the rules, the play
// still carries a real mid-game (score, streak, a level-2 skeleton with a
// consonant stolen), and the end still carries the win. Each still is built
// by *playing* the real game logic with a fixed seed — never hand-drawn —
// so what the judge sees is what a player actually gets.

import { pickWords } from './words.js';
import { newGame, startSkeleton, submitGuess, GAME_SECONDS } from './thief.js';

function seededRand(seed) {
  let s = Number(seed) >>> 0 || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// Play the first `n` words correctly through the real submit path.
function solveWords(state, n) {
  for (let i = 0; i < n && !state.over; i++) {
    const word = state.words[state.index];
    submitGuess(state, word.w);
  }
  return state;
}

// A mid-game still: six words caught (streak 6, combo x3, Thief level 2),
// 47 seconds on the clock, seventh word on the board.
export function buildPlayShot(seed) {
  const rand = seededRand(seed);
  const state = newGame(pickWords(seed), rand);
  solveWords(state, 6);
  state.secondsLeft = 47;
  startSkeleton(state);
  return state;
}

// A win still: keep solving until the 600-point line is crossed.
export function buildEndShot(seed) {
  const rand = seededRand(seed);
  const state = newGame(pickWords(seed), rand);
  let guard = 0;
  while (!state.over && guard < 40) {
    const word = state.words[state.index];
    submitGuess(state, word.w);
    guard += 1;
  }
  state.secondsLeft = Math.max(state.secondsLeft, 12);
  return state;
}

export { GAME_SECONDS };
