/* ---------- Words: [article, German, English, plural, type] ---------- */
const makeWord = (w, i) => ({
  i,
  art: w[0],
  de: w[1],
  id: w[2],
  pl: w[3],
  k: w[4] || 'n',
  full: (w[0] ? w[0] + ' ' : '') + w[1]
});
const WORDS = [
  ['', 'guten Morgen', 'good morning', '', 'x'],
  ['', 'danke', 'thank you', '', 'x'],
  ['', 'bitte', "please / you're welcome", '', 'x'],
  ['die', 'Frau', 'woman', 'Frauen'],
  ['der', 'Mann', 'man', 'Männer'],
  ['das', 'Kind', 'child', 'Kinder'],
  ['der', 'Freund', 'friend', 'Freunde'],
  ['das', 'Brot', 'bread', 'Brote'],
  ['der', 'Käse', 'cheese', ''],
  ['der', 'Apfel', 'apple', 'Äpfel'],
  ['das', 'Wasser', 'water', ''],
  ['die', 'Milch', 'milk', ''],
  ['', 'essen', 'to eat', '', 'v'],
  ['', 'trinken', 'to drink', '', 'v'],
  ['das', 'Haus', 'house', 'Häuser'],
  ['die', 'Tür', 'door', 'Türen'],
  ['der', 'Tisch', 'table', 'Tische'],
  ['der', 'Stuhl', 'chair', 'Stühle'],
  ['', 'klein', 'small', '', 'a'],
  ['', 'groß', 'big', '', 'a'],
  ['der', 'Hund', 'dog', 'Hunde'],
  ['die', 'Katze', 'cat', 'Katzen'],
  ['der', 'Vogel', 'bird', 'Vögel'],
  ['das', 'Pferd', 'horse', 'Pferde'],
  ['der', 'Fisch', 'fish', 'Fische'],
  ['', 'sehen', 'to see', '', 'v'],
  ['', 'hören', 'to hear', '', 'v'],
  ['der', 'Baum', 'tree', 'Bäume'],
  ['die', 'Blume', 'flower', 'Blumen'],
  ['der', 'Fluss', 'river', 'Flüsse'],
  ['der', 'Berg', 'mountain', 'Berge'],
  ['die', 'Sonne', 'sun', 'Sonnen'],
  ['der', 'Mond', 'moon', 'Monde'],
  ['der', 'Regen', 'rain', ''],
  ['', 'rot', 'red', '', 'a'],
  ['', 'blau', 'blue', '', 'a'],
  ['', 'grün', 'green', '', 'a'],
  ['', 'gehen', 'to go', '', 'v'],
  ['', 'laufen', 'to run', '', 'v'],
  ['', 'schlafen', 'to sleep', '', 'v'],
  ['der', 'Schlüssel', 'key', 'Schlüssel'],
  ['das', 'Buch', 'book', 'Bücher'],
  ['der', 'Brief', 'letter', 'Briefe'],
  ['das', 'Fenster', 'window', 'Fenster'],
  ['', 'öffnen', 'to open', '', 'v'],
  ['', 'lesen', 'to read', '', 'v'],
  ['', 'schreiben', 'to write', '', 'v'],
  ['', 'heute', 'today', '', 'x'],
  ['', 'morgen', 'tomorrow', '', 'x'],
  ['', 'gestern', 'yesterday', '', 'x'],
  ['', 'jetzt', 'now', '', 'x'],
  ['die', 'Zeit', 'time', 'Zeiten'],
  ['die', 'Nacht', 'night', 'Nächte'],
  ['der', 'Tag', 'day', 'Tage'],
  ['', 'wer', 'who', '', 'x'],
  ['', 'wo', 'where', '', 'x'],
  ['', 'warum', 'why', '', 'x'],
  ['', 'müde', 'tired', '', 'a'],
  ['', 'glücklich', 'happy', '', 'a'],
  ['', 'helfen', 'to help', '', 'v']
].map((w, i) => makeWord(w, i));
const SENTENCES = [
  [
    [
      'Das Kind trinkt Milch.',
      'The child is drinking milk.',
      'For er/sie/es, the verb ends in -t: trinken becomes trinkt.'
    ],
    [
      'Die Frau isst einen Apfel.',
      'The woman is eating an apple.',
      'A masculine object changes ein to einen.'
    ],
    ['Der Mann isst das Brot.', 'The man is eating the bread.', 'essen is irregular: er isst.'],
    ['Das Haus ist sehr groß.', 'The house is very big.', 'sehr means "very" and goes before the adjective.'],
    ['Der Tisch ist zu klein.', 'The table is too small.', 'zu + adjective means "too".'],
    [
      'Ich trinke ein Glas Wasser.',
      'I am drinking a glass of water.',
      'No word for "of" is needed: ein Glas Wasser.'
    ],
    ['Hier ist die Tür.', 'Here is the door.', 'The verb always comes second.'],
    ['Mein Freund heißt Paul.', 'My friend is called Paul.', 'heißen means "to be called".']
  ],
  [
    ['Der Hund läuft im Wald.', 'The dog is running in the forest.', 'laufen becomes läuft for er/sie/es.'],
    ['Ich höre einen Vogel.', 'I hear a bird.', 'Vogel is masculine, so as an object it takes einen.'],
    [
      'Die Katze schläft unter dem Baum.',
      'The cat is sleeping under the tree.',
      'For a fixed location, der Baum becomes dem Baum.'
    ],
    [
      'Wir gehen in den Wald.',
      'We are going into the forest.',
      'Movement towards a place takes in den, not im.'
    ],
    ['Die Blume ist rot.', 'The flower is red.', 'An adjective after ist takes no ending.'],
    ['Das Pferd trinkt am Fluss.', 'The horse is drinking at the river.', 'am is short for an + dem.'],
    ['Siehst du den Berg?', 'Do you see the mountain?', 'Yes/no questions start with the verb.'],
    ['Ich sehe einen Fisch.', 'I see a fish.', 'sehen: ich sehe, du siehst, er sieht.']
  ],
  [
    [
      'Heute lese ich ein Buch.',
      'Today I am reading a book.',
      'When a time word comes first, the verb still stays second.'
    ],
    ['Gestern war ich müde.', 'Yesterday I was tired.', 'war is the past tense of sein.'],
    [
      'Morgen schreibe ich einen Brief.',
      'Tomorrow I will write a letter.',
      'German often uses the present tense for the future.'
    ],
    [
      'Warum öffnest du das Fenster?',
      'Why are you opening the window?',
      'Order: question word, verb, subject. There is no "do".'
    ],
    ['Wo ist der Schlüssel?', 'Where is the key?', 'Careful: wo means "where", wer means "who".'],
    ['Kannst du mir helfen?', 'Can you help me?', 'After kannst, the main verb moves to the end.'],
    ['Jetzt bin ich glücklich.', 'Now I am happy.', 'sein: ich bin, du bist, er ist.'],
    [
      'Ich möchte das Buch lesen.',
      'I would like to read the book.',
      'After möchte, the main verb goes to the end.'
    ]
  ]
];
const AREAS = [
  {
    n: 'Das Dorf',
    id: 'the village',
    boss: {
      n: 'König Schleim',
      s: 'king',
      hp: 90,
      d: 8,
      say: ['Ich esse alle Wörter!', 'I eat all the words!']
    },
    mon: [
      ['Schleim', 'slime'],
      ['Pilz', 'shroom']
    ],
    hp: 26,
    d: 5,
    xp: 15
  },
  {
    n: 'Der Wald',
    id: 'the forest',
    boss: {
      n: 'Eulenkönigin',
      s: 'owl',
      hp: 140,
      d: 10,
      say: ['Der Wald ist still. Kein Wort!', 'The forest is silent. Not a word!']
    },
    mon: [
      ['Fledermaus', 'bat'],
      ['Pilz', 'shroom2']
    ],
    hp: 42,
    d: 7,
    xp: 24
  },
  {
    n: 'Die Burg',
    id: 'the castle',
    boss: {
      n: 'Der Wortfresser',
      s: 'dragon',
      hp: 200,
      d: 12,
      say: ['Du kommst zu spät!', 'You have come too late!']
    },
    mon: [
      ['Geist', 'ghost'],
      ['Schleim', 'slime2']
    ],
    hp: 58,
    d: 9,
    xp: 34
  }
];
const CHARACTERS = [
  {
    a: 0,
    x: 5,
    y: 6,
    n: 'Oma Greta',
    w: [0, 7],
    p: {
      h: '#e4dfea',
      c: '#8a4fa3',
      d: '#63347a'
    },
    t: [
      'Guten Morgen! Der Wortfresser hat unsere Wörter gestohlen.',
      'Good morning! The Wortfresser has stolen our words. Take my first ones.'
    ],
    b: ['Du lernst schnell!', 'You learn fast!']
  },
  {
    a: 0,
    x: 12,
    y: 6,
    n: 'Bäcker Emil',
    w: [7, 14],
    hat: '#ffffff',
    p: {
      h: '#7a4422',
      c: '#f4eee6',
      d: '#c9bfb2'
    },
    t: ['Hast du Hunger? Hier ist Brot!', 'Are you hungry? Here is some bread! Learn the food words.'],
    b: ['Guten Appetit!', 'Enjoy your meal!']
  },
  {
    a: 0,
    x: 18,
    y: 10,
    n: 'Lena',
    w: [14, 20],
    p: {
      h: '#e2a02d',
      c: '#d8436c',
      d: '#a02a4d'
    },
    t: ['Willkommen in meinem Haus!', 'Welcome to my house! Let me show you what is inside.'],
    b: ['Bis bald!', 'See you soon!']
  },
  {
    a: 1,
    x: 4,
    y: 4,
    n: 'Jäger Otto',
    w: [20, 27],
    hat: '#2c5a35',
    p: {
      h: '#5a3a22',
      c: '#4b7a3c',
      d: '#33562a'
    },
    t: ['Leise! Hörst du die Tiere?', 'Quiet! Can you hear the animals?'],
    b: ['Viel Glück!', 'Good luck!']
  },
  {
    a: 1,
    x: 9,
    y: 11,
    n: 'Fee Linde',
    w: [27, 34],
    p: {
      h: '#ff9ac6',
      c: '#5cc7c0',
      d: '#38918b'
    },
    t: ['Die Natur hat viele Namen.', 'Nature has many names. Listen closely.'],
    b: ['Der Wald dankt dir.', 'The forest thanks you.']
  },
  {
    a: 1,
    x: 17,
    y: 4,
    n: 'Wanderer Kai',
    w: [34, 40],
    hat: '#b06a2c',
    p: {
      h: '#2b2330',
      c: '#d9822b',
      d: '#a35c17'
    },
    t: [
      'Ich gehe durch die ganze Welt!',
      'I walk all around the world! These words are about colours and movement.'
    ],
    b: ['Gute Reise!', 'Have a good trip!']
  },
  {
    a: 2,
    x: 4,
    y: 4,
    n: 'Ritterin Marta',
    w: [40, 47],
    hat: '#aeb6c8',
    p: {
      h: '#aeb6c8',
      c: '#8590a8',
      d: '#5d6780'
    },
    t: ['Halt! Die Burg ist gefährlich.', 'Stop! The castle is dangerous. You will need these words.'],
    b: ['Sei mutig!', 'Be brave!']
  },
  {
    a: 2,
    x: 10,
    y: 11,
    n: 'Uhrmacher Viktor',
    w: [47, 54],
    p: {
      h: '#d9d4dd',
      c: '#365a8c',
      d: '#243f66'
    },
    t: ['Keine Zeit, keine Zeit!', 'No time, no time! Quick, learn the time words.'],
    b: ['Tick, tack!', 'Tick, tock!']
  },
  {
    a: 2,
    x: 17,
    y: 4,
    n: 'Prinzessin Ida',
    w: [54, 60],
    hat: '#ffd03b',
    p: {
      h: '#8a3b1e',
      c: '#e86aa6',
      d: '#b54379'
    },
    t: ['Kannst du uns helfen?', 'Can you help us? These are the last words of the castle.'],
    b: ['Du bist unser Held!', 'You are our hero!']
  }
];
