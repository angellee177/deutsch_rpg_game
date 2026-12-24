/* ---------- Grammar school: topics from a 6-month path to B2 ---------- */
GRAMMAR.x = [
  [
    'Two-way prepositions: where, or where to?',
    'an, auf, hinter, in, neben, über, unter, vor and zwischen can take two cases. Wo? (where, no change of place) takes the dative. Wohin? (where to, movement to a new place) takes the accusative.',
    ['Ich bin im Büro.', 'Ich gehe ins Büro.'],
    [
      [
        'Der Laptop steht auf ___ Tisch.',
        'dem|den|der',
        'The laptop is on the table.',
        'Wo? It is already there, so dative: dem Tisch.'
      ],
      [
        'Ich stelle den Laptop auf ___ Tisch.',
        'den|dem|der',
        'I put the laptop on the table.',
        'Wohin? It moves there, so accusative: den Tisch.'
      ],
      [
        'Wir gehen heute in ___ Park.',
        'den|dem|der',
        'We are going to the park today.',
        'Wohin? Accusative: den Park.'
      ],
      [
        'Die Kinder spielen in ___ Garten.',
        'dem|den|das',
        'The children are playing in the garden.',
        'Wo? They stay in the garden, so dative: dem Garten.'
      ],
      [
        'Häng das Bild bitte an ___ Wand.',
        'die|der|dem',
        'Please hang the picture on the wall.',
        'Wohin? Accusative: die Wand.'
      ],
      [
        'Das Bild hängt an ___ Wand.',
        'der|die|dem',
        'The picture is hanging on the wall.',
        'Wo? Dative: die Wand becomes der Wand.'
      ],
      [
        'Die Katze schläft unter ___ Bett.',
        'dem|das|den',
        'The cat is sleeping under the bed.',
        'Wo? Dative: das Bett becomes dem Bett.'
      ],
      [
        'Er setzt sich neben ___ Kollegin.',
        'seine|seiner|seinem',
        'He sits down next to his colleague.',
        'Wohin? Sitting down is a movement, so accusative.'
      ]
    ]
  ],
  [
    'stellen or stehen, legen or liegen',
    'stellen, legen and setzen describe an action and take the accusative. stehen, liegen and sitzen describe the result and take the dative. Upright things stehen, flat things liegen.',
    ['Ich lege das Buch auf den Tisch.', 'Das Buch liegt auf dem Tisch.'],
    [
      [
        'Ich ___ die Tasse auf den Tisch.',
        'stelle|stehe|liege',
        'I put the cup on the table.',
        'An action with an object: stellen.'
      ],
      [
        'Die Tasse ___ auf dem Tisch.',
        'steht|stellt|legt',
        'The cup is on the table.',
        'A position: stehen.'
      ],
      ['Wo ___ mein Handy?', 'liegt|legt|setzt', 'Where is my phone?', 'A flat thing in a position: liegen.'],
      [
        'Er ___ das Handy neben den Computer.',
        'legt|liegt|sitzt',
        'He puts the phone next to the computer.',
        'An action with an object: legen.'
      ],
      ['Sie ___ auf dem Sofa.', 'sitzt|setzt|legt', 'She is sitting on the sofa.', 'A position: sitzen.'],
      [
        'Ich ___ mich auf das Sofa.',
        'setze|sitze|stehe',
        'I sit down on the sofa.',
        'sich setzen is the movement.'
      ]
    ]
  ],
  [
    'Präteritum: sein, haben and modal verbs',
    'Even in conversation, sein, haben and the modal verbs normally use the Präteritum: ich war, ich hatte, ich konnte, ich musste, ich wollte. The modal verbs lose their umlaut.',
    ['Ich war gestern im Büro.', 'Ich musste lange arbeiten.'],
    [
      [
        'Gestern ___ ich krank.',
        'war|bin|wäre',
        'I was ill yesterday.',
        'sein: ich war. wäre is hypothetical.'
      ],
      [
        'Wir ___ letzte Woche viel Arbeit.',
        'hatten|haben|hätten',
        'We had a lot of work last week.',
        'haben: wir hatten, with no umlaut.'
      ],
      [
        'Ich ___ nicht kommen, weil ich arbeiten musste.',
        'konnte|könnte|könne',
        'I could not come because I had to work.',
        'können in the past: ich konnte, with no umlaut.'
      ],
      [
        'Als Kind ___ er Pilot werden.',
        'wollte|will|wollt',
        'As a child he wanted to be a pilot.',
        'wollen: er wollte.'
      ],
      [
        'Ihr ___ gestern sehr leise.',
        'wart|war|seid',
        'You were all very quiet yesterday.',
        'ihr takes -t: ihr wart.'
      ],
      [
        '___ du am Samstag arbeiten?',
        'Musstest|Müsstest|Musste',
        'Did you have to work on Saturday?',
        'müssen in the past: du musstest, with no umlaut.'
      ]
    ]
  ],
  [
    'Präteritum in stories and reports',
    'Written stories, news and reports use the Präteritum. Regular verbs add -te: machte, arbeitete. Irregular verbs change their vowel, and ich and er have no ending: ging, kam, fand, schrieb. In conversation, most of these use the Perfekt instead.',
    ['Sie öffnete die Tür und ging hinein.', 'Das Team fand den Fehler.'],
    [
      [
        'Der Zug ___ um acht Uhr an.',
        'kam|kamte|kommte',
        'The train arrived at eight.',
        'ankommen is irregular: kam ... an.'
      ],
      [
        'Sie ___ drei Jahre in Köln.',
        'arbeitete|arbeitte|gearbeitet',
        'She worked in Cologne for three years.',
        'The stem ends in t, so add -ete.'
      ],
      [
        'Er ___ einen langen Bericht.',
        'schrieb|schreibte|geschrieben',
        'He wrote a long report.',
        'schreiben is irregular: er schrieb.'
      ],
      [
        'Das Team ___ den Fehler schnell.',
        'fand|findete|gefunden',
        'The team found the bug quickly.',
        'finden is irregular: fand.'
      ],
      [
        'Wir ___ nach der Arbeit ins Kino.',
        'gingen|gehten|ging',
        'We went to the cinema after work.',
        'gehen: ich ging, wir gingen.'
      ],
      [
        'Der Chef ___ die neue Software vor.',
        'stellte|gestellt|stellete',
        'The boss presented the new software.',
        'vorstellen is regular and splits: stellte ... vor.'
      ]
    ]
  ],
  [
    'Modal verbs: können, müssen, dürfen, sollen',
    'ich and er have the same form and no ending: ich kann, er kann. The main verb stays in the infinitive at the end of the sentence.',
    ['Ich kann heute nicht kommen.', 'Er muss die Aufgabe lösen.'],
    [
      [
        'Ich ___ heute früher gehen.',
        'muss|müsse|müssen',
        'I have to leave earlier today.',
        'ich muss, with no ending.'
      ],
      [
        'Er ___ sehr gut Deutsch sprechen.',
        'kann|können|kannt',
        'He can speak German very well.',
        'er kann, the same as ich kann.'
      ],
      [
        'Wir ___ hier nicht parken.',
        'dürfen|darf|dürft',
        'We are not allowed to park here.',
        'wir takes the infinitive form: dürfen.'
      ],
      [
        'Du ___ den Arzt anrufen.',
        'sollst|soll|sollen',
        'You should call the doctor.',
        'du takes -st: sollst.'
      ],
      [
        'Ich möchte das Ticket ___.',
        'schließen|schließe|geschlossen',
        'I would like to close the ticket.',
        'After a modal, the main verb is an infinitive at the end.'
      ],
      [
        'Kannst du mir das bitte ___?',
        'erklären|erklärst|erklärt',
        'Can you explain that to me, please?',
        'The infinitive goes to the end.'
      ]
    ]
  ],
  [
    'Adjective endings in every case',
    'Does the word in front already show the case? Then the adjective takes -e or -en. If nothing shows it, the adjective does: kalter Kaffee, frisches Brot. After an article, the dative and all plurals take -en.',
    ['Ich trinke kalten Kaffee.', 'Ich arbeite mit einem neuen Kollegen.'],
    [
      [
        'Ich trinke gern ___ Kaffee.',
        'schwarzen|schwarzer|schwarze',
        'I like drinking black coffee.',
        'No article, masculine accusative: schwarzen, like den.'
      ],
      [
        'Das ist ___ Brot.',
        'frisches|frische|frischer',
        'That is fresh bread.',
        'No article, neuter: frisches, like das.'
      ],
      [
        'Mit ___ Grüßen',
        'freundlichen|freundliche|freundlicher',
        'Kind regards',
        'mit + dative plural: -en. This closes every formal email.'
      ],
      [
        'Sie hat einen ___ Vorschlag gemacht.',
        'guten|guter|gute',
        'She made a good suggestion.',
        'einen shows masculine accusative, so -en.'
      ],
      [
        'Wir suchen eine ___ Lösung.',
        'einfache|einfachen|einfacher',
        'We are looking for a simple solution.',
        'eine with a feminine accusative noun: -e.'
      ],
      [
        'Die ___ Kollegen sind nett.',
        'neuen|neue|neuer',
        'The new colleagues are nice.',
        'Plural after die: always -en.'
      ],
      [
        'Ich habe viele ___ Aufgaben.',
        'neue|neuen|neuer',
        'I have many new tasks.',
        'viele behaves like an adjective itself, so both take -e.'
      ],
      [
        'Er arbeitet in einem ___ Büro.',
        'großen|großes|großer',
        'He works in a big office.',
        'Dative after einem: -en.'
      ]
    ]
  ],
  [
    'n-declension: more nouns',
    'Besides der Kollege and der Kunde, watch for der Name, der Nachbar, der Mensch, der Junge, and masculine people in -ent, -ist and -and: der Student, der Polizist. In a few cases the genitive adds -ns: des Namens.',
    ['Ich kenne den Studenten.', 'Sag mir bitte deinen Namen.'],
    [
      [
        'Ich habe die E-Mail des ___ gelesen.',
        'Kunden|Kunde|Kundens',
        "I have read the customer's email.",
        'Genitive: des Kunden.'
      ],
      [
        'Sie hilft einem ___.',
        'Studenten|Student|Students',
        'She is helping a student.',
        'Dative: einem Studenten.'
      ],
      [
        'Wir haben einen neuen ___.',
        'Nachbarn|Nachbar|Nachbars',
        'We have a new neighbour.',
        'Accusative: einen Nachbarn.'
      ],
      [
        'Der ___ kommt aus Polen.',
        'Junge|Jungen|Jungens',
        'The boy comes from Poland.',
        'It is the subject, so there is no extra -n.'
      ],
      [
        'Ich schreibe meinen ___ auf die Liste.',
        'Namen|Name|Namens',
        'I am writing my name on the list.',
        'Accusative: meinen Namen.'
      ],
      [
        'Er ist ein netter ___.',
        'Mensch|Menschen|Menschs',
        'He is a nice person.',
        'After ist the noun stays in the nominative.'
      ]
    ]
  ],
  [
    'Nominalisation: verbs as nouns',
    'Formal German likes nouns. Any infinitive can become a neuter noun with a capital: das Testen, beim Speichern. Many verbs also have a noun in -ung: beheben, die Behebung. What was the object then follows in the genitive: die Behebung des Fehlers.',
    ['Das Testen dauert lange.', 'Die Behebung des Fehlers war einfach.'],
    [
      [
        '___ dauert zwei Stunden.',
        'Das Testen|Die Testen|Das testen',
        'Testing takes two hours.',
        'Infinitives as nouns are neuter and take a capital.'
      ],
      [
        'Beim ___ stürzt die App ab.',
        'Speichern|speichern|Gespeichert',
        'The app crashes when saving.',
        'beim = bei dem, so a noun follows: Speichern.'
      ],
      [
        'Nach der ___ des Fehlers lief alles.',
        'Behebung|Beheben|behoben',
        'After the bug was fixed, everything worked.',
        'der shows a feminine noun: die Behebung.'
      ],
      [
        'Vielen Dank für Ihre ___.',
        'Unterstützung|unterstützen|Unterstützen',
        'Thank you for your support.',
        'Ihre goes with the feminine noun die Unterstützung.'
      ],
      [
        'Zum ___ brauche ich Ruhe.',
        'Arbeiten|arbeiten|Arbeit',
        'I need quiet to work.',
        'zum = zu dem, with the neuter noun das Arbeiten.'
      ],
      [
        'Die Prüfung ___ Tickets dauert lange.',
        'des|das|dem',
        'Checking the ticket takes a long time.',
        'The former object follows in the genitive: des Tickets.'
      ]
    ]
  ]
];
/* The path: month, goal, topics as key-number */
const GRAMMAR_PATH = [
  ['Month 1: solid basics', ['k0-0', 'k0-1', 'k1-0', 'k1-1', 'k2-0', 'k2-1', '3-1']],
  ['Month 2: talking about the past', ['3-0', 'x-2', 'x-3', 'x-4', '4-0']],
  ['Month 3: connecting and placing', ['5-0', 'x-0', 'x-1']],
  ['Month 4: passive and possibilities', ['6-1', '6-0']],
  ['Month 5: endings and linking words', ['x-5', 'work-1', 'work-0', 'x-6', '5-1', '4-1']],
  ['Month 6: formal German', ['x-7', '7-0', '7-1', '8-0', '8-1']],
  ['Speaking exam phrases', ['s1-0', 's1-1', 's1-2']]
];
CHARACTERS.push({
  a: TOWN,
  x: 7,
  y: 13,
  n: 'Herr Komma',
  folk: [],
  sch: 1,
  hat: '#6b3fa0',
  p: {
    h: '#3a3550',
    c: '#2d8c83',
    d: '#1c5f59'
  }
});
