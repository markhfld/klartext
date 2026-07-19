// App shell: four tabs, a hand-rolled router, no framework.
// Views render template strings into #app, matching the house style.

import { UNITS, TEXTS, UNIT_BY_ID, TEXT_BY_ID, PLACEMENT } from './content.js';
import { mountUnit } from './grammar.js';
import { mountText } from './reading.js';
import { vocabItems, weave } from './vocab.js';
import {
  allWords, unitProgress, placement, savePlacement, resetAll, unsaveWord,
} from './store.js';
import { allTopicLevels, overall, vocabStats, recommendedBand } from './level.js';

const app = document.getElementById('app');
const tabbar = document.getElementById('tabbar');
const chip = document.getElementById('level-chip');

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]
));

let tab = 'learn';

/* ---------------- tabs ---------------- */

function show(next) {
  tab = next;
  for (const b of tabbar.querySelectorAll('button')) {
    if (b.dataset.tab === tab) b.setAttribute('aria-current', 'page');
    else b.removeAttribute('aria-current');
  }
  render();
}

tabbar.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-tab]');
  if (b) show(b.dataset.tab);
});

chip.addEventListener('click', () => show('level'));

function refreshChip() {
  const o = overall();
  chip.textContent = o.confident ? o.label : 'Einstufung';
}

/* ---------------- learn ---------------- */

function learnView() {
  const done = placement();
  const rec = recommendedBand();

  const placementCard = done ? '' : `
    <button class="card card-tap" data-open-placement style="border-color:var(--accent)">
      <div class="row"><b>Einstufung starten</b><span class="band">20 Fragen</span></div>
      <p class="sub" style="margin:6px 0 0">Damit die App weiß, wo du stehst — und dir
      nicht Material zeigt, das du längst kannst.</p>
    </button>`;

  return `
    <h2>Lernen</h2>
    <p class="sub">Erst die Erklärung lesen, dann die Übungen. Jede Antwort wird erklärt.</p>
    ${placementCard}
    ${rec ? `<p class="sub">Empfohlen für dich gerade: <b>${esc(rec)}</b></p>` : ''}
    ${UNITS.map((u) => {
      const p = unitProgress(u.id);
      return `
        <button class="card card-tap" data-open-unit="${esc(u.id)}">
          <div class="row"><b>${esc(u.title)}</b><span class="band">${esc(u.band)}</span></div>
          <p class="sub" style="margin:6px 0 0">${esc(u.subtitle || '')}</p>
          ${p ? `<p class="sub" style="margin:6px 0 0">✓ zuletzt ${p.correct}/${p.total}</p>` : ''}
        </button>`;
    }).join('')}`;
}

function openUnit(unit, isPlacement) {
  // Saved words ride along inside the unit's own set. Placement stays clean so
  // the diagnostic measures grammar, not her personal word list.
  const extra = isPlacement ? [] : vocabItems();
  mountUnit(app, unit, weave(unit.items, extra), {
    onExit: () => {
      if (isPlacement) {
        savePlacement(Object.fromEntries(
          allTopicLevels().map((t) => [t.topic, t.value])
        ));
      }
      refreshChip();
      show('learn');
    },
  });
}

/* ---------------- read ---------------- */

function readView() {
  return `
    <h2>Lesen</h2>
    <p class="sub">Tippe jedes Wort an für die Übersetzung. Was du dir merkst,
    kommt später in den Übungen wieder.</p>
    ${TEXTS.map((t) => `
      <button class="card card-tap" data-open-text="${esc(t.id)}">
        <div class="row"><b>${esc(t.title)}</b><span class="band">${esc(t.band)}</span></div>
        <p class="sub" style="margin:6px 0 0">${esc(t.blurb || '')}</p>
      </button>`).join('')}`;
}

/* ---------------- words ---------------- */

const STATUS_CLASS = { 'im Blick': 'im-blick', sicher: 'sicher' };

