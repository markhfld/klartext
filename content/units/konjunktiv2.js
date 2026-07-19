export default {
  id: 'konjunktiv2',
  title: 'Konjunktiv II',
  subtitle: 'Politeness, hypotheticals, and the würde shortcut',
  band: 'B2',

  lesson: `
    <p>Konjunktiv II is the "would" mood: unreal situations, careful wishes, and — most
    usefully day to day — <b>politeness</b>. It is the single fastest way to sound less
    blunt in German.</p>

    <h3>Politeness first, because it pays off immediately</h3>
    <table>
      <tr><th>direkt</th><th>höflich</th></tr>
      <tr><td>Ich will einen Termin.</td><td>Ich <b>hätte gern</b> einen Termin.</td></tr>
      <tr><td>Können Sie mir helfen?</td><td><b>Könnten</b> Sie mir helfen?</td></tr>
      <tr><td>Haben Sie Zeit?</td><td><b>Hätten</b> Sie kurz Zeit?</td></tr>
      <tr><td>Das ist besser.</td><td>Das <b>wäre</b> vielleicht besser.</td></tr>
    </table>
    <p>Nothing about the meaning changes — only the temperature. In shops, offices and
    clinics this form is the default, not an embellishment.</p>

    <h3>The forms worth memorising</h3>
    <p>Only a handful of verbs form Konjunktiv II directly, and they happen to be the ones
    you need: <de>wäre, hätte, könnte, müsste, sollte, dürfte, würde, gäbe, käme, wüsste</de>.
    They are built from the Präteritum plus an umlaut where possible: <de>war → wäre</de>,
    <de>hatte → hätte</de>, <de>konnte → könnte</de>.</p>

    <h3>Everything else uses würde</h3>
    <p>For normal verbs, the "proper" Konjunktiv II sounds archaic (<de>ginge, führe,
    kaufte</de>), so German uses <de>würde + Infinitiv</de> instead:</p>
    <p><de>Wenn ich mehr Zeit <b>hätte</b>, <b>würde</b> ich mehr lesen.</de></p>
    <div class="callout">Notice the split: the <de>wenn</de>-clause takes the real form
    (<de>hätte</de>), the main clause takes <de>würde</de>. Using <de>würde</de> in both
    halves is common in speech but marked down in writing.</div>

    <h3>Past unreality</h3>
    <p>One pattern covers it: <de>hätte/wäre</de> + Partizip II.</p>
    <p><de>Wenn ich das <b>gewusst hätte</b>, <b>wäre</b> ich früher <b>gekommen</b>.</de>
    <gl>(If I had known, I would have come earlier.)</gl></p>`,

  items: [
    {
      type: 'gap',
      topic: 'Konjunktiv II', band: 'B2',
      prompt: '___ Sie mir bitte kurz helfen?',
      gloss: 'Could you help me for a moment, please?',
      options: [
        { text: 'Könnten', correct: true, explanation: 'Konjunktiv II von <de>können</de>. Die Standardform für höfliche Bitten — <de>Können Sie</de> ist nicht falsch, klingt aber deutlich direkter.' },
        { text: 'Konnten', correct: false, explanation: 'Das ist Präteritum Indikativ: „Waren Sie damals in der Lage?" Der Umlaut macht den Unterschied.' },
        { text: 'Kannten', correct: false, explanation: 'Das gehört zu <de>kennen</de> — anderes Verb.' },
      ],
    },
    {
      type: 'gap',
      topic: 'Konjunktiv II', band: 'B2',
      prompt: 'Ich ___ gern einen Termin für nächste Woche.',
      gloss: 'I would like an appointment for next week.',
      options: [
        { text: 'hätte', correct: true, explanation: '<de>Ich hätte gern …</de> ist die feste Wendung, um höflich etwas zu erbitten — in Praxen, Läden und Ämtern die Normalform.' },
        { text: 'habe', correct: false, explanation: 'Indikativ — das wäre eine Feststellung („Ich habe einen Termin"), keine Bitte.' },
        { text: 'will', correct: false, explanation: 'Grammatisch korrekt, aber im Deutschen ziemlich unhöflich. <de>wollen</de> klingt fordernd.' },
      ],
    },
    {
      type: 'gap',
      topic: 'Konjunktiv II', band: 'B2',
      prompt: 'Wenn ich mehr Zeit hätte, ___ ich das Buch zu Ende lesen.',
      gloss: 'If I had more time, I would finish the book.',
      options: [
        { text: 'würde', correct: true, explanation: 'Der <de>wenn</de>-Teil trägt die echte Form (<de>hätte</de>), der Hauptsatz nimmt <de>würde + Infinitiv</de>. Das ist die saubere Aufteilung.' },
        { text: 'werde', correct: false, explanation: 'Indikativ Futur — das beschreibt eine geplante Zukunft, keine hypothetische Lage.' },
        { text: 'hätte', correct: false, explanation: '<de>hätte</de> steht schon im <de>wenn</de>-Teil; im Hauptsatz bräuchte man dann ein Partizip. Für die Gegenwart passt <de>würde</de>.' },
      ],
    },
    {
      type: 'gap',
      topic: 'Konjunktiv II', band: 'C1',
      prompt: 'Wenn wir das früher gewusst hätten, ___ wir anders entschieden.',
      gloss: 'If we had known that earlier, we would have decided differently.',
      options: [
        { text: 'hätten', correct: true, explanation: 'Vergangene Irrealität: <de>hätte/wäre</de> + Partizip II in <b>beiden</b> Satzteilen. <de>entscheiden</de> nimmt <de>haben</de>.' },
        { text: 'wären', correct: false, explanation: 'Falsches Hilfsverb — <de>entscheiden</de> bildet das Perfekt mit <de>haben</de>, nicht mit <de>sein</de>.' },
        { text: 'würden', correct: false, explanation: '<de>würde</de> funktioniert nur für die Gegenwart. Für Vergangenes braucht man <de>hätte/wäre</de> + Partizip.' },
      ],
    },
    {
      type: 'choice',
      topic: 'Konjunktiv II', band: 'B2',
      prompt: 'Welcher Satz klingt am höflichsten?',
      options: [
        { text: 'Dürfte ich Sie kurz etwas fragen?', correct: true, explanation: '<de>dürfte</de> fragt um Erlaubnis <b>und</b> steht im Konjunktiv — die höflichste der drei Varianten.' },
        { text: 'Darf ich Sie kurz etwas fragen?', correct: false, explanation: 'Höflich, aber direkter: Indikativ statt Konjunktiv. Vollkommen brauchbar, nur eine Stufe weniger zurückhaltend.' },
        { text: 'Ich will Sie etwas fragen.', correct: false, explanation: '<de>wollen</de> im Indikativ wirkt im Deutschen fordernd — genau der Ton, den der Konjunktiv II vermeidet.' },
      ],
    },
    {
      type: 'error',
      topic: 'Konjunktiv II', band: 'B2',
      prompt: 'Ein Wort ist falsch — tippe es an.',
      tokens: [
        { text: 'Wenn', explanation: 'Die Subjunktion ist richtig.' },
        { text: 'ich', explanation: 'Das Subjekt ist korrekt.' },
        { text: 'Arzt', explanation: 'Das Nomen ist korrekt.' },
        { text: 'wäre,', explanation: 'Richtig: Konjunktiv II von <de>sein</de>, die passende Form im <de>wenn</de>-Satz.' },
        { text: 'werde', explanation: '' },
        { text: 'ich', explanation: 'Das Subjekt des Hauptsatzes ist korrekt.' },
        { text: 'anders', explanation: 'Das Adverb ist korrekt.' },
        { text: 'handeln', explanation: 'Der Infinitiv am Satzende ist korrekt.' },
      ],
      errorIndex: 4,
      explanation: 'Muss <de>würde</de> heißen. <de>werde</de> ist Indikativ Futur und passt nicht zu einer hypothetischen Lage: <de>Wenn ich Arzt wäre, <b>würde</b> ich anders handeln.</de>',
    },
    {
      type: 'build',
      topic: 'Konjunktiv II', band: 'C1',
      prompt: 'Bau den Satz: "It would perhaps be better to wait."',
      words: ['Es', 'wäre', 'vielleicht', 'besser', 'zu', 'warten', 'ist'],
      answer: ['Es', 'wäre', 'vielleicht', 'besser', 'zu', 'warten'],
      explanation: '<de>Es wäre besser …</de> ist die Standardformel, um einen Vorschlag zu machen, ohne ihn als Anweisung klingen zu lassen. Mit <de>ist</de> wäre es ein Urteil.',
      wrongExplanation: 'Richtig: <de>Es wäre vielleicht besser zu warten.</de> — der Konjunktiv verwandelt ein Urteil in einen Vorschlag.',
    },
    {
      type: 'match',
      topic: 'Konjunktiv II', band: 'B2',
      prompt: 'Ordne dem Indikativ die Konjunktiv-II-Form zu.',
      pairs: [
        { a: 'ist', b: 'wäre' },
        { a: 'hat', b: 'hätte' },
        { a: 'kann', b: 'könnte' },
        { a: 'muss', b: 'müsste' },
      ],
      explanation: 'Alle vier folgen demselben Weg: Präteritum bilden, dann Umlaut setzen — <de>war → wäre</de>, <de>hatte → hätte</de>, <de>konnte → könnte</de>, <de>musste → müsste</de>.',
      wrongExplanation: 'Merkhilfe: Präteritum plus Umlaut. <de>war → wäre</de>, <de>hatte → hätte</de>, <de>konnte → könnte</de>, <de>musste → müsste</de>.',
    },
  ],
};
