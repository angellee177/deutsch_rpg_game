/* ---------- A2 exercise templates ---------- */
GEN.A2 = [
  /* ================================================================
     1. Reflexivverben — sich freuen, sich ärgern, sich interessieren
     ================================================================ */
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Reflexivverben',
    f: 'answer',
    tpl: 'Ich ___ mich auf den Urlaub.',
    en: 'I am looking forward to the vacation.',
    bank: [
      { answer: 'freue', inf: 'sich freuen', prep: 'auf' },
      { answer: 'ärgere', inf: 'sich ärgern', prep: 'über' },
      { answer: 'interessiere', inf: 'sich interessieren', prep: 'für' },
      { answer: 'erinnere', inf: 'sich erinnern', prep: 'an' },
      { answer: 'kümmere', inf: 'sich kümmern', prep: 'um' },
      { answer: 'beschäftige', inf: 'sich beschäftigen', prep: 'mit' }
    ],
    wrongs: (c, item) => {
      const pool = ['freue', 'ärgere', 'interessiere', 'erinnere', 'kümmere', 'beschäftige'];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: item => `<b>${item.inf}</b> + <i>${item.prep}</i>`
  },
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Reflexivverben',
    f: 'answer',
    tpl: '{subj} ___ {pron} für Musik.',
    en: '{subj} is interested in music.',
    bank: [
      { answer: 'interessiert', pron: 'sich', subj: 'Er' },
      { answer: 'interessiere', pron: 'mich', subj: 'Ich' },
      { answer: 'interessierst', pron: 'dich', subj: 'Du' },
      { answer: 'interessieren', pron: 'uns', subj: 'Wir' },
      { answer: 'interessiert', pron: 'sich', subj: 'Sie' },
      { answer: 'interessiert', pron: 'euch', subj: 'Ihr' }
    ],
    wrongs: (c, item) => {
      const pool = ['interessiert', 'interessiere', 'interessierst', 'interessieren'];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: item => `sich interessieren — ${item.subj}: <i>${item.answer} ${item.pron}</i>`
  },
  {
    skill: 'grammatik',
    d: 'strong',
    p: 'Reflexivverben',
    f: 'answer',
    tpl: 'Er ___ sich über das Wetter. (ärgern)',
    en: 'He is annoyed about the weather.',
    bank: [
      { answer: 'ärgert', inf: 'sich ärgern' },
      { answer: 'freut', inf: 'sich freuen' },
      { answer: 'erinnert', inf: 'sich erinnern' },
      { answer: 'kümmert', inf: 'sich kümmern' },
      { answer: 'trifft', inf: 'sich treffen' },
      { answer: 'fühlt', inf: 'sich fühlen' }
    ],
    tip: item => `<b>${item.inf}</b> — er/sie: <i>${item.answer} sich</i>`
  },
  {
    skill: 'horen',
    d: 'quick',
    p: 'Reflexivverben',
    f: 'answer',
    tpl: 'Sie ___ sich auf die Party.',
    en: 'What verb did you hear?',
    hear: true,
    bank: [
      { answer: 'freut' },
      { answer: 'ärgert' },
      { answer: 'erinnert' },
      { answer: 'interessiert' },
      { answer: 'kümmert' },
      { answer: 'fühlt' }
    ],
    wrongs: (c, item) => {
      const pool = ['freut', 'ärgert', 'erinnert', 'interessiert', 'kümmert', 'fühlt'];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: item => `You heard: <i>Sie ${item.answer} sich auf die Party.</i>`
  },

  /* ================================================================
     2. Präteritum Modalverben — konnte/musste/durfte/wollte/sollte
     ================================================================ */
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Präteritum Modalverben',
    f: 'answer',
    tpl: 'Als Kind ___ er nicht schwimmen.',
    en: 'As a child he could not swim.',
    bank: [
      { answer: 'konnte', en: 'could', inf: 'können' },
      { answer: 'musste', en: 'had to', inf: 'müssen' },
      { answer: 'durfte', en: 'was allowed to', inf: 'dürfen' },
      { answer: 'wollte', en: 'wanted to', inf: 'wollen' },
      { answer: 'sollte', en: 'was supposed to', inf: 'sollen' }
    ],
    wrongs: (c, item) => {
      const pool = ['konnte', 'musste', 'durfte', 'wollte', 'sollte'];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: item => `Präteritum: <b>${item.inf}</b> → <i>${item.answer}</i>`
  },
  {
    skill: 'grammatik',
    d: 'strong',
    p: 'Präteritum Modalverben',
    f: 'answer',
    tpl: 'Gestern ___ wir früher gehen. ({inf})',
    en: 'Yesterday we had to leave earlier.',
    bank: [
      { answer: 'mussten', inf: 'müssen' },
      { answer: 'konnten', inf: 'können' },
      { answer: 'durften', inf: 'dürfen' },
      { answer: 'wollten', inf: 'wollen' },
      { answer: 'sollten', inf: 'sollen' }
    ],
    tip: item => `Präteritum Plural: <b>${item.inf}</b> → <i>${item.answer}</i>`
  },
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Präteritum Modalverben',
    f: 'answer',
    tpl: 'Fruher ___ man hier nicht rauchen.',
    en: 'In the past one was not allowed to smoke here.',
    bank: [
      { answer: 'durfte', inf: 'dürfen', en: 'was allowed to' },
      { answer: 'konnte', inf: 'können', en: 'could' },
      { answer: 'musste', inf: 'müssen', en: 'had to' },
      { answer: 'sollte', inf: 'sollen', en: 'was supposed to' },
      { answer: 'wollte', inf: 'wollen', en: 'wanted to' }
    ],
    wrongs: (c, item) => {
      const pool = ['durfte', 'konnte', 'musste', 'sollte', 'wollte'];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: item => `<b>${item.inf}</b> (Präteritum): <i>${item.answer}</i>`
  },

  /* ================================================================
     3. Komparativ & Superlativ
     ================================================================ */
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Komparativ & Superlativ',
    f: 'answer',
    tpl: 'Berlin ist ___ als Hamburg.',
    en: 'Berlin is {enAdj} than Hamburg.',
    bank: [
      { answer: 'größer', enAdj: 'bigger', pos: 'groß' },
      { answer: 'alter', enAdj: 'older', pos: 'alt' },
      { answer: 'schöner', enAdj: 'more beautiful', pos: 'schön' },
      { answer: 'teurer', enAdj: 'more expensive', pos: 'teuer' },
      { answer: 'kälter', enAdj: 'colder', pos: 'kalt' },
      { answer: 'wärmer', enAdj: 'warmer', pos: 'warm' },
      { answer: 'kleiner', enAdj: 'smaller', pos: 'klein' }
    ],
    wrongs: (c, item) => {
      const pool = ['größer', 'alter', 'schöner', 'teurer', 'kälter', 'wärmer', 'kleiner', 'billiger'];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: item => `Komparativ: <b>${item.pos}</b> → <i>${item.answer}</i> + als`
  },
  {
    skill: 'grammatik',
    d: 'strong',
    p: 'Komparativ & Superlativ',
    f: 'answer',
    tpl: 'Der Everest ist der ___ Berg der Welt. ({pos})',
    en: 'Mount Everest is the highest mountain in the world.',
    bank: [
      { answer: 'höchste', pos: 'hoch' },
      { answer: 'größte', pos: 'groß' },
      { answer: 'alteste', pos: 'alt' },
      { answer: 'schönste', pos: 'schön' },
      { answer: 'längste', pos: 'lang' },
      { answer: 'beste', pos: 'gut' }
    ],
    tip: item => `Superlativ: <b>${item.pos}</b> → der/die/das <i>${item.answer}</i>`
  },
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Komparativ & Superlativ',
    f: 'answer',
    tpl: 'Mein Auto ist ___ schnell ___ dein Auto.',
    en: 'My car is as fast as your car.',
    bank: [
      { answer: 'so...wie', comp: 'gleich' },
      { answer: 'schneller...als', comp: 'mehr' }
    ],
    wrongs: c => (c === 'so...wie' ? ['schneller...als', 'mehr...als'] : ['so...wie', 'genauso...wie']),
    tip: item => `Vergleich: <b>so + Adjektiv + wie</b> (gleich), <b>Komparativ + als</b> (Unterschied)`
  },

  /* ================================================================
     4. Adjektivdeklination best. Artikel — der neue Chef
     ================================================================ */
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Adjektivdeklination (best. Art.)',
    f: 'answer',
    tpl: 'Der ___ Kollege ist nett.',
    en: 'The {enAdj} colleague is nice.',
    bank: [
      { answer: 'neue', enAdj: 'new', case: 'Nom mask' },
      { answer: 'alte', enAdj: 'old', case: 'Nom mask' },
      { answer: 'nette', enAdj: 'nice', case: 'Nom mask' },
      { answer: 'junge', enAdj: 'young', case: 'Nom mask' },
      { answer: 'größe', enAdj: 'tall', case: 'Nom mask' },
      { answer: 'kleine', enAdj: 'small', case: 'Nom mask' }
    ],
    wrongs: (c, item) => {
      const pool = ['neue', 'neuer', 'neuen', 'neues', 'neuem'];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: item => `bestimmter Artikel + ${item.case}: Adjektiv + <b>-e</b>`
  },
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Adjektivdeklination (best. Art.)',
    f: 'answer',
    tpl: 'Ich kenne den ___ Mann.',
    en: 'I know the {enAdj} man.',
    bank: [
      { answer: 'netten', enAdj: 'nice', case: 'Akk mask' },
      { answer: 'alten', enAdj: 'old', case: 'Akk mask' },
      { answer: 'neuen', enAdj: 'new', case: 'Akk mask' },
      { answer: 'jungen', enAdj: 'young', case: 'Akk mask' },
      { answer: 'größen', enAdj: 'tall', case: 'Akk mask' },
      { answer: 'kleinen', enAdj: 'small', case: 'Akk mask' }
    ],
    wrongs: (c, item) => {
      const pool = ['netten', 'nette', 'netter', 'nettes', 'nettem'];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: item => `bestimmter Artikel + ${item.case}: Adjektiv + <b>-en</b>`
  },
  {
    skill: 'grammatik',
    d: 'strong',
    p: 'Adjektivdeklination (best. Art.)',
    f: 'answer',
    tpl: 'Die ___ Frau arbeitet hier. ({adj})',
    en: 'The {enAdj} woman works here.',
    bank: [
      { answer: 'nette', adj: 'nett', enAdj: 'nice' },
      { answer: 'junge', adj: 'jung', enAdj: 'young' },
      { answer: 'neue', adj: 'neu', enAdj: 'new' },
      { answer: 'alte', adj: 'alt', enAdj: 'old' },
      { answer: 'größe', adj: 'groß', enAdj: 'tall' },
      { answer: 'kleine', adj: 'klein', enAdj: 'small' }
    ],
    tip: item => `bestimmter Artikel + Nom fem: <b>${item.adj}</b> → <i>${item.answer}</i>`
  },

  /* ================================================================
     5. Adjektivdeklination unbest. Artikel — ein neuer Chef
     ================================================================ */
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Adjektivdeklination (unbest. Art.)',
    f: 'answer',
    tpl: 'Das ist ein ___ Buch.',
    en: 'That is a {enAdj} book.',
    bank: [
      { answer: 'gutes', enAdj: 'good', case: 'Nom neutral' },
      { answer: 'neues', enAdj: 'new', case: 'Nom neutral' },
      { answer: 'altes', enAdj: 'old', case: 'Nom neutral' },
      { answer: 'dickes', enAdj: 'thick', case: 'Nom neutral' },
      { answer: 'dunnes', enAdj: 'thin', case: 'Nom neutral' },
      { answer: 'kleines', enAdj: 'small', case: 'Nom neutral' }
    ],
    wrongs: (c, item) => {
      const pool = ['gutes', 'guter', 'gute', 'guten', 'gutem'];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: item => `unbestimmter Artikel + ${item.case}: Adjektiv + <b>-es</b> (shows the gender!)`
  },
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Adjektivdeklination (unbest. Art.)',
    f: 'answer',
    tpl: 'Sie hat einen ___ Hund.',
    en: 'She has a {enAdj} dog.',
    bank: [
      { answer: 'größen', enAdj: 'big', case: 'Akk mask' },
      { answer: 'kleinen', enAdj: 'small', case: 'Akk mask' },
      { answer: 'schwarzen', enAdj: 'black', case: 'Akk mask' },
      { answer: 'braunen', enAdj: 'brown', case: 'Akk mask' },
      { answer: 'netten', enAdj: 'nice', case: 'Akk mask' },
      { answer: 'alten', enAdj: 'old', case: 'Akk mask' }
    ],
    wrongs: (c, item) => {
      const pool = ['größen', 'größer', 'größe', 'größes', 'größem'];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: item => `unbestimmter Artikel + ${item.case}: Adjektiv + <b>-en</b>`
  },
  {
    skill: 'grammatik',
    d: 'strong',
    p: 'Adjektivdeklination (unbest. Art.)',
    f: 'answer',
    tpl: 'Er tragt eine ___ Jacke. ({adj})',
    en: 'He wears a {enAdj} jacket.',
    bank: [
      { answer: 'warme', adj: 'warm', enAdj: 'warm' },
      { answer: 'neue', adj: 'neu', enAdj: 'new' },
      { answer: 'schwarze', adj: 'schwarz', enAdj: 'black' },
      { answer: 'leichte', adj: 'leicht', enAdj: 'light' },
      { answer: 'blaue', adj: 'blau', enAdj: 'blue' },
      { answer: 'schone', adj: 'schon', enAdj: 'beautiful' }
    ],
    tip: item =>
      `unbestimmter Artikel + Akk fem: <b>${item.adj}</b> → <i>${item.answer}</i> (same as Nom fem)`
  },

  /* ================================================================
     6. Nebensätze weil/dass/wenn/ob — verb to end
     ================================================================ */
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Nebensätze (weil/dass/wenn/ob)',
    f: 'answer',
    tpl: 'Ich bleibe zu Hause, ___ ich krank bin.',
    en: 'I stay at home because I am sick.',
    bank: [
      { answer: 'weil', en: 'because' },
      { answer: 'dass', en: 'that' },
      { answer: 'wenn', en: 'if/when' },
      { answer: 'ob', en: 'whether' },
      { answer: 'obwohl', en: 'although' },
      { answer: 'damit', en: 'so that' }
    ],
    wrongs: (c, item) => {
      const pool = ['weil', 'dass', 'wenn', 'ob', 'obwohl', 'damit'];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: item => `<b>${item.answer}</b> = ${item.en}. The verb goes to the END of the clause.`
  },
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Nebensätze (weil/dass/wenn/ob)',
    f: 'answer',
    tpl: '{sent}',
    en: '{enSent}',
    bank: [
      {
        answer: 'weil',
        sent: 'Er kommt nicht, ___ er arbeiten muss.',
        enSent: 'He is not coming because he has to work.'
      },
      {
        answer: 'dass',
        sent: 'Ich weiB, ___ du Recht hast.',
        enSent: 'I know that you are right.'
      },
      {
        answer: 'wenn',
        sent: '___ es regnet, bleibe ich zu Hause.',
        enSent: 'If it rains, I stay at home.'
      },
      {
        answer: 'ob',
        sent: 'Ich frage mich, ___ er kommt.',
        enSent: 'I wonder whether he is coming.'
      },
      {
        answer: 'weil',
        sent: 'Sie lernt Deutsch, ___ sie in Berlin leben will.',
        enSent: 'She is learning German because she wants to live in Berlin.'
      },
      {
        answer: 'dass',
        sent: 'Es ist wichtig, ___ man puenktlich ist.',
        enSent: 'It is important that one is on time.'
      }
    ],
    wrongs: (c, item) => {
      const pool = ['weil', 'dass', 'wenn', 'ob', 'obwohl', 'damit'];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: item => `Nebensatz with <b>${item.answer}</b>: the conjugated verb goes to the END.`
  },
  {
    skill: 'grammatik',
    d: 'strong',
    p: 'Nebensätze (weil/dass/wenn/ob)',
    f: 'answer',
    tpl: '{sent} ({inf})',
    en: '{en}',
    bank: [
      {
        answer: 'habe',
        sent: 'Ich bin glücklich, weil ich heute frei ___.',
        inf: 'haben',
        en: 'I am happy because I have today off.',
        conj: 'weil'
      },
      {
        answer: 'bin',
        sent: 'Sie sagt, dass sie müde ___.',
        inf: 'sein',
        en: 'She says that she is tired.',
        conj: 'dass'
      },
      {
        answer: 'kann',
        sent: 'Er fragt, ob er mitkommen ___.',
        inf: 'können',
        en: 'He asks if he can come along.',
        conj: 'ob'
      },
      {
        answer: 'muss',
        sent: 'Ich bleibe, weil ich arbeiten ___.',
        inf: 'müssen',
        en: 'I stay because I have to work.',
        conj: 'weil'
      },
      {
        answer: 'komme',
        sent: 'Ich rufe an, wenn ich später ___.',
        inf: 'kommen',
        en: "I'll call if I come later.",
        conj: 'wenn'
      },
      {
        answer: 'lerne',
        sent: 'Sie weiß, dass ich Deutsch ___.',
        inf: 'lernen',
        en: 'She knows that I learn German.',
        conj: 'dass'
      }
    ],
    tip: item => `In a <b>${item.conj}</b>-clause, the verb goes to the END: <i>${item.answer}</i>`
  },
  {
    skill: 'horen',
    d: 'quick',
    p: 'Nebensätze (weil/dass/wenn/ob)',
    f: 'answer',
    tpl: 'Ich bleibe zu Hause, ___ ich krank bin.',
    en: 'Which conjunction did you hear?',
    hear: true,
    bank: [
      { answer: 'weil' },
      { answer: 'dass' },
      { answer: 'wenn' },
      { answer: 'ob' },
      { answer: 'obwohl' },
      { answer: 'damit' }
    ],
    wrongs: (c, item) => {
      const pool = ['weil', 'dass', 'wenn', 'ob', 'obwohl', 'damit'];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: item => `You heard the conjunction: <i>${item.answer}</i>`
  },

  /* ================================================================
     7. Nebensatz als — one-time past event
     ================================================================ */
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Nebensatz als',
    f: 'answer',
    tpl: '___ ich klein war, spielte ich gern.',
    en: 'When I was little, I liked to play.',
    bank: [
      { answer: 'Als', en: 'When (past, once)', time: 'past one-time' },
      { answer: 'Wenn', en: 'When/If (repeated or future)', time: 'repeated/future' }
    ],
    wrongs: c => (c === 'Als' ? ['Wenn', 'Weil'] : ['Als', 'Weil']),
    tip: item =>
      `<b>${item.answer}</b>: ${item.en}. <b>Als</b> = one-time past, <b>Wenn</b> = repeated/future.`
  },
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Nebensatz als',
    f: 'answer',
    tpl: '{sent}',
    en: '{enSent}',
    bank: [
      {
        answer: 'Als',
        sent: '___ er 18 war, machte er den Fuhrerschein.',
        enSent: "When he was 18, he got his driver's license."
      },
      {
        answer: 'Als',
        sent: '___ wir in Paris waren, besuchten wir den Eiffelturm.',
        enSent: 'When we were in Paris, we visited the Eiffel Tower.'
      },
      {
        answer: 'Wenn',
        sent: '___ ich Zeit habe, lese ich ein Buch.',
        enSent: 'When I have time, I read a book.'
      },
      {
        answer: 'Wenn',
        sent: '___ das Wetter schon ist, gehen wir spazieren.',
        enSent: 'When the weather is nice, we go for a walk.'
      },
      {
        answer: 'Als',
        sent: '___ ich nach Deutschland kam, sprach ich kein Deutsch.',
        enSent: 'When I came to Germany, I did not speak German.'
      },
      {
        answer: 'Wenn',
        sent: 'Immer ___ es regnete, blieb er zu Hause.',
        enSent: 'Whenever it rained, he stayed at home.'
      }
    ],
    wrongs: c => (c === 'Als' ? ['Wenn', 'Weil'] : ['Als', 'Weil']),
    tip: item => `<b>Als</b> = one-time past event. <b>Wenn</b> = repeated past or present/future.`
  },
  {
    skill: 'grammatik',
    d: 'strong',
    p: 'Nebensatz als',
    f: 'answer',
    tpl: '___ ich ein Kind war, wohnte ich in Hamburg.',
    en: 'When I was a child, I lived in Hamburg.',
    bank: [{ answer: 'Als' }, { answer: 'Als' }],
    tip: () => `One-time past event → always <b>Als</b> (not Wenn).`
  },

  /* ================================================================
     8. Relativsatze — der/die/das/den/dem
     ================================================================ */
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Relativsatze',
    f: 'answer',
    tpl: 'Das ist der Mann, ___ mir geholfen hat.',
    en: 'That is the man who helped me.',
    bank: [
      { answer: 'der', case: 'Nom mask', ref: 'der Mann' },
      { answer: 'die', case: 'Nom fem', ref: 'die Frau' },
      { answer: 'das', case: 'Nom neutral', ref: 'das Kind' },
      { answer: 'den', case: 'Akk mask', ref: 'den Mann' },
      { answer: 'dem', case: 'Dat mask', ref: 'dem Mann' },
      { answer: 'der', case: 'Dat fem', ref: 'der Frau' }
    ],
    wrongs: (c, item) => {
      const pool = ['der', 'die', 'das', 'den', 'dem'];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: item => `Relativpronomen: ${item.ref} (${item.case}) → <i>${item.answer}</i>`
  },
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Relativsatze',
    f: 'answer',
    tpl: '{sent}',
    en: '{enSent}',
    bank: [
      {
        answer: 'der',
        sent: 'Ich suche den Schlussel, ___ auf dem Tisch lag.',
        enSent: 'I am looking for the key that was on the table.',
        case: 'Nom mask'
      },
      {
        answer: 'die',
        sent: 'Die Frau, ___ hier wohnt, ist nett.',
        enSent: 'The woman who lives here is nice.',
        case: 'Nom fem'
      },
      {
        answer: 'den',
        sent: 'Der Film, ___ wir gesehen haben, war gut.',
        enSent: 'The movie that we watched was good.',
        case: 'Akk mask'
      },
      {
        answer: 'dem',
        sent: 'Der Mann, ___ ich geholfen habe, dankt mir.',
        enSent: 'The man whom I helped thanks me.',
        case: 'Dat mask'
      },
      {
        answer: 'das',
        sent: 'Das Haus, ___ dort steht, ist alt.',
        enSent: 'The house that stands there is old.',
        case: 'Nom neutral'
      },
      {
        answer: 'die',
        sent: 'Die Bucher, ___ ich gelesen habe, sind interessant.',
        enSent: 'The books that I read are interesting.',
        case: 'Akk plural'
      }
    ],
    wrongs: (c, item) => {
      const pool = ['der', 'die', 'das', 'den', 'dem', 'dessen'];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: item => `Relativpronomen (${item.case}): <i>${item.answer}</i>`
  },
  {
    skill: 'grammatik',
    d: 'strong',
    p: 'Relativsatze',
    f: 'answer',
    tpl: 'Die Kollegin, ___ ich das Buch gegeben habe, ist nett.',
    en: 'The colleague to whom I gave the book is nice.',
    bank: [
      { answer: 'der', case: 'Dat fem' },
      { answer: 'dem', case: 'Dat mask' },
      { answer: 'der', case: 'Dat fem' },
      { answer: 'dem', case: 'Dat neutral' },
      { answer: 'denen', case: 'Dat plural' },
      { answer: 'dem', case: 'Dat mask' }
    ],
    tip: item => `Relativpronomen (${item.case}): <i>${item.answer}</i>`
  },

  /* ================================================================
     9. Indirekte Fragen — ob/wo/wann + verb to end
     ================================================================ */
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Indirekte Fragen',
    f: 'answer',
    tpl: 'Weißt du, ___ er kommt?',
    en: 'Do you know whether he is coming?',
    bank: [
      { answer: 'ob', en: 'whether (yes/no question)' },
      { answer: 'wann', en: 'when' },
      { answer: 'wo', en: 'where' },
      { answer: 'warum', en: 'why' },
      { answer: 'wie', en: 'how' },
      { answer: 'was', en: 'what' }
    ],
    wrongs: (c, item) => {
      const pool = ['ob', 'wann', 'wo', 'warum', 'wie', 'was'];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: item => `Indirekte Frage: <b>${item.answer}</b> = ${item.en}. Verb goes to END.`
  },
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Indirekte Fragen',
    f: 'answer',
    tpl: '{sent}',
    en: '{enSent}',
    bank: [
      {
        answer: 'ob',
        sent: 'Ich weiB nicht, ___ er heute kommt.',
        enSent: "I don't know whether he is coming today."
      },
      {
        answer: 'wann',
        sent: 'Kannst du mir sagen, ___ der Zug fahrt?',
        enSent: 'Can you tell me when the train leaves?'
      },
      {
        answer: 'wo',
        sent: 'Ich frage mich, ___ die Haltestelle ist.',
        enSent: 'I wonder where the bus stop is.'
      },
      {
        answer: 'warum',
        sent: 'Ich verstehe nicht, ___ er so spat kommt.',
        enSent: "I don't understand why he is coming so late."
      },
      {
        answer: 'wie',
        sent: 'Konnen Sie mir sagen, ___ ich zum Bahnhof komme?',
        enSent: 'Can you tell me how I get to the train station?'
      },
      {
        answer: 'was',
        sent: 'Ich weiB nicht, ___ ich machen soll.',
        enSent: "I don't know what I should do."
      }
    ],
    wrongs: (c, item) => {
      const pool = ['ob', 'wann', 'wo', 'warum', 'wie', 'was'];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: item => `Indirekte Frage: <b>${item.answer}</b> + Subjekt + ... + <b>Verb (am Ende)</b>`
  },

  /* ================================================================
     10. Konjunktiv II — würde/hätte/wäre/könnte
     ================================================================ */
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Konjunktiv II',
    f: 'answer',
    tpl: 'Wenn ich Zeit ___, würde ich reisen.',
    en: 'If I had time, I would travel.',
    bank: [
      { answer: 'hätte', en: 'had (haben)', inf: 'haben' },
      { answer: 'wäre', en: 'were (sein)', inf: 'sein' },
      { answer: 'könnte', en: 'could (können)', inf: 'können' },
      { answer: 'würde', en: 'would (werden)', inf: 'werden' },
      { answer: 'müsste', en: 'would have to (müssen)', inf: 'müssen' },
      { answer: 'dürfte', en: 'would be allowed (dürfen)', inf: 'dürfen' }
    ],
    wrongs: (c, item) => {
      const pool = ['hätte', 'wäre', 'könnte', 'würde', 'müsste', 'dürfte'];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: item => `Konjunktiv II: <b>${item.inf}</b> → <i>${item.answer}</i>`
  },
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Konjunktiv II',
    f: 'answer',
    tpl: '{sent}',
    en: '{enSent}',
    bank: [
      {
        answer: 'wäre',
        sent: 'Ich ___ gern Millionär.',
        enSent: 'I would like to be a millionaire.'
      },
      {
        answer: 'hätte',
        sent: 'Ich ___ gern einen Hund.',
        enSent: 'I would like to have a dog.'
      },
      {
        answer: 'könnte',
        sent: 'Ich ___ dir helfen.',
        enSent: 'I could help you.'
      },
      {
        answer: 'würde',
        sent: 'Ich ___ gern nach Japan fliegen.',
        enSent: 'I would like to fly to Japan.'
      },
      {
        answer: 'wäre',
        sent: 'Das ___ super!',
        enSent: 'That would be great!'
      },
      {
        answer: 'hätte',
        sent: 'Wenn ich mehr Geld ___, würde ich reisen.',
        enSent: 'If I had more money, I would travel.'
      }
    ],
    wrongs: (c, item) => {
      const pool = ['wäre', 'hätte', 'könnte', 'würde', 'müsste', 'sollte'];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: item => `Konjunktiv II: <i>${item.answer}</i>`
  },
  {
    skill: 'grammatik',
    d: 'strong',
    p: 'Konjunktiv II',
    f: 'answer',
    tpl: 'An deiner Stelle ___ ich zum Arzt gehen. ({inf})',
    en: 'In your place I would go to the doctor.',
    bank: [
      { answer: 'würde', inf: 'werden' },
      { answer: 'wäre', inf: 'sein' },
      { answer: 'hätte', inf: 'haben' },
      { answer: 'könnte', inf: 'können' },
      { answer: 'sollte', inf: 'sollen' },
      { answer: 'müsste', inf: 'müssen' }
    ],
    tip: item => `Konjunktiv II: <b>${item.inf}</b> → <i>${item.answer}</i>`
  },

  /* ================================================================
     11. deshalb/trotzdem — verb position after connector
     ================================================================ */
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'deshalb/trotzdem',
    f: 'answer',
    tpl: 'Es regnet, ___ bleiben wir zu Hause.',
    en: 'It is raining, therefore we stay at home.',
    bank: [
      { answer: 'deshalb', en: 'therefore (cause → result)' },
      { answer: 'trotzdem', en: 'nevertheless (unexpected)' },
      { answer: 'deshalb', en: 'therefore (logical result)' },
      { answer: 'trotzdem', en: 'nevertheless (contrast)' }
    ],
    wrongs: c => (c === 'deshalb' ? ['trotzdem', 'weil'] : ['deshalb', 'weil']),
    tip: item => `<b>${item.answer}</b> = ${item.en}. After deshalb/trotzdem the VERB comes in position 2.`
  },
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'deshalb/trotzdem',
    f: 'answer',
    tpl: '{sent}',
    en: '{enSent}',
    bank: [
      {
        answer: 'deshalb',
        sent: 'Ich bin müde, ___ gehe ich früher ins Bett.',
        enSent: 'I am tired, therefore I go to bed earlier.'
      },
      {
        answer: 'trotzdem',
        sent: 'Es regnet, ___ geht er spazieren.',
        enSent: 'It is raining, nevertheless he goes for a walk.'
      },
      {
        answer: 'deshalb',
        sent: 'Sie hat morgen eine Prüfung, ___ lernt sie heute.',
        enSent: 'She has an exam tomorrow, therefore she studies today.'
      },
      {
        answer: 'trotzdem',
        sent: 'Er ist krank, ___ geht er zur Arbeit.',
        enSent: 'He is sick, nevertheless he goes to work.'
      },
      {
        answer: 'deshalb',
        sent: 'Der Bus kommt nicht, ___ nehme ich ein Taxi.',
        enSent: 'The bus is not coming, therefore I take a taxi.'
      },
      {
        answer: 'trotzdem',
        sent: 'Das Essen ist teuer, ___ gehen wir in das Restaurant.',
        enSent: 'The food is expensive, nevertheless we go to the restaurant.'
      }
    ],
    wrongs: c => (c === 'deshalb' ? ['trotzdem', 'aber'] : ['deshalb', 'und']),
    tip: item => `<b>deshalb</b> = logical result, <b>trotzdem</b> = unexpected contrast. Verb in position 2!`
  },
  {
    skill: 'horen',
    d: 'quick',
    p: 'deshalb/trotzdem',
    f: 'answer',
    tpl: 'Sie ist müde, ___ geht sie ins Bett.',
    en: 'Which connector did you hear?',
    hear: true,
    bank: [{ answer: 'deshalb' }, { answer: 'trotzdem' }, { answer: 'deshalb' }, { answer: 'trotzdem' }],
    wrongs: c => (c === 'deshalb' ? ['trotzdem', 'aber'] : ['deshalb', 'weil']),
    tip: item => `You heard: <i>${item.answer}</i>`
  },

  /* ================================================================
     12. Verben mit Prapositionen — warten auf, denken an
     ================================================================ */
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Verben mit Prapositionen',
    f: 'answer',
    tpl: 'Ich warte ___ den Bus.',
    en: 'I am waiting for the bus.',
    bank: [
      { answer: 'auf', verb: 'warten', en: 'wait for' },
      { answer: 'an', verb: 'denken', en: 'think of' },
      { answer: 'über', verb: 'sprechen', en: 'talk about' },
      { answer: 'für', verb: 'sich interessieren', en: 'be interested in' },
      { answer: 'mit', verb: 'anfangen', en: 'begin with' },
      { answer: 'von', verb: 'traumen', en: 'dream of' },
      { answer: 'über', verb: 'sich freuen', en: 'be happy about' },
      { answer: 'nach', verb: 'fragen', en: 'ask about' }
    ],
    wrongs: (c, item) => {
      const pool = ['auf', 'an', 'über', 'für', 'mit', 'von', 'nach', 'um'];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: item => `<b>${item.verb}</b> + <i>${item.answer}</i> = ${item.en}`
  },
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Verben mit Prapositionen',
    f: 'answer',
    tpl: '{sent}',
    en: '{enSent}',
    bank: [
      {
        answer: 'auf',
        sent: 'Sie wartet ___ den Zug.',
        enSent: 'She is waiting for the train.'
      },
      {
        answer: 'an',
        sent: 'Ich denke ___ dich.',
        enSent: 'I am thinking of you.'
      },
      {
        answer: 'über',
        sent: 'Wir sprechen ___ das Problem.',
        enSent: 'We are talking about the problem.'
      },
      {
        answer: 'über',
        sent: 'Er freut sich ___ das Geschenk.',
        enSent: 'He is happy about the present.'
      },
      {
        answer: 'für',
        sent: 'Sie interessiert sich ___ Kunst.',
        enSent: 'She is interested in art.'
      },
      {
        answer: 'von',
        sent: 'Er traumt ___ einer Weltreise.',
        enSent: 'He dreams of a trip around the world.'
      }
    ],
    wrongs: (c, item) => {
      const pool = ['auf', 'an', 'über', 'für', 'mit', 'von', 'nach', 'um'];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: item => `The verb requires the preposition <b>${item.answer}</b>.`
  },
  {
    skill: 'grammatik',
    d: 'strong',
    p: 'Verben mit Prapositionen',
    f: 'answer',
    tpl: 'Er hat sich ___ den Film gefreut. (Praposition?)',
    en: 'He was happy about the movie.',
    bank: [
      { answer: 'über', verb: 'sich freuen über' },
      { answer: 'auf', verb: 'sich freuen auf' },
      { answer: 'an', verb: 'denken an' },
      { answer: 'für', verb: 'sich entscheiden für' },
      { answer: 'mit', verb: 'sprechen mit' },
      { answer: 'von', verb: 'erzählen von' }
    ],
    tip: item => `<b>${item.verb}</b>: the preposition is <i>${item.answer}</i>`
  },
  {
    skill: 'horen',
    d: 'quick',
    p: 'Verben mit Prapositionen',
    f: 'answer',
    tpl: 'Er wartet ___ seine Freundin.',
    en: 'Which preposition did you hear?',
    hear: true,
    bank: [
      { answer: 'auf' },
      { answer: 'an' },
      { answer: 'über' },
      { answer: 'für' },
      { answer: 'mit' },
      { answer: 'von' }
    ],
    wrongs: (c, item) => {
      const pool = ['auf', 'an', 'über', 'für', 'mit', 'von', 'nach'];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: item => `You heard the preposition: <i>${item.answer}</i>`
  },

  /* ================================================================
     Schreiben exercises
     ================================================================ */
  {
    skill: 'schreiben',
    d: 'strong',
    p: 'Nebensätze schreiben',
    f: 'answer',
    tpl: 'Complete: "Ich lerne Deutsch, weil ich in Deutschland ___ möchte." (leben)',
    en: 'Write the verb at the end of the clause.',
    bank: [
      { answer: 'leben' },
      { answer: 'arbeiten' },
      { answer: 'studieren' },
      { answer: 'wohnen' },
      { answer: 'bleiben' },
      { answer: 'reisen' }
    ],
    hint: item => item.answer.slice(0, 3),
    tip: item => `In a weil-clause, the verb goes to the END: <i>weil ich ... ${item.answer} möchte.</i>`
  },
  {
    skill: 'schreiben',
    d: 'strong',
    p: 'Vergleiche schreiben',
    f: 'answer',
    tpl: 'Write: "{en}" in German.',
    en: 'Write the comparison sentence.',
    bank: [
      { answer: 'Berlin ist größer als Hamburg', en: 'Berlin is bigger than Hamburg.' },
      { answer: 'München ist schöner als Frankfurt', en: 'Munich is more beautiful than Frankfurt.' },
      { answer: 'Der Sommer ist wärmer als der Winter', en: 'Summer is warmer than winter.' },
      { answer: 'Ein Auto ist schneller als ein Fahrrad', en: 'A car is faster than a bicycle.' },
      { answer: 'Deutsch ist schwerer als Englisch', en: 'German is harder than English.' },
      { answer: 'Ein Haus ist teurer als eine Wohnung', en: 'A house is more expensive than an apartment.' }
    ],
    hint: item => item.answer.split(' ').slice(0, 3).join(' '),
    tip: item => `Correct: <i>${item.answer}</i>`
  },

  /* ================================================================
     Lesen exercises
     ================================================================ */
  {
    skill: 'lesen',
    d: 'quick',
    p: 'Leseverständnis A2',
    f: 'answer',
    tpl: '{text} — Was stimmt?',
    en: '{question}',
    bank: [
      {
        answer: 'Seit drei Jahren.',
        text: 'Maria lebt seit drei Jahren in Deutschland. Sie arbeitet als Krankenschwester.',
        question: 'How long has Maria lived in Germany?'
      },
      {
        answer: 'Als Lehrerin.',
        text: 'Anna hat Germanistik studiert. Jetzt arbeitet sie als Lehrerin an einer Schule.',
        question: 'What does Anna work as?'
      },
      {
        answer: 'Um 8 Uhr.',
        text: 'Der Kurs beginnt um 8 Uhr und endet um 12 Uhr. In der Pause gibt es Kaffee.',
        question: 'When does the course start?'
      },
      {
        answer: 'Weil es regnet.',
        text: 'Peter wollte heute Fahrrad fahren, aber es regnet. Deshalb nimmt er den Bus.',
        question: 'Why does Peter take the bus?'
      },
      {
        answer: 'Einen neuen Job.',
        text: 'Sarah sucht einen neuen Job, weil sie mehr Geld verdienen möchte.',
        question: 'What is Sarah looking for?'
      },
      {
        answer: 'Im zweiten Stock.',
        text: 'Die Bibliothek befindet sich im zweiten Stock. Sie ist täglich von 9 bis 18 Uhr geöffnet.',
        question: 'Where is the library?'
      }
    ],
    wrongs: (c, item) => {
      const pool = [
        'Seit funf Jahren.',
        'Als Arztin.',
        'Um 10 Uhr.',
        'Weil er müde ist.',
        'Eine neue Wohnung.',
        'Im dritten Stock.',
        'Seit einem Jahr.',
        'Als Ingenieur.'
      ];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: () => `Read carefully and find the answer in the text!`
  },
  {
    skill: 'lesen',
    d: 'quick',
    p: 'E-Mail verstehen',
    f: 'answer',
    tpl: '{text} — {question}',
    en: 'Read the email and answer.',
    bank: [
      {
        answer: 'Am Samstag um 15 Uhr.',
        text: 'Liebe Anna, ich möchte dich zu meiner Geburtstagsparty einladen. Sie ist am Samstag um 15 Uhr.',
        question: 'Wann ist die Party?'
      },
      {
        answer: 'Er ist krank.',
        text: 'Sehr geehrte Frau Muller, ich kann leider morgen nicht kommen, weil ich krank bin.',
        question: 'Warum kann er nicht kommen?'
      },
      {
        answer: 'Einen Kuchen mitbringen.',
        text: 'Hallo Tom, kannst du bitte einen Kuchen für die Feier mitbringen? Danke!',
        question: 'Was soll Tom machen?'
      },
      {
        answer: 'Den Termin verschieben.',
        text: 'Lieber Herr Schmidt, können wir den Termin am Montag auf Dienstag verschieben?',
        question: 'Was möchte die Person?'
      },
      {
        answer: 'Eine Wohnung suchen.',
        text: 'Hallo, ich suche eine 2-Zimmer-Wohnung in der Nahe vom Bahnhof. Haben Sie etwas frei?',
        question: 'Was sucht die Person?'
      },
      {
        answer: 'Um Hilfe beim Umzug.',
        text: 'Hi Lisa, ich ziehe nachste Woche um. Kannst du mir am Samstag beim Umzug helfen?',
        question: 'Worum bittet die Person?'
      }
    ],
    wrongs: (c, item) => {
      const pool = [
        'Am Sonntag um 14 Uhr.',
        'Er hat keine Zeit.',
        'Getranke kaufen.',
        'Den Termin absagen.',
        'Ein Auto kaufen.',
        'Um Geld.',
        'Am Freitag um 18 Uhr.',
        'Sie ist im Urlaub.'
      ];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: () => `Read the email carefully for key details like dates, reasons, and requests.`
  },

  /* ================================================================
     Horen — conversations
     ================================================================ */
  {
    skill: 'horen',
    d: 'quick',
    p: 'Gesprache verstehen',
    f: 'answer',
    tpl: 'Ich wurde gern einen Tisch für zwei Personen ___, bitte.',
    en: 'What is the person doing?',
    hear: true,
    bank: [
      { answer: 'reservieren' },
      { answer: 'bestellen' },
      { answer: 'stornieren' },
      { answer: 'andern' },
      { answer: 'verschieben' },
      { answer: 'bestatigen' }
    ],
    wrongs: (c, item) => {
      const pool = ['reservieren', 'bestellen', 'stornieren', 'andern', 'verschieben', 'bestatigen'];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: item => `You heard: <i>... ${item.answer}, bitte.</i>`
  },

  /* ================================================================
     Goethe A2 Sprechen — Alltagssituation (restaurant/shopping)
     ================================================================ */
  {
    skill: 'sprechen',
    d: 'special',
    p: 'Alltagssituation: Restaurant',
    bank: [
      {
        de: 'Ich hatte gern einen Tisch für zwei Personen.',
        en: 'I would like a table for two.',
        tip: 'Use "hatte gern" or "wurde gern" for polite requests in A2.'
      },
      {
        de: 'Konnen Sie mir die Speisekarte bringen? Ich möchte bestellen.',
        en: 'Can you bring me the menu? I would like to order.',
        tip: 'Use "Konnen Sie" for polite requests at a restaurant.'
      },
      {
        de: 'Was können Sie empfehlen? Gibt es ein Tagesgericht?',
        en: 'What can you recommend? Is there a daily special?',
        tip: 'Ask for recommendations when you are unsure what to order.'
      },
      {
        de: 'Ich bin Vegetarier. Haben Sie auch vegetarische Gerichte?',
        en: 'I am vegetarian. Do you also have vegetarian dishes?',
        tip: 'State dietary requirements politely.'
      },
      {
        de: 'Das Essen hat sehr gut geschmeckt. Kann ich bitte zahlen?',
        en: 'The food was very delicious. Can I pay please?',
        tip: 'Compliment the food and ask for the bill.'
      },
      {
        de: 'Konnen wir getrennt bezahlen? Ich zahle mit Karte.',
        en: 'Can we pay separately? I will pay by card.',
        tip: 'Germans often split the bill. "getrennt bezahlen" is very common.'
      }
    ]
  },
  {
    skill: 'sprechen',
    d: 'special',
    p: 'Alltagssituation: Einkaufen',
    bank: [
      {
        de: 'Entschuldigung, wo finde ich die Milchprodukte?',
        en: 'Excuse me, where can I find the dairy products?',
        tip: 'Use "Wo finde ich...?" to ask for items in a store.'
      },
      {
        de: 'Haben Sie dieses T-Shirt auch in einer anderen Farbe?',
        en: 'Do you have this T-shirt in another color too?',
        tip: 'Ask about alternatives when shopping for clothes.'
      },
      {
        de: 'Das ist mir zu teuer. Gibt es gerade Angebote?',
        en: 'That is too expensive for me. Are there any offers right now?',
        tip: 'Negotiate price or look for sales.'
      },
      {
        de: 'Kann ich das umtauschen, wenn es nicht passt?',
        en: 'Can I exchange it if it does not fit?',
        tip: 'Ask about the return policy before buying.'
      },
      {
        de: 'Ich möchte ein Kilo Tomaten und 500 Gramm Käse, bitte.',
        en: 'I would like one kilo of tomatoes and 500 grams of cheese, please.',
        tip: 'Use weight units when buying at the market or deli counter.'
      },
      {
        de: 'Haben Sie eine Tute? Nein danke, ich habe meinen eigenen Beutel.',
        en: 'Do you have a bag? No thanks, I have my own bag.',
        tip: 'In Germany you usually need to bring your own bag or buy one.'
      }
    ]
  },

  /* ================================================================
     Goethe A2 Sprechen — Gemeinsam planen
     ================================================================ */
  {
    skill: 'sprechen',
    d: 'special',
    p: 'Gemeinsam etwas planen',
    bank: [
      {
        de: 'Was machen wir am Samstag? Hast du schon eine Idee?',
        en: 'What shall we do on Saturday? Do you have an idea?',
        tip: 'Start the planning by asking an open question.'
      },
      {
        de: 'Wie ware es, wenn wir ins Kino gehen? Der neue Film soll gut sein.',
        en: 'How about going to the cinema? The new movie is supposed to be good.',
        tip: 'Make a suggestion with "Wie ware es, wenn...?" (Konjunktiv II).'
      },
      {
        de: 'Das ist eine gute Idee! Wann sollen wir uns treffen?',
        en: 'That is a good idea! When should we meet?',
        tip: 'Agree and ask about the time.'
      },
      {
        de: 'Leider kann ich am Samstag nicht. Konnen wir es auf Sonntag verschieben?',
        en: 'Unfortunately I cannot on Saturday. Can we move it to Sunday?',
        tip: 'Decline politely and suggest an alternative.'
      },
      {
        de: 'Sollen wir uns am Bahnhof treffen oder soll ich dich abholen?',
        en: 'Should we meet at the train station or should I pick you up?',
        tip: 'Discuss the meeting point with alternatives.'
      },
      {
        de: 'Dann machen wir das so. Ich freue mich! Bis Samstag!',
        en: 'Then let us do that. I am looking forward to it! See you Saturday!',
        tip: 'Confirm the plan and say goodbye.'
      }
    ]
  },
  {
    skill: 'sprechen',
    d: 'special',
    p: 'Gemeinsam planen: Geschenk',
    bank: [
      {
        de: 'Was schenken wir Lisa zum Geburtstag? Hast du eine Idee?',
        en: 'What shall we give Lisa for her birthday? Do you have an idea?',
        tip: 'Start by asking what to give as a present.'
      },
      {
        de: 'Vielleicht können wir zusammen etwas kaufen? Das ware gunstiger.',
        en: 'Maybe we can buy something together? That would be cheaper.',
        tip: 'Suggest pooling money for a bigger gift.'
      },
      {
        de: 'Ich schlage vor, dass wir ihr Blumen und eine Karte schenken.',
        en: 'I suggest that we give her flowers and a card.',
        tip: 'Use "Ich schlage vor, dass..." to make a formal suggestion.'
      },
      {
        de: 'Das finde ich nicht so gut. Wie ware es mit einem Gutschein?',
        en: "I don't think that is so good. How about a gift card?",
        tip: 'Politely disagree and suggest an alternative.'
      },
      {
        de: 'Einverstanden! Wer kauft den Gutschein? Ich kann morgen in die Stadt gehen.',
        en: 'Agreed! Who buys the gift card? I can go to town tomorrow.',
        tip: 'Agree and divide the tasks.'
      },
      {
        de: 'Super, dann mache ich das. Wie viel soll ich ausgeben?',
        en: 'Great, then I will do that. How much should I spend?',
        tip: 'Confirm responsibility and ask about the budget.'
      }
    ]
  },

  /* ================================================================
     Additional Horen — longer listening
     ================================================================ */
  {
    skill: 'horen',
    d: 'strong',
    p: 'Diktat A2',
    f: 'answer',
    tpl: '{subj} hat gestern {rest} ___.',
    en: 'Write the last word you heard.',
    hear: true,
    bank: [
      { answer: 'gekocht', subj: 'Meine Mutter', rest: 'Suppe' },
      { answer: 'gelesen', subj: 'Er', rest: 'ein Buch' },
      { answer: 'geschrieben', subj: 'Sie', rest: 'einen Brief' },
      { answer: 'gemacht', subj: 'Wir', rest: 'die Hausaufgaben' },
      { answer: 'besucht', subj: 'Ich', rest: 'meinen Freund' },
      { answer: 'gelernt', subj: 'Du', rest: 'Deutsch' }
    ],
    tip: item => `You heard: <i>${item.subj} hat gestern ${item.rest} ${item.answer}.</i>`
  },

  /* ================================================================
     Additional Schreiben — formal emails
     ================================================================ */
  {
    skill: 'schreiben',
    d: 'strong',
    p: 'E-Mail schreiben',
    f: 'answer',
    tpl: 'Write the email greeting: "{en}" in German.',
    en: 'Write the formal greeting.',
    bank: [
      { answer: 'Sehr geehrter Herr Muller', en: 'Dear Mr. Muller' },
      { answer: 'Sehr geehrte Frau Schmidt', en: 'Dear Mrs. Schmidt' },
      { answer: 'Sehr geehrte Damen und Herren', en: 'Dear Sir or Madam' },
      { answer: 'Liebe Frau Meier', en: 'Dear Mrs. Meier' },
      { answer: 'Lieber Herr Weber', en: 'Dear Mr. Weber' },
      { answer: 'Hallo Frau Fischer', en: 'Hello Mrs. Fischer' }
    ],
    hint: item => item.answer.split(' ').slice(0, 2).join(' '),
    tip: item => `Correct: <i>${item.answer}</i>. Formal: "Sehr geehrte/r", Semi-formal: "Liebe/r".`
  }
];
