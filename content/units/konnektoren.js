export default {
  id: 'konnektoren',
  title: 'Konnektoren & Wortstellung',
  subtitle: 'Why the same idea moves the verb to three different places',
  band: 'B2',

  lesson: `
    <p>German connectors don't just mean something — they each <b>do</b> something to word
    order. Learning the meaning without the position is why sentences come out sounding
    almost right.</p>

    <p>There are three groups, and the whole system is just knowing which group a word is in.</p>

    <h3>1 · Position 0 — nothing moves</h3>
    <p><de>und, oder, aber, denn, sondern</de>. They sit outside the sentence and change
    nothing:</p>
    <p><de>Sie ist müde, <b>aber</b> sie arbeitet weiter.</de></p>

    <h3>2 · Position 1 — the verb stays second, so the subject jumps behind it</h3>
    <p><de>deshalb, trotzdem, danach, dann, außerdem, jedoch</de>. These occupy the first
    slot themselves, and since the verb must stay in slot two, the subject is pushed after
    the verb:</p>
    <p><de>Sie ist müde. <b>Trotzdem arbeitet sie</b> weiter.</de> — not <gl>trotzdem sie
    arbeitet</gl>.</p>

    <h3>3 · Subjunktionen — the verb goes to the very end</h3>
    <p><de>weil, obwohl, dass, wenn, während, damit, sodass, ob, nachdem, bevor</de>:</p>
    <p><de>Sie arbeitet weiter, <b>obwohl</b> sie müde <b>ist</b>.</de></p>

    <div class="callout">Same meaning, three grammars: <de>Sie ist müde, <b>aber</b> sie
    arbeitet.</de> · <de><b>Trotzdem arbeitet</b> sie.</de> · <de><b>Obwohl</b> sie müde
    <b>ist</b>, arbeitet sie.</de> Pick the connector, and the word order is decided for you.</div>

    <h3>The comma trick</h3>
    <p>If a subordinate clause comes <b>first</b>, it fills slot one all by itself — so the
    main verb comes immediately after the comma: <de>Weil sie müde ist, <b>arbeitet</b>
    sie langsamer.</de> Verb, comma, verb, back to back. That looks wrong to English eyes
    and is exactly right.</p>`,

  items: [
    {
      type: 'gap',
      topic: 'Konnektoren', band: 'B2',
      prompt: 'Sie hatte wenig Zeit. ___ hat sie den Bericht fertig geschrieben.',
      gloss: 'She had little time. Nevertheless she finished the report.',
      options: [
        { text: 'Trotzdem', correct: true, explanation: '<de>trotzdem</de> steht auf Position 1, das Verb bleibt auf Position 2, das Subjekt rutscht dahinter: <de>Trotzdem hat sie …</de>' },
        { text: 'Obwohl', correct: false, explanation: '<de>obwohl</de> ist eine Subjunktion — sie schickt das Verb ans Ende und braucht einen Hauptsatz dahinter, nicht davor.' },
        { text: 'Aber', correct: false, explanation: 'Möglich, aber dann ohne Umstellung: <de>… , aber sie hat den Bericht fertig geschrieben.</de> Nach <de>aber</de> folgt normale Wortstellung.' },
      ],
    },
    {
      type: 'gap',
      topic: 'Konnektoren', band: 'B2',
      prompt: 'Er blieb zu Hause, ___ er sich nicht wohl fühlte.',
      gloss: 'He stayed home because he was not feeling well.',
      options: [
        { text: 'weil', correct: true, explanation: 'Subjunktion — das konjugierte Verb wandert ans Ende: <de>… weil er sich nicht wohl <b>fühlte</b></de>.' },
        { text: 'denn', correct: false, explanation: 'Bedeutet dasselbe, ändert aber nichts an der Wortstellung: <de>denn er fühlte sich nicht wohl</de>. Hier steht das Verb aber am Ende.' },
        { text: 'deshalb', correct: false, explanation: 'Das dreht die Logik um — <de>deshalb</de> nennt die Folge, nicht den Grund.' },
      ],
    },
    {
      type: 'build',
      topic: 'Konnektoren', band: 'B2',
      prompt: 'Bau den Satz: "Because she is tired, she works more slowly."',
      words: ['Weil', 'sie', 'müde', 'ist,', 'arbeitet', 'sie', 'langsamer'],
      answer: ['Weil', 'sie', 'müde', 'ist,', 'arbeitet', 'sie', 'langsamer'],
      explanation: 'Der Nebensatz füllt Position 1 komplett, also folgt direkt nach dem Komma das Verb des Hauptsatzes: <de>… ist, <b>arbeitet</b> sie …</de> Zwei Verben treffen sich am Komma — das ist korrekt.',
      wrongExplanation: 'Richtig: <de>Weil sie müde ist, arbeitet sie langsamer.</de> Steht der Nebensatz vorn, besetzt er Position 1 — das Hauptsatzverb kommt sofort nach dem Komma.',
    },
    {
      type: 'error',
      topic: 'Konnektoren', band: 'B2',
      prompt: 'Ein Wort steht an der falschen Stelle — tippe es an.',
      tokens: [
        { text: 'Obwohl', explanation: 'Die Subjunktion ist richtig gewählt und leitet den Nebensatz korrekt ein.' },
        { text: 'es', explanation: 'Das Subjekt des Nebensatzes steht richtig.' },
        { text: 'regnete,', explanation: 'Richtig: im Nebensatz steht das Verb am Ende, hier direkt vor dem Komma.' },
        { text: 'wir', explanation: '' },
        { text: 'gingen', explanation: 'Das Verb selbst ist korrekt — nur steht es eine Stelle zu weit hinten.' },
        { text: 'spazieren', explanation: 'Der Infinitiv steht korrekt am Satzende.' },
      ],
      errorIndex: 3,
      explanation: 'Hier stehen Subjekt und Verb vertauscht. Der vorangestellte Nebensatz besetzt Position 1, also muss das Hauptsatzverb <b>direkt nach dem Komma</b> kommen: <de>Obwohl es regnete, <b>gingen wir</b> spazieren.</de>',
    },
    {
      type: 'gap',
      topic: 'Konnektoren', band: 'C1',
      prompt: 'Die Studie wurde abgebrochen, ___ die Nebenwirkungen zu stark waren.',
      gloss: 'The study was discontinued because the side effects were too severe.',
      options: [
        { text: 'da', correct: true, explanation: '<de>da</de> ist die schriftsprachliche Variante von <de>weil</de> und ebenfalls eine Subjunktion — Verb am Ende. In Fachtexten sehr häufig.' },
        { text: 'denn', correct: false, explanation: 'Möglich im Sinn, aber <de>denn</de> ändert die Wortstellung nicht: <de>denn die Nebenwirkungen waren zu stark</de>.' },
        { text: 'sodass', correct: false, explanation: 'Das kehrt die Richtung um — <de>sodass</de> leitet die Folge ein, nicht den Grund.' },
      ],
    },
    {
      type: 'gap',
      topic: 'Konnektoren', band: 'C1',
      prompt: '___ mehr Daten vorliegen, desto sicherer wird die Aussage.',
      gloss: 'The more data available, the more reliable the statement becomes.',
      options: [
        { text: 'Je', correct: true, explanation: 'Zweiteiliger Konnektor <de>je … desto</de>. Im <de>je</de>-Teil steht das Verb am Ende, im <de>desto</de>-Teil direkt nach <de>desto</de> + Komparativ.' },
        { text: 'Wenn', correct: false, explanation: '<de>desto</de> im zweiten Satzteil verlangt zwingend <de>je</de> im ersten — die beiden gehören zusammen.' },
        { text: 'Umso', correct: false, explanation: '<de>umso</de> ist die Variante für den <b>zweiten</b> Teil (<de>je … umso</de>), nicht für den ersten.' },
      ],
    },
    {
      type: 'match',
      topic: 'Konnektoren', band: 'B2',
      prompt: 'Was macht der Konnektor mit dem Verb?',
      pairs: [
        { a: 'und, aber, denn', b: 'nichts — normale Wortstellung' },
        { a: 'deshalb, trotzdem', b: 'Verb auf Position 2, Subjekt dahinter' },
        { a: 'weil, obwohl, dass', b: 'Verb ganz ans Ende' },
        { a: 'je … desto', b: 'zweiteilig, Verb am Ende des je-Teils' },
      ],
      explanation: 'Die Bedeutung eines Konnektors kann man raten; seine Gruppe nicht. Genau deshalb lohnt es sich, jeden neuen Konnektor gleich mit seiner Gruppe zu lernen.',
      wrongExplanation: 'Gruppe 1 (<de>und, aber, denn</de>) verändert nichts. Gruppe 2 (<de>deshalb, trotzdem</de>) besetzt Position 1, also Verb–Subjekt. Gruppe 3 (<de>weil, obwohl, dass</de>) schickt das Verb ans Ende.',
    },
    {
      type: 'choice',
      topic: 'Konnektoren', band: 'C1',
      prompt: 'Welcher Satz ist korrekt?',
      options: [
        { text: 'Nachdem er die Befunde gelesen hatte, rief er die Patientin an.', correct: true, explanation: 'Subjunktion <de>nachdem</de> → Verb am Ende (<de>gelesen hatte</de>), danach Hauptsatzverb direkt nach dem Komma. Zusätzlich korrekt: Vorzeitigkeit mit Plusquamperfekt.' },
        { text: 'Nachdem er hatte die Befunde gelesen, er rief die Patientin an.', correct: false, explanation: 'Zwei Fehler: im Nebensatz gehört das konjugierte Verb ans Ende, und im Hauptsatz muss das Verb direkt nach dem Komma stehen.' },
        { text: 'Nachdem er die Befunde gelesen hatte, er rief die Patientin an.', correct: false, explanation: 'Der Nebensatz stimmt, aber der Hauptsatz nicht: der vorangestellte Nebensatz füllt Position 1, also muss <de>rief</de> unmittelbar folgen.' },
      ],
    },
  ],
};
