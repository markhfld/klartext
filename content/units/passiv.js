export default {
  id: 'passiv',
  title: 'Passiv und Passiversatz',
  subtitle: 'How German removes the person doing the action — and the five ways it fakes it',
  band: 'B2',

  lesson: `
    <p>The passive exists to move the <b>action</b> into focus and let the actor disappear.
    Written German uses it far more than English does, because reports, instructions and
    academic prose are all about what happens, not who did it.</p>

    <h3>The form: werden + Partizip II</h3>
    <table>
      <tr><th>Aktiv</th><th>Passiv</th></tr>
      <tr><td>Der Arzt untersucht den Patienten.</td><td>Der Patient <b>wird untersucht</b>.</td></tr>
      <tr><td>Man hat die Probe geprüft.</td><td>Die Probe <b>ist geprüft worden</b>.</td></tr>
      <tr><td>Sie führten die Studie durch.</td><td>Die Studie <b>wurde durchgeführt</b>.</td></tr>
    </table>

    <div class="callout">In the perfect it is <de>worden</de>, never <de>geworden</de>:
    <de>ist untersucht <b>worden</b></de>. <de>geworden</de> belongs to <de>werden</de> in
    its own right (<de>Er ist Arzt geworden</de>).</div>

    <h3>Naming the actor anyway</h3>
    <p><de>von + Dativ</de> for a person, <de>durch + Akkusativ</de> for a means or cause:
    <de>Die Diagnose wurde <b>von</b> der Ärztin gestellt</de> vs. <de>Der Befund wurde
    <b>durch</b> eine Blutprobe bestätigt</de>.</p>

    <h3>Passiversatzformen — the C1 part</h3>
    <p>German often avoids the passive while keeping its effect. These four are everywhere
    in formal writing, and recognising them is what makes technical prose readable:</p>
    <ul>
      <li><de><b>sich lassen</b></de> — <de>Der Wert <b>lässt sich</b> leicht messen.</de>
      <gl>(can easily be measured)</gl></li>
      <li><de><b>sein + zu + Infinitiv</b></de> — <de>Die Dosis <b>ist</b> genau
      <b>einzuhalten</b>.</de> <gl>(must be adhered to)</gl></li>
      <li><de><b>-bar</b></de> — <de>Der Effekt ist <b>messbar</b>.</de> <gl>(measurable)</gl></li>
      <li><de><b>man</b></de> — <de><b>Man</b> prüft die Werte täglich.</de> The plainest
      option, and the one spoken German prefers.</li>
    </ul>
    <p>Note that <de>sein + zu</de> carries obligation and <de>sich lassen</de> carries
    possibility. They are not interchangeable, though both translate loosely as "can/must be".</p>`,

  items: [
    {
      type: 'gap',
      topic: 'Passiv', band: 'B2',
      prompt: 'Die Untersuchung ___ gestern durchgeführt.',
      gloss: 'The examination was carried out yesterday.',
      options: [
        { text: 'wurde', correct: true, explanation: 'Passiv Präteritum: <de>wurde</de> + Partizip II. Die Standardform für Berichte über Abgeschlossenes.' },
        { text: 'war', correct: false, explanation: '<de>war durchgeführt</de> beschreibt einen Zustand, nicht den Vorgang. Für den Vorgang braucht man <de>werden</de>.' },
        { text: 'hat', correct: false, explanation: '<de>haben</de> bildet das Aktiv-Perfekt. Im Passiv ist das Hilfsverb <de>werden</de>, im Perfekt zusätzlich <de>sein</de>.' },
      ],
    },
    {
      type: 'gap',
      topic: 'Passiv', band: 'B2',
      prompt: 'Die Ergebnisse sind bereits ausgewertet ___.',
      gloss: 'The results have already been evaluated.',
      options: [
        { text: 'worden', correct: true, explanation: 'Passiv Perfekt endet immer auf <de>worden</de> — die verkürzte Form von <de>geworden</de>, die nur im Passiv vorkommt.' },
        { text: 'geworden', correct: false, explanation: 'Der klassische Stolperstein. <de>geworden</de> gehört zum Vollverb <de>werden</de> (<de>Er ist Arzt geworden</de>), im Passiv heißt es <de>worden</de>.' },
        { text: 'gewesen', correct: false, explanation: 'Das ist das Partizip von <de>sein</de> und bildet kein Passiv.' },
      ],
    },
    {
      type: 'choice',
      topic: 'Passiv', band: 'B2',
      prompt: 'Wie heißt „Der Assistent bereitet den Raum vor." im Passiv?',
      options: [
        { text: 'Der Raum wird vorbereitet.', correct: true, explanation: 'Das Akkusativobjekt <de>den Raum</de> wird zum Subjekt <de>der Raum</de>, das Verb wird zu <de>wird + vorbereitet</de>.' },
        { text: 'Der Raum wird vorbereiten.', correct: false, explanation: 'Im Passiv steht das <b>Partizip II</b> (<de>vorbereitet</de>), nicht der Infinitiv.' },
        { text: 'Den Raum wird vorbereitet.', correct: false, explanation: 'Das Objekt wird im Passiv zum Subjekt und steht deshalb im Nominativ: <de>der Raum</de>.' },
      ],
    },
    {
      type: 'gap',
      topic: 'Passiv', band: 'C1',
      prompt: 'Der Blutdruck ___ sich zu Hause leicht kontrollieren.',
      gloss: 'Blood pressure can easily be monitored at home.',
      options: [
        { text: 'lässt', correct: true, explanation: '<de>sich lassen</de> + Infinitiv ist eine Passiversatzform mit der Bedeutung <b>Möglichkeit</b>: „kann kontrolliert werden".' },
        { text: 'ist', correct: false, explanation: 'Mit <de>ist</de> bräuchte man <de>zu</de>: <de>ist zu kontrollieren</de> — das drückt aber Pflicht aus, nicht Möglichkeit.' },
        { text: 'wird', correct: false, explanation: 'Dann müsste <de>sich</de> weg und ein Partizip her: <de>wird kontrolliert</de>. Mit <de>sich</de> passt nur <de>lässt</de>.' },
      ],
    },
    {
      type: 'gap',
      topic: 'Passiv', band: 'C1',
      prompt: 'Die vorgeschriebene Dosis ist unbedingt ___.',
      gloss: 'The prescribed dose must be strictly adhered to.',
      options: [
        { text: 'einzuhalten', correct: true, explanation: '<de>sein + zu + Infinitiv</de> — Passiversatz mit der Bedeutung <b>Pflicht</b>: „muss eingehalten werden". Sehr häufig in Anweisungen und Beipackzetteln.' },
        { text: 'einhalten', correct: false, explanation: 'Ohne <de>zu</de> ergibt die Konstruktion keinen Sinn — <de>sein</de> verlangt hier <de>zu</de> + Infinitiv.' },
        { text: 'eingehalten', correct: false, explanation: 'Das Partizip bräuchte <de>werden</de>: <de>muss eingehalten werden</de>. Nach <de>ist</de> steht <de>zu</de> + Infinitiv.' },
      ],
    },
    {
      type: 'error',
      topic: 'Passiv', band: 'B2',
      prompt: 'Ein Wort ist falsch — tippe es an.',
      tokens: [
        { text: 'Die', explanation: 'Der Artikel ist korrekt.' },
        { text: 'Proben', explanation: 'Das Subjekt im Plural ist korrekt.' },
        { text: 'sind', explanation: 'Richtig: Passiv Perfekt wird mit <de>sein</de> gebildet.' },
        { text: 'gestern', explanation: 'Die Zeitangabe ist korrekt.' },
        { text: 'analysiert', explanation: 'Das Partizip II ist korrekt gebildet.' },
        { text: 'geworden', explanation: '' },
      ],
      errorIndex: 5,
      explanation: 'Muss <de>worden</de> heißen. Im Passiv Perfekt verliert das Partizip sein <de>ge-</de>: <de>Die Proben sind gestern analysiert <b>worden</b>.</de> <de>geworden</de> gehört nur zum Vollverb <de>werden</de>.',
    },
    {
      type: 'match',
      topic: 'Passiv', band: 'C1',
      prompt: 'Welche Bedeutung hat die Passiversatzform?',
      pairs: [
        { a: 'lässt sich messen', b: 'Möglichkeit — kann gemessen werden' },
        { a: 'ist einzuhalten', b: 'Pflicht — muss eingehalten werden' },
        { a: 'ist messbar', b: 'Eigenschaft — messbar' },
        { a: 'man misst', b: 'unbestimmter Handelnder' },
      ],
      explanation: 'Alle vier vermeiden das Passiv, sagen aber Verschiedenes. Besonders <de>sich lassen</de> (Möglichkeit) und <de>sein + zu</de> (Pflicht) werden häufig verwechselt — in einem Beipackzettel ist das ein Bedeutungsunterschied, der zählt.',
      wrongExplanation: '<de>sich lassen</de> = Möglichkeit. <de>sein + zu</de> = Pflicht. <de>-bar</de> = Eigenschaft. <de>man</de> = unbestimmter Handelnder.',
    },
    {
      type: 'build',
      topic: 'Passiv', band: 'B2',
      prompt: 'Bau den Satz: "The diagnosis was made by the doctor."',
      words: ['Die', 'Diagnose', 'wurde', 'von', 'der', 'Ärztin', 'gestellt', 'durch'],
      answer: ['Die', 'Diagnose', 'wurde', 'von', 'der', 'Ärztin', 'gestellt'],
      explanation: 'Handelnde <b>Person</b> im Passiv steht mit <de>von + Dativ</de>. <de>durch</de> wäre für ein Mittel oder eine Ursache reserviert: <de>durch eine Blutprobe bestätigt</de>.',
      wrongExplanation: 'Richtig: <de>Die Diagnose wurde von der Ärztin gestellt.</de> — Person mit <de>von + Dativ</de>, Mittel oder Ursache mit <de>durch + Akkusativ</de>.',
    },
  ],
};