function wordsView() {
  const words = allWords().sort((a, b) => b.savedAt - a.savedAt);
  if (!words.length) {
    return `
      <h2>Wörter</h2>
      <div class="empty">
        <p>Noch nichts gemerkt.</p>
        <p>Tippe beim Lesen ein Wort an und merke es dir —<br>es taucht dann von
        selbst in den Übungen auf.</p>
      </div>`;
  }
  const s = vocabStats();
  return `
    <h2>Wörter</h2>
    <p class="sub">${s.total} gemerkt · ${s.sicher} sitzen sicher</p>
    <div class="card">
      ${words.map((w) => `
        <div class="word-row">
          <div>
            <div class="de">${esc(w.lemma)}</div>
            <div class="en">${esc(w.en)}</div>
          </div>
          <span class="status ${STATUS_CLASS[w.status] || ''}">${esc(w.status)}</span>
          <button class="sheet-close" data-drop="${esc(w.lemma)}"
            aria-label="Entfernen">✕</button>
        </div>`).join('')}
    </div>`;
}

/* ---------------- level ---------------- */

function levelView() {
  const o = overall();
  const topics = allTopicLevels();
  const s = vocabStats();

  return `
    <h2>Niveau</h2>
    <p class="sub">Dein <b>Erkennungsniveau</b> — was du erkennst, wenn du es siehst.
    Das liegt bei fast allen deutlich über dem, was man frei sprechen kann. Zwei
    verschiedene Fähigkeiten.</p>

    <div class="card">
      <div class="level-row">
        <div class="row"><b>Gesamt</b><span>${
          o.confident ? esc(o.label) : 'noch nicht genug Daten'}</span></div>
        <div class="meter ${o.confident ? '' : 'thin'}">
          <i style="width:${Math.round((o.progress || 0) * 100)}%"></i></div>
      </div>
      <p class="sub" style="margin:0">${o.confident
        ? `aus ${o.attempts} Antworten über ${o.topics} Themen`
        : `noch ${12 - (o.attempts || 0)} Aufgaben bis zur ersten Einschätzung`}</p>
    </div>

    <h3>Nach Thema</h3>
    ${topics.length ? `<div class="card">${topics.map((t) => `
      <div class="level-row">
        <div class="row"><b>${esc(t.topic)}</b><span>${
          t.confident ? esc(t.label) : `noch ${Math.max(0, 6 - t.attempts)} Aufgaben`}</span></div>
        <div class="meter ${t.confident ? '' : 'thin'}">
          <i style="width:${Math.round((t.confident ? t.progress : 0) * 100)}%"></i></div>
      </div>`).join('')}</div>`
      : '<div class="empty">Mach eine Übung — dann steht hier etwas.</div>'}

    <h3>Wortschatz</h3>
    <div class="card">
      <p class="sub" style="margin:0 0 8px">${s.total} gemerkte Wörter ·
        ${s.sicher} sicher · ${s.imBlick} im Blick · ${s.neu} neu</p>
      <div class="meter"><i style="width:${Math.round(s.ratio * 100)}%"></i></div>
    </div>

    <h3>Zurücksetzen</h3>
    <div class="card">
      <p class="sub" style="margin:0 0 12px">Löscht Fortschritt, Niveau und gemerkte
      Wörter auf diesem Gerät. Kann nicht rückgängig gemacht werden.</p>
      <button class="btn btn-quiet btn-wide" data-reset>Alles zurücksetzen</button>
    </div>`;
}

/* ---------------- router ---------------- */

function render() {
  app.innerHTML = {
    learn: learnView, read: readView, words: wordsView, level: levelView,
  }[tab]();
  refreshChip();
  window.scrollTo(0, 0);
}

app.addEventListener('click', (e) => {
  const unit = e.target.closest('[data-open-unit]');
  if (unit) return openUnit(UNIT_BY_ID[unit.dataset.openUnit], false);

  if (e.target.closest('[data-open-placement]')) return openUnit(PLACEMENT, true);

  const text = e.target.closest('[data-open-text]');
  if (text) {
    return mountText(app, TEXT_BY_ID[text.dataset.openText], { onExit: () => show('read') });
  }

  const drop = e.target.closest('[data-drop]');
  if (drop) {
    unsaveWord(drop.dataset.drop);
    return render();
  }

  if (e.target.closest('[data-reset]')) {
    if (confirm('Wirklich alles zurücksetzen?')) {
      resetAll();
      render();
    }
  }
});

/* ---------------- boot ---------------- */

render();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {
      // Offline caching is a bonus; the app runs fine without it.
    });
  });
}
