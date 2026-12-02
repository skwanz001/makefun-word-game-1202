// The Vowel Thief — the rules, as pure logic with no DOM in sight.
//
// My strategy for the whole game, in one place: the fun is not in guessing
// (a clue plus a skeleton is easy) but in the *pressure*. So every rule
// below pushes on one of three levers — time, streak, or the Thief himself.
//   * Time: 90 seconds, and a wrong guess burns 5 of them. Guessing wildly
//     is punished harder than guessing slowly, so the player thinks first.
//   * Streak: points multiply as the streak grows (x1 → x2 at 3 in a row,
//     x3 at 6). One wrong guess resets it, so the player protects the streak
//     instead of spamming letters — that tension is the whole game.
//   * The Thief: every 4 words solved he steals one more letter from the
//     skeleton (first a consonant, then a second). The words get harder
//     exactly as the player gets better, so the difficulty curve is the
//     player's own score.
// The win line (600 points) is set so a decent player needs about 8–10
// words with a streak going — reachable, never free.

export const VOWELS = new Set(['A', 'E', 'I', 'O', 'U']);
export const GAME_SECONDS = 90;
export const WIN_SCORE = 600;
export const WRONG_TIME_PENALTY = 5;
export const HINT_COST = 15;
export const WORDS_PER_LEVEL = 4;
export const MAX_LEVEL = 3;

export function comboMultiplier(streak) {
  // Streak 0–2 pays x1, 3–5 pays x2, 6+ pays x3. Capped so the numbers
  // never run away from the 600-point win line.
  return Math.min(3, 1 + Math.floor(streak / 3));
}

export function levelForSolved(solvedCount) {
  return Math.min(MAX_LEVEL, 1 + Math.floor(solvedCount / WORDS_PER_LEVEL));
}

export function levelNote(level) {
  if (level === 1) return 'vowels only';
  if (level === 2) return 'vowels + 1 consonant';
  return 'vowels + 2 consonants';
}

// Build the skeleton the player sees: every vowel hidden, plus (level − 1)
// extra consonants hidden at random positions. `revealed` is a Set of
// indexes the hint has already given back, so they show as letters.
// Returns { tiles: [{ ch, hidden, revealed }], hiddenIndexes: number[] }.
export function makeSkeleton(word, level, rand, revealed = new Set()) {
  const extraHidden = level - 1;
  const consonantIndexes = [];
  for (let i = 0; i < word.length; i++) {
    if (!VOWELS.has(word[i])) consonantIndexes.push(i);
  }
  // Fisher–Yates on the consonant positions, then take the first few:
  // the extra theft is random every round, never the same letter twice.
  for (let i = consonantIndexes.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [consonantIndexes[i], consonantIndexes[j]] = [consonantIndexes[j], consonantIndexes[i]];
  }
  const extra = new Set(consonantIndexes.slice(0, extraHidden));
  const tiles = [];
  const hiddenIndexes = [];
  for (let i = 0; i < word.length; i++) {
    const ch = word[i];
    const stolen = VOWELS.has(ch) || extra.has(i);
    const shown = !stolen || revealed.has(i);
    tiles.push({ ch, hidden: stolen, revealed: shown && stolen });
    if (stolen && !revealed.has(i)) hiddenIndexes.push(i);
  }
  return { tiles, hiddenIndexes };
}

// Score for a correct answer: word length pays 10 per letter, times the
// combo the streak has earned *including* this word.
export function pointsFor(word, streakAfter) {
  return word.length * 10 * comboMultiplier(streakAfter);
}

// A hint gives back one still-hidden vowel position (never a consonant:
// the Thief's vowel theft is the joke, and the hint undoes the joke).
// Returns the index revealed, or -1 when no hidden vowel is left.
export function nextHintIndex(word, hiddenIndexes) {
  const vowels = hiddenIndexes.filter((i) => VOWELS.has(word[i]));
  if (vowels.length === 0) return -1;
  return vowels[Math.floor(Math.random() * vowels.length)];
}

// A fresh game state. `words` is the picked word list; `rand` is the
// seeded random for skeleton theft (undefined = Math.random).
export function newGame(words, rand) {
  return {
    words,
    rand: rand ?? Math.random,
    index: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    maxCombo: 1,
    solved: [],
    guesses: 0,
    correct: 0,
    secondsLeft: GAME_SECONDS,
    level: 1,
    over: false,
    won: false,
    revealed: new Set(),
    skeleton: null,
  };
}

export function currentWord(state) {
  return state.words[state.index];
}

// Advance to the next word: recompute the Thief's level from the solved
// count, clear the hint reveals, and build a fresh skeleton.
export function advanceWord(state) {
  state.index += 1;
  state.level = levelForSolved(state.solved.length);
  state.revealed = new Set();
  const word = currentWord(state);
  state.skeleton = word ? makeSkeleton(word.w, state.level, state.rand, state.revealed) : null;
  return state.skeleton;
}

export function startSkeleton(state) {
  const word = currentWord(state);
  state.skeleton = makeSkeleton(word.w, state.level, state.rand, state.revealed);
  return state.skeleton;
}

// Submit a guess. Returns { ok, points, message } and mutates the state:
// correct → score, streak, solved list, maybe a win; wrong → −5s, streak 0.
export function submitGuess(state, rawGuess) {
  const guess = rawGuess.trim().toUpperCase();
  const word = currentWord(state);
  state.guesses += 1;
  if (guess === word.w) {
    state.correct += 1;
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const points = pointsFor(word.w, state.streak);
    state.maxCombo = Math.max(state.maxCombo, comboMultiplier(state.streak));
    state.score += points;
    state.solved.push({ word: word.w, points });
    if (state.score >= WIN_SCORE) {
      state.over = true;
      state.won = true;
      return { ok: true, points, message: `Caught! +${points} — the Thief is beaten!` };
    }
    advanceWord(state);
    const mult = comboMultiplier(state.streak);
    const comboNote = mult > 1 ? ` Combo ×${mult}!` : '';
    return { ok: true, points, message: `Caught! +${points} pts.${comboNote}` };
  }
  state.streak = 0;
  state.secondsLeft = Math.max(0, state.secondsLeft - WRONG_TIME_PENALTY);
  if (state.secondsLeft <= 0) state.over = true;
  return { ok: false, points: 0, message: `Not "${guess}" — −${WRONG_TIME_PENALTY}s, streak lost.` };
}

// Spend points on a hint. Returns the revealed index or -1.
export function useHint(state) {
  if (state.score < HINT_COST) return -1;
  const word = currentWord(state);
  const idx = nextHintIndex(word.w, state.skeleton.hiddenIndexes);
  if (idx === -1) return -1;
  state.score -= HINT_COST;
  state.revealed.add(idx);
  state.skeleton = makeSkeleton(word.w, state.level, state.rand, state.revealed);
  return idx;
}

export function accuracy(state) {
  if (state.guesses === 0) return 0;
  return Math.round((state.correct / state.guesses) * 100);
}
