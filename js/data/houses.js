/* ---------- Houses with small tasks ----------
   Each house is also a shop entry, so its door, sign, keeper and interior work like the other shops.
   The tasks themselves are made in js/places/houses.js from the lists below. */
const HOUSES = {
  schmied: {
    n: 'Schmiede',
    k: 'Schmiedin Brunhilde',
    p: { h: '#a5402a', c: '#5d6f80', d: '#3f4d5a' },
    wall: '#5a4650',
    fl: '#3f3238'
  },
  baecker: {
    n: 'Bäckerei',
    k: 'Bäckerin Lore',
    p: { h: '#e2b04a', c: '#f4f4f4', d: '#c9c4d4' },
    hat: '#ffffff',
    wall: '#e8c48a',
    fl: '#a5713f',
    hello: [
      'Kannst du mir heute im Laden helfen?',
      'Can you help me in the shop today? Listen to what the customers want and what it costs.'
    ]
  },
  arzt: {
    n: 'Arztpraxis',
    k: 'Doktor Sommer',
    p: { h: '#7a6a5a', c: '#f4f4f4', d: '#c9c4d4' },
    wall: '#cfe8ec',
    fl: '#8fb0b8',
    hello: [
      'Meine Patienten warten schon. Hilfst du mir?',
      'My patients are waiting. Can you help me? Choose the advice that fits.'
    ]
  },
  post: {
    n: 'Post',
    k: 'Postbeamter Uwe',
    p: { h: '#5e371d', c: '#ffd03b', d: '#c99a1c' },
    hat: '#27508f',
    wall: '#f4d98a',
    fl: '#8a6a3a',
    hello: [
      'Diese Pakete müssen heute noch raus!',
      'These parcels have to go out today! Read the address and find the right door.'
    ]
  },
  biblio: {
    n: 'Bibliothek',
    k: 'Bibliothekarin Ottilie',
    p: { h: '#dcdce4', c: '#6b3fa0', d: '#4a2a72' },
    wall: '#8a5a3a',
    fl: '#5e3a22',
    hello: [
      'Pst! Möchtest du etwas lesen?',
      'Shh! Would you like to read something? Then answer one question about each text.'
    ]
  },
  bank: {
    n: 'Bank',
    k: 'Bankberaterin Doris',
    p: { h: '#3a2320', c: '#2f5f4f', d: '#1f4236' },
    wall: '#d8dfe8',
    fl: '#7f8a9a',
    hello: [
      'Die Zahlen müssen genau stimmen.',
      'The numbers have to be exactly right. Listen, then type the amount in digits.'
    ]
  },
  polizei: {
    n: 'Polizei',
    k: 'Kommissarin Vogel',
    p: { h: '#c89a4a', c: '#1f3a66', d: '#14284a' },
    hat: '#1f3a66',
    wall: '#b8c8dc',
    fl: '#6a7890',
    hello: [
      'Wir suchen eine Person. Hilfst du uns?',
      'We are looking for someone. Can you help? Read the description and find the right person.'
    ]
  },
  apotheke: {
    n: 'Apotheke',
    k: 'Apotheker Jonte',
    p: { h: '#2b2330', c: '#f4f4f4', d: '#c9c4d4' },
    wall: '#d4ecd8',
    fl: '#7fa88a',
    hello: ['Lies den Zettel bitte ganz genau.', 'Please read the label very carefully. What does it say?']
  },
  rathaus: {
    n: 'Rathaus',
    k: 'Beamter Knut',
    p: { h: '#9a938c', c: '#5b4a3a', d: '#3f3328' },
    wall: '#d9c9a8',
    fl: '#8a7a5a',
    hello: [
      'Ohne Formular geht hier gar nichts.',
      'Nothing works here without a form. Read what people say and fill in the fields.'
    ]
  }
};
Object.assign(SHOPS, HOUSES);
SHOPS.schmied.talk = [
  [
    'Was brauchst du, Abenteurer?',
    'What do you need, adventurer?',
    ['Ich suche ein gutes Schwert.', 'Ich suche einen gutes Schwert.', 'Ich suche ein guter Schwert.'],
    'das Schwert is neuter: ein gutes Schwert.'
  ],
  [
    'Vorsicht, das Eisen ist noch heiß!',
    'Careful, the iron is still hot!',
    ['Danke, ich fasse es nicht an.', 'Danke, ich fasse nicht es an.', 'Danke, ich anfasse es nicht.'],
    'anfassen splits: ich fasse ... an. The pronoun es comes before nicht.'
  ],
  [
    'Wie stark bist du denn?',
    'So how strong are you?',
    ['Stärker, als ich aussehe!', 'Stärker, wie ich aussehe!', 'Mehr stark, als ich aussehe!'],
    'Comparative: stark, stärker, followed by als.'
  ]
];
/* Which houses stand where: [kind, x, y] on the map. Doors are in the middle of the house. */
const HOUSE_SPOTS = [
  [27, 2],
  [32, 2],
  [27, 11],
  [33, 11],
  [2, 13],
  [38, 2],
  [38, 11]
];
const HOUSE_PLAN = {
  stadt: {
    baecker: [2, 2],
    arzt: [8, 2],
    post: [14, 2],
    biblio: [2, 10],
    schmied: [14, 10],
    bank: [27, 2],
    polizei: [32, 2],
    apotheke: [27, 11],
    rathaus: [33, 11]
  },
  markt: ['schmied', 'baecker', 'post', 'arzt', 'biblio'],
  hamburg: ['schmied', 'baecker', 'polizei', 'post', 'arzt', 'bank', 'apotheke'],
  koeln: ['baecker', 'schmied', 'rathaus', 'apotheke', 'post', 'biblio', 'polizei'],
  berlin: ['polizei', 'rathaus', 'schmied', 'biblio', 'baecker', 'arzt', 'bank'],
  muenchen: ['baecker', 'arzt', 'post', 'schmied', 'apotheke', 'rathaus', 'polizei'],
  wien: ['biblio', 'baecker', 'bank', 'rathaus', 'schmied', 'arzt', 'post'],
  zuerich: ['bank', 'apotheke', 'baecker', 'polizei', 'biblio', 'schmied', 'rathaus']
};
const HOUSE_ROOFS = {
  schmied: '#4a4458',
  baecker: '#c9833a',
  arzt: '#5fb0c0',
  post: '#e0a92e',
  biblio: '#7a4aa8',
  bank: '#3f7f68',
  polizei: '#34588f',
  apotheke: '#58b070',
  rathaus: '#9a7a50'
};
const houseDoors = place => {
  const plan = HOUSE_PLAN[place] || [];
  return (
    Array.isArray(plan)
      ? plan.map((id, i) => [id, ...HOUSE_SPOTS[i]])
      : Object.entries(plan).map(([id, at]) => [id, ...at])
  ).map(([id, x, y]) => [id, x, y, HOUSE_ROOFS[id]]);
};

