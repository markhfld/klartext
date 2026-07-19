// The placement diagnostic.
//
// Deliberately spans A2 to C2 and is deliberately not passable — the point is to
// find where recognition breaks down, not to produce a score. Items are ordered
// easy → hard so the run feels fair rather than punishing, and each still gets a
// real explanation, because a diagnostic she learns nothing from is a waste of
// twenty questions.
//
// Topics match the unit topics exactly, so placement results feed the same
// per-topic level readout the units do.

const q = (band, topic, prompt, gloss, options) => ({
  type: prompt.includes('___') ? 'gap' : 'choice',
  band, topic, topicName: topic, prompt, gloss, options,
});

export default [
  q('A2', 'Artikel & Genus', '___ Wohnung ist klein.', 'The flat is small.', [
    { text: 'Die', correct: true, explanation: 'Nomen auf <de>-ung</de> sind ausnahmslos feminin.' },
    { text: 'Der', correct: false, explanation: 'Maskulin — <de>Wohnung</de> ist feminin, wie alle <de>-ung</de>-Nomen.' },
    { text: 'Das', correct: false, explanation: 'Neutrum — die Endung <de>-ung</de> macht das Wort feminin.' },
  ]),

  q('A2', 'Kasus', 'Ich sehe ___ Mann.', 'I see the man.', [
    { text: 'den', correct: true, explanation: 'Akkusativ maskulin. Nur Maskulinum verändert sich im Akkusativ.' },
    { text: 'der', correct: false, explanation: 'Nominativ — das wäre das Subjekt, hier ist der Mann aber Objekt.' },
    { text: 'dem', correct: false, explanation: 'Dativ. <de>sehen</de> verlangt Akkusativ.' },
  ]),

  q('A2', 'Perfekt', 'Sie ___ gestern nach Berlin gefahren.', 'She travelled to Berlin yesterday.', [
    { text: 'ist', correct: true, explanation: 'Bewegungsverben mit Ortswechsel bilden das Perfekt mit <de>sein</de>.' },
    { text: 'hat', correct: false, explanation: '<de>fahren</de> ist ein Bewegungsverb — Perfekt mit <de>sein</de>, nicht <de>haben</de>.' },
    { text: 'war', correct: false, explanation: 'Das ergäbe Plusquamperfekt und bräuchte <de>gewesen</de>.' },
  ]),

  q('B1', 'Wortstellung', 'Heute ___ ich keine Zeit.', 'Today I have no time.', [
    { text: 'habe', correct: true, explanation: '<de>Heute</de> besetzt Position 1, das Verb bleibt auf Position 2, das Subjekt rutscht dahinter.' },
    { text: 'ich habe', correct: false, explanation: 'Dann stünde das Verb auf Position 3. Im Deutschen ist Position 2 für das Verb reserviert.' },
    { text: 'habe ich nicht', correct: false, explanation: 'Doppelte Verneinung mit <de>keine</de> — eine reicht.' },
  ]),

  q('B1', 'Adjektivendungen', 'Das ist ein gut___ Buch.', 'That is a good book.', [
    { text: '-es', correct: true, explanation: '<de>ein</de> kann das neutrale <de>-s</de> nicht zeigen, also übernimmt das Adjektiv den Marker.' },
    { text: '-e', correct: false, explanation: 'Das wäre richtig nach <de>das</de>. Nach <de>ein</de> fehlt der Marker noch.' },
    { text: '-en', correct: false, explanation: '<de>-en</de> gilt fast überall — aber nicht im Nominativ Singular.' },
  ]),

  q('B1', 'Präpositionen', 'Wir warten ___ den Bus.', 'We are waiting for the bus.', [
    { text: 'auf', correct: true, explanation: '<de>warten auf + Akkusativ</de> — feste Verb-Präposition-Verbindung, die man als Block lernt.' },
    { text: 'für', correct: false, explanation: 'Naheliegend vom Englischen her, aber <de>warten</de> verlangt <de>auf</de>.' },
    { text: 'an', correct: false, explanation: '<de>an</de> passt zu <de>denken an</de>, nicht zu <de>warten</de>.' },
  ]),

  q('B1', 'Konnektoren', 'Er kam nicht, ___ er krank war.', 'He did not come because he was ill.', [
    { text: 'weil', correct: true, explanation: 'Subjunktion — das Verb wandert ans Satzende (<de>krank war</de>).' },
    { text: 'denn', correct: false, explanation: 'Gleiche Bedeutung, aber <de>denn</de> lässt die Wortstellung unverändert: <de>denn er war krank</de>.' },
    { text: 'deshalb', correct: false, explanation: 'Das nennt die Folge, nicht den Grund — die Logik kippt.' },
  ]),

  q('B2', 'Kasus', 'Ich danke ___ Kollegen für die Hilfe.', 'I thank the colleagues for their help.', [
    { text: 'den', correct: true, explanation: '<de>danken</de> gehört zu den Dativverben; Dativ Plural ist <de>den</de>.' },
    { text: 'die', correct: false, explanation: 'Akkusativ Plural — <de>danken</de> verlangt aber Dativ.' },
    { text: 'der', correct: false, explanation: 'Genitiv Plural oder Dativ Singular feminin; beides passt hier nicht.' },
  ]),

  q('B2', 'Passiv', 'Das Formular ___ gestern unterschrieben.', 'The form was signed yesterday.', [
    { text: 'wurde', correct: true, explanation: 'Passiv Präteritum: <de>werden</de> + Partizip II.' },
    { text: 'war', correct: false, explanation: 'Das beschreibt einen Zustand, nicht den Vorgang.' },
    { text: 'hatte', correct: false, explanation: '<de>haben</de> bildet Aktiv-Perfekt, kein Passiv.' },
  ]),

  q('B2', 'Konjunktiv II', '___ Sie mir bitte helfen?', 'Could you help me, please?', [
    { text: 'Könnten', correct: true, explanation: 'Konjunktiv II — die höfliche Standardform für Bitten.' },
    { text: 'Konnten', correct: false, explanation: 'Präteritum Indikativ: „waren Sie damals in der Lage?"' },
    { text: 'Können', correct: false, explanation: 'Nicht falsch, aber deutlich direkter als der Konjunktiv.' },
  ]),

  q('B2', 'Verben mit Präposition', 'Sie leidet ___ starken Kopfschmerzen.', 'She suffers from severe headaches.', [
    { text: 'unter', correct: true, explanation: '<de>leiden unter + Dativ</de> für Beschwerden; <de>leiden an</de> steht eher bei Krankheiten.' },
    { text: 'von', correct: false, explanation: '<de>von</de> passt nicht — die Verbindung ist fest.' },
    { text: 'mit', correct: false, explanation: '<de>mit</de> ergibt „zusammen mit den Kopfschmerzen".' },
  ]),

  q('B2', 'Wortbildung', 'Was bedeutet „unverzichtbar"?', null, [
    { text: 'etwas, auf das man nicht verzichten kann', correct: true, explanation: 'Zerlegt: <de>un-</de> (nicht) + <de>verzicht-</de> (do without) + <de>-bar</de> (-able). Die Bausteine sind die schnellste Route zu neuem Wortschatz.' },
    { text: 'etwas, das man nicht sehen kann', correct: false, explanation: 'Das wäre <de>unsichtbar</de>. Der Stamm hier ist <de>verzichten</de>.' },
    { text: 'etwas, das nicht erlaubt ist', correct: false, explanation: 'Das wäre <de>unzulässig</de>.' },
  ]),

  q('C1', 'Konjunktiv I', 'Der Patient gibt an, er ___ seit Tagen Schmerzen.', 'The patient states he has had pain for days.', [
    { text: 'habe', correct: true, explanation: 'Konjunktiv I markiert die Aussage als Bericht — Standard in Anamnese und Journalismus.' },
    { text: 'hat', correct: false, explanation: 'Indikativ stellt es als Tatsache dar; der Konjunktiv hält Distanz.' },
    { text: 'hätte', correct: false, explanation: 'Konjunktiv II braucht man nur, wenn Konjunktiv I wie der Indikativ aussähe.' },
  ]),

  q('C1', 'Partizipialattribute', 'Was bedeutet „die gestern durchgeführte Untersuchung"?', null, [
    { text: 'die Untersuchung, die gestern durchgeführt wurde', correct: true, explanation: 'Partizip II = passiv und abgeschlossen; aufgelöst ergibt es einen Relativsatz im Passiv.' },
    { text: 'die Untersuchung, die gestern etwas durchführte', correct: false, explanation: 'Das wäre aktiv und bräuchte Partizip I.' },
    { text: 'die Untersuchung, die morgen durchgeführt wird', correct: false, explanation: '<de>gestern</de> schließt Zukunft aus.' },
  ]),

  q('C1', 'Nominalstil', '___ Vorliegen der Befunde wird entschieden.', 'A decision will be made once the results are available.', [
    { text: 'Nach', correct: true, explanation: 'Vor einem nominalisierten Verb steht die Präposition <de>nach</de>, nicht die Subjunktion <de>nachdem</de>.' },
    { text: 'Nachdem', correct: false, explanation: '<de>nachdem</de> verlangt einen vollständigen Nebensatz mit Verb.' },
    { text: 'Seit', correct: false, explanation: 'Das verschiebt die Bedeutung zu einer laufenden Dauer.' },
  ]),

  q('C1', 'Passiv', 'Der Wert ___ sich leicht bestimmen.', 'The value can easily be determined.', [
    { text: 'lässt', correct: true, explanation: '<de>sich lassen</de> + Infinitiv — Passiversatz mit der Bedeutung Möglichkeit.' },
    { text: 'ist', correct: false, explanation: 'Mit <de>ist</de> bräuchte es <de>zu</de>, und das hieße Pflicht statt Möglichkeit.' },
    { text: 'wird', correct: false, explanation: 'Dann müsste <de>sich</de> weg und ein Partizip her.' },
  ]),

  q('C1', 'Modalpartikeln', 'Was ändert „denn" in „Was machst du denn hier?"?', null, [
    { text: 'Es nimmt der Frage die Schärfe.', correct: true, explanation: 'Ohne Partikel klingt die Frage wie ein Verhör; <de>denn</de> macht sie beiläufig.' },
    { text: 'Es macht die Frage vorwurfsvoller.', correct: false, explanation: 'Umgekehrt — <de>denn</de> mildert.' },
    { text: 'Es bedeutet „weil".', correct: false, explanation: 'Das ist <de>denn</de> als Konjunktion. Als Partikel in Fragen hat es nur Tonfunktion.' },
  ]),

  q('C1', 'Konnektoren', '___ mehr man übt, desto sicherer wird man.', 'The more you practise, the more confident you become.', [
    { text: 'Je', correct: true, explanation: 'Zweiteilig: <de>je … desto</de>. <de>desto</de> allein steht nie.' },
    { text: 'Wenn', correct: false, explanation: '<de>desto</de> verlangt zwingend ein <de>je</de> im ersten Teil.' },
    { text: 'Umso', correct: false, explanation: '<de>umso</de> gehört in den zweiten Teil, nicht in den ersten.' },
  ]),

  q('C2', 'Bedeutungsnuancen', 'Welcher Satz ist idiomatisch korrekt?', null, [
    { text: 'Ich habe erst gestern davon erfahren.', correct: true, explanation: '<de>erst</de> = nicht früher als. <de>nur</de> würde die Menge begrenzen, nicht den Zeitpunkt.' },
    { text: 'Ich habe nur gestern davon erfahren.', correct: false, explanation: 'Das hieße: an keinem anderen Tag — eine Mengenaussage, nicht die gemeinte Zeitaussage.' },
    { text: 'Ich habe schon gestern davon erfahren nicht.', correct: false, explanation: 'Die Verneinung steht an der falschen Stelle.' },
  ]),

  q('C2', 'Idiomatik', 'Was bedeutet „etwas auf die lange Bank schieben"?', null, [
    { text: 'etwas immer wieder aufschieben', correct: true, explanation: 'Feste Wendung für Prokrastination. Aus den Einzelwörtern nicht erschließbar — genau das macht Idiomatik zur C2-Hürde.' },
    { text: 'etwas gründlich vorbereiten', correct: false, explanation: 'Die Wendung ist eindeutig negativ konnotiert.' },
    { text: 'etwas öffentlich diskutieren', correct: false, explanation: 'Die „Bank" ist hier keine Sitzbank in der Öffentlichkeit — der Ausdruck stammt aus dem Gerichtswesen.' },
  ]),
];
