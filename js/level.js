// The level engine. Deterministic, instant, offline — no model in the loop.
//
// What it reports is a RECOGNITION level: these exercises measure what the
// learner can pick out, which for most people sits well above what they can
// produce. The UI says so explicitly. Overstating this would be flattering and
// false, and the number would stop being worth reading.

import { attemptsFor, allTopics, allAttempts, allWords } from './store.js';

export const BANDS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export const bandValue = (band) => Math.max(1, BANDS.indexOf(band) + 1);

// Attempts below this per topic and we say "noch nicht genug Daten" rather
// than guessing. A level that swings on one answer is a level nobody trusts.
export const MIN_ATTEMPTS = 6;

// The overall level pools every topic, so it can be trusted sooner — and it has
// to be, or the placement test (20 items spread thinly across many topics) would
// finish without telling her anything.
export const MIN_OVERALL_ATTEMPTS = 12;

// Older attempts count less, so the estimate follows current ability instead of
// averaging in how she answered months ago.
//
// Weighting is by ELAPSED TIME, not by position in the list. Positional decay
// looks equivalent but breaks the placement test: its twenty questions are
// answered within minutes, yet positional decay would fade the first few to a
// quarter weight and the staircase below would discard the easiest band as
// "too little evidence". Half-life in days keeps a single sitting flat.
const HALF_LIFE_DAYS = 45;
const DAY = 24 * 60 * 60 * 1000;

const weightFor = (t, now) => Math.pow(0.5, Math.max(0, now - t) / DAY / HALF_LIFE_DAYS);

// Accuracy at or above this counts as "this band is comfortable".
const PASS = 0.65;

// A band needs at least this much weight before a poor score there is allowed
// to cap the estimate — otherwise one unlucky answer on a two-item band drags
// the whole result down.
const MIN_BAND_WEIGHT = 1.5;

/**
 * Estimate ability on the 1–6 band scale from a list of attempts.
 *
 * This is a staircase, not an average. We compute recency-weighted accuracy per
 * CEFR band, then walk from the easiest band upwards and stop at the first band
 * she does not clear — her level is where recognition breaks down.
 *
 * Averaging was tried first and is subtly wrong: the mean is anchored to the
 * average difficulty of whatever items happen to have been served, so a test
 * whose items average out at B2 reports "about B2" for almost any performance.
 * Someone who missed every question above A2 was being told she was B2.
 */
function estimate(attempts, now = Date.now()) {
  if (!attempts.length) return null;

  const byBand = new Map();
  for (const a of attempts) {
    const w = weightFor(a.t, now);
    const v = bandValue(a.band);
    const entry = byBand.get(v) || { weight: 0, correct: 0 };
    entry.weight += w;
    entry.correct += a.ok ? w : 0;
    byBand.set(v, entry);
  }

  const bands = [...byBand.keys()].sort((a, b) => a - b);
  let ability = bands[0] - 1; // floor: below the easiest band we tested

  for (const band of bands) {
    const { weight, correct } = byBand.get(band);
    const accuracy = correct / weight;

    if (accuracy >= PASS) {
      // Cleared. Credit the band plus a little for answering well above the bar.
      ability = band + ((accuracy - PASS) / (1 - PASS)) * 0.5;
      continue;
    }
    if (weight < MIN_BAND_WEIGHT) continue; // too thin to conclude anything

    // First real stumble sets the ceiling: partway between the band below and
    // this one, in proportion to how close she came.
    ability = band - 1 + (accuracy / PASS);
    break;
  }

  return Math.min(6, Math.max(1, ability));
}

/** Turn a 1–6 value into "B1" / "B1+". */
export function labelFor(value) {
  if (value == null) return '–';
  const clamped = Math.min(6.99, Math.max(1, value));
  const base = Math.floor(clamped);
  const frac = clamped - base;
  return BANDS[base - 1] + (frac >= 0.6 ? '+' : '');
}

/** Fraction of the way from the current band to the next, for a meter. */
export function bandProgress(value) {
  if (value == null) return 0;
  return Math.min(1, Math.max(0, value - Math.floor(value)));
}

export function topicLevel(topic) {
  const attempts = attemptsFor(topic);
  const confident = attempts.length >= MIN_ATTEMPTS;
  const value = estimate(attempts);
  return {
    topic,
    attempts: attempts.length,
    confident,
    value,
    label: confident ? labelFor(value) : null,
    progress: confident ? bandProgress(value) : 0,
  };
}

export function allTopicLevels() {
  return allTopics()
    .map(topicLevel)
    .sort((a, b) => {
      // Confident topics first, weakest at the top — that ordering answers
      // "what should I work on next?" without her having to scan.
      if (a.confident !== b.confident) return a.confident ? -1 : 1;
      return (a.value ?? 9) - (b.value ?? 9);
    });
}

/**
 * Overall recognition level, estimated from every attempt pooled together.
 *
 * Pooling rather than averaging per-topic levels matters: after placement each
 * topic has one or two answers and none would qualify on its own, but twenty
 * answers spread across topics is ample evidence about the overall level. It
 * also stops a single heavily-drilled topic from dominating the number.
 */
export function overall() {
  const attempts = allAttempts();
  if (attempts.length < MIN_OVERALL_ATTEMPTS) {
    return {
      confident: false, value: null, label: null, progress: 0,
      topics: allTopics().length, attempts: attempts.length,
    };
  }
  const value = estimate(attempts);
  return {
    confident: true,
    value,
    label: labelFor(value),
    progress: bandProgress(value),
    topics: allTopics().length,
    attempts: attempts.length,
  };
}

/**
 * Vocabulary is reported as counts, not as a CEFR band.
 *
 * The words here are only the ones she happened to tap while reading, which is
 * a biased and partial sample — deriving "your vocabulary is C1" from it would
 * be inventing precision that does not exist.
 */
export function vocabStats() {
  const words = allWords();
  const sicher = words.filter((w) => w.status === 'sicher').length;
  const imBlick = words.filter((w) => w.status === 'im Blick').length;
  return {
    total: words.length,
    sicher,
    imBlick,
    neu: words.length - sicher - imBlick,
    ratio: words.length ? sicher / words.length : 0,
  };
}

/**
 * Which band to steer her to next. Placement calls this; so does the unit list.
 * Deliberately conservative — it returns the band she is currently working
 * *through*, not the one she has already cleared.
 */
export function recommendedBand() {
  const o = overall();
  if (!o.confident) return null;
  return BANDS[Math.min(BANDS.length - 1, Math.max(0, Math.round(o.value) - 1))];
}
