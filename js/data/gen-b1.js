/* ---------- B1 exercise templates ----------
   Registered into GEN.B1 for the exercise generator dispatcher.
   ~40+ templates covering 10 grammar topics + Goethe B1 Sprechen patterns.
   Each template × bank items = 50+ unique exercise combos per topic. */

GEN.B1 = [
  // ─── 1. Passiv Präsens (wird + Partizip II) ───────────────────────────

  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Passiv Präsens',
    f: 'answer',
    tpl: '{subj} ___ {pp}.',
    en: '{subj} is being {ppen}.',
    bank: [
      { subj: 'Das Auto', answer: 'wird', pp: 'repariert', ppen: 'repaired' },
      { subj: 'Der Brief', answer: 'wird', pp: 'geschrieben', ppen: 'written' },
      { subj: 'Die Tür', answer: 'wird', pp: 'geöffnet', ppen: 'opened' },
      { subj: 'Der Kuchen', answer: 'wird', pp: 'gebacken', ppen: 'baked' },
      { subj: 'Das Haus', answer: 'wird', pp: 'gebaut', ppen: 'built' },
      { subj: 'Das Problem', answer: 'wird', pp: 'gelöst', ppen: 'solved' },
      { subj: 'Die Frage', answer: 'wird', pp: 'beantwortet', ppen: 'answered' },
      { subj: 'Das Ticket', answer: 'wird', pp: 'gebucht', ppen: 'booked' },
      { subj: 'Das Fenster', answer: 'wird', pp: 'geputzt', ppen: 'cleaned' }
    ],
    wrongs: () => ['ist', 'hat'],
    tip: item => `Passiv Präsens: werden + Partizip II → ${item.subj} wird ${item.pp}.`
  },
  {
    skill: 'grammatik',
    d: 'strong',
    p: 'Passiv Präsens',
    f: 'answer',
    tpl: '{subj} ___ {pp}.',
    en: '{subj} is being {ppen}.',
    bank: [
      { subj: 'Die E-Mail', answer: 'wird', pp: 'gesendet', ppen: 'sent' },
      { subj: 'Das Essen', answer: 'wird', pp: 'gekocht', ppen: 'cooked' },
      { subj: 'Der Film', answer: 'wird', pp: 'gedreht', ppen: 'filmed' },
      { subj: 'Die Rechnung', answer: 'wird', pp: 'bezahlt', ppen: 'paid' },
      { subj: 'Das Paket', answer: 'wird', pp: 'geliefert', ppen: 'delivered' },
      { subj: 'Die Musik', answer: 'wird', pp: 'gespielt', ppen: 'played' }
    ],
    tip: item => `Passiv Präsens: werden + Partizip II → ${item.subj} wird ${item.pp}.`
  },
  {
    skill: 'horen',
    d: 'quick',
    p: 'Passiv Präsens',
    f: 'answer',
    hear: true,
    tpl: '{subj} ___ {pp}.',
    en: '{subj} is being {ppen}.',
    bank: [
      { subj: 'Das Buch', answer: 'wird', pp: 'gelesen', ppen: 'read' },
      { subj: 'Der Tisch', answer: 'wird', pp: 'gedeckt', ppen: 'set' },
      { subj: 'Das Lied', answer: 'wird', pp: 'gesungen', ppen: 'sung' },
      { subj: 'Die Wäsche', answer: 'wird', pp: 'gewaschen', ppen: 'washed' },
      { subj: 'Der Raum', answer: 'wird', pp: 'aufgeräumt', ppen: 'tidied up' },
      { subj: 'Das Spiel', answer: 'wird', pp: 'gewonnen', ppen: 'won' }
    ],
    wrongs: () => ['ist', 'hat'],
    tip: item => `Hör genau hin: ${item.subj} wird ${item.pp}. Passiv = werden + Partizip II.`
  },
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Passiv Präsens (Plural)',
    f: 'answer',
    tpl: 'Die Häuser ___ {pp}.',
    en: 'The houses are being {ppen}.',
    bank: [
      { answer: 'werden', pp: 'gebaut', ppen: 'built' },
      { answer: 'werden', pp: 'renoviert', ppen: 'renovated' },
      { answer: 'werden', pp: 'verkauft', ppen: 'sold' },
      { answer: 'werden', pp: 'vermietet', ppen: 'rented out' },
      { answer: 'werden', pp: 'gestrichen', ppen: 'painted' },
      { answer: 'werden', pp: 'abgerissen', ppen: 'demolished' }
    ],
    wrongs: () => ['wird', 'sind'],
    tip: () => 'Plural-Subjekt → werden (nicht wird). Die Häuser werden gebaut.'
  },

  // ─── 2. Passiv Präteritum (wurde + Partizip II) ───────────────────────

  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Passiv Präteritum',
    f: 'answer',
    tpl: '{subj} ___ {time} {pp}.',
    en: '{subj} was {ppen} {timen}.',
    bank: [
      { subj: 'Das Haus', answer: 'wurde', time: '1990', pp: 'gebaut', ppen: 'built', timen: 'in 1990' },
      {
        subj: 'Der Brief',
        answer: 'wurde',
        time: 'gestern',
        pp: 'geschickt',
        ppen: 'sent',
        timen: 'yesterday'
      },
      { subj: 'Die Brücke', answer: 'wurde', time: '2005', pp: 'eröffnet', ppen: 'opened', timen: 'in 2005' },
      {
        subj: 'Das Buch',
        answer: 'wurde',
        time: 'letztes Jahr',
        pp: 'veröffentlicht',
        ppen: 'published',
        timen: 'last year'
      },
      {
        subj: 'Die Schule',
        answer: 'wurde',
        time: '1960',
        pp: 'gegründet',
        ppen: 'founded',
        timen: 'in 1960'
      },
      { subj: 'Der Film', answer: 'wurde', time: '2010', pp: 'gedreht', ppen: 'filmed', timen: 'in 2010' },
      {
        subj: 'Die Kirche',
        answer: 'wurde',
        time: 'im 18. Jahrhundert',
        pp: 'gebaut',
        ppen: 'built',
        timen: 'in the 18th century'
      },
      { subj: 'Das Gesetz', answer: 'wurde', time: '2020', pp: 'geändert', ppen: 'changed', timen: 'in 2020' }
    ],
    wrongs: () => ['wird', 'war'],
    tip: item => `Passiv Präteritum: wurde + Partizip II → ${item.subj} wurde ${item.pp}.`
  },
  {
    skill: 'grammatik',
    d: 'strong',
    p: 'Passiv Präteritum',
    f: 'answer',
    tpl: '{subj} ___ letztes Jahr {pp}.',
    en: '{subj} was {ppen} last year.',
    bank: [
      { subj: 'Das Museum', answer: 'wurde', pp: 'renoviert', ppen: 'renovated' },
      { subj: 'Die Straße', answer: 'wurde', pp: 'gesperrt', ppen: 'blocked' },
      { subj: 'Der Park', answer: 'wurde', pp: 'eröffnet', ppen: 'opened' },
      { subj: 'Die Firma', answer: 'wurde', pp: 'verkauft', ppen: 'sold' },
      { subj: 'Das Stadion', answer: 'wurde', pp: 'gebaut', ppen: 'built' },
      { subj: 'Der Vertrag', answer: 'wurde', pp: 'unterschrieben', ppen: 'signed' }
    ],
    tip: item => `Passiv Präteritum: wurde + Partizip II → ${item.subj} wurde ${item.pp}.`
  },
  {
    skill: 'horen',
    d: 'quick',
    p: 'Passiv Präteritum',
    f: 'answer',
    hear: true,
    tpl: '{subj} ___ vor zwei Jahren {pp}.',
    en: '{subj} was {ppen} two years ago.',
    bank: [
      { subj: 'Das Krankenhaus', answer: 'wurde', pp: 'gebaut', ppen: 'built' },
      { subj: 'Die Autobahn', answer: 'wurde', pp: 'erweitert', ppen: 'expanded' },
      { subj: 'Der Bahnhof', answer: 'wurde', pp: 'modernisiert', ppen: 'modernized' },
      { subj: 'Die Bibliothek', answer: 'wurde', pp: 'geschlossen', ppen: 'closed' },
      { subj: 'Das Schwimmbad', answer: 'wurde', pp: 'renoviert', ppen: 'renovated' },
      { subj: 'Die Schule', answer: 'wurde', pp: 'erweitert', ppen: 'expanded' }
    ],
    wrongs: () => ['wird', 'war'],
    tip: item => `Hör genau hin: ${item.subj} wurde ${item.pp}. Passiv Prät. = wurde + Partizip II.`
  },
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Passiv Präteritum (Plural)',
    f: 'answer',
    tpl: 'Die Bücher ___ gestern {pp}.',
    en: 'The books were {ppen} yesterday.',
    bank: [
      { answer: 'wurden', pp: 'bestellt', ppen: 'ordered' },
      { answer: 'wurden', pp: 'geliefert', ppen: 'delivered' },
      { answer: 'wurden', pp: 'sortiert', ppen: 'sorted' },
      { answer: 'wurden', pp: 'verkauft', ppen: 'sold' },
      { answer: 'wurden', pp: 'zurückgegeben', ppen: 'returned' },
      { answer: 'wurden', pp: 'aussortiert', ppen: 'sorted out' }
    ],
    wrongs: () => ['wurde', 'waren'],
    tip: () => 'Plural-Subjekt im Passiv Prät. → wurden (nicht wurde).'
  },

  // ─── 3. Plusquamperfekt (hatte/war + Partizip II) ──────────────────────

  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Plusquamperfekt',
    f: 'answer',
    tpl: 'Bevor er ankam, ___ ich schon {pp}.',
    en: 'Before he arrived, I had already {ppen}.',
    bank: [
      { answer: 'hatte', pp: 'gegessen', ppen: 'eaten' },
      { answer: 'hatte', pp: 'geschlafen', ppen: 'slept' },
      { answer: 'hatte', pp: 'gearbeitet', ppen: 'worked' },
      { answer: 'hatte', pp: 'eingekauft', ppen: 'shopped' },
      { answer: 'hatte', pp: 'aufgeräumt', ppen: 'tidied up' },
      { answer: 'hatte', pp: 'gekocht', ppen: 'cooked' },
      { answer: 'hatte', pp: 'angerufen', ppen: 'called' },
      { answer: 'hatte', pp: 'gelesen', ppen: 'read' }
    ],
    wrongs: () => ['war', 'habe'],
    tip: item => `Plusquamperfekt mit haben: hatte + Partizip II → hatte ${item.pp}.`
  },
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Plusquamperfekt (Bewegung)',
    f: 'answer',
    tpl: 'Als ich ankam, ___ sie schon {pp}.',
    en: 'When I arrived, she had already {ppen}.',
    bank: [
      { answer: 'war', pp: 'gegangen', ppen: 'left' },
      { answer: 'war', pp: 'gefahren', ppen: 'driven away' },
      { answer: 'war', pp: 'gelaufen', ppen: 'run away' },
      { answer: 'war', pp: 'geflogen', ppen: 'flown' },
      { answer: 'war', pp: 'gekommen', ppen: 'come' },
      { answer: 'war', pp: 'umgezogen', ppen: 'moved' }
    ],
    wrongs: () => ['hatte', 'ist'],
    tip: item => `Bewegungsverben im Plusquamperfekt: war + Partizip II → war ${item.pp}.`
  },
  {
    skill: 'grammatik',
    d: 'strong',
    p: 'Plusquamperfekt',
    f: 'answer',
    tpl: 'Nachdem er {pp2}, ___ er nach Hause gegangen.',
    en: 'After he had {ppen2}, he went home.',
    bank: [
      { answer: 'hatte', pp2: 'gegessen hatte', ppen2: 'eaten' },
      { answer: 'hatte', pp2: 'gearbeitet hatte', ppen2: 'worked' },
      { answer: 'hatte', pp2: 'eingekauft hatte', ppen2: 'shopped' },
      { answer: 'war', pp2: 'angekommen war', ppen2: 'arrived' },
      { answer: 'war', pp2: 'aufgestanden war', ppen2: 'gotten up' },
      { answer: 'hatte', pp2: 'telefoniert hatte', ppen2: 'called' }
    ],
    tip: item =>
      `Nachdem + Plusquamperfekt: ${item.answer === 'war' ? 'war (Bewegung)' : 'hatte'} + Partizip II.`
  },
  {
    skill: 'lesen',
    d: 'quick',
    p: 'Plusquamperfekt (Lesen)',
    f: 'answer',
    tpl: 'Sie ___ den Zug verpasst, weil sie zu spät aufgestanden {aux}.',
    en: 'She had missed the train because she had gotten up too late.',
    bank: [
      { answer: 'hatte', aux: 'war' },
      { answer: 'hatte', aux: 'war' }
    ],
    wrongs: () => ['war', 'hat'],
    tip: () => 'Sie hatte den Zug verpasst (verpassen → haben). Aufstehen → war aufgestanden (Bewegung).'
  },

  // ─── 4. Konjunktiv II erweitert ───────────────────────────────────────

  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Konjunktiv II (Ratschlag)',
    f: 'answer',
    tpl: 'An deiner Stelle ___ ich {inf}.',
    en: 'If I were you, I would {infen}.',
    bank: [
      { answer: 'würde', inf: 'zum Arzt gehen', infen: 'go to the doctor' },
      { answer: 'würde', inf: 'mehr lernen', infen: 'study more' },
      { answer: 'würde', inf: 'früher aufstehen', infen: 'get up earlier' },
      { answer: 'würde', inf: 'Sport machen', infen: 'do sports' },
      { answer: 'würde', inf: 'weniger arbeiten', infen: 'work less' },
      { answer: 'würde', inf: 'mehr sparen', infen: 'save more' },
      { answer: 'würde', inf: 'Urlaub machen', infen: 'take a vacation' },
      { answer: 'würde', inf: 'die Wahrheit sagen', infen: 'tell the truth' }
    ],
    wrongs: () => ['wäre', 'hätte'],
    tip: () => 'Ratschlag mit Konjunktiv II: An deiner Stelle würde ich + Infinitiv.'
  },
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Konjunktiv II (Wunsch)',
    f: 'answer',
    tpl: 'Wenn ich reich ___, würde ich {inf}.',
    en: 'If I were rich, I would {infen}.',
    bank: [
      { answer: 'wäre', inf: 'um die Welt reisen', infen: 'travel around the world' },
      { answer: 'wäre', inf: 'ein Haus kaufen', infen: 'buy a house' },
      { answer: 'wäre', inf: 'nicht mehr arbeiten', infen: 'not work anymore' },
      { answer: 'wäre', inf: 'viel spenden', infen: 'donate a lot' },
      { answer: 'wäre', inf: 'meiner Familie helfen', infen: 'help my family' },
      { answer: 'wäre', inf: 'ein Restaurant eröffnen', infen: 'open a restaurant' }
    ],
    wrongs: () => ['würde', 'bin'],
    tip: () => 'Irrealer Wunsch: Wenn + Konj. II → wäre (sein), hätte (haben), würde + Infinitiv.'
  },
  {
    skill: 'grammatik',
    d: 'strong',
    p: 'Konjunktiv II',
    f: 'answer',
    tpl: 'Wenn ich mehr Zeit ___, würde ich ein Buch lesen.',
    en: 'If I had more time, I would read a book.',
    bank: [{ answer: 'hätte' }, { answer: 'hätte' }],
    tip: () => 'Konjunktiv II von haben = hätte. Wenn ich mehr Zeit hätte, ...'
  },
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Konjunktiv II (Höflichkeit)',
    f: 'answer',
    tpl: '___ Sie mir bitte helfen?',
    en: 'Could you please help me?',
    bank: [{ answer: 'Könnten' }, { answer: 'Könnten' }],
    wrongs: () => ['Können', 'Konnten'],
    tip: () => 'Höfliche Bitte: Könnten Sie...? (Konjunktiv II von können).'
  },

  // ─── 5. Relativsätze mit Präposition ──────────────────────────────────

  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Relativsätze + Präposition',
    f: 'answer',
    tpl: 'Die Stadt, ___ ich wohne, ist klein.',
    en: 'The city I live in is small.',
    bank: [{ answer: 'in der' }, { answer: 'in der' }],
    wrongs: () => ['in dem', 'in die'],
    tip: () => 'Die Stadt (fem.) → in der. Wohnen in + Dativ → in der Stadt.'
  },
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Relativsätze + Präposition',
    f: 'answer',
    tpl: '{subj}, ___ {verb}, {rest}.',
    en: '{suben}, {verben}, {resten}.',
    bank: [
      {
        subj: 'Der Mann',
        answer: 'mit dem',
        verb: 'ich arbeite',
        rest: 'ist nett',
        suben: 'The man',
        verben: 'I work with',
        resten: 'is nice'
      },
      {
        subj: 'Die Frau',
        answer: 'von der',
        verb: 'ich spreche',
        rest: 'wohnt hier',
        suben: 'The woman',
        verben: 'I am talking about',
        resten: 'lives here'
      },
      {
        subj: 'Das Thema',
        answer: 'über das',
        verb: 'wir diskutieren',
        rest: 'ist wichtig',
        suben: 'The topic',
        verben: 'we are discussing',
        resten: 'is important'
      },
      {
        subj: 'Der Stuhl',
        answer: 'auf dem',
        verb: 'du sitzt',
        rest: 'ist alt',
        suben: 'The chair',
        verben: 'you are sitting on',
        resten: 'is old'
      },
      {
        subj: 'Die Firma',
        answer: 'für die',
        verb: 'er arbeitet',
        rest: 'ist groß',
        suben: 'The company',
        verben: 'he works for',
        resten: 'is big'
      },
      {
        subj: 'Der Freund',
        answer: 'auf den',
        verb: 'ich warte',
        rest: 'kommt bald',
        suben: 'The friend',
        verben: 'I am waiting for',
        resten: 'is coming soon'
      }
    ],
    wrongs: (correct, item) => {
      const pool = ['in der', 'mit dem', 'von der', 'über das', 'auf dem', 'für die', 'auf den', 'in dem'];
      return shuffle(pool.filter(w => w !== correct)).slice(0, 2);
    },
    tip: item => `Relativpronomen richtet sich nach Genus + Präposition: ${item.subj} → ${item.answer}.`
  },
  {
    skill: 'grammatik',
    d: 'strong',
    p: 'Relativsätze + Präposition',
    f: 'answer',
    tpl: 'Das Haus, ___ er wohnt, ist groß.',
    en: 'The house he lives in is big.',
    bank: [{ answer: 'in dem' }, { answer: 'in dem' }],
    tip: () => 'Das Haus (neutr.) + wohnen in + Dativ → in dem.'
  },
  {
    skill: 'lesen',
    d: 'quick',
    p: 'Relativsätze + Präposition (Lesen)',
    f: 'answer',
    tpl: 'Die Kollegin, ___ ich das Buch geliehen habe, gibt es morgen zurück.',
    en: 'The colleague I lent the book to is returning it tomorrow.',
    bank: [{ answer: 'der' }, { answer: 'der' }],
    wrongs: () => ['die', 'dem'],
    tip: () => 'Die Kollegin (fem.) + leihen + Dativ → der. Ich habe der Kollegin das Buch geliehen.'
  },

  // ─── 6. Konnektoren (obwohl, während, bevor, nachdem) ─────────────────

  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Konnektoren',
    f: 'answer',
    tpl: '___ es regnet, gehen wir spazieren.',
    en: 'Although it is raining, we are going for a walk.',
    bank: [{ answer: 'Obwohl' }, { answer: 'Obwohl' }],
    wrongs: () => ['Weil', 'Wenn'],
    tip: () => 'Obwohl = although/even though. Trotz des Widerspruchs: Es regnet, aber wir gehen.'
  },
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Konnektoren',
    f: 'answer',
    tpl: '___ {aktion1}, {aktion2}.',
    en: '{en}',
    bank: [
      {
        answer: 'Während',
        aktion1: 'ich koche',
        aktion2: 'hört er Musik',
        en: 'While I cook, he listens to music.'
      },
      {
        answer: 'Bevor',
        aktion1: 'du gehst',
        aktion2: 'räum bitte auf',
        en: 'Before you go, please tidy up.'
      },
      {
        answer: 'Nachdem',
        aktion1: 'er gegessen hatte',
        aktion2: 'ging er spazieren',
        en: 'After he had eaten, he went for a walk.'
      },
      {
        answer: 'Seitdem',
        aktion1: 'sie hier wohnt',
        aktion2: 'fühlt sie sich wohl',
        en: 'Since she has lived here, she has felt comfortable.'
      },
      {
        answer: 'Sobald',
        aktion1: 'ich fertig bin',
        aktion2: 'rufe ich dich an',
        en: 'As soon as I am done, I will call you.'
      },
      {
        answer: 'Solange',
        aktion1: 'du hier bist',
        aktion2: 'bleibe ich auch',
        en: 'As long as you are here, I will stay too.'
      }
    ],
    wrongs: correct => {
      const pool = ['Obwohl', 'Während', 'Bevor', 'Nachdem', 'Seitdem', 'Sobald', 'Solange', 'Weil'];
      return shuffle(pool.filter(w => w !== correct)).slice(0, 2);
    },
    tip: item => `${item.answer}: temporaler/konzessiver Konnektor mit Nebensatz (Verb am Ende).`
  },
  {
    skill: 'grammatik',
    d: 'strong',
    p: 'Konnektoren',
    f: 'answer',
    tpl: '___ er ankam, hatte ich schon alles vorbereitet.',
    en: 'Before he arrived, I had already prepared everything.',
    bank: [{ answer: 'Bevor' }, { answer: 'Bevor' }],
    tip: () => 'Bevor = before. Nebensatz: Verb am Ende → Bevor er ankam, ...'
  },
  {
    skill: 'horen',
    d: 'quick',
    p: 'Konnektoren (Hören)',
    f: 'answer',
    hear: true,
    tpl: '___ es kalt ist, ziehe ich eine Jacke an.',
    en: 'Because it is cold, I put on a jacket.',
    bank: [{ answer: 'Weil' }, { answer: 'Weil' }],
    wrongs: () => ['Obwohl', 'Während'],
    tip: () => 'Weil = because. Hör genau hin: Weil es kalt ist, ziehe ich eine Jacke an.'
  },

  // ─── 7. um...zu vs damit ──────────────────────────────────────────────

  {
    skill: 'grammatik',
    d: 'quick',
    p: 'um...zu / damit',
    f: 'answer',
    tpl: 'Ich lerne Deutsch, ___ in Deutschland zu arbeiten.',
    en: 'I am learning German in order to work in Germany.',
    bank: [{ answer: 'um' }, { answer: 'um' }],
    wrongs: () => ['damit', 'weil'],
    tip: () => 'Gleiches Subjekt → um...zu + Infinitiv. Ich lerne, um zu arbeiten.'
  },
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'um...zu / damit',
    f: 'answer',
    tpl: '{aktion}, ___ {zweck}.',
    en: '{en}',
    bank: [
      {
        answer: 'damit',
        aktion: 'Ich spreche langsam',
        zweck: 'du mich verstehst',
        en: 'I speak slowly so that you understand me.'
      },
      {
        answer: 'damit',
        aktion: 'Sie erklärt es nochmal',
        zweck: 'alle es verstehen',
        en: 'She explains it again so that everyone understands.'
      },
      {
        answer: 'um',
        aktion: 'Er fährt in die Stadt',
        zweck: 'einzukaufen',
        en: 'He drives to the city in order to shop.'
      },
      {
        answer: 'um',
        aktion: 'Ich stehe früh auf',
        zweck: 'den Zug zu erreichen',
        en: 'I get up early in order to catch the train.'
      },
      {
        answer: 'damit',
        aktion: 'Er macht das Licht an',
        zweck: 'die Kinder besser sehen',
        en: 'He turns the light on so that the children can see better.'
      },
      {
        answer: 'um',
        aktion: 'Sie geht joggen',
        zweck: 'fit zu bleiben',
        en: 'She goes jogging in order to stay fit.'
      }
    ],
    wrongs: correct => {
      if (correct === 'um') return ['damit', 'weil'];
      return ['um', 'weil'];
    },
    tip: item =>
      item.answer === 'um'
        ? 'Gleiches Subjekt → um...zu + Infinitiv.'
        : 'Verschiedene Subjekte → damit + konjugiertes Verb.'
  },
  {
    skill: 'grammatik',
    d: 'strong',
    p: 'um...zu / damit',
    f: 'answer',
    tpl: 'Ich spare Geld, ___ mir ein Auto zu kaufen.',
    en: 'I am saving money in order to buy a car.',
    bank: [{ answer: 'um' }, { answer: 'um' }],
    tip: () => 'Gleiches Subjekt (ich spare / ich kaufe) → um...zu.'
  },
  {
    skill: 'schreiben',
    d: 'strong',
    p: 'um...zu / damit (Schreiben)',
    f: 'answer',
    tpl: 'Er öffnet das Fenster, ___ frische Luft hereinkommt.',
    en: 'He opens the window so that fresh air comes in.',
    bank: [{ answer: 'damit' }, { answer: 'damit' }],
    tip: () => 'Verschiedene Subjekte (er öffnet / Luft kommt) → damit + Nebensatz mit Verb am Ende.'
  },

  // ─── 8. Genitiv ───────────────────────────────────────────────────────

  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Genitiv',
    f: 'answer',
    tpl: 'Das Auto ___ Nachbarn ist rot.',
    en: "The neighbor's car is red.",
    bank: [{ answer: 'des' }, { answer: 'des' }],
    wrongs: () => ['dem', 'den'],
    tip: () => 'Genitiv maskulin: des Nachbarn. Das Auto des Nachbarn ist rot.'
  },
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Genitiv',
    f: 'answer',
    tpl: 'Das ist das Büro ___ {gen}.',
    en: "This is {genen}'s office.",
    bank: [
      { answer: 'des', gen: 'Chefs', genen: 'the boss' },
      { answer: 'der', gen: 'Lehrerin', genen: 'the teacher' },
      { answer: 'des', gen: 'Arztes', genen: 'the doctor' },
      { answer: 'der', gen: 'Kollegin', genen: 'the colleague' },
      { answer: 'des', gen: 'Direktors', genen: 'the director' },
      { answer: 'der', gen: 'Sekretärin', genen: 'the secretary' }
    ],
    wrongs: correct => {
      if (correct === 'des') return ['der', 'dem'];
      return ['des', 'dem'];
    },
    tip: item =>
      item.answer === 'des'
        ? `Genitiv maskulin/neutrum: des + -(e)s. Das Büro des ${item.gen}.`
        : `Genitiv feminin: der. Das Büro der ${item.gen}.`
  },
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Genitiv (Präposition)',
    f: 'answer',
    tpl: '___ des Regens bleiben wir zu Hause.',
    en: 'Because of the rain, we stay at home.',
    bank: [{ answer: 'Wegen' }, { answer: 'Wegen' }],
    wrongs: () => ['Trotz', 'Für'],
    tip: () => 'Wegen + Genitiv = because of. Wegen des Regens...'
  },
  {
    skill: 'grammatik',
    d: 'strong',
    p: 'Genitiv (Präposition)',
    f: 'answer',
    tpl: '___ der Kälte ziehen wir warme Kleidung an.',
    en: 'Because of the cold, we put on warm clothes.',
    bank: [{ answer: 'Wegen' }, { answer: 'Wegen' }],
    tip: () => 'Wegen + Genitiv: Wegen der Kälte (feminin → der).'
  },

  // ─── 9. n-Deklination ─────────────────────────────────────────────────

  {
    skill: 'grammatik',
    d: 'quick',
    p: 'n-Deklination',
    f: 'answer',
    tpl: 'Ich helfe ___ {nomen}.',
    en: 'I help the {nomenen}.',
    bank: [
      { answer: 'dem', nomen: 'Kollegen', nomenen: 'colleague' },
      { answer: 'dem', nomen: 'Kunden', nomenen: 'customer' },
      { answer: 'dem', nomen: 'Studenten', nomenen: 'student' },
      { answer: 'dem', nomen: 'Nachbarn', nomenen: 'neighbor' },
      { answer: 'dem', nomen: 'Jungen', nomenen: 'boy' },
      { answer: 'dem', nomen: 'Praktikanten', nomenen: 'intern' }
    ],
    wrongs: () => ['den', 'der'],
    tip: item => `n-Deklination + Dativ: dem ${item.nomen}. Helfen verlangt Dativ.`
  },
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'n-Deklination (Akkusativ)',
    f: 'answer',
    tpl: 'Ich sehe ___ {nomen}.',
    en: 'I see the {nomenen}.',
    bank: [
      { answer: 'den', nomen: 'Kollegen', nomenen: 'colleague' },
      { answer: 'den', nomen: 'Kunden', nomenen: 'customer' },
      { answer: 'den', nomen: 'Studenten', nomenen: 'student' },
      { answer: 'den', nomen: 'Nachbarn', nomenen: 'neighbor' },
      { answer: 'den', nomen: 'Jungen', nomenen: 'boy' },
      { answer: 'den', nomen: 'Praktikanten', nomenen: 'intern' }
    ],
    wrongs: () => ['dem', 'der'],
    tip: item => `n-Deklination + Akkusativ: den ${item.nomen}. Sehen verlangt Akkusativ.`
  },
  {
    skill: 'grammatik',
    d: 'strong',
    p: 'n-Deklination',
    f: 'answer',
    tpl: 'Wie ist der ___ des Studenten?',
    en: "What is the student's name?",
    bank: [{ answer: 'Name' }, { answer: 'Name' }],
    hint: () => 'Na',
    tip: () => 'n-Deklination: der Name → des Namens (Genitiv). Name gehört zur n-Deklination.'
  },
  {
    skill: 'lesen',
    d: 'quick',
    p: 'n-Deklination (Lesen)',
    f: 'answer',
    tpl: 'Fragen Sie bitte ___ Herrn Müller.',
    en: 'Please ask Mr. Müller.',
    bank: [{ answer: 'den' }, { answer: 'den' }],
    wrongs: () => ['dem', 'der'],
    tip: () => 'Herr → n-Deklination: den Herrn (Akk.), dem Herrn (Dat.). Fragen + Akkusativ.'
  },

  // ─── 10. Nominalisierung ──────────────────────────────────────────────

  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Nominalisierung',
    f: 'answer',
    tpl: '___ dauert lange.',
    en: '{en} takes a long time.',
    bank: [
      { answer: 'Das Lernen', en: 'Learning' },
      { answer: 'Das Testen', en: 'Testing' },
      { answer: 'Das Warten', en: 'Waiting' },
      { answer: 'Das Kochen', en: 'Cooking' },
      { answer: 'Das Üben', en: 'Practicing' },
      { answer: 'Das Planen', en: 'Planning' }
    ],
    wrongs: correct => {
      const pool = ['Das Lernen', 'Das Testen', 'Das Warten', 'Das Kochen', 'Das Üben', 'Das Planen'];
      return shuffle(pool.filter(w => w !== correct)).slice(0, 2);
    },
    tip: () => 'Nominalisierung: Verb → das + Infinitiv (immer Neutrum). Das Lernen, das Kochen...'
  },
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Nominalisierung (beim + Infinitiv)',
    f: 'answer',
    tpl: 'Beim ___ höre ich Musik.',
    en: 'While {en}, I listen to music.',
    bank: [
      { answer: 'Arbeiten', en: 'working' },
      { answer: 'Kochen', en: 'cooking' },
      { answer: 'Joggen', en: 'jogging' },
      { answer: 'Putzen', en: 'cleaning' },
      { answer: 'Lesen', en: 'reading' },
      { answer: 'Fahren', en: 'driving' }
    ],
    wrongs: correct => {
      const pool = ['Arbeiten', 'Kochen', 'Joggen', 'Putzen', 'Lesen', 'Fahren'];
      return shuffle(pool.filter(w => w !== correct)).slice(0, 2);
    },
    tip: () => 'Beim + nominalisierter Infinitiv = while doing something. Beim Kochen = while cooking.'
  },
  {
    skill: 'grammatik',
    d: 'strong',
    p: 'Nominalisierung',
    f: 'answer',
    tpl: 'Die ___ ist sehr wichtig.',
    en: 'The {en} is very important.',
    bank: [
      { answer: 'Erfahrung', en: 'experience' },
      { answer: 'Ausbildung', en: 'training' },
      { answer: 'Vorbereitung', en: 'preparation' },
      { answer: 'Entscheidung', en: 'decision' },
      { answer: 'Entwicklung', en: 'development' },
      { answer: 'Bedeutung', en: 'meaning' }
    ],
    tip: item => `Nominalisierung: die ${item.answer} (feminin, -ung Endung → immer die).`
  },
  {
    skill: 'schreiben',
    d: 'strong',
    p: 'Nominalisierung (Schreiben)',
    f: 'answer',
    tpl: 'Zum ___ braucht man viel Geduld.',
    en: 'For {en}, you need a lot of patience.',
    bank: [
      { answer: 'Lernen', en: 'learning' },
      { answer: 'Arbeiten', en: 'working' },
      { answer: 'Kochen', en: 'cooking' },
      { answer: 'Programmieren', en: 'programming' },
      { answer: 'Schreiben', en: 'writing' },
      { answer: 'Üben', en: 'practicing' }
    ],
    tip: () => 'Zum + nominalisierter Infinitiv: zum Lernen, zum Arbeiten (zu + dem → zum).'
  },

  // ─── Goethe B1 Sprechen: Gemeinsam planen ─────────────────────────────

  {
    skill: 'sprechen',
    d: 'special',
    p: 'Gemeinsam planen',
    f: 'de',
    tpl: '',
    en: '',
    bank: [
      {
        de: 'Wollen wir am Samstag zusammen kochen?',
        en: 'Shall we cook together on Saturday?',
        tip: 'Vorschlag: Wollen wir + Zeitangabe + Aktivität.'
      },
      {
        de: 'Ich schlage vor, dass wir uns um 10 Uhr treffen.',
        en: "I suggest that we meet at 10 o'clock.",
        tip: 'Vorschlag: Ich schlage vor, dass + Nebensatz.'
      },
      {
        de: 'Hast du am Wochenende Zeit?',
        en: 'Do you have time on the weekend?',
        tip: 'Frage nach Verfügbarkeit: Hast du + Zeitangabe + Zeit?'
      },
      {
        de: 'Das ist eine gute Idee! Einverstanden.',
        en: "That's a good idea! Agreed.",
        tip: 'Zustimmung: Das ist eine gute Idee! Einverstanden.'
      },
      {
        de: 'Leider passt mir der Termin nicht. Können wir einen anderen Tag nehmen?',
        en: "Unfortunately, the date doesn't work for me. Can we pick another day?",
        tip: 'Ablehnung + Alternative: Leider passt mir ... nicht. Können wir ...?'
      },
      {
        de: 'Wer bringt was mit? Ich kann den Kuchen mitbringen.',
        en: 'Who brings what? I can bring the cake.',
        tip: 'Aufgabenverteilung: Wer bringt was mit? Ich kann ... mitbringen.'
      }
    ]
  },

  // ─── Goethe B1 Sprechen: Präsentation ─────────────────────────────────

  {
    skill: 'sprechen',
    d: 'special',
    p: 'Präsentation',
    f: 'de',
    tpl: '',
    en: '',
    bank: [
      {
        de: 'Ich möchte über das Thema Gesundheit sprechen.',
        en: 'I would like to talk about the topic of health.',
        tip: 'Einleitung: Ich möchte über + Thema + sprechen.'
      },
      {
        de: 'In meinem Heimatland ist das Thema sehr wichtig.',
        en: 'In my home country, this topic is very important.',
        tip: 'Bezug zum Heimatland: In meinem Heimatland ...'
      },
      {
        de: 'Meine persönliche Erfahrung ist, dass Sport sehr hilft.',
        en: 'My personal experience is that sport helps a lot.',
        tip: 'Persönliche Erfahrung: Meine persönliche Erfahrung ist, dass ...'
      },
      {
        de: 'Es gibt Vorteile und Nachteile.',
        en: 'There are advantages and disadvantages.',
        tip: 'Argumentation: Es gibt Vorteile und Nachteile.'
      },
      {
        de: 'Zum Schluss möchte ich sagen, dass jeder selbst entscheiden muss.',
        en: 'In conclusion, I would like to say that everyone must decide for themselves.',
        tip: 'Schluss: Zum Schluss möchte ich sagen, dass ...'
      },
      {
        de: 'Vielen Dank für Ihre Aufmerksamkeit. Haben Sie Fragen?',
        en: 'Thank you for your attention. Do you have any questions?',
        tip: 'Abschluss: Vielen Dank für Ihre Aufmerksamkeit.'
      }
    ]
  },

  // ─── Goethe B1 Sprechen: Reagieren ─────────────────────────────────────

  {
    skill: 'sprechen',
    d: 'special',
    p: 'Reagieren',
    f: 'de',
    tpl: '',
    en: '',
    bank: [
      {
        de: 'Das finde ich sehr interessant.',
        en: 'I find that very interesting.',
        tip: 'Positive Reaktion: Das finde ich + Adjektiv.'
      },
      {
        de: 'Ich habe eine Frage zu deinem Vortrag.',
        en: 'I have a question about your presentation.',
        tip: 'Nachfrage: Ich habe eine Frage zu + Dativ.'
      },
      {
        de: 'Da bin ich anderer Meinung.',
        en: 'I have a different opinion on that.',
        tip: 'Widerspruch (höflich): Da bin ich anderer Meinung.'
      },
      {
        de: 'Könntest du das bitte genauer erklären?',
        en: 'Could you please explain that in more detail?',
        tip: 'Nachfrage: Könntest du ... genauer erklären?'
      },
      {
        de: 'Ich stimme dir zu. Das sehe ich auch so.',
        en: 'I agree with you. I see it the same way.',
        tip: 'Zustimmung: Ich stimme dir zu. Das sehe ich auch so.'
      },
      {
        de: 'Ich möchte noch etwas ergänzen.',
        en: 'I would like to add something.',
        tip: 'Ergänzung: Ich möchte noch etwas ergänzen.'
      }
    ]
  },

  // ─── Extra Hören templates ─────────────────────────────────────────────

  {
    skill: 'horen',
    d: 'quick',
    p: 'Konjunktiv II (Hören)',
    f: 'answer',
    hear: true,
    tpl: 'An deiner Stelle ___ ich mehr Sport machen.',
    en: 'If I were you, I would do more sport.',
    bank: [{ answer: 'würde' }, { answer: 'würde' }],
    wrongs: () => ['werde', 'wäre'],
    tip: () => 'Hör genau hin: An deiner Stelle würde ich... Konjunktiv II = würde + Infinitiv.'
  },

  // ─── Extra Lesen / Schreiben templates ─────────────────────────────────

  {
    skill: 'lesen',
    d: 'quick',
    p: 'Genitiv (Lesen)',
    f: 'answer',
    tpl: 'Die Ergebnisse ___ Untersuchung waren überraschend.',
    en: 'The results of the investigation were surprising.',
    bank: [{ answer: 'der' }, { answer: 'der' }],
    wrongs: () => ['die', 'des'],
    tip: () => 'Die Untersuchung (fem.) → Genitiv: der Untersuchung.'
  },
  {
    skill: 'schreiben',
    d: 'strong',
    p: 'Konnektoren (Schreiben)',
    f: 'answer',
    tpl: '___ ich den Kurs beendet habe, mache ich die Prüfung.',
    en: 'After I have finished the course, I will take the exam.',
    bank: [{ answer: 'Nachdem' }, { answer: 'Nachdem' }],
    tip: () => 'Nachdem + Perfekt/Plusquamperfekt im Nebensatz → Verb am Ende.'
  },
  {
    skill: 'horen',
    d: 'quick',
    p: 'Nominalisierung (Hören)',
    f: 'answer',
    hear: true,
    tpl: '___ Schwimmen ist gesund.',
    en: 'Swimming is healthy.',
    bank: [{ answer: 'Das' }, { answer: 'Das' }],
    wrongs: () => ['Die', 'Der'],
    tip: () => 'Nominalisierter Infinitiv = immer Neutrum → Das Schwimmen.'
  }
];
