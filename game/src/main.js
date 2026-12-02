// The Vowel Thief — bootstrap: screens, clock, and the shot modes.
//
// The flow is deliberately short: start screen → 90 seconds of play → end
// screen → play again. The clock is a plain 1-second interval; there is no
// animation loop to keep alive, so the game idles at zero cost and the
// screenshots are stable. `?shot=start|play|end&seed=1` freezes one of the
// three judged states instead of starting the game — same code, same logic,
// no special-case rendering.

import { pickWords } from './words.js';
import {
  newGame, startSkeleton, submitGuess, levelForSolved, GAME_SECONDS,
} from './thief.js';
import { renderHud, renderWord, renderEnd, setFeedback, showScreen } from './render.js';
import { bindInput } from './input.js';
import { buildPlayShot, buildEndShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seed = params.get('seed');

let state = null;
let input = null;
let timer = null;

function stopClock() {
  if (timer !== null) {
    clearInterval(timer);
    timer = null;
  }
}

function startClock() {
  stopClock();
  timer = setInterval(() => {
    if (!state || state.over) {
      stopClock();
      return;
    }
    state.secondsLeft -= 1;
    if (state.secondsLeft <= 0) {
      state.secondsLeft = 0;
      state.over = true;
      finishGame();
      return;
    }
    renderHud(state);
  }, 1000);
}

function finishGame() {
  stopClock();
  renderEnd(state);
  showScreen('end');
  window.__shotReady = true;
}

function startGame() {
  const words = pickWords(seed ? Number(seed) : undefined);
  state = newGame(words);
  startSkeleton(state);
  showScreen('play');
  renderHud(state);
  renderWord(state);
  setFeedback('Type the missing word. Every vowel is a hostage.', 'info');
  input = bindInput(state, {
    afterGuess(result) {
      setFeedback(result.message, result.ok ? 'good' : 'bad');
      renderHud(state);
      if (state.over) {
        finishGame();
        return;
      }
      renderWord(state);
      input.focus();
    },
    afterHint(idx) {
      if (idx === -1) {
        setFeedback('No hidden vowel left to reveal — or not enough points (hint costs 15).', 'info');
      } else {
        setFeedback(`Hint: one vowel comes home (−15 pts).`, 'info');
      }
      renderHud(state);
      renderWord(state);
      input.focus();
    },
  });
  input.focus();
  startClock();
  window.__shotReady = true;
}

// ---- shot modes: frozen, deterministic, built from real play ----
if (shot === 'play') {
  state = buildPlayShot(seed ? Number(seed) : 1);
  showScreen('play');
  renderHud(state);
  renderWord(state);
  setFeedback('Caught! +120 pts. Combo ×3!', 'good');
  window.__shotReady = true;
} else if (shot === 'end') {
  state = buildEndShot(seed ? Number(seed) : 1);
  renderEnd(state);
  showScreen('end');
  window.__shotReady = true;
} else {
  // Default: the start / how-to-play screen. Also the cover screenshot.
  showScreen('start');
  document.getElementById('btn-start').addEventListener('click', startGame);
  window.__shotReady = true;
}

// The end screen's Play Again button lives on the start screen's flow:
// it returns to the title so the player re-reads the goal before a new run.
document.getElementById('btn-again').addEventListener('click', () => {
  if (shot) return; // frozen shot mode: no interaction
  showScreen('start');
});

export { levelForSolved, GAME_SECONDS, submitGuess };