/* Bakery: [one in the accusative, plural, English one, English plural, price in cents] */
const BAKERY = [
  ['ein Brötchen', 'Brötchen', 'roll', 'rolls', 45],
  ['eine Brezel', 'Brezeln', 'pretzel', 'pretzels', 90],
  ['ein Croissant', 'Croissants', 'croissant', 'croissants', 160],
  ['ein Brot', 'Brote', 'loaf of bread', 'loaves of bread', 340],
  ['einen Berliner', 'Berliner', 'jam doughnut', 'jam doughnuts', 130],
  ['eine Zimtschnecke', 'Zimtschnecken', 'cinnamon roll', 'cinnamon rolls', 210]
];
/* Doctor: [what the patient says, English, the advice that fits, English] */
const PATIENTS = [
  [
    'Ich habe Halsschmerzen und kann kaum sprechen.',
    'I have a sore throat and can hardly speak.',
    'Trinken Sie warmen Tee und sprechen Sie wenig.',
    'Drink warm tea and speak little.'
  ],
  [
    'Ich habe mir in den Finger geschnitten.',
    'I have cut my finger.',
    'Wir kleben ein Pflaster darauf.',
    'We will put a plaster on it.'
  ],
  [
    'Ich bin gefallen, und mein Fuß ist ganz dick.',
    'I fell, and my foot is very swollen.',
    'Kühlen Sie den Fuß und legen Sie ihn hoch.',
    'Cool the foot and put it up.'
  ],
  [
    'Ich kann nachts nicht einschlafen.',
    'I cannot fall asleep at night.',
    'Trinken Sie abends keinen Kaffee mehr.',
    'Stop drinking coffee in the evening.'
  ],
  [
    'Ich sitze den ganzen Tag, und mein Rücken tut weh.',
    'I sit all day, and my back hurts.',
    'Stehen Sie öfter auf und machen Sie Gymnastik.',
    'Get up more often and do some exercises.'
  ],
  [
    'Meine Augen brennen, weil ich immer am Computer sitze.',
    'My eyes burn because I am always at the computer.',
    'Machen Sie regelmäßig eine Pause vom Bildschirm.',
    'Take regular breaks from the screen.'
  ],
  [
    'Ich habe zu viel Schokolade gegessen, und mir ist schlecht.',
    'I ate too much chocolate, and I feel sick.',
    'Essen Sie heute nur noch Suppe und Zwieback.',
    'Eat only soup and rusks today.'
  ],
  [
    'Ich war den ganzen Tag am Strand, und meine Haut ist rot.',
    'I was at the beach all day, and my skin is red.',
    'Bleiben Sie in den nächsten Tagen im Schatten.',
    'Stay in the shade for the next few days.'
  ],
  [
    'Ich habe Zahnschmerzen, wenn ich etwas Kaltes trinke.',
    'I get toothache when I drink something cold.',
    'Damit müssen Sie zu einer Zahnärztin gehen.',
    'You need to see a dentist about that.'
  ],
  [
    'Ich muss immer niesen, wenn ich eine Katze streichle.',
    'I always have to sneeze when I stroke a cat.',
    'Wir testen, ob Sie eine Allergie haben.',
    'We will test whether you have an allergy.'
  ]
];
/* Post office: a house with three floors and three doors on each */
const FLOORS = [
    ['im zweiten Stock', 'on the second floor'],
    ['im ersten Stock', 'on the first floor'],
    ['im Erdgeschoss', 'on the ground floor']
  ],
  SIDES = [
    ['links', 'on the left'],
    ['in der Mitte', 'in the middle'],
    ['rechts', 'on the right']
  ],
  FAMILIES = [
    'Familie Klein',
    'Herr Yılmaz',
    'Frau Brandt',
    'Familie Nowak',
    'Herr Lindner',
    'Frau Okafor',
    'Herr Schäfer',
    'Familie Rossi'
  ];
