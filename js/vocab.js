// Saved words come back as exercises — woven into the grammar sets she is
// already doing, never as a deck.
//
// The scheduling below is spaced-repetition-shaped, but none of it is ever
// surfaced: no due count, no queue, no streak. She marked a word while reading;
// some sessions later it quietly turns up in an exercise. That is the whole
// contract.

import { allWords } from './store.js';
import { TEXT_BY_ID } from './content.js';
import { contextSentence } from './reading.js';

const HOUR = 3600e3;

// A word answered in the last half hour shouldn't reappear in the same sitting.
const COOLDOWN = 0.5 * HOUR;

// How many saved-word items may join one unit. Enough to matter, few enough
// that the unit still reads as a grammar lesson.
const MAX_PER_SET = 4;

/**
 * Priority for review. Words never yet tested rank highest, then shaky ones,
 * then whatever has gone longest unseen. Recurrence across texts is a mild
 * boost — a word met in three texts is worth more than one met once.
 */
function priority(w, now) {
  if (w.status === 'sicher') return -1;
  if (w.lastSeen && now - w.lastSeen < COOLDOWN) return -1;
  const hours = w.lastSeen ? (now - w.lastSeen) / HOUR : 500;
  const accuracy = w.exposures ? w.correct / w.exposures : 0;
  return hours * (1.2 - accuracy) + w.sightings.length * 3 + (w.exposures === 0 ? 40 : 0);
}

export function dueWords(limit = MAX_PER_SET, now = Date.now()) {
  return allWords()
    .map((w) => ({ w, p: priority(w, now) }))
    .filter((x) => x.p > 0)
    .sort((a, b) => b.p - a.p)
    .slice(0, limit)
    .map((x) => x.w);
}

/* ---------------- item generators ----------------
   Each returns a grammar.js-shaped item, or null when the saved-word pool
   can't support that format yet (e.g. too few words to build distractors). */

function pick(arr, n, exclude) {
  const pool = arr.filter((x) => x !== exclude);
  const out = [];
  while (out.length < n && pool.length) {
    out.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
  }
  return out;
}

const base = (w) => ({
  topic: 'Wortschatz',
  topicName: 'Wortschatz',
  band: TEXT_BY_ID[w.sightings[0].textId]?.band || 'B1',
  lemma: w.lemma,
});

function meaningItem(w, pool) {
  const others = pick(pool, 3, w);
  if (others.length < 2) return null;
  return {
    ...base(w),
    type: 'choice',
    prompt: w.lemma,
    gloss: 'Was heißt das?',
    options: [
      { text: w.en, correct: true, explanation: `<de>${w.lemma}</de> — ${w.en}.${
        w.grammar ? ` ${w.grammar}` : ''}` },
      ...others.map((o) => ({
        text: o.en,
        correct: false,
        explanation: `Das ist die Bedeutung von <de>${o.lemma}</de>.`,
      })),
    ],
  };
}

function reverseItem(w, pool) {
  const others = pick(pool, 3, w);
  if (others.length < 2) return null;
  return {
    ...base(w),
    type: 'choice',
    prompt: w.en,
    gloss: 'Welches deutsche Wort ist das?',
    options: [
      { text: w.lemma, correct: true, explanation: `Ja — <de>${w.lemma}</de>.` },
      ...others.map((o) => ({
        text: o.lemma,
        correct: false,
        explanation: `<de>${o.lemma}</de> heißt „${o.en}".`,
      })),
    ],
  };
}

function genusItem(w) {
  if (!w.genus && !/^(der|die|das)\b/.test(w.lemma)) return null;
  const genus = w.genus || w.lemma.split(' ')[0];
  const noun = w.lemma.replace(/^(der|die|das)\s+/, '');
  return {
    ...base(w),
    type: 'choice',
    topic: 'Artikel & Genus',
    topicName: 'Artikel & Genus',
    prompt: `___ ${noun}`,
    gloss: w.en,
    options: ['der', 'die', 'das'].map((a) => ({
      text: a,
      correct: a === genus,
      explanation: a === genus
        ? `<de>${genus} ${noun}</de>.${w.genusHint ? ` ${w.genusHint}` : ''}`
        : `Es heißt <de>${genus} ${noun}</de>.${w.genusHint ? ` ${w.genusHint}` : ''}`,
    })),
  };
}

