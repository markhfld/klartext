export default {
  id: 'konjunktiv1',
  title: 'Konjunktiv I — indirekte Rede',
  subtitle: 'How German reports what someone else said',
  band: 'C1',

  lesson: `
    <p>Read a German news article or a patient file and you keep meeting forms like
    <de>er habe</de>, <de>sie sei</de>, <de>er komme</de>. These are not mistakes and not
    the "would" form. This is <b>Konjunktiv I</b>, and it does one job: it marks a sentence
    as <b>someone else's claim, reported without endorsement</b>.</p>

    <div class="callout">English does this with distance markers — "he says he <i>has</i>
    pain", "allegedly", "reportedly". German does it with a verb form, which means it can
    stay neutral across an entire paragraph without repeating "he said".</div>

    <h3>The form</h3>
    <p>Take the infinitive stem and add <de>-e</de> in the third person singular. That's it
    for almost every verb:</p>
    <table>
      <tr><th>Indikativ</th><th>Konjunktiv I</th></tr>
      <tr><td>er hat</td><td>er hab<b>e</b></td></tr>
      <tr><td>er kommt</td><td>er komm<b>e</b></td></tr>
      <tr><td>sie nimmt</td><td>sie nehm<b>e</b> <gl>(no vowel change)</gl></td></tr>
      <tr><td>er kann</td><td>er könn<b>e</b></td></tr>
      <tr><td>er ist</td><td>er <b>sei</b> <gl>(the one irregular)</gl></td></tr>
    </table>
    <p>Note <de>nehme</de>, not <de>nimmt</de> — Konjunktiv I is built from the plain stem,
    so the stem-vowel changes of the present tense disappear.</p>

    <h3>The escape hatch you will see constantly</h3>
    <p>For many forms, Konjunktiv I is identical to the ordinary present tense —
    <de>sie haben</de> looks the same either way. When the form would be ambiguous, German
    switches to <b>Konjunktiv II</b> instead:</p>
    <ul>
      <li><de>Die Patienten sagen, sie <b>hätten</b> Schmerzen.</de> — not <de>haben</de>,
      which would be indistinguishable from a plain statement.</li>
      <li><de>Er sagt, er <b>habe</b> Schmerzen.</de> — here <de>habe</de> is already
      unambiguous, so Konjunktiv I stays.</li>
    </ul>
    <p>So mixed forms in one paragraph are normal and correct, not sloppiness.</p>

    <h3>Where you actually meet it</h3>
    <p>Journalism (<de>Die Regierung erklärte, man prüfe den Vorschlag</de>) and, above
    all, medical documentation. A clinical history is written almost entirely in
    Konjunktiv I, because the doctor is recording what the patient reported, not certifying
    it as fact:</p>
    <p><de>Der Patient gibt an, er habe seit drei Tagen Schmerzen und sei gestern
    gestürzt.</de> <gl>(The patient states that he has had pain for three days and fell
    yesterday.)</gl></p>
    <div class="callout">This is why the form is worth learning early: recognising
    <de>habe/sei/gebe an</de> is the difference between reading a report as fact and
    reading it as testimony.</div>`,

  items: [
    {
      type: 'gap',
      topic: 'Konjunktiv I',
      band: 'C1',
      prompt: 'Der Patient sagt, er ___ seit drei Tagen Fieber.',
      gloss: 'The patient says he has had a fever for three days.',
      options: [
        { text: 'habe', correct: true,
          explanation: 'Konjunktiv I, 3. Person Singular: Stamm <de>hab-</de> plus <de>-e</de>. Damit ist klar, dass das die Aussage des Patienten ist, nicht die des Arztes.' },
        { text: 'hat', correct: false,
          explanation: 'Grammatisch möglich, aber inhaltlich etwas anderes: <de>hat</de> stellt es als Tatsache dar. Der Konjunktiv hält Distanz.' },
        { text: 'hätte', correct: false,
          explanation: 'Konjunktiv II braucht man erst, wenn Konjunktiv I wie der Indikativ aussieht. <de>habe</de> ist eindeutig, also bleibt es dabei.' },
      ],
    },
    {
      type: 'gap',
      topic: 'Konjunktiv I',
      band: 'C1',
      prompt: 'Sie berichtet, sie ___ gestern gestürzt.',
      gloss: 'She reports that she fell yesterday.',
      options: [
        { text: 'sei', correct: true,
          explanation: '<de>sein</de> ist die eine echte Ausnahme: <de>er/sie sei</de>. Und <de>stürzen</de> bildet das Perfekt mit <de>sein</de>.' },
        { text: 'habe', correct: false,
          explanation: 'Falsches Hilfsverb. <de>stürzen</de> ist ein Bewegungsverb mit Ortswechsel — Perfekt mit <de>sein</de>.' },
        { text: 'wäre', correct: false,
          explanation: 'Konjunktiv II. Hier ist <de>sei</de> eindeutig genug, also gibt es keinen Grund auszuweichen.' },
      ],
    },
    {
      type: 'gap',
      topic: 'Konjunktiv I',
      band: 'C1',
      prompt: 'Die Angehörigen sagen, sie ___ nichts bemerkt.',
      gloss: 'The relatives say they noticed nothing.',
      options: [
        { text: 'hätten', correct: true,
          explanation: 'Genau der Ausweichfall: Konjunktiv I wäre <de>haben</de> — nicht vom Indikativ zu unterscheiden. Also Konjunktiv II <de>hätten</de>.' },
        { text: 'haben', correct: false,
          explanation: 'Formal Konjunktiv I, aber identisch mit dem Indikativ — die Distanz geht verloren. Deshalb weicht man auf <de>hätten</de> aus.' },
        { text: 'habe', correct: false,
          explanation: 'Das ist Singular. Subjekt ist <de>die Angehörigen</de>, also Plural.' },
      ],
    },
    {
      type: 'choice',
      topic: 'Konjunktiv I',
      band: 'C1',
      prompt: 'Was bedeutet: „Der Patient gibt an, er nehme keine Medikamente."?',
      options: [
        { text: 'Der Patient sagt das — ob es stimmt, bleibt offen.', correct: true,
          explanation: 'Genau das leistet der Konjunktiv I: berichten, ohne sich die Aussage zu eigen zu machen.' },
        { text: 'Der Arzt hat bestätigt, dass er keine nimmt.', correct: false,
          explanation: 'Dann stünde der Indikativ: <de>Der Patient nimmt keine Medikamente.</de> Der Konjunktiv sagt gerade, dass es unbestätigt ist.' },
        { text: 'Der Patient sollte keine Medikamente nehmen.', correct: false,
          explanation: 'Das wäre eine Empfehlung — dafür bräuchte man <de>solle</de> oder <de>sollte</de>.' },
      ],
    },
    {
      type: 'gap',
      topic: 'Konjunktiv I',
      band: 'C1',
      prompt: 'Er erklärt, er ___ die Tabletten immer morgens.',
      gloss: 'He explains that he always takes the tablets in the morning.',
      options: [
        { text: 'nehme', correct: true,
          explanation: 'Stamm <de>nehm-</de> plus <de>-e</de>. Wichtig: <b>kein Vokalwechsel</b> — Konjunktiv I wird vom Infinitivstamm gebildet, nicht von der Präsensform.' },
        { text: 'nimmt', correct: false,
          explanation: 'Das ist der Indikativ mit seinem Vokalwechsel <de>e → i</de>. Genau der fällt im Konjunktiv I weg: <de>nehme</de>.' },
        { text: 'nähme', correct: false,
          explanation: 'Konjunktiv II. Den braucht man nur als Ausweichform, wenn Konjunktiv I wie der Indikativ aussähe — <de>nehme</de> ist aber eindeutig.' },
      ],
    },
    {
      type: 'error',
      topic: 'Konjunktiv I',
      band: 'C1',
      prompt: 'Ein Wort passt nicht — tippe es an.',
      tokens: [
        { text: 'Die', explanation: 'Der Artikel ist korrekt.' },
        { text: 'Patientin', explanation: 'Das Subjekt ist korrekt.' },
        { text: 'gibt', explanation: 'Der einleitende Satz steht im Indikativ — das ist richtig so. Nur die berichtete Aussage kommt in den Konjunktiv.' },
        { text: 'an,', explanation: 'Teil von <de>angeben</de> — trennbares Verb, korrekt am Satzende.' },
        { text: 'sie', explanation: 'Das Pronomen ist korrekt.' },
        { text: 'ist', explanation: '' },
        { text: 'nie', explanation: 'Das Adverb ist korrekt.' },
        { text: 'geraucht', explanation: 'Das Partizip ist korrekt.' },
      ],
      errorIndex: 5,
      explanation: 'Muss <de>habe</de> heißen. Zwei Dinge zugleich: die berichtete Aussage braucht Konjunktiv I, und <de>rauchen</de> bildet das Perfekt mit <de>haben</de> — also <de>sie habe nie geraucht</de>.',
    },
    {
      type: 'build',
      topic: 'Konjunktiv I',
      band: 'C1',
      prompt: 'Bau den Satz: "He states that he is not in any pain."',
      words: ['Er', 'gibt', 'an,', 'er', 'habe', 'keine', 'Schmerzen', 'hat'],
      answer: ['Er', 'gibt', 'an,', 'er', 'habe', 'keine', 'Schmerzen'],
      explanation: 'Der einleitende Satz bleibt im Indikativ (<de>gibt an</de>), die berichtete Aussage steht im Konjunktiv I (<de>habe</de>). Genau dieses Muster trägt eine ganze Anamnese.',
      wrongExplanation: 'Richtig: <de>Er gibt an, er habe keine Schmerzen.</de> — der Rahmensatz im Indikativ, die berichtete Aussage im Konjunktiv I.',
    },
    {
      type: 'match',
      topic: 'Konjunktiv I',
      band: 'C1',
      prompt: 'Ordne die Konjunktiv-I-Form dem Infinitiv zu.',
      pairs: [
        { a: 'er sei', b: 'sein' },
        { a: 'er habe', b: 'haben' },
        { a: 'er nehme', b: 'nehmen' },
        { a: 'er könne', b: 'können' },
      ],
      explanation: 'Alle nach demselben Muster: Infinitivstamm plus <de>-e</de>. Nur <de>sein</de> tanzt aus der Reihe — daher <de>sei</de> ohne Endung.',
      wrongExplanation: 'Muster: Infinitivstamm plus <de>-e</de> — <de>habe, nehme, könne</de>. Beachte <de>nehme</de> ohne Vokalwechsel, und <de>sein</de> als einzige echte Ausnahme: <de>sei</de>.',
    },
  ],
};
