export default {
  id: 'nominalstil',
  title: 'Partizipialattribute & Nominalstil',
  subtitle: 'The two habits that make formal German look impenetrable',
  band: 'C1',

  lesson: `
    <p>At some point German texts stop being hard because of vocabulary and start being hard
    because of <b>structure</b>. Two habits are responsible for almost all of it. Neither is
    difficult once you can see it — but nobody teaches them until late.</p>

    <h3>1 · Partizipialattribute — a relative clause squeezed in front of the noun</h3>
    <p>English puts descriptions after the noun ("the finding recorded on admission").
    German can fold the whole thing in <b>before</b> it:</p>
    <p><de>der <b>bei Aufnahme erhobene</b> Befund</de> <gl>= the finding recorded on
    admission</gl></p>
    <p>The reading trick: find the article, then jump straight to the noun at the end, then
    read the middle as a relative clause.</p>
    <table>
      <tr><th>kompakt</th><th>aufgelöst</th></tr>
      <tr><td>die <b>gestern durchgeführte</b> Untersuchung</td><td>die Untersuchung, die gestern durchgeführt wurde</td></tr>
      <tr><td>der <b>seit Tagen bestehende</b> Schmerz</td><td>der Schmerz, der seit Tagen besteht</td></tr>
    </table>
    <div class="callout"><b>Partizip I (-end)</b> is active and ongoing — <de>der bestehende
    Schmerz</de> = the pain that exists. <b>Partizip II</b> is passive and completed —
    <de>der erhobene Befund</de> = the finding that was recorded. That one distinction
    unlocks most of these.</div>

    <h3>2 · Nominalstil — verbs turned into nouns</h3>
    <p>Formal German prefers nouns where speech uses verbs:</p>
    <table>
      <tr><th>Verbalstil (gesprochen)</th><th>Nominalstil (geschrieben)</th></tr>
      <tr><td>Nachdem die Befunde vorliegen …</td><td><b>Nach Vorliegen</b> der Befunde …</td></tr>
      <tr><td>Weil das Wetter schlecht war …</td><td><b>Wegen</b> des schlechten <b>Wetters</b> …</td></tr>
      <tr><td>Man muss die Dosis anpassen.</td><td>Eine <b>Anpassung</b> der Dosis ist erforderlich.</td></tr>
    </table>
    <p>Nominalisations come with predictable endings — <de>-ung, -heit, -keit, -nis,
    -tion</de> — and they pull the following noun into the <b>genitive</b>. That is why
    formal texts are full of genitives.</p>

    <h3>Funktionsverbgefüge</h3>
    <p>A related habit: a weak verb plus a noun carries meaning the verb alone would.
    <de>zur Anwendung kommen</de> (= angewendet werden), <de>in Betracht ziehen</de>
    (= erwägen), <de>Einverständnis erteilen</de> (= zustimmen), <de>zum Abschluss
    bringen</de> (= abschließen). Learn them as blocks; the individual words won't add up.</p>`,

  items: [
    {
      type: 'choice',
      topic: 'Partizipialattribute', band: 'C1',
      prompt: 'Was bedeutet: „die bei der Aufnahme erhobenen Befunde"?',
      options: [
        { text: 'die Befunde, die bei der Aufnahme erhoben wurden', correct: true, explanation: 'Partizip II <de>erhoben</de> ist passiv und abgeschlossen. Aufgelöst wird es zu einem Relativsatz im Passiv.' },
        { text: 'die Befunde, die bei der Aufnahme erheben', correct: false, explanation: 'Das wäre aktiv — dafür bräuchte man Partizip I (<de>erhebende</de>). Befunde erheben sich nicht selbst.' },
        { text: 'die Befunde, die bei der Aufnahme erhoben werden sollen', correct: false, explanation: 'Eine Absicht steckt nicht darin. Partizip II beschreibt Abgeschlossenes, nicht Geplantes.' },
      ],
    },
    {
      type: 'choice',
      topic: 'Partizipialattribute', band: 'C1',
      prompt: 'Was bedeutet: „der seit drei Tagen bestehende Schmerz"?',
      options: [
        { text: 'der Schmerz, der seit drei Tagen besteht', correct: true, explanation: 'Partizip I (<de>-end</de>) ist aktiv und andauernd — der Zustand hält an.' },
        { text: 'der Schmerz, der vor drei Tagen bestand', correct: false, explanation: 'Partizip I beschreibt etwas Laufendes, nicht Vergangenes. <de>seit</de> sagt zusätzlich, dass es andauert.' },
        { text: 'der Schmerz, der in drei Tagen bestehen wird', correct: false, explanation: 'Keine Zukunft — <de>seit</de> blickt zurück und schließt die Gegenwart ein.' },
      ],
    },
    {
      type: 'gap',
      topic: 'Partizipialattribute', band: 'C1',
      prompt: 'die gestern ___ Operation',
      gloss: 'the operation performed yesterday',
      options: [
        { text: 'durchgeführte', correct: true, explanation: 'Partizip II — die Operation wurde durchgeführt, ist also passiv und abgeschlossen. Endung <de>-e</de> nach <de>die</de>.' },
        { text: 'durchführende', correct: false, explanation: 'Partizip I wäre aktiv: „die Operation, die etwas durchführt" — das ergibt keinen Sinn.' },
        { text: 'durchzuführende', correct: false, explanation: 'Das <de>zu</de> macht daraus etwas Bevorstehendes: „die durchzuführende Operation" = die noch stattfinden muss. <de>gestern</de> passt dazu nicht.' },
      ],
    },
    {
      type: 'choice',
      topic: 'Nominalstil', band: 'C1',
      prompt: 'Welcher Satz ist die Nominalstil-Variante von „Nachdem die Befunde vorliegen, wird entschieden."?',
      options: [
        { text: 'Nach Vorliegen der Befunde wird entschieden.', correct: true, explanation: 'Das Verb <de>vorliegen</de> wird zum Nomen <de>das Vorliegen</de>, die Subjunktion zur Präposition <de>nach</de>, und das Folgenomen rutscht in den Genitiv.' },
        { text: 'Nach die Befunde vorliegen wird entschieden.', correct: false, explanation: 'Eine Präposition kann keinen ganzen Nebensatz regieren — dafür muss das Verb erst zum Nomen werden.' },
        { text: 'Nachdem Vorliegen der Befunde wird entschieden.', correct: false, explanation: '<de>nachdem</de> ist die Subjunktion und braucht einen vollständigen Nebensatz. Vor einem Nomen steht <de>nach</de>.' },
      ],
    },
    {
      type: 'gap',
      topic: 'Nominalstil', band: 'C1',
      prompt: 'Eine Anpassung ___ Dosis ist erforderlich.',
      gloss: 'An adjustment of the dose is required.',
      options: [
        { text: 'der', correct: true, explanation: 'Nominalisierungen ziehen den <b>Genitiv</b> nach sich. <de>die Dosis</de> im Genitiv feminin ist <de>der Dosis</de>.' },
        { text: 'die', correct: false, explanation: 'Nominativ oder Akkusativ — nach einem nominalisierten Verb steht aber der Genitiv.' },
        { text: 'den', correct: false, explanation: 'Akkusativ maskulin oder Dativ Plural; <de>Dosis</de> ist feminin Singular.' },
      ],
    },
    {
      type: 'match',
      topic: 'Nominalstil', band: 'C1',
      prompt: 'Welches Funktionsverbgefüge bedeutet was?',
      pairs: [
        { a: 'zur Anwendung kommen', b: 'angewendet werden' },
        { a: 'in Betracht ziehen', b: 'erwägen' },
        { a: 'Einverständnis erteilen', b: 'zustimmen' },
        { a: 'zum Abschluss bringen', b: 'abschließen' },
      ],
      explanation: 'Diese Blöcke muss man als Ganzes lernen — aus den Einzelwörtern lässt sich die Bedeutung nicht zuverlässig ableiten. Sie sind das Erkennungszeichen formeller deutscher Prosa.',
      wrongExplanation: '<de>zur Anwendung kommen</de> = angewendet werden. <de>in Betracht ziehen</de> = erwägen. <de>Einverständnis erteilen</de> = zustimmen. <de>zum Abschluss bringen</de> = abschließen.',
    },
    {
      type: 'error',
      topic: 'Partizipialattribute', band: 'C1',
      prompt: 'Ein Wort ist falsch — tippe es an.',
      tokens: [
        { text: 'Der', explanation: 'Der Artikel ist korrekt.' },
        { text: 'bei', explanation: 'Die Präposition ist korrekt.' },
        { text: 'Aufnahme', explanation: 'Das Nomen ist korrekt.' },
        { text: 'erhebende', explanation: '' },
        { text: 'Befund', explanation: 'Das Kernnomen steht korrekt am Ende der Konstruktion.' },
        { text: 'ist', explanation: 'Das Verb ist korrekt.' },
        { text: 'unauffällig', explanation: 'Das Adjektiv ist korrekt.' },
      ],
      errorIndex: 3,
      explanation: 'Muss <de>erhobene</de> heißen. Partizip I (<de>erhebende</de>) wäre aktiv — „der Befund, der etwas erhebt". Gemeint ist aber passiv: <de>der bei Aufnahme <b>erhobene</b> Befund</de> = der Befund, der erhoben wurde.',
    },
    {
      type: 'build',
      topic: 'Nominalstil', band: 'C1',
      prompt: 'Bau die Nominalstil-Variante: "after examining the patient"',
      words: ['nach', 'Untersuchung', 'des', 'Patienten', 'der', 'nachdem'],
      answer: ['nach', 'der', 'Untersuchung', 'des', 'Patienten'],
      explanation: 'Zweimal Kasus im selben Ausdruck: <de>nach</de> verlangt Dativ (<de>der Untersuchung</de>), und die Nominalisierung zieht den Genitiv nach sich (<de>des Patienten</de>).',
      wrongExplanation: 'Richtig: <de>nach der Untersuchung des Patienten</de>. <de>nach</de> → Dativ, Nominalisierung → Genitiv. Beide Kasus stehen nebeneinander.',
    },
  ],
};