/**
 * The strongest of the generated formats: the word blanked out of the exact
 * sentence she first met it in. Recall anchored to real context beats an
 * isolated pair, and it costs nothing to author because the text already holds
 * the sentence.
 */
function contextItem(w, pool) {
  const sighting = w.sightings[w.sightings.length - 1];
  const text = TEXT_BY_ID[sighting.textId];
  if (!text) return null;
  const sentence = contextSentence(text, sighting.sentenceIndex);
  if (!sentence || !sentence.includes(sighting.surface)) return null;

  const others = pick(pool, 3, w);
  if (others.length < 2) return null;

  return {
    ...base(w),
    type: 'gap',
    prompt: sentence.replace(sighting.surface, '___'),
    gloss: `aus „${text.title}"`,
    options: [
      {
        text: sighting.surface,
        correct: true,
        explanation: `<de>${sighting.surface}</de> — ${w.en}.`,
      },
      ...others.map((o) => ({
        text: o.sightings[o.sightings.length - 1].surface,
        correct: false,
        explanation: `<de>${o.lemma}</de> heißt „${o.en}" und passt hier nicht.`,
      })),
    ],
  };
}

function partsItem(w) {
  if (!w.parts || w.parts.length < 2) return null;
  const decoys = ['Zeit', 'Haus', 'Arbeit'].filter(
    (d) => !w.parts.some((p) => p.de === d)
  ).slice(0, 2);
  return {
    ...base(w),
    type: 'build',
    prompt: `Aus welchen Bausteinen besteht „${w.lemma}"?`,
    gloss: w.en,
    words: [...w.parts.map((p) => p.de), ...decoys],
    answer: w.parts.map((p) => p.de),
    explanation: `<de>${w.lemma}</de> = ${w.parts.map((p) =>
      `${p.de} <gl>(${p.en})</gl>`).join(' + ')}.`,
    wrongExplanation: `<de>${w.lemma}</de> setzt sich zusammen aus ${
      w.parts.map((p) => `${p.de} <gl>(${p.en})</gl>`).join(' + ')}.`,
  };
}

/**
 * Choose a format for this word.
 *
 * `n` is the word's position in this batch, and it exists to break up format
 * monotony: a first encounter is best served by context, but four context gaps
 * in a row read as a single mechanical drill. So even-numbered first encounters
 * get context, odd ones get the plain meaning question.
 */
function itemFor(w, pool, n) {
  if (w.exposures === 0) {
    const first = n % 2 === 0
      ? [contextItem(w, pool), meaningItem(w, pool)]
      : [meaningItem(w, pool), contextItem(w, pool)];
    const hit = first.filter(Boolean)[0];
    if (hit) return hit;
  }

  const candidates = [
    contextItem(w, pool),
    genusItem(w),
    partsItem(w),
    meaningItem(w, pool),
    reverseItem(w, pool),
  ].filter(Boolean);
  if (!candidates.length) return null;
  return candidates[Math.floor(Math.random() * candidates.length)];
}

export function vocabItems(limit = MAX_PER_SET) {
  const pool = allWords();
  return dueWords(limit).map((w, n) => itemFor(w, pool, n)).filter(Boolean);
}

/**
 * Interleave saved-word items into a unit's own items, spaced out rather than
 * bolted on the end — a block of vocabulary at the finish would read exactly
 * like the flashcard round this design is avoiding.
 */
export function weave(unitItems, extra) {
  if (!extra.length) return unitItems;
  const out = [];
  const gap = Math.max(2, Math.floor(unitItems.length / (extra.length + 1)));
  let e = 0;
  unitItems.forEach((item, n) => {
    out.push(item);
    if (e < extra.length && n > 0 && (n + 1) % gap === 0) out.push(extra[e++]);
  });
  while (e < extra.length) out.push(extra[e++]);
  return out;
}
