/* ---------- Office: content comes from world_data.js ---------- */
const OFFICE_DATA = window.WORLD?.office,
  OFFICE = JUNGLE + 1,
  areaOfWord = i => {
    // Find the area from CHARACTERS' word ranges (the source of truth)
    for (const c of CHARACTERS) if (c.w && i >= c.w[0] && i < c.w[1]) return c.a;
    if (OFFICE_DATA && i >= 180 && i < 220) return OFFICE;
    return -1;
  };
LEVEL_OF_AREA.push('Work');
HERO_LEVEL_FOR_AREA.push(1);
AREAS.push({
  n: 'Das Büro',
  id: 'the office',
  mon: [
    ['Programmfehler', 'bug'],
    ['Endlosschleife', 'loop']
  ],
  hp: 30,
  d: 5,
  xp: 15
});
if (OFFICE_DATA) {
  SENTENCES[OFFICE] = OFFICE_DATA.sentences;
  let o = WORDS.length;
  for (const l of OFFICE_DATA.lessons) {
    l.w.forEach(w => WORDS.push(makeWord(w, WORDS.length)));
    CHARACTERS.push({
      a: OFFICE,
      pid: 'buero',
      x: l.x,
      y: l.y,
      n: l.n,
      w: [o, WORDS.length],
      p: {
        h: l.h,
        c: l.c,
        d:
          '#' +
          [1, 3, 5]
            .map(j =>
              Math.round(parseInt(l.c.slice(j, j + 2), 16) * 0.68)
                .toString(16)
                .padStart(2, '0')
            )
            .join('')
      },
      t: l.hi,
      b: l.bye
    });
    o = WORDS.length;
  }
  GRAMMAR.work = [
    [
      'n-declension: der Kollege, den Kollegen',
      'Some masculine nouns add -n or -en in every case except the nominative singular: der Kollege, der Kunde, der Praktikant, der Herr. Only the subject stays without it.',
      ['Ich frage den Kollegen.', 'Ich helfe einem Kunden.'],
      [
        [
          'Ich spreche mit meinem ___.',
          'Kollegen|Kollege|Kolleges',
          'I am talking to my colleague.',
          'mit + dative: der Kollege becomes meinem Kollegen.'
        ],
        [
          'Der ___ hat das Ticket geschrieben.',
          'Kunde|Kunden|Kundes',
          'The customer wrote the ticket.',
          'It is the subject, so there is no extra -n.'
        ],
        [
          'Kennst du den neuen ___?',
          'Praktikanten|Praktikant|Praktikants',
          'Do you know the new intern?',
          'Accusative: den Praktikanten.'
        ],
        [
          'Ich habe ___ Meier gefragt.',
          'Herrn|Herr|Herren',
          'I asked Mr Meier.',
          'der Herr becomes Herrn in the accusative and dative. Herren is the plural.'
        ]
      ]
    ],
    [
      'Adjective endings after der and ein',
      'After der, die, das the ending is -e in the nominative singular (and for die and das in the accusative), otherwise -en. After ein the adjective shows the gender: ein neuer Fehler, ein neues System, eine neue Version.',
      ['Der neue Fehler ist kritisch.', 'Das ist ein neuer Fehler.'],
      [
        [
          'Das ist ein ___ Fehler.',
          'neuer|neue|neuen',
          'That is a new bug.',
          'ein does not show the gender, so the adjective takes -er for masculine.'
        ],
        [
          'Ich brauche den ___ Code.',
          'aktuellen|aktuelle|aktueller',
          'I need the current code.',
          'After den the ending is -en.'
        ],
        [
          'Wir haben ein ___ Problem gefunden.',
          'großes|große|großen',
          'We have found a big problem.',
          'das Problem after ein: großes.'
        ],
        [
          'Die ___ Version läuft gut.',
          'neue|neuen|neuer',
          'The new version runs well.',
          'After die in the nominative singular: -e.'
        ],
        [
          'Ich arbeite mit der ___ Datenbank.',
          'neuen|neue|neuer',
          'I am working with the new database.',
          'Dative after der: -en.'
        ]
      ]
    ]
  ];
  CHARACTERS.push({
    a: OFFICE,
    pid: 'buero',
    x: 8,
    y: 10,
    gr: 'work',
    n: 'Herr Komma, grammar teacher',
    hat: '#6b3fa0',
    p: {
      h: '#3a3550',
      c: '#2d8c83',
      d: '#1c5f59'
    },
    t: [
      'Auch im Büro braucht man Grammatik.',
      'You need grammar at the office too. Today: nouns like der Kollege, and adjective endings.'
    ],
    b: ['Übung macht den Meister!', 'Practice makes perfect!']
  });
}
