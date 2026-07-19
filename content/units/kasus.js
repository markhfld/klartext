export default {
  id: 'kasus',
  title: 'Kasus',
  subtitle: 'Four cases, and how to tell which one a sentence wants',
  band: 'B1',

  lesson: `
    <p>German marks the <b>role</b> a noun plays in a sentence, and it marks it on the
    article rather than through word order. That is why word order can move around so
    freely: the endings already say who is doing what to whom.</p>

    <table>
      <tr><th>Kasus</th><th>Rolle</th><th>Frage</th><th>maskulin</th></tr>
      <tr><td>Nominativ</td><td>Subjekt</td><td>wer?</td><td><b>der</b> Arzt</td></tr>
      <tr><td>Akkusativ</td><td>direktes Objekt</td><td>wen?</td><td><b>den</b> Arzt</td></tr>
      <tr><td>Dativ</td><td>indirektes Objekt</td><td>wem?</td><td><b>dem</b> Arzt</td></tr>
      <tr><td>Genitiv</td><td>Zugehörigkeit</td><td>wessen?</td><td><b>des</b> Arztes</td></tr>
    </table>

    <div class="callout"><b>Only masculine changes in the accusative.</b> Feminine, neuter
    and plural look identical in nominative and accusative. So most of the "case problem"
    is really a masculine problem plus the dative.</div>

    <h3>Three things decide the case</h3>
    <ul>
      <li><b>The verb.</b> Most verbs take an accusative object, but a stubborn group takes
      dative: <de>helfen, danken, gefallen, gehören, passen, antworten</de>. These have to be
      learned as facts — <de>Ich helfe <b>dem</b> Patienten</de>, not <de>den</de>.</li>
      <li><b>The preposition.</b> Some always take accusative (<de>für, ohne, gegen, um,
      durch</de>), some always dative (<de>mit, nach, bei, seit, von, zu, aus</de>).</li>
      <li><b>Movement, with the Wechselpräpositionen</b> (<de>in, an, auf, unter, über, vor,
      hinter, neben, zwischen</de>): direction takes accusative, position takes dative.
      <de>Ich gehe <b>in die</b> Klinik</de> (wohin?) vs. <de>Ich arbeite <b>in der</b>
      Klinik</de> (wo?).</li>
    </ul>

    <h3>Dative plural always adds -n</h3>
    <p><de>die Kinder → mit den Kinder<b>n</b></de>, <de>die Ärzte → von den Ärzte<b>n</b></de>.
    A tiny rule that quietly appears in every second sentence.</p>`,

  items: [
    {
      type: 'gap',
      topic: 'Kasus', band: 'B1',
      prompt: 'Ich helfe ___ Patienten beim Aufstehen.',
      gloss: 'I help the patient get up.',
      options: [
        { text: 'dem', correct: true, explanation: '<de>helfen</de> gehört zu der kleinen Gruppe von Verben mit <b>Dativ</b>. Das muss man als Faktum lernen — eine Logik gibt es nicht.' },
        { text: 'den', correct: false, explanation: 'Akkusativ — der Normalfall bei Verben, aber <de>helfen</de> ist eine der Ausnahmen und verlangt Dativ.' },
        { text: 'der', correct: false, explanation: 'Nominativ. Der Patient ist hier nicht das Subjekt — das bin <de>ich</de>.' },
      ],
    },
    {
      type: 'gap',
      topic: 'Kasus', band: 'B1',
      prompt: 'Sie geht ___ die Klinik.',
      gloss: 'She is going into the clinic.',
      options: [
        { text: 'in', correct: true, explanation: 'Richtungsangabe (wohin?), deshalb Akkusativ: <de>in die Klinik</de>. Mit Dativ (<de>in der Klinik</de>) wäre es ein Ort, kein Ziel.' },
        { text: 'an', correct: false, explanation: '<de>an</de> hieße „an die Klinik heran" — man geht aber <b>hinein</b>.' },
        { text: 'bei', correct: false, explanation: '<de>bei</de> verlangt immer Dativ und beschreibt einen Ort, keine Bewegung.' },
      ],
    },
    {
      type: 'gap',
      topic: 'Kasus', band: 'B1',
      prompt: 'Er arbeitet seit drei Jahren in ___ Krankenhaus.',
      gloss: 'He has worked in the hospital for three years.',
      options: [
        { text: 'dem', correct: true, explanation: 'Ortsangabe (wo?) → Dativ. Umgangssprachlich verschmilzt es zu <de>im Krankenhaus</de>.' },
        { text: 'das', correct: false, explanation: 'Das wäre Akkusativ und damit eine Bewegung <b>ins</b> Krankenhaus hinein.' },
        { text: 'des', correct: false, explanation: 'Genitiv — der beantwortet <de>wessen?</de> und passt hier nicht.' },
      ],
    },
    {
      type: 'gap',
      topic: 'Kasus', band: 'B1',
      prompt: 'Wir sprechen mit ___ Kindern.',
      gloss: 'We are speaking with the children.',
      options: [
        { text: 'den', correct: true, explanation: '<de>mit</de> verlangt Dativ, und im Dativ Plural heißt der Artikel <de>den</de> — plus das <de>-n</de> am Nomen: <de>Kindern</de>.' },
        { text: 'die', correct: false, explanation: 'Das ist Nominativ oder Akkusativ Plural. <de>mit</de> lässt nur Dativ zu.' },
        { text: 'dem', correct: false, explanation: 'Dativ, aber Singular. Das Nomen steht im Plural (<de>Kindern</de>).' },
      ],
    },
    {
      type: 'choice',
      topic: 'Kasus', band: 'B2',
      prompt: 'Welcher Satz ist richtig?',
      options: [
        { text: 'Das Ergebnis der Untersuchung liegt vor.', correct: true, explanation: 'Genitiv: <de>der Untersuchung</de> = „of the examination". Feminin Genitiv ist <de>der</de>.' },
        { text: 'Das Ergebnis die Untersuchung liegt vor.', correct: false, explanation: 'Hier fehlt der Kasus ganz. Zugehörigkeit verlangt Genitiv (oder <de>von + Dativ</de>).' },
        { text: 'Das Ergebnis dem Untersuchung liegt vor.', correct: false, explanation: '<de>dem</de> ist Dativ maskulin/neutrum — <de>Untersuchung</de> ist feminin, und Zugehörigkeit braucht Genitiv.' },
      ],
    },
    {
      type: 'error',
      topic: 'Kasus', band: 'B2',
      prompt: 'Ein Wort ist falsch — tippe es an.',
      tokens: [
        { text: 'Der', explanation: 'Richtig: Nominativ maskulin, das Subjekt des Satzes.' },
        { text: 'Arzt', explanation: 'Das Subjekt ist korrekt.' },
        { text: 'dankt', explanation: 'Das Verb ist korrekt konjugiert.' },
        { text: 'die', explanation: '' },
        { text: 'Kollegen', explanation: 'Die Pluralform ist korrekt — im Dativ Plural bliebe sie ebenfalls <de>Kollegen</de>.' },
        { text: 'für', explanation: 'Richtig: <de>für</de> verlangt Akkusativ, und <de>die Hilfe</de> steht korrekt im Akkusativ.' },
        { text: 'die', explanation: 'Richtig: Akkusativ feminin nach <de>für</de> — feminin sieht im Nominativ und Akkusativ gleich aus.' },
        { text: 'Hilfe', explanation: 'Das Nomen ist korrekt.' },
      ],
      errorIndex: 3,
      explanation: 'Muss <de>den</de> heißen. <de>danken</de> verlangt <b>Dativ</b>, und der Artikel im Dativ Plural ist <de>den</de>: <de>Der Arzt dankt den Kollegen für die Hilfe.</de> Beachte, dass <de>die Hilfe</de> danach trotzdem im Akkusativ steht — <de>für</de> bestimmt seinen eigenen Kasus.',
    },
    {
      type: 'build',
      topic: 'Kasus', band: 'B2',
      prompt: 'Bau den Satz: "The doctor gives the patient the result."',
      words: ['Der', 'Arzt', 'gibt', 'dem', 'Patienten', 'das', 'Ergebnis', 'den'],
      answer: ['Der', 'Arzt', 'gibt', 'dem', 'Patienten', 'das', 'Ergebnis'],
      explanation: 'Klassisches Dreiecksmuster: <de>geben</de> nimmt eine Person im <b>Dativ</b> (<de>dem Patienten</de>) und eine Sache im <b>Akkusativ</b> (<de>das Ergebnis</de>). Die Person kommt zuerst.',
      wrongExplanation: 'Richtig: <de>Der Arzt gibt dem Patienten das Ergebnis.</de> — Empfänger im Dativ, Sache im Akkusativ, Empfänger zuerst.',
    },
    {
      type: 'match',
      topic: 'Kasus', band: 'B2',
      prompt: 'Welcher Kasus folgt auf welche Präposition?',
      pairs: [
        { a: 'für, ohne, gegen', b: 'immer Akkusativ' },
        { a: 'mit, bei, seit', b: 'immer Dativ' },
        { a: 'wegen, trotz', b: 'Genitiv' },
        { a: 'in, auf, unter', b: 'Akkusativ oder Dativ' },
      ],
      explanation: 'Die ersten drei Gruppen sind fest und müssen auswendig gelernt werden. Nur die vierte Gruppe — die Wechselpräpositionen — entscheidet nach Bedeutung: Bewegung nimmt Akkusativ, Ort nimmt Dativ.',
      wrongExplanation: '<de>für/ohne/gegen</de> → Akkusativ. <de>mit/bei/seit</de> → Dativ. <de>wegen/trotz</de> → Genitiv. <de>in/auf/unter</de> → wechselt: Bewegung Akkusativ, Ort Dativ.',
    },
  ],
};