/* Library: [text, question, right, wrong, wrong, reason] */
const READINGS = [
  [
    'Liebe Gäste, wegen der Feiertage ist die Bibliothek vom 24. bis zum 26. Dezember geschlossen. Ab dem 27. Dezember sind wir wieder für Sie da.',
    'Wann kann man wieder Bücher ausleihen?',
    'am 27. Dezember',
    'am 24. Dezember',
    'am 26. Dezember',
    'ab dem 27. Dezember means from the 27th onwards.'
  ],
  [
    'Hallo Jana, ich komme heute eine halbe Stunde später, weil mein Zug Verspätung hat. Bestell mir bitte schon einen Kaffee! Tim',
    'Warum kommt Tim später?',
    'Sein Zug ist nicht pünktlich.',
    'Er trinkt noch einen Kaffee.',
    'Er hat zu lange geschlafen.',
    'Verspätung haben means to be late.'
  ],
  [
    'Verkaufe Fahrrad, drei Jahre alt, wenig gefahren. Nur das Licht ist kaputt. 80 Euro. Bitte ab 18 Uhr anrufen.',
    'Was ist richtig?',
    'Man muss etwas reparieren.',
    'Das Fahrrad ist neu.',
    'Man soll am Morgen anrufen.',
    'Das Licht ist kaputt: the light is broken.'
  ],
  [
    'Frau Berger arbeitet seit zehn Jahren als Krankenschwester. Obwohl die Arbeit anstrengend ist, möchte sie keinen anderen Beruf haben.',
    'Was denkt Frau Berger über ihre Arbeit?',
    'Sie mag ihren Beruf.',
    'Sie sucht eine neue Stelle.',
    'Sie findet die Arbeit leicht.',
    'obwohl shows a contrast: it is tiring, but she wants no other job.'
  ],
  [
    'Der Kurs beginnt am Montag um 18 Uhr. Wer nicht kommen kann, soll sich bis Freitag per E-Mail abmelden, sonst muss man trotzdem bezahlen.',
    'Wann muss man bezahlen, obwohl man nicht kommt?',
    'wenn man sich nicht abmeldet',
    'wenn man am Freitag schreibt',
    'wenn man am Montag kommt',
    'sonst means otherwise: without cancelling you still pay.'
  ],
  [
    'In unserer Stadt fahren immer mehr Menschen mit dem Rad zur Arbeit. Deshalb will der Bürgermeister die Parkplätze in der Hauptstraße durch einen Radweg ersetzen.',
    'Was soll sich in der Hauptstraße ändern?',
    'Dort soll es einen Radweg geben.',
    'Dort soll es mehr Parkplätze geben.',
    'Dort sollen keine Räder mehr fahren.',
    'A durch B ersetzen: to replace A with B.'
  ],
  [
    'Früher schrieb Oma jeden Sonntag einen Brief an ihre Schwester. Heute schickt sie Sprachnachrichten, doch die alten Briefe bewahrt sie in einer Kiste auf.',
    'Was macht Oma mit den Briefen?',
    'Sie behält sie.',
    'Sie wirft sie weg.',
    'Sie schickt sie ab.',
    'aufbewahren means to keep.'
  ],
  [
    'Laut einer Umfrage liest fast jeder zweite Jugendliche regelmäßig Bücher. Überraschend ist, dass die meisten gedruckte Bücher den elektronischen vorziehen.',
    'Was mögen die meisten lieber?',
    'Bücher aus Papier',
    'Bücher auf dem Tablet',
    'Filme statt Bücher',
    'A den B vorziehen: to prefer A to B.'
  ],
  [
    'Die Wohnung ist hell und liegt zentral. Allerdings ist die Miete hoch, und einen Aufzug gibt es nicht. Haustiere sind nach Absprache erlaubt.',
    'Was ist ein Nachteil der Wohnung?',
    'Man muss die Treppe nehmen.',
    'Sie liegt weit weg vom Zentrum.',
    'Tiere sind immer verboten.',
    'kein Aufzug: there is no lift, so you take the stairs.'
  ],
  [
    'Nachdem der Verein jahrelang kaum neue Mitglieder gefunden hatte, bot er kostenlose Probestunden an. Seitdem hat sich die Zahl der Mitglieder verdoppelt.',
    'Was hat dem Verein geholfen?',
    'Stunden, für die man nichts bezahlt',
    'Werbung in der Zeitung',
    'ein neuer Trainer',
    'kostenlos means free of charge.'
  ]
];
/* The English for each reading, in the same order: [question, right, wrong, wrong] */
const READINGS_ENGLISH = [
  ['When can you borrow books again?', 'on 27 December', 'on 24 December', 'on 26 December'],
  [
    'Why is Tim coming later?',
    'His train is not on time.',
    'He is having another coffee first.',
    'He overslept.'
  ],
  [
    'What is correct?',
    'You have to repair something.',
    'The bicycle is new.',
    'You should call in the morning.'
  ],
  [
    'What does Ms Berger think about her work?',
    'She likes her job.',
    'She is looking for a new job.',
    'She finds the work easy.'
  ],
  [
    'When do you have to pay although you do not come?',
    'if you do not cancel',
    'if you write on Friday',
    'if you come on Monday'
  ],
  [
    'What is going to change in the main street?',
    'There is going to be a cycle path.',
    'There are going to be more parking spaces.',
    'Bicycles will no longer be allowed there.'
  ],
  ['What does Grandma do with the letters?', 'She keeps them.', 'She throws them away.', 'She posts them.'],
  ['What do most of them prefer?', 'paper books', 'books on a tablet', 'films instead of books'],
  [
    'What is a disadvantage of the flat?',
    'You have to take the stairs.',
    'It is far from the centre.',
    'Animals are always forbidden.'
  ],
  ['What helped the club?', 'lessons that cost nothing', 'advertising in the newspaper', 'a new trainer']
];
/* Pharmacy: [German, English] */
const DOSES = [
    ['eine Tablette', '1 tablet'],
    ['zwei Tabletten', '2 tablets'],
    ['zehn Tropfen', '10 drops'],
    ['einen Löffel', '1 spoonful']
  ],
  TIMES = [
    ['einmal täglich', 'once a day'],
    ['zweimal täglich', 'twice a day'],
    ['dreimal täglich', 'three times a day']
  ],
  MEALS = [
    ['vor dem Essen', 'before meals'],
    ['nach dem Essen', 'after meals'],
    ['zum Essen', 'with meals']
  ];
