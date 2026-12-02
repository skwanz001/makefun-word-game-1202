// The Vowel Thief — everything the player sees, and nothing else.
//
// One rule governs this file: the screen must be readable at a glance when
// shrunk to a contact sheet. So the current word is always big tiles, the
// clue is always one big serif line, and feedback is always one short
// sentence in green or red — never a paragraph, never a hidden state.

import { comboMultiplier, levelNote, WIN_SCORE, GAME_SECONDS } from './thief.js';

const $ = (id) => document.getElementById(id);

export function showScreen(name) {
  for (const s of ['start', 'play', 'end']) {
    $(`screen-${s}`).classList.toggle('hidden', s !== name);
  }
}

export function renderHud(state) {
  $('hud-time').textContent = state.secondsLeft;
  $('hud-time').classList.toggle('low', state.secondsLeft <= 15);
  $('hud-score').textContent = state.score;
  $('hud-streak').textContent = state.streak;
  $('hud-combo').textContent = `combo ×${comboMultiplier(state.streak)}`;
  $('hud-level').textContent = state.level;
  $('hud-level-note').textContent = levelNote(state.level);
  $('timebar-fill').style.width = `${(state.secondsLeft / GAME_SECONDS) * 100}%`;
  $('progress-fill').style.width = `${Math.min(100, (state.score / WIN_SCORE) * 100)}%`;
  $('progress-label').textContent = `${state.score} / ${WIN_SCORE}`;
}

export function renderWord(state) {
  const word = state.words[state.index];
  $('clue').textContent = word.clue;
  const tiles = $('tiles');
  tiles.innerHTML = '';
  for (const tile of state.skeleton.tiles) {
    const el = document.createElement('span');
    el.className = 'tile' + (tile.hidden ? (tile.revealed ? ' revealed' : ' stolen') : '');
    el.textContent = tile.hidden && !tile.revealed ? '·' : tile.ch;
    tiles.appendChild(el);
  }
  $('solved-count').textContent = state.solved.length;
  const list = $('solved');
  list.innerHTML = '';
  for (const s of state.solved) {
    const li = document.createElement('li');
    const pts = document.createElement('b');
    pts.textContent = `+${s.points}`;
    li.append(pts);
    li.append(document.createTextNode(` ${s.word}`));
    list.appendChild(li);
  }
}

export function setFeedback(text, kind) {
  const el = $('feedback');
  el.textContent = text;
  el.className = `feedback ${kind}`;
}

export function renderEnd(state) {
  $('end-kicker').textContent = state.won
    ? 'CAUGHT! THE THIEF IS DONE FOR'
    : 'THE 90 SECONDS ARE UP';
  $('end-title').innerHTML = state.won ? 'THE THIEF<br>IS CAUGHT!' : 'THE THIEF<br>ESCAPED';
  $('end-line').textContent = state.won
    ? `You scored ${state.score} points — past the ${WIN_SCORE} the Thief thought was safe. Every vowel is home.`
    : `You scored ${state.score} of the ${WIN_SCORE} points needed. The Thief slips away with the vowels — this time.`;
  $('end-score').textContent = state.score;
  $('end-words').textContent = state.solved.length;
  $('end-accuracy').textContent = `accuracy ${state.correct}/${state.guesses} (${accuracyOf(state)}%)`;
  $('end-streak').textContent = state.bestStreak;
  $('end-combo').textContent = `×${state.maxCombo}`;
  const list = $('end-words-list');
  list.innerHTML = '';
  for (const s of state.solved) {
    const li = document.createElement('li');
    li.textContent = s.word;
    list.appendChild(li);
  }
}

function accuracyOf(state) {
  return state.guesses === 0 ? 0 : Math.round((state.correct / state.guesses) * 100);
}
