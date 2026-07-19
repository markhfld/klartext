// Content registry. Adding a unit or a text means writing one data file and
// adding one line here — no engine code changes, ever.

import kasus from '../content/units/kasus.js';
import adjektivendungen from '../content/units/adjektivendungen.js';
import konnektoren from '../content/units/konnektoren.js';
import passiv from '../content/units/passiv.js';
import konjunktiv2 from '../content/units/konjunktiv2.js';
import konjunktiv1 from '../content/units/konjunktiv1.js';
import nominalstil from '../content/units/nominalstil.js';
import modalpartikeln from '../content/units/modalpartikeln.js';

import wohnungsmarkt from '../content/texts/wohnungsmarkt.js';
import behoerdenbrief from '../content/texts/behoerdenbrief.js';
import schlaf from '../content/texts/schlaf.js';
import aufnahmegespraech from '../content/texts/aufnahmegespraech.js';

import PLACEMENT_ITEMS from '../content/placement.js';

// Ordered easiest first, so the list itself reads as a path.
export const UNITS = [
  kasus,
  adjektivendungen,
  konnektoren,
  passiv,
  konjunktiv2,
  konjunktiv1,
  nominalstil,
  modalpartikeln,
];

export const TEXTS = [
  wohnungsmarkt,
  behoerdenbrief,
  schlaf,
  aufnahmegespraech,
];

export const UNIT_BY_ID = Object.fromEntries(UNITS.map((u) => [u.id, u]));
export const TEXT_BY_ID = Object.fromEntries(TEXTS.map((t) => [t.id, t]));

/**
 * The placement diagnostic, shaped like a unit so it can run through the same
 * exercise engine. Items deliberately span bands: the point is to find the
 * ceiling, not to be passed.
 */
export const PLACEMENT = {
  id: '__placement',
  title: 'Einstufung',
  subtitle: 'Where are you right now?',
  band: 'A2–C2',
  lesson: `
    <p>This is a short check — about twenty questions, spread from easy to hard.
    It exists so the app can point you at the right material instead of making
    you work through things you already know.</p>
    <p><b>It is meant to get hard.</b> The last questions are C1 and C2 level. Getting
    them wrong is the expected outcome and tells the app something useful. Guessing
    is fine; there is no score to be ashamed of and nobody sees this.</p>
    <div class="callout">Everything here measures <b>recognition</b> — what you can
    pick out when you see it. That is normally well above what you can produce when
    speaking, and the two are different skills.</div>`,
  items: PLACEMENT_ITEMS,
};
