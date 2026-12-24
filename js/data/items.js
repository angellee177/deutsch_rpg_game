/* ---------- Boosts, loot, animals ---------- */
/* Each boost: short name shown to the player. Values in S.bf count the battles left. */
const BOOST = {
  a: 'attack +25%',
  b: 'attack +50%',
  c: 'coins +50%',
  h: '5 HP per right answer',
  x: 'XP +50%',
  s: 'first mistake blocked',
  k: 'double streak bonus',
  d: 'damage taken -30%',
  g: 'grammar attacks +50%',
  w: 'word attacks +50%',
  m: 'max HP +30',
  r: '12 HP after each win',
  e: 'monsters start with 15% less HP',
  l: 'monsters always drop an item',
  o: 'one wrong answer removed',
  v: 'one rescue from fainting'
};
const effect = (hp, b, t) => [
  'fx',
  {
    hp,
    b
  },
  t
];
SHOPS.bar.note = 'Every drink does something different. Boosts last for a few battles.';
SHOPS.bar.it = [
  ['ein Wasser', 'water', 3, 'einen Wasser|eine Wasser', 'das Wasser', ...effect(20, {}, 'Restores 20 HP')],
  [
    'eine Apfelschorle',
    'apple spritzer',
    6,
    'einen Apfelschorle|ein Apfelschorle',
    'die Apfelschorle',
    ...effect(
      0,
      {
        s: 3
      },
      'Blocks your first mistake in each battle, 3 battles'
    )
  ],
  [
    'eine Limonade',
    'lemonade',
    7,
    'ein Limonade|einen Limonade',
    'die Limonade',
    ...effect(
      0,
      {
        c: 3
      },
      '50% more coins, 3 battles'
    )
  ],
  [
    'einen Kaffee',
    'coffee',
    8,
    'ein Kaffee|eine Kaffee',
    'der Kaffee',
    ...effect(
      0,
      {
        a: 3
      },
      'Attack +25%, 3 battles'
    )
  ],
  [
    'einen Kräutertee',
    'herbal tea',
    9,
    'ein Kräutertee|eine Kräutertee',
    'der Kräutertee',
    ...effect(
      0,
      {
        h: 3
      },
      '5 HP for each right answer, 3 battles'
    )
  ],
  [
    'einen Kakao',
    'hot chocolate',
    10,
    'ein Kakao|eine Kakao',
    'der Kakao',
    ...effect(
      0,
      {
        x: 3
      },
      '50% more XP, 3 battles'
    )
  ],
  [
    'einen Orangensaft',
    'orange juice',
    12,
    'ein Orangensaft|eine Orangensaft',
    'der Orangensaft',
    ...effect(
      0,
      {
        k: 3
      },
      'Double bonus for answers in a row, 3 battles'
    )
  ],
  [
    'ein alkoholfreies Bier',
    'alcohol-free beer',
    14,
    'einen alkoholfreien Bier|eine alkoholfreie Bier',
    'das Bier',
    ...effect(
      0,
      {
        b: 2
      },
      'Attack +50%, 2 battles'
    )
  ]
];
SHOPS.food.note = 'Every dish does something different.';
SHOPS.food.it = [
  ['die Brezel', 'pretzel', 5, 'der Brezel|den Brezel', 'die Brezel', ...effect(30, {}, 'Restores 30 HP')],
  [
    'die Kartoffelsuppe',
    'potato soup',
    8,
    'der Kartoffelsuppe|den Kartoffelsuppe',
    'die Kartoffelsuppe',
    ...effect(70, {}, 'Restores 70 HP')
  ],
  [
    'den Kartoffelsalat',
    'potato salad',
    10,
    'der Kartoffelsalat|das Kartoffelsalat',
    'der Kartoffelsalat',
    ...effect(
      0,
      {
        e: 3
      },
      'Monsters start with 15% less HP, 3 battles'
    )
  ],
  [
    'den Apfelstrudel',
    'apple strudel',
    11,
    'der Apfelstrudel|das Apfelstrudel',
    'der Apfelstrudel',
    ...effect(
      0,
      {
        o: 3
      },
      'Removes one wrong answer from vocabulary questions, 3 battles'
    )
  ],
  [
    'die Currywurst',
    'sausage with curry sauce',
    12,
    'den Currywurst|das Currywurst',
    'die Currywurst',
    ...effect(
      0,
      {
        g: 3
      },
      'Grammar and sentence attacks +50%, 3 battles'
    )
  ],
  [
    'den Döner',
    'doner kebab',
    13,
    'der Döner|dem Döner',
    'der Döner',
    ...effect(
      0,
      {
        w: 3
      },
      'Word attacks +50%, 3 battles'
    )
  ],
  [
    'die Käsespätzle',
    'cheese noodles',
    14,
    'den Käsespätzle|das Käsespätzle',
    'die Käsespätzle (plural)',
    ...effect(
      0,
      {
        r: 5
      },
      '12 HP after each win, 5 battles'
    )
  ],
  [
    'die Maultaschen',
    'filled pasta pockets',
    15,
    'den Maultaschen|der Maultaschen',
    'die Maultaschen (plural)',
    ...effect(
      0,
      {
        l: 5
      },
      'Monsters always drop an item, 5 battles'
    )
  ],
  [
    'das Schnitzel',
    'schnitzel',
    16,
    'den Schnitzel|dem Schnitzel',
    'das Schnitzel',
    ...effect(
      999,
      {
        d: 3
      },
      'Full HP and 30% less damage, 3 battles'
    )
  ],
  [
    'die Schwarzwälder Kirschtorte',
    'Black Forest cake',
    20,
    'den Schwarzwälder Kirschtorte|das Schwarzwälder Kirschtorte',
    'die Kirschtorte',
    ...effect(
      0,
      {
        v: 1
      },
      'Rescues you once when you would faint'
    )
  ],
  [
    'den Sauerbraten',
    'marinated pot roast',
    24,
    'der Sauerbraten|das Sauerbraten',
    'der Sauerbraten',
    ...effect(
      30,
      {
        m: 5
      },
      'Max HP +30, 5 battles'
    )
  ]
];
/* Things to sell: [English, price, one (accusative), wrong forms, plural, wrong plural, reason] */
const ITEMS = {
  perl: [
    'slime pearl',
    4,
    'eine Perle',
    'ein Perle|einen Perle',
    'Perlen',
    'Perle|Perles',
    'die Perle, die Perlen'
  ],
  pilz: ['mushroom', 5, 'einen Pilz', 'ein Pilz|eine Pilz', 'Pilze', 'Pilz|Pilzen', 'der Pilz, die Pilze'],
  kral: [
    'claw',
    5,
    'eine Kralle',
    'ein Kralle|einen Kralle',
    'Krallen',
    'Kralle|Kraller',
    'die Kralle, die Krallen'
  ],
  late: [
    'ghost lantern',
    7,
    'eine Laterne',
    'ein Laterne|einen Laterne',
    'Laternen',
    'Laterne|Laternes',
    'die Laterne, die Laternen'
  ],
  musc: [
    'shell',
    6,
    'eine Muschel',
    'ein Muschel|einen Muschel',
    'Muscheln',
    'Muschel|Muschels',
    'die Muschel, die Muscheln'
  ],
  seit: [
    'magic page',
    6,
    'eine Seite',
    'ein Seite|einen Seite',
    'Seiten',
    'Seite|Seites',
    'die Seite, die Seiten'
  ],
  edel: [
    'gemstone',
    40,
    'einen Edelstein',
    'ein Edelstein|eine Edelstein',
    'Edelsteine',
    'Edelstein|Edelsteinen',
    'der Edelstein, die Edelsteine'
  ],
  ei: ['egg', 5, 'ein Ei', 'einen Ei|eine Ei', 'Eier', 'Ei|Eis', 'das Ei, die Eier'],
  woll: [
    'sack of wool',
    12,
    'einen Sack Wolle',
    'ein Sack Wolle|eine Sack Wolle',
    'Säcke Wolle',
    'Sack Wolle|Sacks Wolle',
    'der Sack, die Säcke. Only the container is plural'
  ],
  milc: [
    'bottle of milk',
    10,
    'eine Flasche Milch',
    'ein Flasche Milch|einen Flasche Milch',
    'Flaschen Milch',
    'Flasche Milch|Flaschen Milchen',
    'die Flasche, die Flaschen. Only the container is plural'
  ],
  pot: [
    'potion',
    4,
    'einen Heiltrank',
    'ein Heiltrank|eine Heiltrank',
    'Heiltränke',
    'Heiltrank|Heiltranks',
    'der Heiltrank, die Heiltränke'
  ],
  lup: [
    'magnifying glass',
    5,
    'eine Lupe',
    'ein Lupe|einen Lupe',
    'Lupen',
    'Lupe|Lupes',
    'die Lupe, die Lupen'
  ]
};
const DROPS = {
  slime: 'perl',
  king: 'perl',
  shroom: 'pilz',
  bat: 'kral',
  owl: 'kral',
  ghost: 'late',
  crab: 'musc',
  kraken: 'musc',
  book: 'seit',
  tome: 'seit'
};
const NUMBERS = [
  'null',
  'ein',
  'zwei',
  'drei',
  'vier',
  'fünf',
  'sechs',
  'sieben',
  'acht',
  'neun',
  'zehn',
  'elf',
  'zwölf'
];
/* Animals: German, English, price, battles per product, product, names, feeding sentence */
const ANIMALS = {
  h: [
    'ein Huhn',
    'chicken',
    30,
    2,
    'ei',
    ['Hilde', 'Agathe', 'Frieda'],
    'einen Huhn|eine Huhn',
    'das Huhn',
    'Hühner'
  ],
  s: [
    'ein Schaf',
    'sheep',
    60,
    4,
    'woll',
    ['Wolke', 'Flocke', 'Schnucki'],
    'einen Schaf|eine Schaf',
    'das Schaf',
    'Schafe'
  ],
  c: ['eine Kuh', 'cow', 100, 3, 'milc', ['Liesel', 'Resi', 'Alma'], 'ein Kuh|einen Kuh', 'die Kuh', 'Kühe']
};
const ANIMAL_QUESTIONS = [
  [
    'Ich gebe ___ Huhn Körner.',
    'I give the hen some grain.',
    'dem|das|den',
    'The receiver takes the dative: das Huhn becomes dem Huhn.',
    'h'
  ],
  [
    'Die Hühner ___ im Stroh.',
    'The hens are sleeping in the straw.',
    'schlafen|schläft|schlaft',
    'A plural subject takes -en.',
    'h'
  ],
  [
    'Das Ei liegt unter ___ Huhn.',
    'The egg is under the hen.',
    'dem|das|den',
    'A fixed place takes the dative: unter dem Huhn.',
    'h'
  ],
  [
    'Ich gebe ___ Schaf Heu.',
    'I give the sheep some hay.',
    'dem|das|den',
    'The receiver takes the dative: das Schaf becomes dem Schaf.',
    's'
  ],
  [
    'Das Schaf ist ___ als die Kuh.',
    'The sheep is smaller than the cow.',
    'kleiner|klein|am kleinsten',
    'Comparison: adjective + -er + als.',
    's'
  ],
  [
    'Die Wolle ist sehr ___.',
    'The wool is very soft.',
    'weich|weiche|weichen',
    'After ist the adjective takes no ending.',
    's'
  ],
  [
    'Ich gebe ___ Kuh Wasser.',
    'I give the cow some water.',
    'der|die|den',
    'The receiver takes the dative: die Kuh becomes der Kuh.',
    'c'
  ],
  [
    'Die Kuh wird jeden Morgen ___.',
    'The cow is milked every morning.',
    'gemolken|melken|melkt',
    'Passive: wird + past participle.',
    'c'
  ],
  [
    'Ich stelle den Eimer unter ___ Kuh.',
    'I put the bucket under the cow.',
    'die|der|dem',
    'Movement to a place takes the accusative: unter die Kuh.',
    'c'
  ]
];
SHOPS.farm.v = 'Ich kaufe ___.';
SHOPS.farm.note = 'Help out, buy animals, or look after the ones you own.';
SHOPS.sell = {
  n: 'Markt',
  k: 'Händler Omar',
  p: {
    h: '#2b2330',
    c: '#2d8c83',
    d: '#1c5f59'
  },
  hat: '#ef8a3a',
  wall: '#8fd0ef',
  fl: '#c4ad8c',
  talk: [
    [
      'Guten Tag! Was haben Sie heute dabei?',
      'Good day! What have you brought today?',
      ['Ich habe ein paar Sachen dabei.', 'Ich habe ein paar Sache dabei.', 'Ich bin ein paar Sachen dabei.'],
      'ein paar means a few, so it needs the plural: Sachen.'
    ],
    [
      'Ist das nicht zu teuer?',
      'Isn’t that too expensive?',
      [
        'Nein, das ist ein fairer Preis.',
        'Nein, das ist eine faire Preis.',
        'Nein, das ist ein faires Preis.'
      ],
      'der Preis, so ein fairer Preis.'
    ],
    [
      'Woher haben Sie das?',
      'Where did you get that?',
      [
        'Ich habe es in der Höhle gefunden.',
        'Ich habe es in die Höhle gefunden.',
        'Ich bin es in der Höhle gefunden.'
      ],
      'A fixed place takes the dative: in der Höhle.'
    ]
  ]
};
const FARM_TASKS = [
  [
    'Bring mir bitte drei ___.',
    'Please bring me three eggs.',
    'Eier|Ei|Eis',
    'das Ei, die Eier. Eis is ice cream.'
  ],
  ['Wir brauchen zehn ___.', 'We need ten apples.', 'Äpfel|Apfel|Apfels', 'der Apfel, die Äpfel.'],
  [
    'Auf der Wiese stehen vier ___.',
    'There are four cows in the meadow.',
    'Kühe|Kuh|Kuhs',
    'die Kuh, die Kühe.'
  ],
  [
    'Im Stall sind viele ___.',
    'There are many hens in the barn.',
    'Hühner|Huhn|Huhner',
    'das Huhn, die Hühner.'
  ],
  [
    'Hol bitte fünf ___ aus der Erde.',
    'Please dig up five carrots.',
    'Karotten|Karotte|Karottes',
    'die Karotte, die Karotten.'
  ],
  [
    'Ein Sack hat fünfzig ___.',
    'One sack has fifty potatoes.',
    'Kartoffeln|Kartoffel|Kartoffelen',
    'die Kartoffel, die Kartoffeln.'
  ],
  ['Zähl bitte die ___.', 'Please count the sheep.', 'Schafe|Schaf|Schafen', 'das Schaf, die Schafe.'],
  [
    'Im Herbst ernten wir viele ___.',
    'In autumn we harvest many pumpkins.',
    'Kürbisse|Kürbis|Kürbise',
    'der Kürbis, die Kürbisse, with double s.'
  ],
  [
    'Gib ___ Pferd bitte Wasser.',
    'Please give the horse some water.',
    'dem|das|den',
    'The receiver takes the dative: das Pferd becomes dem Pferd.'
  ],
  [
    'Die Katze schläft auf ___ Heu.',
    'The cat is sleeping on the hay.',
    'dem|das|den',
    'A fixed place takes the dative: das Heu becomes dem Heu.'
  ],
  [
    'Stell den Korb auf ___ Tisch.',
    'Put the basket on the table.',
    'den|dem|der',
    'Movement to a place takes the accusative: auf den Tisch.'
  ],
  [
    'Wir ___ jeden Morgen um fünf auf.',
    'We get up at five every morning.',
    'stehen|steht|stehe',
    'aufstehen splits, and wir takes -en.'
  ]
];
const TOWNSPEOPLE = [
  [
    6,
    6,
    'Touristin Sofia',
    {
      h: '#2b2330',
      c: '#ef8a3a',
      d: '#b45f1f'
    },
    '#fff',
    [
      [
        'Entschuldigung, wie komme ich zum Restaurant?',
        'Excuse me, how do I get to the restaurant?',
        [
          'Gehen Sie geradeaus und dann links.',
          'Gehen Sie geradeaus und dann gestern.',
          'Gehst du Sie geradeaus und links.'
        ],
        'Use the polite form with strangers: Gehen Sie.'
      ],
      [
        'Wissen Sie, wie spät es ist?',
        'Do you know what time it is?',
        ['Ja, es ist halb acht.', 'Ja, ich bin halb acht.', 'Ja, es hat halb acht.'],
        'es ist halb acht means 7:30, half way to eight.'
      ],
      [
        'Können Sie ein Foto von mir machen?',
        'Can you take a photo of me?',
        ['Natürlich, sehr gern.', 'Natürlich, sehr hungrig.', 'Natürlich, ich bin ein Foto.'],
        'gern shows that you are happy to do it.'
      ]
    ]
  ],
  [
    15,
    8,
    'Emma',
    {
      h: '#e8b83e',
      c: '#ea7fb0',
      d: '#b54f80'
    },
    0,
    [
      [
        'Hast du ein Haustier?',
        'Do you have a pet?',
        ['Ja, ich habe einen Hund.', 'Ja, ich habe ein Hund.', 'Ja, ich bin ein Hund.'],
        'der Hund as an object: einen Hund.'
      ],
      [
        'Was machst du am Wochenende?',
        'What are you doing at the weekend?',
        ['Ich treffe meine Freunde.', 'Ich treffe mit meine Freunde.', 'Ich treffen meine Freunde.'],
        'treffen takes a direct object, with no mit.'
      ],
      [
        'Was ist deine Lieblingsfarbe?',
        'What is your favourite colour?',
        ['Meine Lieblingsfarbe ist Blau.', 'Mein Lieblingsfarbe ist Blau.', 'Ich bin Lieblingsfarbe Blau.'],
        'die Farbe, so meine Lieblingsfarbe.'
      ]
    ]
  ],
  [
    11,
    6,
    'Postbote Karl',
    {
      h: '#b9b3c2',
      c: '#ffd03b',
      d: '#c79a16'
    },
    '#ffd03b',
    [
      [
        'Wohnen Sie schon lange hier?',
        'Have you lived here long?',
        ['Ja, seit zwei Jahren.', 'Ja, seit zwei Jahre.', 'Ja, vor zwei Jahren.'],
        'seit takes the dative plural: Jahren.'
      ],
      [
        'Können Sie ein Paket für Ihren Nachbarn annehmen?',
        'Can you take a parcel for your neighbour?',
        ['Ja, natürlich, kein Problem.', 'Ja, natürlich, keine Problem.', 'Nein danke, ich bin satt.'],
        'das Problem, so kein Problem.'
      ],
      [
        'Wo ist denn Ihr Briefkasten?',
        'Where is your letterbox?',
        ['Er ist neben der Tür.', 'Er ist neben die Tür.', 'Es ist neben der Tür.'],
        'der Briefkasten becomes er. A fixed place takes the dative: neben der Tür.'
      ]
    ]
  ],
  [
    20,
    8,
    'Polizistin Berg',
    {
      h: '#7a4a2a',
      c: '#27508f',
      d: '#19365f'
    },
    '#27508f',
    [
      [
        'Haben Sie etwas gesehen?',
        'Did you see anything?',
        ['Nein, ich habe nichts gesehen.', 'Nein, ich bin nichts gesehen.', 'Nein, ich habe nichts sehen.'],
        'Perfekt with haben and the participle gesehen.'
      ],
      [
        'Hier dürfen Sie nicht parken.',
        'You may not park here.',
        ['Entschuldigung, das wusste ich nicht.', 'Danke, gleichfalls.', 'Guten Appetit!'],
        'A short apology plus a reason works well.'
      ],
      [
        'Gehen Sie nicht allein in die Höhle!',
        'Do not go into the cave alone!',
        ['Danke für die Warnung.', 'Danke für der Warnung.', 'Danke mit die Warnung.'],
        'danke für + accusative: die Warnung.'
      ]
    ]
  ]
];
TOWNSPEOPLE.forEach(([x, y, n, p, hat, q]) =>
  CHARACTERS.push({
    a: TOWN,
    x,
    y,
    n,
    p,
    hat,
    folk: q
  })
);
CHARACTERS.push({
  a: TOWN,
  x: 16,
  y: 13,
  n: 'Kuh Berta',
  folk: [
    [
      'Muh!',
      'Moo!',
      ['Du bist eine schöne Kuh.', 'Du bist ein schöner Kuh.', 'Du bist einen schönen Kuh.'],
      'die Kuh, so eine schöne Kuh. Berta agrees.'
    ]
  ],
  cow: 1
});