/* Numbers and people are fixed lists, not random, so that every sentence can have a recording */
const BAKERY_PRICES = Array.from({ length: 36 }, (_, i) => (2 + ((i * 7) % 18)) * 100 + 21 + ((i * 29) % 78)),
  BANK_SENTENCES = [
    ['Bitte überweisen Sie # Euro an die Stadtwerke.', 'Please transfer the money to the utility company.'],
    ['Ich möchte # Euro auf mein Konto einzahlen.', 'I would like to pay the money into my account.'],
    ['Ich hätte gern # Euro in bar.', 'I would like the money in cash.']
  ],
  BANK_JOBS = Array.from({ length: 48 }, (_, i) => [
    i % 2 ? 21 + ((i * 37) % 78) : 101 + ((i * 211) % 898),
    BANK_SENTENCES[i % 3]
  ]);
/* Town hall: people who fill in a form */
const CITIZENS = [];
{
  const men = ['Paul', 'Mehmet', 'Luca', 'Jakob', 'Nils'],
    women = ['Lena', 'Amira', 'Sophie', 'Hanna', 'Elif'],
    last = ['Vogt', 'Demir', 'Huber', 'Winter', 'Schreiber', 'Kowalski'],
    towns = ['Graz', 'Bonn', 'Leipzig', 'Basel', 'Bremen', 'Ulm', 'Dresden'],
    months = [
      'Januar',
      'Februar',
      'März',
      'April',
      'Mai',
      'Juni',
      'Juli',
      'August',
      'September',
      'Oktober',
      'November',
      'Dezember'
    ],
    jobs = [
      ['Koch', 'Köchin'],
      ['Lehrer', 'Lehrerin'],
      ['Ingenieur', 'Ingenieurin'],
      ['Verkäufer', 'Verkäuferin'],
      ['Maler', 'Malerin']
    ];
  for (let i = 0; i < 24; i++)
    CITIZENS.push({
      woman: i % 2 == 0,
      first: (i % 2 ? men : women)[(i >> 1) % 5],
      last: last[(i * 5 + (i >> 2)) % 6],
      born: towns[i % 7],
      home: towns[(i + 1 + (i % 5)) % 7],
      job: jobs[(i * 2 + (i >> 3)) % 5][i % 2 ? 0 : 1],
      date: `${1 + ((i * 11) % 28)}. ${months[(i * 5) % 12]} ${1960 + ((i * 17) % 45)}`
    });
}
/* Police: [adjective for the text, colour, English] */
const HAIR_COLOURS = [
    ['rote', '#c8502a', 'red'],
    ['blonde', '#f0c860', 'blond'],
    ['schwarze', '#2b2330', 'black'],
    ['graue', '#c9c4d0', 'grey']
  ],
  JACKETS = [
    ['blaue', '#2f6fd0', 'blue'],
    ['grüne', '#3f8f4f', 'green'],
    ['gelbe', '#f0b92e', 'yellow'],
    ['rote', '#d13b3b', 'red']
  ];
