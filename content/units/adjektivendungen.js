export default {
  id: 'adjektivendungen',
  title: 'Adjektivendungen',
  subtitle: 'The one rule that makes the table unnecessary',
  band: 'B1',

  lesson: `
    <p>Adjective endings look like three tables to memorise. They aren't. There is one
    principle, and everything else follows from it.</p>

    <div class="callout"><b>The marker has to appear exactly once.</b> German needs to
    signal gender and case somewhere in the noun phrase. If the article already does it,
    the adjective relaxes. If the article can't, the adjective has to step up.</div>

    <h3>What "the marker" means</h3>
    <p>These are the signals German wants to see: <de>-r</de> masculine, <de>-e</de>
    feminine, <de>-s</de> neuter, <de>-e</de> plural — plus the case endings
    <de>-n</de> and <de>-m</de>.</p>
    <p>Look at <de>der</de>, <de>die</de>, <de>das</de>, <de>dem</de>: each one carries
    its marker openly. So after them, the adjective has nothing left to do and takes the
    lazy ending — <de>-e</de>, or <de>-en</de> once you're away from the nominative
    singular.</p>

    <table>
      <tr><th></th><th>der-words</th><th>ein-words</th><th>nothing</th></tr>
      <tr><th>masc. nom.</th><td>der gut<b>e</b> Arzt</td><td>ein gut<b>er</b> Arzt</td><td>gut<b>er</b> Arzt</td></tr>
      <tr><th>neut. nom.</th><td>das gut<b>e</b> Ergebnis</td><td>ein gut<b>es</b> Ergebnis</td><td>gut<b>es</b> Ergebnis</td></tr>
      <tr><th>fem. nom.</th><td>die gut<b>e</b> Ärztin</td><td>eine gut<b>e</b> Ärztin</td><td>gut<b>e</b> Ärztin</td></tr>
      <tr><th>elsewhere</th><td colspan="2">almost always <b>-en</b></td><td>takes the der-ending</td></tr>
    </table>

    <h3>Why the ein-column differs in exactly two places</h3>
    <p>Compare <de>ein</de> with <de>der</de>. In masculine nominative, <de>ein</de> has
    no ending at all — no <de>-r</de> anywhere — so the adjective supplies it:
    <de>ein guter Arzt</de>. Same for neuter: <de>ein</de> can't show the <de>-s</de>, so
    you get <de>ein gutes Ergebnis</de>. Everywhere else <de>ein-</de> words do carry the
    marker (<de>einen, einem, einer</de>) and the adjective goes back to <de>-en</de>.</p>
    <p>That's the whole "difference" — two boxes, one reason.</p>

    <h3>With no article at all</h3>
    <p>Nobody is carrying the marker, so the adjective takes over completely and uses the
    <de>der</de>-endings: <de>frischer Kaffee</de>, <de>kaltes Wasser</de>,
    <de>bei akuter Entzündung</de> <gl>(in the case of acute inflammation)</gl>. This is
    everywhere in written and technical German, which is why it's worth being solid on.</p>

    <div class="callout">Rule of thumb that gets you most of the way: <b>if it isn't
    nominative singular, the ending is <de>-en</de></b> — unless there's no article,
    in which case the adjective does the article's job.</div>`,

  items: [
    {
      type: 'gap',
      topic: 'Adjektivendungen',
      band: 'B1',
      prompt: 'Der neu___ Kollege beginnt am Montag.',
      gloss: 'The new colleague starts on Monday.',
      options: [
        { text: '-e', correct: true,
          explanation: '<de>Der</de> zeigt den Marker schon (<de>-r</de>, maskulin Nominativ). Das Adjektiv nimmt also die schwache Endung <de>-e</de>.' },
        { text: '-er', correct: false,
          explanation: 'Doppelt gemoppelt: <de>der</de> trägt das <de>-r</de> bereits. Der Marker darf nur einmal auftauchen.' },
        { text: '-en', correct: false,
          explanation: '<de>-en</de> kommt fast überall — aber nicht im Nominativ Singular. Hier ist <de>der Kollege</de> Subjekt.' },
      ],
    },
    {
      type: 'gap',
      topic: 'Adjektivendungen',
      band: 'B1',
      prompt: 'Das ist ein gut___ Ergebnis.',
      gloss: 'That is a good result.',
      options: [
        { text: '-es', correct: true,
          explanation: '<de>ein</de> kann das neutrale <de>-s</de> nicht zeigen — es hat gar keine Endung. Also übernimmt das Adjektiv: <de>ein gutes Ergebnis</de>.' },
        { text: '-e', correct: false,
          explanation: 'Das wäre richtig nach <de>das</de> (<de>das gute Ergebnis</de>). Nach <de>ein</de> fehlt aber noch der Marker.' },
        { text: '-en', correct: false,
          explanation: 'Nominativ Singular — hier greift die <de>-en</de>-Faustregel gerade nicht.' },
      ],
    },
    {
      type: 'gap',
      topic: 'Adjektivendungen',
      band: 'B1',
      prompt: 'Ich habe mit dem neu___ Kollegen gesprochen.',
      gloss: 'I spoke with the new colleague.',
      options: [
        { text: '-en', correct: true,
          explanation: 'Dativ — also raus aus dem Nominativ Singular, und damit <de>-en</de>. <de>dem</de> trägt den Marker ohnehin.' },
        { text: '-e', correct: false,
          explanation: '<de>-e</de> gilt nur im Nominativ Singular (und Akkusativ bei feminin/neutral). Hier steht Dativ nach <de>mit</de>.' },
        { text: '-em', correct: false,
          explanation: 'Das <de>-m</de> steckt schon in <de>dem</de>. Das Adjektiv muss es nicht wiederholen.' },
      ],
    },
    {
      type: 'gap',
      topic: 'Adjektivendungen',
      band: 'B2',
      prompt: 'Bei akut___ Entzündung wird das Medikament abgesetzt.',
      gloss: 'In the case of acute inflammation, the medication is discontinued.',
      options: [
        { text: '-er', correct: true,
          explanation: 'Kein Artikel — also macht das Adjektiv die Arbeit des Artikels und nimmt die <de>der</de>-Endung. <de>bei</de> verlangt Dativ, feminin Dativ wäre <de>der</de>, also <de>akuter</de>.' },
        { text: '-e', correct: false,
          explanation: 'Das wäre Nominativ. Nach <de>bei</de> steht immer Dativ.' },
        { text: '-en', correct: false,
          explanation: 'Die <de>-en</de>-Faustregel gilt nur, wenn ein Artikel den Marker trägt. Hier gibt es keinen.' },
      ],
    },
    {
      type: 'choice',
      topic: 'Adjektivendungen',
      band: 'B1',
      prompt: 'Welcher Satz ist richtig?',
      options: [
        { text: 'Ich suche einen guten Arzt.', correct: true,
          explanation: 'Akkusativ maskulin: <de>einen</de> trägt den Marker <de>-n</de>, also nimmt das Adjektiv <de>-en</de>.' },
        { text: 'Ich suche einen guter Arzt.', correct: false,
          explanation: '<de>-er</de> braucht man nur, wenn der Artikel den Marker nicht zeigt. <de>einen</de> zeigt ihn.' },
        { text: 'Ich suche ein guten Arzt.', correct: false,
          explanation: 'Hier fehlt der Akkusativ am Artikel: es muss <de>einen</de> heißen.' },
      ],
    },
    {
      type: 'error',
      topic: 'Adjektivendungen',
      band: 'B2',
      prompt: 'Ein Wort ist falsch — tippe es an.',
      tokens: [
        { text: 'Die', explanation: 'Richtig: Plural Nominativ.' },
        { text: 'jungen', explanation: 'Richtig: nach <de>die</de> im Plural immer <de>-en</de>.' },
        { text: 'Ärztinnen', explanation: 'Das Nomen ist korrekt.' },
        { text: 'arbeiten', explanation: 'Das Verb passt zum Plural.' },
        { text: 'unter', explanation: 'Die Präposition ist richtig gewählt — sie verlangt hier Dativ.' },
        { text: 'hohen', explanation: '' },
        { text: 'Druck', explanation: 'Das Nomen ist korrekt.' },
      ],
      errorIndex: 5,
      explanation: 'Muss <de>hohem</de> heißen. <de>unter</de> verlangt hier Dativ, <de>Druck</de> ist maskulin, und es steht kein Artikel da — also nimmt das Adjektiv die <de>dem</de>-Endung: <de>unter hohem Druck</de>.',
    },
    {
      type: 'build',
      topic: 'Adjektivendungen',
      band: 'B2',
      prompt: 'Bau den Satz: "We are looking for an experienced colleague."',
      words: ['Wir', 'suchen', 'eine', 'erfahrene', 'Kollegin', 'erfahrenen'],
      answer: ['Wir', 'suchen', 'eine', 'erfahrene', 'Kollegin'],
      explanation: 'Akkusativ feminin: <de>eine</de> trägt schon das <de>-e</de>, also bleibt das Adjektiv bei <de>-e</de>. Feminin sieht im Nominativ und Akkusativ gleich aus.',
      wrongExplanation: 'Richtig ist <de>Wir suchen eine erfahrene Kollegin.</de> — Akkusativ feminin sieht aus wie der Nominativ, und <de>eine</de> trägt den Marker bereits.',
    },
    {
      type: 'gap',
      topic: 'Adjektivendungen',
      band: 'B2',
      prompt: 'Trotz stark___ Schmerzen kam sie zur Arbeit.',
      gloss: 'Despite severe pain she came to work.',
      options: [
        { text: '-er', correct: true,
          explanation: 'Kein Artikel, Plural Genitiv nach <de>trotz</de>. Ohne Artikel nimmt das Adjektiv die <de>der</de>-Endung — Genitiv Plural ist <de>der</de>, also <de>starker</de>.' },
        { text: '-en', correct: false,
          explanation: 'Verlockend, aber <de>-en</de> setzt einen Artikel voraus, der den Marker trägt. Hier steht keiner.' },
        { text: '-e', correct: false,
          explanation: 'Das wäre Nominativ oder Akkusativ Plural. <de>trotz</de> verlangt Genitiv.' },
      ],
    },
  ],
};
