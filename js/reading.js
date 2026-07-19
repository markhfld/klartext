// The reader: German text where every glossed word is tappable for an English
// meaning, its base form, its grammar, and — for compounds — its parts.
//
// Texts are authored as plain paragraphs plus a gloss map. Tokenising happens
// here at runtime rather than at authoring time: the regex is three lines, and
// hand-tokenising every text would be tedious and a standing source of errors.

import { isSaved, toggleWord, savedWord } from './store.js';
import COMMON from '../content/common.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]
));

// Word characters include the umlauts and ß, and words may contain an internal
// hyphen or apostrophe (Herz-Kreislauf, geht's).
const WORD = /([A-Za-zÄÖÜäöüßÀ-ÿ]+(?:[-'’][A-Za-zÄÖÜäöüßÀ-ÿ]+)*)/;

// Sentence boundary: .!? then whitespace then something that opens a sentence.
// Written as a scan rather than a lookbehind regex on purpose — lookbehind is a
// parse-time syntax error on older iOS Safari, which would take down the entire
// module rather than degrading.
//
// Abbreviations ("z. B.") occasionally split early. The only cost is a slightly
// short context sentence, so it isn't worth more machinery.
const OPENER = /[A-ZÄÖÜ„»(]/;

export function splitSentences(str) {
  const out = [];
  let start = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i] !== '.' && str[i] !== '!' && str[i] !== '?') continue;
    let j = i + 1;
    while (j < str.length && /\s/.test(str[j])) j++;
    if (j === i + 1) continue;                       // no space after: not a boundary
    if (j < str.length && !OPENER.test(str[j])) continue;
    out.push(str.slice(start, i + 1).trim());
    start = j;
    i = j - 1;
  }
  if (start < str.length) out.push(str.slice(start).trim());
  return out.filter(Boolean);
}

/** Split a text into sentences, preserving order across paragraphs. */
export function sentencesOf(text) {
  return text.paragraphs.flatMap(splitSentences);
}

/**
 * Look up a surface form: the text's own glosses first, then the shared
 * high-frequency table. Text-specific always wins, so a word used in a special
 * sense in one text (Konjunktiv `sei` in a clinical report) keeps its
 * contextual explanation rather than the generic one.
 */
export function glossFor(text, surface) {
  const lower = surface.toLowerCase();
  const capped = surface[0].toUpperCase() + surface.slice(1).toLowerCase();
  for (const table of [text.glosses, COMMON]) {
    const hit = table[surface] || table[lower] || table[capped];
    if (hit) return hit;
  }
  return null;
}

export function mountText(root, text, { onExit } = {}) {
  root.innerHTML = '';
  const view = document.createElement('div');
  root.appendChild(view);

  const sentences = sentencesOf(text);
  let open = null; // { surface, gloss, sentenceIndex }

  function renderWord(surface, sentenceIndex) {
    const gloss = glossFor(text, surface);
    if (!gloss) return esc(surface); // unglossed: plain text, no dead tap target
    const marked = isSaved(gloss.lemma) ? ' marked' : '';
    const active = open && open.surface === surface ? ' active' : '';
    return `<w class="${marked}${active}" data-w="${esc(surface)}" data-s="${sentenceIndex}">${esc(surface)}</w>`;
  }

  function bodyHTML() {
    // Walk sentences in order so each token knows which sentence it came from;
    // that index is what lets a saved word be drilled in its original context.
    let si = -1;
    return text.paragraphs.map((para) => {
      const html = splitSentences(para).map((sentence) => {
        si += 1;
        const mine = si;
        return sentence.split(WORD).map((piece, n) =>
          (n % 2 === 1 ? renderWord(piece, mine) : esc(piece))
        ).join('');
      }).join(' ');
      return `<p>${html}</p>`;
    }).join('');
  }

  function sheetHTML() {
    if (!open) return '';
    const { surface, gloss } = open;
    const saved = isSaved(gloss.lemma);
    const rec = savedWord(gloss.lemma);
    return `
      <div class="sheet-backdrop" data-act="close"></div>
      <div class="sheet" role="dialog" aria-label="${esc(surface)}">
        <div class="sheet-head">
          <div>
            <div class="sheet-word">${esc(surface)}</div>
          </div>
          <button class="sheet-close" data-act="close" aria-label="Schließen">✕</button>
        </div>
        <div class="sheet-en">${esc(gloss.en)}</div>
        <div class="sheet-meta">
          ${gloss.lemma !== surface ? `<div><k>Grundform</k> ${esc(gloss.lemma)}${
            gloss.lemmaEn ? ` — ${esc(gloss.lemmaEn)}` : ''}</div>` : ''}
          ${gloss.grammar ? `<div><k>Grammatik</k> ${esc(gloss.grammar)}</div>` : ''}
          ${gloss.parts ? `<div><k>Bausteine</k><div class="parts">${
            gloss.parts.map((p, n) =>
              `${n ? '<em>+</em>' : ''}<span>${esc(p.de)}</span><em>${esc(p.en)}</em>`
            ).join('')}</div></div>` : ''}
          ${rec && rec.sightings.length > 1
            ? `<div><k>Schon begegnet</k> in ${rec.sightings.length} Texten</div>` : ''}
        </div>
        <button class="btn btn-wide ${saved ? 'btn-quiet' : ''}" data-act="mark">
          ${saved ? '✓ Gemerkt — wieder entfernen' : '☆ Wort merken'}
        </button>
      </div>`;
  }

  function render() {
    view.innerHTML = `
      <button class="btn btn-quiet" data-act="exit" style="margin-bottom:14px">← Texte</button>
      <span class="band" style="margin-left:8px">${esc(text.band)}</span>
      <h2>${esc(text.title)}</h2>
      <p class="sub">${esc(text.blurb || '')}</p>
      ${text.disclaimer ? `<div class="reader-note">${esc(text.disclaimer)}</div>` : ''}
      <div class="reader">${bodyHTML()}</div>
      <div class="reader-note">Tippe ein Wort an für die Übersetzung. Gemerkte Wörter
        tauchen später in den Übungen wieder auf.</div>
      ${sheetHTML()}`;
  }

  view.addEventListener('click', (e) => {
    const word = e.target.closest('w');
    if (word) {
      const surface = word.dataset.w;
      const gloss = glossFor(text, surface);
      open = { surface, gloss, sentenceIndex: Number(word.dataset.s) };
      return render();
    }

    const btn = e.target.closest('[data-act]');
    if (!btn) {
      if (open) { open = null; render(); }  // tap anywhere else dismisses the sheet
      return;
    }

    if (btn.dataset.act === 'exit') return onExit?.();
    if (btn.dataset.act === 'close') { open = null; return render(); }

    if (btn.dataset.act === 'mark') {
      const { gloss, sentenceIndex, surface } = open;
      toggleWord({
        surface,
        lemma: gloss.lemma,
        en: gloss.en,
        grammar: gloss.grammar,
        parts: gloss.parts,
        genus: gloss.genus,
        genusHint: gloss.genusHint,
        textId: text.id,
        sentenceIndex,
      });
      return render();
    }
  });

  render();
}

/** The sentence a saved word was met in — used by the context exercise. */
export function contextSentence(text, sentenceIndex) {
  return sentencesOf(text)[sentenceIndex] || null;
}
