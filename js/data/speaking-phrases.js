/* ---------- Speaking exam phrases (B1) ---------- */
GRAMMAR.s1 = [
  [
    'Speaking part 1: planning together',
    'Suggest something, react to your partner, and agree on a decision. Give a reason each time: a plain ja or nein is not enough.',
    [
      'Ich schlage vor, dass wir uns am Samstag treffen.',
      'Das ist eine gute Idee, aber ich habe da keine Zeit.'
    ],
    [
      [
        'Ich ___ vor, dass wir einen Kuchen backen.',
        'schlage|mache|sage',
        'I suggest that we bake a cake.',
        'vorschlagen splits: ich schlage ... vor.'
      ],
      [
        'Was ___ du davon?',
        'hältst|denkst|findest',
        'What do you think of that?',
        'The fixed pattern is: Was hältst du davon?'
      ],
      [
        'Wie wäre ___, wenn wir ins Kino gehen?',
        'es|das|wir',
        'How about going to the cinema?',
        'A fixed phrase for suggestions: Wie wäre es, wenn ...?'
      ],
      [
        'Ich bin damit ___.',
        'einverstanden|verstanden|einig',
        'I agree with that.',
        'einverstanden sein mit means to agree with something.'
      ],
      [
        'Das passt mir leider ___.',
        'nicht|kein|nichts',
        "Unfortunately that doesn't suit me.",
        'nicht negates the verb passen.'
      ],
      [
        'Dann machen wir es ___.',
        'so|als|wie',
        "Then let's do it that way.",
        'A good sentence for closing the discussion.'
      ]
    ]
  ],
  [
    'Speaking part 2: giving a presentation',
    'Follow the five slides and say where you are: introduce the topic, tell your own experience, describe your home country, compare pros and cons with your opinion, then close and thank the listeners.',
    ['Mein Thema ist das Arbeiten von zu Hause.', 'Meiner Meinung nach gibt es mehr Vorteile.'],
    [
      [
        'In meiner Präsentation geht es ___ das Thema Handys.',
        'um|über|für',
        'My presentation is about mobile phones.',
        'es geht um + accusative means it is about.'
      ],
      [
        'Zuerst möchte ich von meinen Erfahrungen ___.',
        'erzählen|sagen|reden über',
        'First I would like to tell you about my experiences.',
        'erzählen von + dative.'
      ],
      [
        'In meinem Heimatland ___ es anders.',
        'ist|hat|gibt',
        'In my home country it is different.',
        'es ist anders means it is different.'
      ],
      [
        'Ein großer ___ ist, dass man Zeit spart.',
        'Vorteil|Nachteil|Grund',
        'A big advantage is that you save time.',
        'der Vorteil is an advantage, der Nachteil a disadvantage.'
      ],
      [
        'Meiner Meinung ___ ist das sinnvoll.',
        'nach|zu|von',
        'In my opinion that makes sense.',
        'Fixed phrase: meiner Meinung nach.'
      ],
      [
        'Vielen Dank für Ihre ___!',
        'Aufmerksamkeit|Achtung|Zuhören',
        'Thank you for your attention!',
        'The standard way to end a presentation.'
      ]
    ]
  ],
  [
    'Speaking part 3: feedback and questions',
    "Say something specific and positive about your partner's presentation, then ask one real question. When you are asked, answer in two or three sentences.",
    ['Deine Präsentation hat mir gut gefallen.', 'Ich habe noch eine Frage: Wie oft arbeitest du zu Hause?'],
    [
      [
        'Deine Präsentation hat ___ gut gefallen.',
        'mir|mich|ich',
        'I liked your presentation.',
        'gefallen takes the dative: mir.'
      ],
      [
        'Ich fand besonders ___, dass du ein Beispiel genannt hast.',
        'interessant|interessante|interessiert',
        'I found it especially interesting that you gave an example.',
        'finden + adjective, with no ending.'
      ],
      [
        'Ich ___ noch eine Frage.',
        'habe|bin|stelle',
        'I have one more question.',
        'eine Frage haben means to have a question.'
      ],
      [
        'Danke für die Frage. ___ meiner Erfahrung ist das kein Problem.',
        'Nach|In|Von',
        'Thank you for the question. In my experience that is not a problem.',
        'nach + dative: nach meiner Erfahrung.'
      ],
      [
        'Könntest du das bitte ___?',
        'wiederholen|wiederholst|wiederholt',
        'Could you repeat that, please?',
        'After könntest, use the infinitive. Asking is fine in the exam.'
      ]
    ]
  ]
];
CHARACTERS.push({
  a: 5,
  x: 10,
  y: 6,
  gr: 's1',
  kl: 1,
  n: 'Prüferin Adam',
  hat: '#2c1338',
  p: {
    h: '#b9b3c2',
    c: '#8b2435',
    d: '#5c1522'
  },
  t: [
    'Willkommen zur mündlichen Prüfung!',
    'Welcome to the speaking exam! Learn these phrases, then use the Speak button to practise in the exam hall.'
  ],
  b: [
    'Sprechen lernt man nur durch Sprechen.',
    'You only learn to speak by speaking. The exam hall is under the Speak button.'
  ]
});
