/* ---------- A1 exercise templates ---------- */
GEN.A1 = [
  /* ================================================================
     1. Konjugation Präsens — sein/haben/regular/irregular
     ================================================================ */
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Konjugation Präsens',
    f: 'answer',
    tpl: '{subj} ___ {rest}.',
    en: '{subj} {enVerb} {enRest}.',
    bank: [
      { answer: 'bin', rest: 'müde', enVerb: 'am', enRest: 'tired', conj: 'ich' },
      { answer: 'bist', rest: 'nett', enVerb: 'are', enRest: 'nice', conj: 'du' },
      { answer: 'ist', rest: 'hier', enVerb: 'is', enRest: 'here', conj: 'er/sie/es' },
      { answer: 'sind', rest: 'fertig', enVerb: 'are', enRest: 'done', conj: 'wir' },
      { answer: 'seid', rest: 'lustig', enVerb: 'are', enRest: 'funny', conj: 'ihr' },
      { answer: 'hat', rest: 'Hunger', enVerb: 'is', enRest: 'hungry', conj: 'er/sie/es' },
      { answer: 'habe', rest: 'Zeit', enVerb: 'have', enRest: 'time', conj: 'ich' },
      { answer: 'haben', rest: 'Durst', enVerb: 'are', enRest: 'thirsty', conj: 'wir' }
    ],
    subj: ['Ich', 'Du', 'Er', 'Sie', 'Wir', 'Ihr'],
    wrongs: (c, item) => {
      const pool = ['bin', 'bist', 'ist', 'sind', 'seid', 'hat', 'habe', 'haben', 'habt'];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: item => `<b>sein/haben</b> — ${item.conj}: <i>${item.answer}</i>`
  },
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Konjugation Präsens',
    f: 'answer',
    tpl: '{subj} ___ in Berlin.',
    en: '{subj} {enVerb} in Berlin.',
    bank: [
      { answer: 'wohnt', enVerb: 'lives', inf: 'wohnen' },
      { answer: 'arbeitet', enVerb: 'works', inf: 'arbeiten' },
      { answer: 'lebt', enVerb: 'lives', inf: 'leben' },
      { answer: 'studiert', enVerb: 'studies', inf: 'studieren' },
      { answer: 'bleibt', enVerb: 'stays', inf: 'bleiben' },
      { answer: 'spielt', enVerb: 'plays', inf: 'spielen' }
    ],
    subj: _subj,
    wrongs: (c, item) => {
      const pool = ['wohnt', 'arbeitet', 'lebt', 'studiert', 'bleibt', 'spielt', 'kocht', 'tanzt'];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: item => `<b>${item.inf}</b> — er/sie: <i>${item.answer}</i>`
  },
  {
    skill: 'grammatik',
    d: 'strong',
    p: 'Konjugation Präsens',
    f: 'answer',
    tpl: '{subj} ___ gern Musik. (hören)',
    en: '{subj} likes to listen to music.',
    bank: [
      { answer: 'hört', subj: 'Er' },
      { answer: 'höre', subj: 'Ich' },
      { answer: 'hören', subj: 'Wir' },
      { answer: 'hörst', subj: 'Du' },
      { answer: 'hört', subj: 'Sie' },
      { answer: 'hört', subj: 'Ihr' }
    ],
    tip: item => `<b>hören</b> — ${item.subj}: <i>${item.answer}</i>`
  },
  {
    skill: 'horen',
    d: 'quick',
    p: 'Konjugation Präsens',
    f: 'answer',
    tpl: '{subj} ___ in Berlin.',
    en: 'What did you hear?',
    hear: true,
    bank: [
      { answer: 'wohnt', subj: 'Er' },
      { answer: 'arbeitet', subj: 'Sie' },
      { answer: 'studiert', subj: 'Mein Bruder' },
      { answer: 'lebt', subj: 'Das Kind' },
      { answer: 'spielt', subj: 'Meine Mutter' },
      { answer: 'bleibt', subj: 'Er' }
    ],
    wrongs: (c, item) => {
      const pool = ['wohnt', 'arbeitet', 'studiert', 'lebt', 'spielt', 'bleibt', 'tanzt'];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: item => `You heard: <i>${item.subj} ${item.answer} in Berlin.</i>`
  },

  /* ================================================================
     2. Artikel — der/die/das, ein/eine
     ================================================================ */
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Artikel',
    f: 'answer',
    tpl: '___ {noun} ist hier.',
    en: 'The {enNoun} is here.',
    bank: [
      { answer: 'Der', noun: 'Tisch', enNoun: 'table' },
      { answer: 'Die', noun: 'Lampe', enNoun: 'lamp' },
      { answer: 'Das', noun: 'Buch', enNoun: 'book' },
      { answer: 'Der', noun: 'Stuhl', enNoun: 'chair' },
      { answer: 'Die', noun: 'Tasche', enNoun: 'bag' },
      { answer: 'Das', noun: 'Kind', enNoun: 'child' },
      { answer: 'Der', noun: 'Hund', enNoun: 'dog' },
      { answer: 'Die', noun: 'Katze', enNoun: 'cat' },
      { answer: 'Das', noun: 'Haus', enNoun: 'house' }
    ],
    wrongs: c => shuffle(['Der', 'Die', 'Das'].filter(x => x !== c)).slice(0, 2),
    tip: item => `<b>${item.answer} ${item.noun}</b> — learn the article with the noun!`
  },
  {
    skill: 'grammatik',
    d: 'strong',
    p: 'Artikel',
    f: 'answer',
    tpl: '___ ist auf dem Tisch. ({noun})',
    en: 'The {enNoun} is on the table.',
    bank: [
      { answer: 'Der Stift', noun: 'Stift', enNoun: 'pen' },
      { answer: 'Die Tasse', noun: 'Tasse', enNoun: 'cup' },
      { answer: 'Das Glas', noun: 'Glas', enNoun: 'glass' },
      { answer: 'Der Teller', noun: 'Teller', enNoun: 'plate' },
      { answer: 'Die Flasche', noun: 'Flasche', enNoun: 'bottle' },
      { answer: 'Das Handy', noun: 'Handy', enNoun: 'phone' }
    ],
    hint: item => item.answer.slice(0, 4),
    tip: item => `<b>${item.answer}</b> — always learn the article with the noun!`
  },
  {
    skill: 'lesen',
    d: 'quick',
    p: 'Artikel',
    f: 'answer',
    tpl: 'Ich brauche ___ Stift.',
    en: 'I need a pen.',
    bank: [
      { answer: 'einen', noun: 'Stift', gen: 'maskulin' },
      { answer: 'eine', noun: 'Tasche', gen: 'feminin' },
      { answer: 'ein', noun: 'Buch', gen: 'neutral' },
      { answer: 'einen', noun: 'Kugelschreiber', gen: 'maskulin' },
      { answer: 'eine', noun: 'Lampe', gen: 'feminin' },
      { answer: 'ein', noun: 'Heft', gen: 'neutral' }
    ],
    wrongs: c => shuffle(['einen', 'eine', 'ein'].filter(x => x !== c)).slice(0, 2),
    tip: item => `<b>${item.gen}</b> — ${item.noun} takes <i>${item.answer}</i>`
  },
  {
    skill: 'horen',
    d: 'quick',
    p: 'Artikel',
    f: 'answer',
    tpl: '___ {noun} ist schon.',
    en: 'What article did you hear?',
    hear: true,
    bank: [
      { answer: 'Der', noun: 'Garten' },
      { answer: 'Die', noun: 'Blume' },
      { answer: 'Das', noun: 'Fenster' },
      { answer: 'Der', noun: 'Baum' },
      { answer: 'Die', noun: 'Stadt' },
      { answer: 'Das', noun: 'Wetter' }
    ],
    wrongs: c => shuffle(['Der', 'Die', 'Das'].filter(x => x !== c)).slice(0, 2),
    tip: item => `You heard: <i>${item.answer} ${item.noun} ist schon.</i>`
  },

  /* ================================================================
     3. Akkusativ — den/einen/keinen
     ================================================================ */
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Akkusativ',
    f: 'answer',
    tpl: 'Ich sehe ___ {noun}.',
    en: 'I see the {enNoun}.',
    bank: [
      { answer: 'den', noun: 'Mann', enNoun: 'man' },
      { answer: 'die', noun: 'Frau', enNoun: 'woman' },
      { answer: 'das', noun: 'Kind', enNoun: 'child' },
      { answer: 'den', noun: 'Hund', enNoun: 'dog' },
      { answer: 'die', noun: 'Katze', enNoun: 'cat' },
      { answer: 'das', noun: 'Auto', enNoun: 'car' },
      { answer: 'den', noun: 'Lehrer', enNoun: 'teacher' },
      { answer: 'die', noun: 'Lehrerin', enNoun: 'teacher (f)' }
    ],
    wrongs: c => shuffle(['den', 'die', 'das'].filter(x => x !== c)).slice(0, 2),
    tip: item => `Akkusativ: maskulin <b>der → den</b>, feminin + neutral stay the same.`
  },
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Akkusativ',
    f: 'answer',
    tpl: 'Ich kaufe ___ {noun}.',
    en: 'I buy a {enNoun}.',
    bank: [
      { answer: 'einen', noun: 'Kuchen', enNoun: 'cake' },
      { answer: 'eine', noun: 'Zeitung', enNoun: 'newspaper' },
      { answer: 'ein', noun: 'Brot', enNoun: 'bread' },
      { answer: 'einen', noun: 'Apfel', enNoun: 'apple' },
      { answer: 'eine', noun: 'Flasche', enNoun: 'bottle' },
      { answer: 'ein', noun: 'Ei', enNoun: 'egg' }
    ],
    wrongs: c => shuffle(['einen', 'eine', 'ein'].filter(x => x !== c)).slice(0, 2),
    tip: item => `Akkusativ: <b>ein → einen</b> (maskulin only). Feminin + neutral stay the same.`
  },
  {
    skill: 'grammatik',
    d: 'strong',
    p: 'Akkusativ',
    f: 'answer',
    tpl: 'Ich habe ___ Bruder. (kein)',
    en: 'I have no brother.',
    bank: [
      { answer: 'keinen', noun: 'Bruder', gen: 'maskulin' },
      { answer: 'keine', noun: 'Schwester', gen: 'feminin' },
      { answer: 'kein', noun: 'Auto', gen: 'neutral' },
      { answer: 'keinen', noun: 'Hund', gen: 'maskulin' },
      { answer: 'keine', noun: 'Katze', gen: 'feminin' },
      { answer: 'kein', noun: 'Geld', gen: 'neutral' }
    ],
    tip: item => `Akkusativ Negation: ${item.gen} → <i>${item.answer}</i>`
  },

  /* ================================================================
     4. Negation — nicht vs kein
     ================================================================ */
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Negation',
    f: 'answer',
    tpl: '{sent}',
    en: '{enSent}',
    bank: [
      {
        answer: 'nicht',
        sent: 'Ich komme ___ aus Berlin.',
        enSent: 'I do not come from Berlin.'
      },
      {
        answer: 'kein',
        sent: 'Ich habe ___ Auto.',
        enSent: 'I do not have a car.'
      },
      {
        answer: 'nicht',
        sent: 'Sie ist ___ müde.',
        enSent: 'She is not tired.'
      },
      {
        answer: 'keine',
        sent: 'Wir haben ___ Zeit.',
        enSent: 'We have no time.'
      },
      {
        answer: 'nicht',
        sent: 'Er arbeitet ___ in München.',
        enSent: 'He does not work in Munich.'
      },
      {
        answer: 'keinen',
        sent: 'Ich habe ___ Hunger.',
        enSent: 'I am not hungry.'
      },
      {
        answer: 'nicht',
        sent: 'Das Buch ist ___ gut.',
        enSent: 'The book is not good.'
      },
      {
        answer: 'keine',
        sent: 'Sie hat ___ Kinder.',
        enSent: 'She has no children.'
      }
    ],
    wrongs: c => {
      const pool = ['nicht', 'kein', 'keine', 'keinen'];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: item =>
      `<b>nicht</b> negates verbs/adjectives. <b>kein</b> negates nouns with ein/eine or no article.`
  },
  {
    skill: 'lesen',
    d: 'quick',
    p: 'Negation',
    f: 'answer',
    tpl: '{sent}',
    en: 'Which negation fits?',
    bank: [
      { answer: 'nicht', sent: 'Er spricht ___ Deutsch.', reason: 'negates verb+noun without article' },
      { answer: 'kein', sent: 'Das ist ___ Problem.', reason: 'noun with no article' },
      { answer: 'nicht', sent: 'Ich bin ___ glücklich.', reason: 'negates adjective' },
      { answer: 'keine', sent: 'Wir brauchen ___ Hilfe.', reason: 'negates feminine noun' },
      { answer: 'nicht', sent: 'Sie kommt ___ heute.', reason: 'negates adverb' },
      { answer: 'keinen', sent: 'Er hat ___ Plan.', reason: 'negates maskulin Akkusativ' }
    ],
    wrongs: c => {
      const pool = ['nicht', 'kein', 'keine', 'keinen'];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: item => `${item.reason}`
  },

  /* ================================================================
     5. Possessivartikel — mein/dein/sein/ihr/unser
     ================================================================ */
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Possessivartikel',
    f: 'answer',
    tpl: '___ {noun} ist {adj}.',
    en: '{enPoss} {enNoun} is {enAdj}.',
    bank: [
      { answer: 'Mein', noun: 'Bruder', adj: 'nett', enPoss: 'My', enNoun: 'brother', enAdj: 'nice' },
      { answer: 'Dein', noun: 'Hund', adj: 'klein', enPoss: 'Your', enNoun: 'dog', enAdj: 'small' },
      { answer: 'Seine', noun: 'Mutter', adj: 'jung', enPoss: 'His', enNoun: 'mother', enAdj: 'young' },
      { answer: 'Ihre', noun: 'Tasche', adj: 'neu', enPoss: 'Her', enNoun: 'bag', enAdj: 'new' },
      { answer: 'Unser', noun: 'Haus', adj: 'alt', enPoss: 'Our', enNoun: 'house', enAdj: 'old' },
      {
        answer: 'Meine',
        noun: 'Schwester',
        adj: 'lustig',
        enPoss: 'My',
        enNoun: 'sister',
        enAdj: 'funny'
      },
      { answer: 'Sein', noun: 'Auto', adj: 'schnell', enPoss: 'His', enNoun: 'car', enAdj: 'fast' },
      { answer: 'Ihre', noun: 'Katze', adj: 'suB', enPoss: 'Her', enNoun: 'cat', enAdj: 'sweet' }
    ],
    wrongs: c => {
      const pool = ['Mein', 'Dein', 'Sein', 'Ihr', 'Unser', 'Meine', 'Seine', 'Ihre'];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: item => `Possessivartikel: <i>${item.answer}</i> — the ending depends on the noun's gender.`
  },
  {
    skill: 'grammatik',
    d: 'strong',
    p: 'Possessivartikel',
    f: 'answer',
    tpl: '___ Vater arbeitet in Hamburg. ({who})',
    en: '{enWho} father works in Hamburg.',
    bank: [
      { answer: 'Mein', who: 'ich', enWho: 'My' },
      { answer: 'Dein', who: 'du', enWho: 'Your' },
      { answer: 'Sein', who: 'er', enWho: 'His' },
      { answer: 'Ihr', who: 'sie', enWho: 'Her' },
      { answer: 'Unser', who: 'wir', enWho: 'Our' },
      { answer: 'Euer', who: 'ihr', enWho: 'Your (pl)' }
    ],
    tip: item => `<b>${item.who}</b> → <i>${item.answer}</i> (maskulin Nominativ)`
  },

  /* ================================================================
     6. Modalverben — können/müssen/dürfen/sollen/wollen
     ================================================================ */
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Modalverben',
    f: 'answer',
    tpl: '{subj} ___ heute nicht kommen.',
    en: '{subj} {enModal} not come today.',
    bank: [
      { answer: 'kann', enModal: 'can' },
      { answer: 'muss', enModal: 'must' },
      { answer: 'darf', enModal: 'may' },
      { answer: 'soll', enModal: 'should' },
      { answer: 'will', enModal: 'wants to' },
      { answer: 'möchte', enModal: 'would like to' }
    ],
    subj: _subj,
    wrongs: (c, item) => {
      const pool = ['kann', 'muss', 'darf', 'soll', 'will', 'möchte'];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: item => `Modalverb: er/sie <i>${item.answer}</i>`
  },
  {
    skill: 'grammatik',
    d: 'strong',
    p: 'Modalverben',
    f: 'answer',
    tpl: '{subj} ___ Deutsch lernen. ({inf})',
    en: '{subj} {enModal} learn German.',
    bank: [
      { answer: 'kann', inf: 'können', subj: 'Er', enModal: 'can' },
      { answer: 'kannst', inf: 'können', subj: 'Du', enModal: 'can' },
      { answer: 'können', inf: 'können', subj: 'Wir', enModal: 'can' },
      { answer: 'muss', inf: 'müssen', subj: 'Er', enModal: 'must' },
      { answer: 'musst', inf: 'müssen', subj: 'Du', enModal: 'must' },
      { answer: 'müssen', inf: 'müssen', subj: 'Wir', enModal: 'must' },
      { answer: 'will', inf: 'wollen', subj: 'Er', enModal: 'wants to' },
      { answer: 'willst', inf: 'wollen', subj: 'Du', enModal: 'want to' }
    ],
    tip: item => `<b>${item.inf}</b> — ${item.subj}: <i>${item.answer}</i>`
  },
  {
    skill: 'horen',
    d: 'quick',
    p: 'Modalverben',
    f: 'answer',
    tpl: '{subj} ___ heute nicht kommen.',
    en: 'Which modal verb did you hear?',
    hear: true,
    bank: [
      { answer: 'kann', subj: 'Er' },
      { answer: 'muss', subj: 'Sie' },
      { answer: 'darf', subj: 'Das Kind' },
      { answer: 'soll', subj: 'Mein Bruder' },
      { answer: 'will', subj: 'Meine Mutter' },
      { answer: 'möchte', subj: 'Er' }
    ],
    wrongs: (c, item) => {
      const pool = ['kann', 'muss', 'darf', 'soll', 'will', 'möchte'];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: item => `You heard: <i>${item.subj} ${item.answer} heute nicht kommen.</i>`
  },

  /* ================================================================
     7. Trennbare Verben — aufstehen, einkaufen, anrufen, fernsehen
     ================================================================ */
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Trennbare Verben',
    f: 'answer',
    tpl: '{subj} {start} um 7 Uhr ___.',
    en: "{subj} {enVerb} at 7 o'clock.",
    bank: [
      { answer: 'auf', start: 'steht', enVerb: 'gets up', inf: 'aufstehen' },
      { answer: 'ein', start: 'kauft', enVerb: 'shops', inf: 'einkaufen' },
      { answer: 'an', start: 'ruft', enVerb: 'calls', inf: 'anrufen' },
      { answer: 'fern', start: 'sieht', enVerb: 'watches TV', inf: 'fernsehen' },
      { answer: 'mit', start: 'kommt', enVerb: 'comes along', inf: 'mitkommen' },
      { answer: 'ab', start: 'fährt', enVerb: 'departs', inf: 'abfahren' }
    ],
    subj: _subj,
    wrongs: (c, item) => {
      const pool = ['auf', 'ein', 'an', 'fern', 'mit', 'ab', 'aus', 'zu'];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: item => `<b>${item.inf}</b> splits: <i>${item.start}...${item.answer}</i>`
  },
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Trennbare Verben',
    f: 'answer',
    tpl: '{subj} ___ jeden Tag ___. ({inf})',
    en: '{subj} {enVerb} every day.',
    bank: [
      { answer: 'steht...auf', inf: 'aufstehen', enVerb: 'gets up' },
      { answer: 'kauft...ein', inf: 'einkaufen', enVerb: 'shops' },
      { answer: 'ruft...an', inf: 'anrufen', enVerb: 'calls' },
      { answer: 'sieht...fern', inf: 'fernsehen', enVerb: 'watches TV' },
      { answer: 'räumt...auf', inf: 'aufräumen', enVerb: 'tidies up' },
      { answer: 'fängt...an', inf: 'anfangen', enVerb: 'starts' }
    ],
    subj: ['Er', 'Sie', 'Mein Bruder', 'Meine Mutter'],
    wrongs: (c, item) => {
      const pool = ['steht...auf', 'kauft...ein', 'ruft...an', 'sieht...fern', 'räumt...auf', 'fängt...an'];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: item => `<b>${item.inf}</b> → er/sie <i>${item.answer}</i>`
  },
  {
    skill: 'grammatik',
    d: 'strong',
    p: 'Trennbare Verben',
    f: 'answer',
    tpl: '({inf}) — {en}',
    get en() { return t('typeFullSentence'); },
    bank: [
      {
        answer: 'Ich stehe morgen früher auf',
        alt: ['Morgen stehe ich früher auf'],
        inf: 'aufstehen',
        en: 'I get up earlier tomorrow.'
      },
      {
        answer: 'Ich kaufe morgen ein',
        alt: ['Morgen kaufe ich ein'],
        inf: 'einkaufen',
        en: 'I shop tomorrow.'
      },
      {
        answer: 'Ich rufe dich morgen an',
        alt: ['Morgen rufe ich dich an'],
        inf: 'anrufen',
        en: 'I call you tomorrow.'
      },
      {
        answer: 'Ich fange morgen an',
        alt: ['Morgen fange ich an'],
        inf: 'anfangen',
        en: 'I start tomorrow.'
      },
      {
        answer: 'Ich komme morgen mit',
        alt: ['Morgen komme ich mit'],
        inf: 'mitkommen',
        en: 'I come along tomorrow.'
      },
      {
        answer: 'Ich räume morgen auf',
        alt: ['Morgen räume ich auf'],
        inf: 'aufräumen',
        en: 'I tidy up tomorrow.'
      }
    ],
    hint: item => item.answer.split(' ').slice(0, 2).join(' '),
    tip: item => `<b>${item.inf}</b>: <i>${item.answer}</i>`
  },

  /* ================================================================
     8. Imperativ — du/ihr/Sie forms
     ================================================================ */
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Imperativ',
    f: 'answer',
    tpl: '___ bitte das Fenster! ({form})',
    en: 'Please {enVerb} the window!',
    bank: [
      { answer: 'Öffne', form: 'du', enVerb: 'open', inf: 'öffnen' },
      { answer: 'Öffnet', form: 'ihr', enVerb: 'open', inf: 'öffnen' },
      { answer: 'Öffnen Sie', form: 'Sie', enVerb: 'open', inf: 'öffnen' },
      { answer: 'Mach', form: 'du', enVerb: 'close', inf: 'machen' },
      { answer: 'Macht', form: 'ihr', enVerb: 'close', inf: 'machen' },
      { answer: 'Machen Sie', form: 'Sie', enVerb: 'close', inf: 'machen' }
    ],
    wrongs: (c, item) => {
      const pool = ['Öffne', 'Öffnet', 'Öffnen Sie', 'Mach', 'Macht', 'Machen Sie'];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: item => `Imperativ (${item.form}): <b>${item.inf}</b> → <i>${item.answer}</i>`
  },
  {
    skill: 'grammatik',
    d: 'strong',
    p: 'Imperativ',
    f: 'answer',
    tpl: '___ leise! (du) ({inf})',
    en: 'Be {enAdj}!',
    bank: [
      { answer: 'Sei', inf: 'sein', enAdj: 'quiet' },
      { answer: 'Komm', inf: 'kommen', enAdj: 'coming' },
      { answer: 'Geh', inf: 'gehen', enAdj: 'going' },
      { answer: 'Lies', inf: 'lesen', enAdj: 'reading' },
      { answer: 'Sprich', inf: 'sprechen', enAdj: 'speaking' },
      { answer: 'Hilf', inf: 'helfen', enAdj: 'helping' }
    ],
    tip: item => `Imperativ (du): <b>${item.inf}</b> → <i>${item.answer}</i>`
  },

  /* ================================================================
     9. Präteritum war/hatte — past of sein and haben
     ================================================================ */
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Präteritum war/hatte',
    f: 'answer',
    tpl: 'Gestern ___ {subj} {rest}.',
    en: 'Yesterday {subj} {enRest}.',
    bank: [
      { answer: 'war', rest: 'müde', enRest: 'was tired' },
      { answer: 'hatte', rest: 'Kopfschmerzen', enRest: 'had a headache' },
      { answer: 'war', rest: 'in Berlin', enRest: 'was in Berlin' },
      { answer: 'hatte', rest: 'keine Zeit', enRest: 'had no time' },
      { answer: 'war', rest: 'krank', enRest: 'was sick' },
      { answer: 'hatte', rest: 'Hunger', enRest: 'was hungry' },
      { answer: 'war', rest: 'zu Hause', enRest: 'was at home' },
      { answer: 'hatte', rest: 'viel Arbeit', enRest: 'had a lot of work' }
    ],
    subj: ['ich', 'er', 'sie'],
    wrongs: c => (c === 'war' ? ['hatte', 'hat'] : ['war', 'ist']),
    tip: item => `Präteritum: <b>sein → war</b>, <b>haben → hatte</b> (ich/er/sie)`
  },
  {
    skill: 'grammatik',
    d: 'strong',
    p: 'Präteritum war/hatte',
    f: 'answer',
    tpl: 'Letztes Jahr ___ wir in Spanien.',
    en: 'Last year we were in Spain.',
    bank: [{ answer: 'waren' }, { answer: 'hatten' }],
    tip: () => `Präteritum Plural: <b>sein → waren</b>, <b>haben → hatten</b>`
  },
  {
    skill: 'horen',
    d: 'quick',
    p: 'Präteritum war/hatte',
    f: 'answer',
    tpl: 'Gestern ___ ich müde.',
    en: 'What did you hear?',
    hear: true,
    bank: [
      { answer: 'war', rest: 'müde' },
      { answer: 'hatte', rest: 'Hunger' },
      { answer: 'war', rest: 'krank' },
      { answer: 'hatte', rest: 'keine Zeit' },
      { answer: 'war', rest: 'froh' },
      { answer: 'hatte', rest: 'Durst' }
    ],
    wrongs: c => (c === 'war' ? ['hatte', 'bin'] : ['war', 'habe']),
    tip: item => `You heard: <i>Gestern ${item.answer} ich ${item.rest}.</i>`
  },

  /* ================================================================
     10. Dativ-Prapositionen — mit/von/zu/bei/aus/nach/seit + zum/zur
     ================================================================ */
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Dativ-Prapositionen',
    f: 'answer',
    tpl: 'Ich fahre ___ dem Bus.',
    en: 'I go by bus.',
    bank: [
      { answer: 'mit', rest: 'dem Bus', enRest: 'by bus' },
      { answer: 'von', rest: 'der Arbeit', enRest: 'from work' },
      { answer: 'zu', rest: 'dem Arzt', enRest: 'to the doctor' },
      { answer: 'bei', rest: 'meinem Freund', enRest: "at my friend's" },
      { answer: 'aus', rest: 'der Turkei', enRest: 'from Turkey' },
      { answer: 'nach', rest: 'Hause', enRest: 'home' },
      { answer: 'seit', rest: 'zwei Jahren', enRest: 'for two years' }
    ],
    wrongs: (c, item) => {
      const pool = ['mit', 'von', 'zu', 'bei', 'aus', 'nach', 'seit'];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: item => `Dativ-Praposition: <b>${item.answer}</b> + Dativ`
  },
  {
    skill: 'grammatik',
    d: 'strong',
    p: 'Dativ-Prapositionen',
    f: 'answer',
    tpl: 'Ich gehe ___ Supermarkt.',
    en: 'I go to the supermarket.',
    bank: [
      { answer: 'zum', full: 'zu dem', gen: 'maskulin' },
      { answer: 'zur', full: 'zu der', gen: 'feminin' }
    ],
    hint: item => item.answer,
    tip: item => `Kontraktion: <b>${item.full}</b> → <i>${item.answer}</i> (${item.gen})`
  },
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Dativ-Prapositionen',
    f: 'answer',
    tpl: 'Er geht ___ {place}.',
    en: 'He goes to the {enPlace}.',
    bank: [
      { answer: 'zum', place: 'Bahnhof', enPlace: 'train station' },
      { answer: 'zur', place: 'Schule', enPlace: 'school' },
      { answer: 'zum', place: 'Arzt', enPlace: 'doctor' },
      { answer: 'zur', place: 'Post', enPlace: 'post office' },
      { answer: 'zum', place: 'Park', enPlace: 'park' },
      { answer: 'zur', place: 'Bank', enPlace: 'bank' }
    ],
    wrongs: c => (c === 'zum' ? ['zur', 'zu'] : ['zum', 'zu']),
    tip: item => `<b>zu + dem = zum</b> (maskulin/neutral), <b>zu + der = zur</b> (feminin)`
  },

  /* ================================================================
     11. Wechselprapositionen — Wo?+Dativ vs Wohin?+Akkusativ
     ================================================================ */
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Wechselprapositionen',
    f: 'answer',
    tpl: '{sent}',
    en: '{enSent}',
    bank: [
      {
        answer: 'auf dem',
        sent: 'Das Buch liegt ___ Tisch.',
        enSent: 'The book is on the table.',
        q: 'Wo?'
      },
      {
        answer: 'auf den',
        sent: 'Ich lege das Buch ___ Tisch.',
        enSent: 'I put the book on the table.',
        q: 'Wohin?'
      },
      {
        answer: 'in der',
        sent: 'Sie ist ___ Kuche.',
        enSent: 'She is in the kitchen.',
        q: 'Wo?'
      },
      {
        answer: 'in die',
        sent: 'Sie geht ___ Kuche.',
        enSent: 'She goes into the kitchen.',
        q: 'Wohin?'
      },
      {
        answer: 'an der',
        sent: 'Das Bild hangt ___ Wand.',
        enSent: 'The picture hangs on the wall.',
        q: 'Wo?'
      },
      {
        answer: 'an die',
        sent: 'Ich hange das Bild ___ Wand.',
        enSent: 'I hang the picture on the wall.',
        q: 'Wohin?'
      }
    ],
    wrongs: (c, item) => {
      const pool = ['auf dem', 'auf den', 'in der', 'in die', 'an der', 'an die', 'unter dem', 'unter den'];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: item => `<b>${item.q}</b> → ${item.q === 'Wo?' ? 'Dativ' : 'Akkusativ'}: <i>${item.answer}</i>`
  },
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Wechselprapositionen',
    f: 'answer',
    tpl: '{sent}',
    en: '{enSent}',
    bank: [
      {
        answer: 'stehen',
        sent: 'Die Schuhe ___ vor der Tur.',
        enSent: 'The shoes are standing in front of the door.',
        q: 'Wo?'
      },
      {
        answer: 'stellen',
        sent: 'Ich ___ die Schuhe vor die Tur.',
        enSent: 'I put the shoes in front of the door.',
        q: 'Wohin?'
      },
      {
        answer: 'liegen',
        sent: 'Die Bucher ___ auf dem Tisch.',
        enSent: 'The books are lying on the table.',
        q: 'Wo?'
      },
      {
        answer: 'legen',
        sent: 'Ich ___ die Bucher auf den Tisch.',
        enSent: 'I put the books on the table.',
        q: 'Wohin?'
      },
      {
        answer: 'hangen',
        sent: 'Das Bild ___ an der Wand.',
        enSent: 'The picture is hanging on the wall.',
        q: 'Wo?'
      },
      {
        answer: 'sitzen',
        sent: 'Die Kinder ___ auf dem Sofa.',
        enSent: 'The children are sitting on the sofa.',
        q: 'Wo?'
      }
    ],
    wrongs: (c, item) => {
      const pool = ['stehen', 'stellen', 'liegen', 'legen', 'hangen', 'sitzen', 'setzen'];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: item => `<b>${item.q}</b> (position/direction): <i>${item.answer}</i>`
  },
  {
    skill: 'grammatik',
    d: 'strong',
    p: 'Wechselprapositionen',
    f: 'answer',
    tpl: 'Die Katze springt ___ {noun}. (Wohin?)',
    en: 'The cat jumps onto the {enNoun}.',
    bank: [
      { answer: 'auf den', noun: 'Tisch', enNoun: 'table' },
      { answer: 'unter den', noun: 'Stuhl', enNoun: 'chair' },
      { answer: 'neben den', noun: 'Schrank', enNoun: 'cupboard' },
      { answer: 'in die', noun: 'Kiste', enNoun: 'box' },
      { answer: 'auf das', noun: 'Bett', enNoun: 'bed' },
      { answer: 'hinter den', noun: 'Vorhang', enNoun: 'curtain' }
    ],
    tip: item => `Wohin? → Akkusativ: <i>${item.answer}</i>`
  },

  /* ================================================================
     12. Perfekt — haben/sein + Partizip II
     ================================================================ */
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Perfekt',
    f: 'answer',
    tpl: '{subj} ___ nach Berlin {pp}.',
    en: '{subj} {enVerb} to Berlin.',
    bank: [
      { answer: 'ist', pp: 'gefahren', enVerb: 'drove', inf: 'fahren' },
      { answer: 'ist', pp: 'geflogen', enVerb: 'flew', inf: 'fliegen' },
      { answer: 'ist', pp: 'gegangen', enVerb: 'went', inf: 'gehen' },
      { answer: 'ist', pp: 'gekommen', enVerb: 'came', inf: 'kommen' },
      { answer: 'hat', pp: 'gereist', enVerb: 'traveled', inf: 'reisen' },
      { answer: 'ist', pp: 'gelaufen', enVerb: 'ran', inf: 'laufen' }
    ],
    subj: _subj,
    wrongs: c => (c === 'ist' ? ['hat', 'hatte'] : ['ist', 'war']),
    tip: item =>
      `Perfekt: <b>${item.inf}</b> → <i>${item.answer} ... ${item.pp}</i>. Movement verbs use <b>ist</b>.`
  },
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Perfekt',
    f: 'answer',
    tpl: '{subj} ___ gestern Pizza {aux}.',
    en: '{subj} {enVerb} pizza yesterday.',
    bank: [
      { answer: 'gegessen', aux: 'hat', enVerb: 'ate', inf: 'essen' },
      { answer: 'gekocht', aux: 'hat', enVerb: 'cooked', inf: 'kochen' },
      { answer: 'bestellt', aux: 'hat', enVerb: 'ordered', inf: 'bestellen' },
      { answer: 'gekauft', aux: 'hat', enVerb: 'bought', inf: 'kaufen' },
      { answer: 'gemacht', aux: 'hat', enVerb: 'made', inf: 'machen' },
      { answer: 'gebracht', aux: 'hat', enVerb: 'brought', inf: 'bringen' }
    ],
    subj: _subj,
    wrongs: (c, item) => {
      const pool = ['gegessen', 'gekocht', 'bestellt', 'gekauft', 'gemacht', 'gebracht', 'getrunken'];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: item => `Perfekt: <b>${item.inf}</b> → hat <i>${item.answer}</i>`
  },
  {
    skill: 'grammatik',
    d: 'strong',
    p: 'Perfekt',
    f: 'answer',
    tpl: 'Ich habe gestern Deutsch ___. ({inf})',
    en: 'I studied German yesterday.',
    bank: [
      { answer: 'gelernt', inf: 'lernen' },
      { answer: 'gesprochen', inf: 'sprechen' },
      { answer: 'gelesen', inf: 'lesen' },
      { answer: 'geschrieben', inf: 'schreiben' },
      { answer: 'gehört', inf: 'hören' },
      { answer: 'verstanden', inf: 'verstehen' },
      { answer: 'gefragt', inf: 'fragen' },
      { answer: 'geantwortet', inf: 'antworten' }
    ],
    tip: item => `Partizip II: <b>${item.inf}</b> → <i>${item.answer}</i>`
  },
  {
    skill: 'horen',
    d: 'strong',
    p: 'Perfekt (Diktat)',
    f: 'full',
    tpl: '{full}',
    en: 'Write what you heard.',
    hear: true,
    bank: [
      { full: 'Er hat gestern Suppe gekocht', subj: 'Er', aux: 'hat', rest: 'Suppe', part: 'gekocht' },
      { full: 'Sie hat gestern Deutsch gelernt', subj: 'Sie', aux: 'hat', rest: 'Deutsch', part: 'gelernt' },
      {
        full: 'Wir sind gestern nach Berlin gefahren',
        subj: 'Wir',
        aux: 'sind',
        rest: 'nach Berlin',
        part: 'gefahren'
      },
      {
        full: 'Ich habe gestern ein Buch gelesen',
        subj: 'Ich',
        aux: 'habe',
        rest: 'ein Buch',
        part: 'gelesen'
      },
      {
        full: 'Die Kinder haben gestern Fußball gespielt',
        subj: 'Die Kinder',
        aux: 'haben',
        rest: 'Fußball',
        part: 'gespielt'
      },
      { full: 'Er ist gestern ins Kino gegangen', subj: 'Er', aux: 'ist', rest: 'ins Kino', part: 'gegangen' }
    ],
    tip: item => `You heard: <i>${item.full}.</i>`
  },

  /* ================================================================
     Schreiben exercises
     ================================================================ */
  {
    skill: 'schreiben',
    d: 'strong',
    p: 'Satze schreiben',
    f: 'answer',
    tpl: 'Translate: "{en}"',
    en: 'Write the German sentence.',
    bank: [
      { answer: 'Ich wohne in Berlin', alt: ['Ich lebe in Berlin'], en: 'I live in Berlin.' },
      { answer: 'Ich komme aus Deutschland', en: 'I come from Germany.' },
      { answer: 'Ich bin zwanzig Jahre alt', en: 'I am twenty years old.' },
      { answer: 'Ich lerne Deutsch', en: 'I learn German.' },
      { answer: 'Ich arbeite in einem Büro', en: 'I work in an office.' },
      { answer: 'Ich habe zwei Geschwister', en: 'I have two siblings.' }
    ],
    hint: item => item.answer.split(' ')[0] + ' ' + item.answer.split(' ')[1],
    tip: item => `Correct: <i>${item.answer}</i>`
  },
  {
    skill: 'schreiben',
    d: 'strong',
    p: 'Fragen schreiben',
    f: 'answer',
    tpl: 'Write the question: "{en}" (formal)',
    en: 'Write the German question.',
    bank: [
      { answer: 'Wie heißen Sie', alt: ['Wie ist Ihr Name'], en: 'What is your name?' },
      { answer: 'Wo wohnen Sie', alt: ['Wo leben Sie'], en: 'Where do you live?' },
      { answer: 'Woher kommen Sie', alt: ['Wo kommen Sie her'], en: 'Where do you come from?' },
      {
        answer: 'Was machen Sie beruflich',
        alt: ['Was sind Sie von Beruf', 'Was ist Ihr Beruf', 'Was arbeiten Sie'],
        en: 'What do you do for work?'
      },
      { answer: 'Wie alt sind Sie', en: 'How old are you?' },
      { answer: 'Haben Sie Kinder', en: 'Do you have children?' }
    ],
    hint: item => item.answer.split(' ')[0],
    tip: item => `Correct: <i>${item.answer}?</i>`
  },

  /* ================================================================
     Lesen exercises
     ================================================================ */
  {
    skill: 'lesen',
    d: 'quick',
    p: 'Leseverständnis',
    f: 'answer',
    tpl: '{text} — Was ist richtig?',
    en: '{question}',
    bank: [
      {
        answer: 'Er wohnt in Berlin.',
        text: 'Peter kommt aus Hamburg, aber er wohnt jetzt in Berlin.',
        question: 'Where does Peter live now?'
      },
      {
        answer: 'Sie hat zwei Kinder.',
        text: 'Maria ist 35 Jahre alt. Sie hat zwei Kinder: einen Sohn und eine Tochter.',
        question: 'How many children does Maria have?'
      },
      {
        answer: 'Am Montag.',
        text: 'Der Deutschkurs beginnt am Montag um 9 Uhr.',
        question: 'When does the German course start?'
      },
      {
        answer: 'Im Supermarkt.',
        text: 'Anna arbeitet im Supermarkt. Sie verkauft Obst und Gemuse.',
        question: 'Where does Anna work?'
      },
      {
        answer: 'Einen Bruder.',
        text: 'Tim hat einen Bruder und keine Schwester. Sein Bruder heißt Max.',
        question: 'What sibling does Tim have?'
      },
      {
        answer: 'Aus der Turkei.',
        text: 'Mehmet kommt aus der Turkei. Er lebt seit drei Jahren in Deutschland.',
        question: 'Where is Mehmet from?'
      }
    ],
    wrongs: (c, item) => {
      const pool = [
        'Er wohnt in Hamburg.',
        'Sie hat drei Kinder.',
        'Am Dienstag.',
        'In der Schule.',
        'Eine Schwester.',
        'Aus Italien.',
        'Um 10 Uhr.',
        'Er ist Lehrer.'
      ];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: () => `Read the text carefully and find the key information!`
  },

  /* ================================================================
     Goethe A1 Sprechen — Sich vorstellen
     ================================================================ */
  {
    skill: 'sprechen',
    d: 'special',
    p: 'Sich vorstellen',
    bank: [
      {
        de: 'Mein Name ist Anna. Ich komme aus Deutschland. Ich wohne in Berlin.',
        en: 'My name is Anna. I come from Germany. I live in Berlin.',
        tip: 'Introduce yourself: Name, Herkunft, Wohnort.'
      },
      {
        de: 'Ich bin 25 Jahre alt. Ich bin Studentin. Ich studiere Medizin.',
        en: 'I am 25 years old. I am a student. I study medicine.',
        tip: 'Tell about your age, job, and what you study or do.'
      },
      {
        de: 'Ich spreche Deutsch und Englisch. Ich lerne seit einem Jahr Deutsch.',
        en: 'I speak German and English. I have been learning German for one year.',
        tip: 'Talk about languages you speak and how long you have been learning.'
      },
      {
        de: 'Meine Hobbys sind Lesen und Schwimmen. Am Wochenende spiele ich Fußball.',
        en: 'My hobbies are reading and swimming. On weekends I play football.',
        tip: 'Share your hobbies and weekend activities.'
      },
      {
        de: 'Ich habe eine Schwester und einen Bruder. Meine Familie wohnt in Hamburg.',
        en: 'I have a sister and a brother. My family lives in Hamburg.',
        tip: 'Talk about your family members and where they live.'
      },
      {
        de: 'Ich bin verheiratet und habe zwei Kinder. Wir wohnen in München.',
        en: 'I am married and have two children. We live in Munich.',
        tip: 'Talk about your family status and where you live.'
      }
    ]
  },
  {
    skill: 'sprechen',
    d: 'special',
    p: 'Fragen stellen',
    bank: [
      {
        de: 'Wie heißen Sie? Woher kommen Sie? Wo wohnen Sie?',
        en: 'What is your name? Where are you from? Where do you live?',
        tip: 'Basic formal questions about personal information.'
      },
      {
        de: 'Was machen Sie beruflich? Wo arbeiten Sie?',
        en: 'What do you do for a living? Where do you work?',
        tip: "Ask about someone's job and workplace."
      },
      {
        de: 'Haben Sie Kinder? Wie alt sind Ihre Kinder?',
        en: 'Do you have children? How old are your children?',
        tip: 'Questions about family.'
      },
      {
        de: 'Was sind Ihre Hobbys? Was machen Sie gern in der Freizeit?',
        en: 'What are your hobbies? What do you like to do in your free time?',
        tip: 'Ask about hobbies and free time activities.'
      },
      {
        de: 'Sprechen Sie Deutsch? Seit wann lernen Sie Deutsch?',
        en: 'Do you speak German? Since when have you been learning German?',
        tip: 'Questions about language skills.'
      },
      {
        de: 'Wie ist Ihre Telefonnummer? Wie ist Ihre E-Mail-Adresse?',
        en: 'What is your phone number? What is your email address?',
        tip: 'Ask for contact information formally.'
      }
    ]
  },

  /* ================================================================
     Additional Sprechen — Alltagssituationen
     ================================================================ */
  {
    skill: 'sprechen',
    d: 'special',
    p: 'Im Restaurant',
    bank: [
      {
        de: 'Ich möchte einen Kaffee, bitte.',
        en: 'I would like a coffee, please.',
        tip: 'Use "Ich möchte" to order politely.'
      },
      {
        de: 'Kann ich bitte die Speisekarte haben?',
        en: 'Can I have the menu, please?',
        tip: 'Ask for the menu politely.'
      },
      {
        de: 'Ich nehme die Suppe und einen Salat.',
        en: 'I will have the soup and a salad.',
        tip: '"Ich nehme" is common for ordering in restaurants.'
      },
      {
        de: 'Die Rechnung, bitte.',
        en: 'The bill, please.',
        tip: 'Short and polite way to ask for the bill.'
      },
      {
        de: 'Ist der Platz frei?',
        en: 'Is this seat free?',
        tip: 'Ask before sitting at a shared table.'
      },
      {
        de: 'Das Essen war sehr lecker. Vielen Dank!',
        en: 'The food was very delicious. Thank you very much!',
        tip: 'Compliment the food when paying.'
      }
    ]
  },

  /* ================================================================
     Additional Lesen
     ================================================================ */
  {
    skill: 'lesen',
    d: 'quick',
    p: 'Schilder verstehen',
    f: 'answer',
    tpl: 'Sign: "{sign}" — Was bedeutet das?',
    en: 'What does this sign mean?',
    bank: [
      { answer: 'No entry', sign: 'Kein Eingang' },
      { answer: 'Closed', sign: 'Geschlossen' },
      { answer: 'Open from 9 to 17', sign: 'Geöffnet von 9 bis 17 Uhr' },
      { answer: 'No smoking', sign: 'Rauchen verboten' },
      { answer: 'Sale', sign: 'Ausverkauf' },
      { answer: 'Caution, wet floor', sign: 'Vorsicht, nasser Boden' }
    ],
    wrongs: (c, item) => {
      const pool = [
        'No entry',
        'Closed',
        'Open from 9 to 17',
        'No smoking',
        'Sale',
        'Caution, wet floor',
        'Emergency exit',
        'Push'
      ];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: item => `<b>${item.sign}</b> = ${item.answer}`
  },

  /* ================================================================
     Horen — daily life
     ================================================================ */
  {
    skill: 'horen',
    d: 'quick',
    p: 'Alltagsgesprache',
    f: 'answer',
    tpl: 'Guten Tag, ich möchte ___, bitte.',
    en: 'What is the person ordering?',
    hear: true,
    bank: [
      { answer: 'einen Kaffee' },
      { answer: 'ein Wasser' },
      { answer: 'einen Tee' },
      { answer: 'ein Brotchen' },
      { answer: 'einen Apfelsaft' },
      { answer: 'eine Cola' }
    ],
    wrongs: (c, item) => {
      const pool = [
        'einen Kaffee',
        'ein Wasser',
        'einen Tee',
        'ein Brotchen',
        'einen Apfelsaft',
        'eine Cola'
      ];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: item => `You heard: <i>Ich möchte ${item.answer}, bitte.</i>`
  },

  /* ================================================================
     Additional Horen — numbers & time
     ================================================================ */
  {
    skill: 'horen',
    d: 'quick',
    p: 'Uhrzeit',
    f: 'answer',
    tpl: 'Es ist ___ Uhr.',
    en: 'What time did you hear?',
    hear: true,
    bank: [
      { answer: 'acht' },
      { answer: 'halb zehn' },
      { answer: 'Viertel nach drei' },
      { answer: 'funf' },
      { answer: 'zwolf' },
      { answer: 'Viertel vor sieben' }
    ],
    wrongs: (c, item) => {
      const pool = ['acht', 'halb zehn', 'Viertel nach drei', 'funf', 'zwolf', 'Viertel vor sieben', 'neun'];
      return shuffle(pool.filter(x => x !== c)).slice(0, 2);
    },
    tip: item => `You heard: <i>Es ist ${item.answer} Uhr.</i>`
  },

  /* ================================================================
     Schreiben — fill in personal info
     ================================================================ */
  {
    skill: 'schreiben',
    d: 'strong',
    p: 'Formular ausfüllen',
    f: 'answer',
    tpl: 'Ergänzen Sie: "Ich ___ {rest}." ({inf})',
    en: '{en}',
    bank: [
      {
        answer: 'lebe',
        hint: 'le',
        inf: 'leben',
        rest: 'in Deutschland',
        en: 'Complete: "I live in Germany."'
      },
      { answer: 'wohne', hint: 'wo', inf: 'wohnen', rest: 'in Berlin', en: 'Complete: "I live in Berlin."' },
      {
        answer: 'arbeite',
        hint: 'ar',
        inf: 'arbeiten',
        rest: 'bei Siemens',
        en: 'Complete: "I work at Siemens."'
      },
      {
        answer: 'studiere',
        hint: 'st',
        inf: 'studieren',
        rest: 'Informatik',
        en: 'Complete: "I study computer science."'
      },
      { answer: 'lerne', hint: 'le', inf: 'lernen', rest: 'Deutsch', en: 'Complete: "I learn German."' },
      { answer: 'spreche', hint: 'sp', inf: 'sprechen', rest: 'Englisch', en: 'Complete: "I speak English."' }
    ],
    hint: item => item.hint,
    tip: item => `<b>${item.inf}</b> — ich: <i>${item.answer}</i>`
  },

  /* ================================================================
     Additional special — Einkaufen dialog
     ================================================================ */
  {
    skill: 'sprechen',
    d: 'special',
    p: 'Im Geschaft',
    bank: [
      {
        de: 'Ich suche einen Pullover in GroBe M.',
        en: 'I am looking for a sweater in size M.',
        tip: 'Use "Ich suche" when looking for something in a store.'
      },
      {
        de: 'Was kostet das? Haben Sie das auch in Blau?',
        en: 'How much does it cost? Do you have it in blue too?',
        tip: 'Common questions when shopping for clothes.'
      },
      {
        de: 'Kann ich das anprobieren? Wo ist die Umkleidekabine?',
        en: 'Can I try it on? Where is the changing room?',
        tip: 'Ask to try on clothes before buying.'
      },
      {
        de: 'Das ist zu teuer. Haben Sie etwas Billigeres?',
        en: 'That is too expensive. Do you have something cheaper?',
        tip: 'Negotiate price or ask for alternatives.'
      },
      {
        de: 'Ich nehme das. Kann ich mit Karte bezahlen?',
        en: 'I will take it. Can I pay by card?',
        tip: 'Decide to buy and ask about payment method.'
      },
      {
        de: 'Wo finde ich die Backerei? Im Erdgeschoss oder im ersten Stock?',
        en: 'Where can I find the bakery? On the ground floor or the first floor?',
        tip: 'Ask for directions inside a store or mall.'
      }
    ]
  }
];
