// The exercise engine: lesson -> items -> per-answer explanation -> summary.
//
// Two rules govern everything here:
//   1. No keyboard. Every interaction is a tap.
//   2. Every answer gets an explanation, including correct ones — otherwise a
//      lucky guess is indistinguishable from knowledge, to her and to us.
//
// All content is authored in-repo and static; there is no user-supplied text
// anywhere in v1, so lesson/prompt strings are injected as HTML on purpose to
// allow <de>, <gl> and small tables.

import { recordAnswer, finishUnit, recordWordAnswer } from './store.js';
import { topicLevel } from './level.js';

/* ---------------- helpers ---------------- */

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]
));

// Fisher–Yates. Options are shuffled once per session so the correct answer
// isn't always in the position the author happened to write it.
function shuffled(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Renders a prompt, turning ___ into a visible blank. A ruled gap reads as
// "something belongs here"; a literal "?" reads as a typo, especially when the
// blank is a suffix (neu___).
const withBlank = (text) => esc(text).replace(/_{2,}/g, '<b class="blank">&nbsp;</b>');

/* ---------------- session ---------------- */

/**
 * Mount a unit into `root`. `items` is the unit's own items plus any saved-word
 * items woven in by vocab.js — the engine treats both identically, which is
 * what keeps vocabulary practice from feeling like a separate deck.
 */
export function mountUnit(root, unit, items, { onExit } = {}) {
  // Own container per mount: the click handler below is attached to `view`, so
  // a fresh element guarantees listeners don't accumulate across mounts.
  root.innerHTML = '';
  const view = document.createElement('div');
  root.appendChild(view);

  const session = {
    items: items.map((it) => ({
      ...it,
      options: it.options ? shuffled(it.options) : undefined,
      bank: it.words ? shuffled(it.words) : undefined,
    })),
    i: 0,
    results: [],
    answered: false,
    picked: null,     // index, or array for build/match
    built: [],
  };

  function record(item, ok) {
    const before = topicLevel(item.topic);
    recordAnswer(item.topic, item.band || unit.band, ok);
    if (item.lemma) recordWordAnswer(item.lemma, ok);
    const after = topicLevel(item.topic);
    session.results.push({ ok, topic: item.topic });
    return { before, after };
  }

  /* ----- views ----- */

  function lessonView() {
    return `
      <button class="btn-quiet btn" data-act="exit" style="margin-bottom:16px">← Übersicht</button>
      <span class="band" style="margin-left:8px">${esc(unit.band)}</span>
      <h2>${esc(unit.title)}</h2>
      <p class="sub">${esc(unit.subtitle || '')}</p>
      <div class="card lesson">${unit.lesson}</div>
      <button class="btn btn-wide" data-act="start">Los geht's — ${session.items.length} Aufgaben</button>
    `;
  }

  function dots() {
    return `<div class="progress-dots">${session.items.map((_, n) => {
      const cls = n < session.i ? 'done' : n === session.i ? 'now' : '';
      return `<i class="${cls}"></i>`;
    }).join('')}</div>`;
  }

  function itemView() {
    const item = session.items[session.i];
    const body = {
      choice: choiceView,
      gap: choiceView,
      build: buildView,
      error: errorView,
      match: matchView,
    }[item.type];
    return `
      ${dots()}
      <p class="prompt">${item.type === 'gap' ? withBlank(item.prompt) : esc(item.prompt)}</p>
      ${item.gloss ? `<p class="prompt-gloss">${esc(item.gloss)}</p>` : ''}
      ${body(item)}
      ${session.answered ? feedbackView(item) : ''}
    `;
  }

  function choiceView(item) {
    return `<div class="options">${item.options.map((o, n) => {
      let cls = '';
      let mark = '';
      if (session.answered) {
        if (o.correct) { cls = 'is-correct'; mark = '✓'; }
        else if (n === session.picked) { cls = 'is-chosen-wrong'; mark = '·'; }
        else cls = 'is-dimmed';
      }
      return `<button class="opt ${cls}" data-act="pick" data-n="${n}"
        ${session.answered ? 'disabled' : ''}>
        <span class="opt-mark">${mark}</span><span>${esc(o.text)}</span>
      </button>`;
    }).join('')}</div>`;
  }

  function buildView(item) {
    const placed = session.built;
    return `
      <div class="build-line">${placed.map((w, n) =>
        `<button class="chip" data-act="unbuild" data-n="${n}"
          ${session.answered ? 'disabled' : ''}>${esc(w)}</button>`).join('')}</div>
      <div class="bank">${session.bank_(item).map((w, n) =>
        `<button class="chip ${placed.includes(w) && countIn(placed, w) >= countIn(item.bank, w) ? 'used' : ''}"
          data-act="build" data-w="${esc(w)}" ${session.answered ? 'disabled' : ''}>${esc(w)}</button>`).join('')}</div>
      ${!session.answered ? `<button class="btn btn-wide" data-act="check"
        ${placed.length !== item.answer.length ? 'disabled' : ''}>Prüfen</button>` : ''}
    `;
  }

  // Bank chips are consumed by position, so a repeated word ("die … die") still
  // offers two chips rather than greying out after the first use.
  session.bank_ = (item) => item.bank;
  const countIn = (arr, w) => arr.filter((x) => x === w).length;

  function errorView(item) {
    return `<div class="sentence-tap">${item.tokens.map((t, n) => {
      let cls = '';
      if (session.answered) {
        if (n === item.errorIndex) cls = 'is-correct';
        else if (n === session.picked) cls = 'is-chosen-wrong';
      }
      return `<button class="${cls}" data-act="pickerr" data-n="${n}"
        ${session.answered ? 'disabled' : ''}>${esc(t.text)}</button>`;
    }).join(' ')}</div>`;
  }

  function matchView(item) {
    const done = session.built; // [{a, b, ok}]
    const takenA = done.map((d) => d.a);
    const takenB = done.map((d) => d.b);
    const pendingA = session.picked;
    return `
      <div class="options">${item.pairs.map((p, n) => `
        <button class="opt ${takenA.includes(n) ? 'is-dimmed' : ''} ${pendingA === n ? 'is-correct' : ''}"
          data-act="matcha" data-n="${n}" ${takenA.includes(n) ? 'disabled' : ''}>
          <span class="opt-mark"></span><span>${esc(p.a)}</span></button>`).join('')}
      </div>
      <p class="sub">dazu passt:</p>
      <div class="options">${shuffledOnce(item).map(({ p, n }) => `
        <button class="opt ${takenB.includes(n) ? 'is-dimmed' : ''}"
          data-act="matchb" data-n="${n}" ${takenB.includes(n) || pendingA === null ? 'disabled' : ''}>
          <span class="opt-mark"></span><span>${esc(p.b)}</span></button>`).join('')}
      </div>`;
  }

  // Right-hand column order is fixed once per item so it doesn't jump around
  // between renders as pairs are matched.
  const shuffleCache = new Map();
  function shuffledOnce(item) {
    if (!shuffleCache.has(item)) {
      shuffleCache.set(item, shuffled(item.pairs.map((p, n) => ({ p, n }))));
    }
    return shuffleCache.get(item);
  }

  function feedbackView(item) {
    const last = session.results[session.results.length - 1];
    const ok = last.ok;

    // The explanation for what she actually chose comes first — that is the one
    // answering "why was I wrong?". The correct form follows underneath.
    let primary;
    let also = null;

    if (item.type === 'error') {
      // Tapping a word that isn't the error deserves "that one is fine, because…"
      const tapped = session.picked != null ? item.tokens[session.picked] : null;
      primary = ok
        ? (item.explanation || 'Genau die Stelle.')
        : (tapped?.explanation || item.wrongExplanation
           || `<de>${esc(tapped ? tapped.text : '')}</de> ist hier korrekt.`);
      if (!ok) also = { text: item.tokens[item.errorIndex].text, explanation: item.explanation };
    } else {
      const chosen = item.options && session.picked != null ? item.options[session.picked] : null;
      primary = ok
        ? (chosen?.explanation || item.explanation || 'Richtig.')
        : (chosen?.explanation || item.wrongExplanation || item.explanation || '');
      const correct = item.options?.find((o) => o.correct);
      if (!ok && correct?.explanation && correct.explanation !== primary) {
        also = { text: correct.text, explanation: correct.explanation };
      }
    }

    const lvl = session.lastLevel;
    const trend = lvl && lvl.after.confident
      ? `<div class="also trend">
           ${esc(item.topicName || item.topic)}: <b>${lvl.after.label}</b>
           ${lvl.before.confident && lvl.after.value > lvl.before.value ? ' ▲' : ''}
           ${lvl.before.confident && lvl.after.value < lvl.before.value ? ' ▼' : ''}
         </div>`
      : '';

    return `
      <div class="feedback ${ok ? 'good' : 'near'}">
        <b>${ok ? 'Genau.' : 'Nicht ganz —'}</b>
        ${primary}
        ${also ? `<div class="also"><b>${esc(also.text)}</b> ${also.explanation}</div>` : ''}
        ${trend}
      </div>
      <button class="btn btn-wide" data-act="next">
        ${session.i + 1 < session.items.length ? 'Weiter' : 'Fertig'}
      </button>`;
  }

  function summaryView() {
    const ok = session.results.filter((r) => r.ok).length;
    const total = session.results.length;
    const topics = [...new Set(session.results.map((r) => r.topic))].map(topicLevel);
    return `
      <h2>${esc(unit.title)}</h2>
      <p class="sub">${ok} von ${total} richtig</p>
      <div class="card">
        <h3 style="margin-top:0">Dein Stand danach</h3>
        ${topics.map((t) => `
          <div class="level-row">
            <div class="row"><b>${esc(t.topic)}</b>
              <span>${t.confident ? t.label : 'noch nicht genug Daten'}</span></div>
            <div class="meter ${t.confident ? '' : 'thin'}">
              <i style="width:${Math.round((t.confident ? t.progress : 0) * 100)}%"></i></div>
          </div>`).join('')}
      </div>
      <button class="btn btn-wide" data-act="exit">Zurück zur Übersicht</button>`;
  }

  /* ----- render + events ----- */

  let phase = 'lesson';

  function render() {
    view.innerHTML = phase === 'lesson' ? lessonView()
      : phase === 'items' ? itemView()
      : summaryView();
    window.scrollTo(0, 0);
  }

  function answer(item, ok) {
    session.lastLevel = record(item, ok);
    session.answered = true;
    render();
  }

  view.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-act]');
    if (!btn) return;
    const act = btn.dataset.act;
    const item = session.items[session.i];

    if (act === 'exit') return onExit?.();

    if (act === 'start') {
      phase = 'items';
      return render();
    }

    if (act === 'next') {
      session.i += 1;
      session.answered = false;
      session.picked = null;
      session.built = [];
      if (session.i >= session.items.length) {
        phase = 'summary';
        finishUnit(unit.id, session.results.filter((r) => r.ok).length, session.results.length);
      }
      return render();
    }

    if (session.answered) return;

    if (act === 'pick') {
      session.picked = Number(btn.dataset.n);
      return answer(item, !!item.options[session.picked].correct);
    }

    if (act === 'pickerr') {
      session.picked = Number(btn.dataset.n);
      return answer(item, session.picked === item.errorIndex);
    }

    if (act === 'build') {
      session.built.push(btn.dataset.w);
      return render();
    }

    if (act === 'unbuild') {
      session.built.splice(Number(btn.dataset.n), 1);
      return render();
    }

    if (act === 'check') {
      return answer(item, session.built.join(' ') === item.answer.join(' '));
    }

    if (act === 'matcha') {
      session.picked = Number(btn.dataset.n);
      return render();
    }

    if (act === 'matchb') {
      const a = session.picked;
      const b = Number(btn.dataset.n);
      session.built.push({ a, b, ok: a === b });
      session.picked = null;
      if (session.built.length === item.pairs.length) {
        return answer(item, session.built.every((d) => d.ok));
      }
      return render();
    }
  });

  render();
}
