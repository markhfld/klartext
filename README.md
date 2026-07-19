# Klartext

A German grammar and reading trainer. Static, offline-first, no accounts, no backend,
no tracking. Everything you do stays in your own browser.

## What it does

**Lernen** — each unit is a short lesson in English about one German structure, followed by
click-based exercises. Every answer, right or wrong, comes with an explanation of *why*.
Nothing requires a keyboard.

**Lesen** — German texts where you can tap any word for an English translation, its base
form, and its grammar. Compounds are broken into their parts. Tap the star to mark a word
you didn't know.

**Wörter** — the words you marked while reading. They come back inside later exercises until
you know them; there is no deck to grind.

**Niveau** — your recognition level, shown per grammar topic rather than as one number, so
you can see what to work on next.

## What's in it

- **8 grammar units** spanning A2 to C2 — Kasus, Adjektivendungen, Konnektoren & Wortstellung,
  Passiv und Passiversatz, Konjunktiv II, Konjunktiv I, Partizipialattribute & Nominalstil,
  Modalpartikeln. 64 exercises, every option with its own explanation.
- **A 20-question placement check** spread across those bands, so the app can point you at
  the right material instead of starting from scratch.
- **4 reading texts** — journalism, an official letter, popular science, and a clinical
  admission note — fully glossed, plus a shared table of high-frequency words that covers
  every text.

## Running it locally

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>. It must be served over `http://` — ES modules do not
load from `file://`.

## Adding content

Content is plain data, one file per item, and needs no engine changes:

- **A grammar unit** — add `content/units/<id>.js` and register it in `js/content.js`.
- **A reading text** — add `content/texts/<id>.js` and register it in `js/content.js`.

See the existing files for the shape. Reading texts are pre-tokenised and carry their own
gloss map, which is what keeps the reader fast and fully offline.

## Notes

- No build step and no dependencies — plain ES modules, deployed as static files.
- Medical texts are synthetic teaching material written for language practice. They are not
  real records and the app is not a clinical reference.
