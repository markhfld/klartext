export default {
  id: 'modalpartikeln',
  title: 'Modalpartikeln',
  subtitle: 'The little words that carry the tone — and are almost never taught',
  band: 'C1',

  lesson: `
    <p><de>doch, mal, ja, eben, halt, wohl, denn, schon</de>. Dictionaries translate them
    badly because they don't mean things — they <b>do</b> things. They tell the listener how
    to take the sentence.</p>

    <p>Two speakers can say the same words and sound completely different:</p>
    <table>
      <tr><td><de>Komm her.</de></td><td>command</td></tr>
      <tr><td><de>Komm <b>mal</b> her.</de></td><td>casual, low-stakes</td></tr>
      <tr><td><de>Komm <b>doch</b> her.</de></td><td>encouraging, slightly insistent</td></tr>
      <tr><td><de>Komm <b>doch mal</b> her.</de></td><td>friendly invitation</td></tr>
    </table>

    <div class="callout">This is where "correct but foreign-sounding" German comes from.
    Someone who never uses particles sounds abrupt in German, even with flawless grammar —
    because German loads politeness onto these words rather than onto sentence structure.</div>

    <h3>What each one does</h3>
    <ul>
      <li><de><b>mal</b></de> — makes a request small and casual. <de>Kannst du mir mal
      helfen?</de> The single most useful particle there is.</li>
      <li><de><b>doch</b></de> — appeals to something shared, or gently contradicts.
      <de>Das weißt du doch.</de> <gl>(you know that, after all)</gl></li>
      <li><de><b>ja</b></de> — marks the obvious. <de>Das ist ja klar.</de> Stressed, it turns
      into a warning: <de>Mach das ja nicht!</de></li>
      <li><de><b>eben / halt</b></de> — resignation, "that's just how it is". <de>Dann muss
      ich eben warten.</de> <de>halt</de> is southern, <de>eben</de> northern.</li>
      <li><de><b>wohl</b></de> — probably; softens a claim into an assumption. <de>Er ist
      wohl krank.</de></li>
      <li><de><b>denn</b></de> — in questions only, takes the edge off. <de>Was machst du
      denn?</de> Without it, the question can sound like an interrogation.</li>
    </ul>

    <h3>Where they sit</h3>
    <p>In the middle field, after the subject and verb, before the important new information:
    <de>Kannst du mir <b>mal</b> die Unterlagen geben?</de> They are never stressed and never
    stand at the beginning of a sentence.</p>`,

  items: [
    {
      type: 'gap',
      topic: 'Modalpartikeln', band: 'C1',
      prompt: 'Kannst du mir ___ kurz helfen?',
      gloss: 'Could you give me a quick hand?',
      options: [
        { text: 'mal', correct: true, explanation: '<de>mal</de> macht die Bitte klein und unverbindlich. Ohne Partikel wirkt die Frage im Deutschen schnell fordernd.' },
        { text: 'ja', correct: false, explanation: '<de>ja</de> markiert Bekanntes oder warnt — in einer Bitte klingt es fehl am Platz.' },
        { text: 'wohl', correct: false, explanation: '<de>wohl</de> drückt Vermutung aus. In einer direkten Bitte ergibt das keinen Sinn.' },
      ],
    },
    {
      type: 'gap',
      topic: 'Modalpartikeln', band: 'C1',
      prompt: 'Das hast du mir ___ schon erzählt.',
      gloss: 'You already told me that, remember.',
      options: [
        { text: 'doch', correct: true, explanation: '<de>doch</de> beruft sich auf gemeinsames Wissen: „das wissen wir beide". Ohne die Partikel klingt der Satz wie ein Vorwurf.' },
        { text: 'mal', correct: false, explanation: '<de>mal</de> passt zu Bitten und Aufforderungen, nicht zu einer Feststellung über Bekanntes.' },
        { text: 'eben', correct: false, explanation: '<de>eben</de> drückt Resignation aus („da kann man nichts machen") — hier geht es aber um geteiltes Wissen.' },
      ],
    },
    {
      type: 'gap',
      topic: 'Modalpartikeln', band: 'C1',
      prompt: 'Der Bus ist weg. Dann müssen wir ___ laufen.',
      gloss: 'The bus is gone. Then we will just have to walk.',
      options: [
        { text: 'eben', correct: true, explanation: '<de>eben</de> (süddeutsch <de>halt</de>) signalisiert Resignation: unangenehm, aber nicht zu ändern. Genau der Ton, den „just" hier trägt.' },
        { text: 'doch', correct: false, explanation: '<de>doch</de> würde auf etwas Bekanntes verweisen oder widersprechen — hier geht es aber um Hinnahme.' },
        { text: 'denn', correct: false, explanation: '<de>denn</de> als Partikel steht nur in Fragen.' },
      ],
    },
    {
      type: 'gap',
      topic: 'Modalpartikeln', band: 'C1',
      prompt: 'Was machst du ___ hier?',
      gloss: 'What are you doing here, then?',
      options: [
        { text: 'denn', correct: true, explanation: '<de>denn</de> nimmt der Frage die Schärfe. Ohne die Partikel klingt <de>Was machst du hier?</de> nach einem Verhör.' },
        { text: 'ja', correct: false, explanation: '<de>ja</de> steht nicht in echten Fragen — es markiert Bekanntes in Aussagesätzen.' },
        { text: 'halt', correct: false, explanation: '<de>halt</de> drückt Resignation in Aussagen aus, nicht in Fragen.' },
      ],
    },
    {
      type: 'choice',
      topic: 'Modalpartikeln', band: 'C1',
      prompt: 'Was ändert „mal" in „Schau dir das mal an."?',
      options: [
        { text: 'Es macht die Aufforderung beiläufig und freundlich.', correct: true, explanation: 'Genau die Funktion: die Aufforderung wird klein gemacht. <de>Schau dir das an</de> ohne Partikel klingt wie eine Anweisung.' },
        { text: 'Es bedeutet „einmal", also genau ein Mal.', correct: false, explanation: 'Als Partikel hat <de>mal</de> die Zahlbedeutung verloren — es ist reine Tonfärbung.' },
        { text: 'Es macht die Aufforderung dringender.', correct: false, explanation: 'Genau umgekehrt: <de>mal</de> nimmt Druck heraus, statt ihn aufzubauen.' },
      ],
    },
    {
      type: 'match',
      topic: 'Modalpartikeln', band: 'C1',
      prompt: 'Welche Partikel trägt welchen Ton?',
      pairs: [
        { a: 'mal', b: 'beiläufig, unverbindlich' },
        { a: 'doch', b: 'beruft sich auf Bekanntes' },
        { a: 'eben / halt', b: 'Resignation — nicht zu ändern' },
        { a: 'wohl', b: 'Vermutung — wahrscheinlich' },
      ],
      explanation: 'Partikeln kann man nicht einzeln übersetzen; man lernt sie an Situationen. Wer sie gar nicht benutzt, klingt im Deutschen unhöflich — auch bei sonst fehlerfreier Grammatik.',
      wrongExplanation: '<de>mal</de> = beiläufig. <de>doch</de> = beruft sich auf Bekanntes. <de>eben/halt</de> = Resignation. <de>wohl</de> = Vermutung.',
    },
    {
      type: 'error',
      topic: 'Modalpartikeln', band: 'C1',
      prompt: 'Ein Wort steht an der falschen Stelle — tippe es an.',
      tokens: [
        { text: 'Mal', explanation: '' },
        { text: 'kannst', explanation: 'Das Verb ist korrekt.' },
        { text: 'du', explanation: 'Das Subjekt ist korrekt.' },
        { text: 'mir', explanation: 'Das Dativobjekt ist korrekt.' },
        { text: 'helfen?', explanation: 'Der Infinitiv steht korrekt am Satzende.' },
      ],
      errorIndex: 0,
      explanation: 'Modalpartikeln stehen nie am Satzanfang. <de>mal</de> gehört ins Mittelfeld, hinter Verb und Subjekt: <de>Kannst du mir <b>mal</b> helfen?</de>',
    },
    {
      type: 'build',
      topic: 'Modalpartikeln', band: 'C1',
      prompt: 'Bau den Satz: "Just come round sometime." (freundliche Einladung)',
      words: ['Komm', 'doch', 'mal', 'vorbei', 'bitte'],
      answer: ['Komm', 'doch', 'mal', 'vorbei'],
      explanation: '<de>doch mal</de> zusammen ergibt die typische freundliche Einladung — <de>doch</de> ermutigt, <de>mal</de> macht es unverbindlich. Partikeln lassen sich stapeln, und die Reihenfolge liegt fest.',
      wrongExplanation: 'Richtig: <de>Komm doch mal vorbei.</de> Die Reihenfolge <de>doch mal</de> ist fest — <de>mal doch</de> klingt falsch.',
    },
  ],
};
