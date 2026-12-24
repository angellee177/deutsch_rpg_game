/* ---------- Trainerin Klara: common weak spots ---------- */
Object.assign(GRAMMAR, {
  k0: [
    [
      'Verb endings: er, sie, es and man',
      'er, sie, es and man (one, people) take -t. ich takes -e, du takes -st, and wir takes -en.',
      ['Man lernt jeden Tag.', 'Er trinkt Wasser.'],
      [
        [
          'Man ___ hier ein Wörterbuch.',
          'benutzt|benutz|benutzen',
          'People use a dictionary here.',
          'man takes the er/sie form: benutzt, with -t.'
        ],
        [
          'Meine Schwester ___ in Berlin.',
          'wohnt|wohnen|wohne',
          'My sister lives in Berlin.',
          'One person, the sie form: -t.'
        ],
        [
          'Man ___ nie genug.',
          'lernt|lerne|lernen',
          'One never learns enough.',
          'man takes -t, even when it means "people".'
        ],
        ['Er ___ jeden Tag Deutsch.', 'übt|übe|üben', 'He practises German every day.', 'er takes -t: übt.'],
        [
          'Das Kind ___ ein Brot.',
          'isst|esse|essen',
          'The child is eating a slice of bread.',
          'essen is irregular: er, sie, es isst.'
        ],
        ['Man ___ das nicht.', 'macht|mache|machen', "One doesn't do that.", 'man takes -t: macht.'],
        [
          'Meine Kollegin ___ viel.',
          'arbeitet|arbeite|arbeiten',
          'My colleague works a lot.',
          'The stem already ends in t, so an e is added: arbeitet.'
        ],
        [
          'Wir ___ die Aufgabe.',
          'lösen|löst|löse',
          'We are solving the task.',
          'wir takes -en, the same as the infinitive.'
        ]
      ]
    ],
    [
      'Plurals after viele',
      'viele (many) and numbers from two upwards need the plural. Plurals end in -e, -en, -er, -s or nothing, often with an umlaut, so learn each noun with its plural: die Aufgabe, die Aufgaben.',
      ['Ich habe viele Aufgaben.', 'Ich habe fünf Jahre Erfahrung.'],
      [
        [
          'Heute habe ich viele ___.',
          'Aufgaben|Aufgabe|Aufgabens',
          'I have many tasks today.',
          'viele needs the plural: die Aufgabe, die Aufgaben.'
        ],
        [
          'Ich habe fünf ___ Erfahrung.',
          'Jahre|Jahr|Jahren',
          'I have five years of experience.',
          'Plural: Jahre. The form Jahren is only for the dative: seit fünf Jahren.'
        ],
        [
          'Das Büro hat viele ___.',
          'Fenster|Fensters|Fenstern',
          'The office has many windows.',
          'Many nouns in -er do not change: das Fenster, die Fenster.'
        ],
        [
          'Ich schreibe viele ___.',
          'E-Mails|E-Mail|E-Mailen',
          'I write many emails.',
          'Many borrowed words take -s: E-Mails.'
        ],
        [
          'Es gibt viele ___.',
          'Fragen|Frage|Frages',
          'There are many questions.',
          'Feminine nouns in -e almost always add -n: Fragen.'
        ],
        [
          'Wir haben zwei ___.',
          'Kinder|Kind|Kindern',
          'We have two children.',
          'das Kind, die Kinder. Kindern is the dative.'
        ]
      ]
    ]
  ],
  k1: [
    [
      'Capital letters for all nouns',
      'Every noun takes a capital letter, wherever it stands: das Jahr, die Arbeit, das Deutschniveau. Names do too. Verbs, adjectives and pronouns stay small, except the polite Sie.',
      ['Ich habe fünf Jahre Erfahrung.', 'Mein Deutschniveau ist gut.'],
      [
        [
          'Ich arbeite hier seit fünf ___.',
          'Jahren|jahren|jahre',
          'I have worked here for five years.',
          'Jahr is a noun, so it takes a capital.'
        ],
        [
          'Mein ___ wird besser.',
          'Deutschniveau|deutschniveau|Deutsch-niveau',
          'My level of German is improving.',
          'A compound noun is one word with one capital at the front.'
        ],
        [
          'Ich finde Deutsch ___.',
          'interessant|Interessant|interessante',
          'I find German interesting.',
          'Adjectives stay small.'
        ],
        [
          'Am ___ habe ich frei.',
          'Montag|montag|montags',
          'I am off on Monday.',
          'Days of the week are nouns: der Montag.'
        ],
        [
          'Wir haben heute keine ___.',
          'Zeit|zeit|zeiten',
          'We have no time today.',
          'die Zeit is a noun, so it takes a capital.'
        ]
      ]
    ],
    [
      'viel, viele or vielen?',
      'Can you count it? Use viele + plural. If not, use viel + singular. In the dative plural, viele becomes vielen. With a verb or a comparative, it is always viel.',
      ['Ich habe viel Arbeit und viele Aufgaben.', 'Ich arbeite mit vielen Kollegen.'],
      [
        [
          'Ich habe heute ___ Arbeit.',
          'viel|viele|vielen',
          'I have a lot of work today.',
          "Work can't be counted here: viel."
        ],
        [
          '___ Aufgaben sind schwer.',
          'Viele|Viel|Vielen',
          'Many tasks are difficult.',
          'Tasks can be counted: viele + plural.'
        ],
        [
          'Ich arbeite mit ___ Kollegen.',
          'vielen|viele|viel',
          'I work with many colleagues.',
          'mit takes the dative, so viele becomes vielen.'
        ],
        [
          '___ Dank!',
          'Vielen|Viele|Viel',
          'Thank you very much!',
          'A fixed phrase, short for: Ich sage dir vielen Dank.'
        ],
        [
          'Das geht ___ schneller.',
          'viel|viele|vielen',
          'That is much faster.',
          'Before a comparative it is always viel.'
        ],
        [
          'Wir haben nicht ___ Zeit.',
          'viel|viele|vielen',
          "We don't have much time.",
          "Time can't be counted here: viel."
        ],
        [
          'Ich kenne hier ___ Leute.',
          'viele|viel|vielen',
          'I know many people here.',
          'People can be counted: viele.'
        ],
        [
          'Er arbeitet sehr ___.',
          'viel|viele|vielen',
          'He works a lot.',
          'It describes the verb, so it takes no ending.'
        ],
        [
          'Nach ___ Jahren ist er zurück.',
          'vielen|viele|viel',
          'He is back after many years.',
          'nach takes the dative plural: vielen Jahren.'
        ]
      ]
    ]
  ],
  k2: [
    [
      'Dative endings: my, your, a',
      'aus, bei, mit, nach, seit, von and zu take the dative. Masculine and neuter end in -em, feminine in -er, and the plural in -en, usually with an extra -n on the noun: mit meinen Freunden.',
      ['Ich erzähle von meiner Arbeit.', 'Ich spreche mit meinem Team.'],
      [
        [
          'Das ist ein Foto von ___ Arbeit.',
          'meiner|meine|meinem',
          'That is a photo of my work.',
          'von + dative: meine Arbeit becomes meiner Arbeit.'
        ],
        [
          'Sie spricht mit ___ Chef.',
          'ihrem|ihr|ihrer',
          'She is talking to her boss.',
          'mit + masculine dative: ihrem Chef.'
        ],
        [
          'Ich fahre mit ___ Auto.',
          'meinem|mein|meiner',
          'I am going in my car.',
          'mit + neuter dative: meinem Auto.'
        ],
        [
          'Er kommt aus ___ Schweiz.',
          'der|die|dem',
          'He comes from Switzerland.',
          'aus + feminine dative: die Schweiz becomes der Schweiz.'
        ],
        [
          'Seit ___ Jahr lerne ich Deutsch.',
          'einem|ein|einer',
          'I have been learning German for a year.',
          'seit + neuter dative: einem Jahr.'
        ],
        [
          'Wir gehen zu ___ Ärztin.',
          'einer|eine|einem',
          'We are going to a doctor.',
          'zu + feminine dative: einer Ärztin.'
        ],
        [
          'Ich wohne bei ___ Freunden.',
          'meinen|meine|meiner',
          'I am staying with my friends.',
          'bei + dative plural: meinen Freunden.'
        ],
        [
          'Nach ___ Pause geht es weiter.',
          'der|die|dem',
          'We continue after the break.',
          'nach + feminine dative: die Pause becomes der Pause.'
        ],
        [
          'Das ist ein Brief von ___ Bank.',
          'meiner|meine|meinem',
          'That is a letter from my bank.',
          'von + feminine dative: meiner Bank.'
        ],
        [
          'Sie hilft ___ Kollegin.',
          'ihrer|ihre|ihren',
          'She is helping her colleague.',
          'helfen also takes the dative: ihrer Kollegin.'
        ]
      ]
    ],
    [
      'At work: im, bei, bei der',
      'in + dem is shortened to im: im Büro. For a company, use bei: bei Lufthansa. bei der Arbeit means at work, von der Arbeit means from work, and zur Arbeit means to work.',
      ['Ich bin im Büro.', 'Ich arbeite bei der Post.'],
      [
        ['Ich bin heute ___ Büro.', 'im|in|ins', 'I am in the office today.', 'Location: in + dem = im.'],
        [
          'Sie arbeitet ___ Lufthansa.',
          'bei|in|im',
          'She works for Lufthansa.',
          'Use bei with the name of a company.'
        ],
        [
          'Er ist noch ___ Arbeit.',
          'bei der|von der|zur',
          'He is still at work.',
          'bei der Arbeit means at work.'
        ],
        [
          'Ich komme gerade ___ Arbeit.',
          'von der|bei der|zur',
          'I am just coming from work.',
          'von der Arbeit means from work.'
        ],
        [
          'Morgens fahre ich ___ Arbeit.',
          'zur|bei der|von der',
          'In the mornings I go to work.',
          'zu + der = zur, for a destination.'
        ],
        [
          'Ich arbeite in der IT-___.',
          'Branche|Industry|Task',
          'I work in the IT industry.',
          'The German word for a business sector is die Branche.'
        ],
        [
          'Wir haben viele ___ im Team.',
          'Aufgaben|Tasks|Aufgabe',
          'We have many tasks in the team.',
          'Use the German word: die Aufgabe, die Aufgaben.'
        ],
        [
          'Er geht jetzt ___ Büro.',
          'ins|im|in',
          'He is going to the office now.',
          'Movement: in + das = ins.'
        ]
      ]
    ]
  ]
});
[
  [0, 7, 8, 'k0', 'Übung macht stark!', 'Practice makes you strong! Today: verb endings and plurals.'],
  [
    1,
    15,
    8,
    'k1',
    'Achte auf die kleinen Fehler!',
    'Watch out for the small mistakes! Today: capital letters, and viel or viele.'
  ],
  [
    2,
    18,
    9,
    'k2',
    'Jetzt trainieren wir den Dativ!',
    'Now we train the dative! We also practise talking about work.'
  ]
].forEach(([a, x, y, gr, de, en]) =>
  CHARACTERS.push({
    a,
    x,
    y,
    gr,
    kl: 1,
    n: 'Trainerin Klara',
    hat: '#e63a5c',
    p: {
      h: '#2b2330',
      c: '#ffd03b',
      d: '#3a3550'
    },
    t: [de, en],
    b: ['Weiter so!', 'Keep it up!']
  })
);
