// Everything the learner accumulates lives in localStorage and nowhere else.
// No accounts, no sync, no network. Clearing site data resets progress — the
// accepted trade-off for having no backend.

const KEY = 'klartext:v1';

const EMPTY = {
  attempts: {},   // topic -> [{ ok, band, t }], newest last
  words: {},      // lemma (lowercased) -> saved word record
  units: {},      // unitId -> { done, correct, total, at }
  placement: null, // { at, byTopic }
};

// Per-topic history is capped: the level engine weights by recency anyway, and
// an unbounded array would grow forever in a store with no eviction.
const MAX_ATTEMPTS = 60;

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...EMPTY, ...JSON.parse(raw) } : { ...EMPTY };
  } catch {
    return { ...EMPTY };
  }
}

let state = load();

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Private mode or quota exhausted. The session still works; it just won't
    // survive a reload. Failing loudly here would help nobody mid-exercise.
  }
}

const now = () => Date.now();

/* ---------------- grammar attempts ---------------- */

export function recordAnswer(topic, band, ok) {
  if (!topic) return;
  const list = state.attempts[topic] || (state.attempts[topic] = []);
  list.push({ ok: !!ok, band, t: now() });
  if (list.length > MAX_ATTEMPTS) list.splice(0, list.length - MAX_ATTEMPTS);
  persist();
}

export function attemptsFor(topic) {
  return state.attempts[topic] || [];
}

export function allTopics() {
  return Object.keys(state.attempts);
}

/**
 * Every attempt across every topic, oldest first.
 *
 * The overall level is estimated from this pooled stream rather than by
 * averaging per-topic results: placement spreads ~20 items over ~17 topics, so
 * no single topic clears its own confidence bar, yet 20 answers together say
 * plenty about the overall level.
 */
export function allAttempts() {
  return Object.values(state.attempts).flat().sort((a, b) => a.t - b.t);
}

/* ---------------- unit progress ---------------- */

export function unitProgress(unitId) {
  return state.units[unitId] || null;
}

export function finishUnit(unitId, correct, total) {
  state.units[unitId] = { done: true, correct, total, at: now() };
  persist();
}

/* ---------------- saved words ----------------
   Keyed by lemma so the same word met in a second text is recognised as the
   same word rather than saved twice. Each sighting is kept, which gives both
   recurrence count (a word seen in three texts matters more) and a choice of
   context sentences for the "Im Kontext" exercise. */

const key = (lemma) => String(lemma || '').toLowerCase();

export function isSaved(lemma) {
  return !!state.words[key(lemma)];
}

export function savedWord(lemma) {
  return state.words[key(lemma)] || null;
}

export function saveWord({
  surface, lemma, en, grammar, parts, genus, genusHint, textId, sentenceIndex,
}) {
  const k = key(lemma);
  const existing = state.words[k];
  const sighting = { textId, sentenceIndex, surface };

  if (existing) {
    const seen = existing.sightings.some(
      (s) => s.textId === textId && s.sentenceIndex === sentenceIndex
    );
    if (!seen) existing.sightings.push(sighting);
  } else {
    state.words[k] = {
      lemma, surface, en, grammar,
      parts: parts || null,
      genus: genus || null,
      genusHint: genusHint || null,
      sightings: [sighting],
      exposures: 0,
      correct: 0,
      lastSeen: 0,
      status: 'neu',
      savedAt: now(),
    };
  }
  persist();
  return state.words[k];
}

export function unsaveWord(lemma) {
  delete state.words[key(lemma)];
  persist();
}

export function toggleWord(entry) {
  if (isSaved(entry.lemma)) {
    unsaveWord(entry.lemma);
    return false;
  }
  saveWord(entry);
  return true;
}

export function allWords() {
  return Object.values(state.words);
}

/** Called when a saved word is answered inside an exercise. */
export function recordWordAnswer(lemma, ok) {
  const w = state.words[key(lemma)];
  if (!w) return;
  w.exposures += 1;
  if (ok) w.correct += 1;
  w.lastSeen = now();

  // Status is a plain competence ladder, not an SRS box: three clean answers
  // and the word stops being scheduled. A miss never demotes past "im Blick" —
  // dropping a word back to zero for one slip is exactly the kind of punishment
  // this app avoids.
  if (ok && w.correct >= 3) w.status = 'sicher';
  else if (w.exposures > 0) w.status = 'im Blick';
  persist();
}

/* ---------------- placement ---------------- */

export function placement() {
  return state.placement;
}

export function savePlacement(byTopic) {
  state.placement = { at: now(), byTopic };
  persist();
}

/* ---------------- reset ---------------- */

export function resetAll() {
  state = { ...EMPTY, attempts: {}, words: {}, units: {} };
  persist();
}
