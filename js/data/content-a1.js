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
  ['', 'helfen', 'to help', '', 'v'],
  /* --- Netzwerk Neu A1: Kapitel 1-4 (Das Dorf) --- */
  ['die', 'Sprache', 'language', 'Sprachen'],
  ['das', 'Land', 'country', 'Länder'],
  ['die', 'Nummer', 'number', 'Nummern'],
  ['die', 'Adresse', 'address', 'Adressen'],
  ['', 'kommen', 'to come', '', 'v'],
  ['', 'wohnen', 'to live (reside)', '', 'v'],
  ['', 'sprechen', 'to speak', '', 'v'],
  ['', 'arbeiten', 'to work', '', 'v'],
  ['das', 'Hobby', 'hobby', 'Hobbys'],
  ['der', 'Sport', 'sport', ''],
  ['die', 'Musik', 'music', ''],
  ['der', 'Beruf', 'profession', 'Berufe'],
  ['', 'spielen', 'to play', '', 'v'],
  ['', 'kochen', 'to cook', '', 'v'],
  ['die', 'Tomate', 'tomato', 'Tomaten'],
  ['die', 'Kartoffel', 'potato', 'Kartoffeln'],
  ['das', 'Ei', 'egg', 'Eier'],
  ['der', 'Kuchen', 'cake', 'Kuchen'],
  ['das', 'Gemüse', 'vegetables', ''],
  ['das', 'Obst', 'fruit', ''],
  /* --- Netzwerk Neu A1: Kapitel 5-8 (Der Wald) --- */
  ['die', 'Familie', 'family', 'Familien'],
  ['der', 'Bruder', 'brother', 'Brüder'],
  ['die', 'Schwester', 'sister', 'Schwestern'],
  ['die', 'Mutter', 'mother', 'Mütter'],
  ['der', 'Vater', 'father', 'Väter'],
  ['die', 'Uhr', 'clock / watch', 'Uhren'],
  ['die', 'Stunde', 'hour', 'Stunden'],
  ['die', 'Minute', 'minute', 'Minuten'],
  ['', 'aufstehen', 'to get up', '', 'v'],
  ['', 'frühstücken', 'to have breakfast', '', 'v'],
  ['der', 'Kopf', 'head', 'Köpfe'],
  ['der', 'Arm', 'arm', 'Arme'],
  ['das', 'Bein', 'leg', 'Beine'],
  ['der', 'Fuß', 'foot', 'Füße'],
  ['die', 'Hand', 'hand', 'Hände'],
  ['das', 'Auge', 'eye', 'Augen'],
  ['der', 'Bauch', 'belly', 'Bäuche'],
  ['der', 'Rücken', 'back', 'Rücken'],
  ['die', 'Tablette', 'pill', 'Tabletten'],
  ['das', 'Krankenhaus', 'hospital', 'Krankenhäuser'],
  /* --- Netzwerk Neu A1: Kapitel 9-12 (Die Burg) --- */
  ['das', 'Zimmer', 'room', 'Zimmer'],
  ['die', 'Küche', 'kitchen', 'Küchen'],
  ['das', 'Bad', 'bathroom', 'Bäder'],
  ['die', 'Lampe', 'lamp', 'Lampen'],
  ['das', 'Sofa', 'sofa', 'Sofas'],
  ['die', 'Farbe', 'colour', 'Farben'],
  ['', 'weiß', 'white', '', 'a'],
  ['', 'schwarz', 'black', '', 'a'],
  ['', 'gelb', 'yellow', '', 'a'],
  ['die', 'Hose', 'trousers', 'Hosen'],
  ['das', 'Kleid', 'dress', 'Kleider'],
  ['die', 'Jacke', 'jacket', 'Jacken'],
  ['der', 'Schuh', 'shoe', 'Schuhe'],
  ['', 'kaufen', 'to buy', '', 'v'],
  ['', 'tragen', 'to wear / carry', '', 'v'],
  ['der', 'Zug', 'train', 'Züge'],
  ['das', 'Auto', 'car (Auto)', 'Autos'],
  ['das', 'Fahrrad', 'bicycle', 'Fahrräder'],
  ['die', 'Straße', 'street', 'Straßen'],
  ['', 'fahren', 'to drive / travel', '', 'v']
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
    ['Mein Freund heißt Paul.', 'My friend is called Paul.', 'heißen means "to be called".'],
    [
      'Ich komme aus Deutschland.',
      'I come from Germany.',
      'aus + country name, without an article for most countries.'
    ],
    ['Sie spricht drei Sprachen.', 'She speaks three languages.', 'sprechen: er/sie spricht (e becomes i).'],
    ['Mein Hobby ist Musik.', 'My hobby is music.', 'Hobby and Musik take no article after ist.'],
    ['Er kocht gern Kartoffeln.', 'He likes cooking potatoes.', 'gern after the verb means "likes to".'],
    [
      'Wir spielen Fußball im Park.',
      'We play football in the park.',
      'No article before Fußball when it means the sport.'
    ],
    [
      'Ich kaufe Obst und Gemüse.',
      'I am buying fruit and vegetables.',
      'und connects two things; both are neuter here.'
    ]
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
    ['Ich sehe einen Fisch.', 'I see a fish.', 'sehen: ich sehe, du siehst, er sieht.'],
    [
      'Meine Schwester ist zwölf Jahre alt.',
      'My sister is twelve years old.',
      'Use sein + number + Jahre alt for age.'
    ],
    [
      'Der Vater steht um sechs Uhr auf.',
      "The father gets up at six o'clock.",
      'aufstehen separates: steht ... auf. um for clock times.'
    ],
    [
      'Ich habe Kopfschmerzen.',
      'I have a headache.',
      'Body part + Schmerzen: Kopfschmerzen, Bauchschmerzen.'
    ],
    ['Mein Bruder ist krank.', 'My brother is ill.', 'krank and gesund are adjectives that describe health.'],
    ['Wie viel Uhr ist es?', 'What time is it?', 'Wie viel Uhr asks for the time.'],
    [
      'Die Ärztin gibt mir ein Medikament.',
      'The doctor gives me medicine.',
      'geben: sie gibt (e becomes i). mir = dative.'
    ]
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
    ],
    [
      'Die Küche ist neben dem Bad.',
      'The kitchen is next to the bathroom.',
      'neben + dative for a fixed location: dem Bad.'
    ],
    [
      'Ich trage eine schwarze Jacke.',
      'I am wearing a black jacket.',
      'tragen: er/sie trägt (a becomes ä). eine + -e ending.'
    ],
    [
      'Das Kleid ist gelb und weiß.',
      'The dress is yellow and white.',
      'Colour adjectives after ist have no ending.'
    ],
    [
      'Wir fahren mit dem Zug nach Berlin.',
      'We are going to Berlin by train.',
      'mit + dative for transport: dem Zug. nach for cities.'
    ],
    [
      'Das Fahrrad steht auf der Straße.',
      'The bicycle is on the street.',
      'auf + dative for location: der Straße.'
    ],
    [
      'Mein Zimmer hat ein großes Fenster.',
      'My room has a big window.',
      'ein + neuter adjective ending: großes.'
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
    b: ['Du lernst schnell!', 'You learn fast!'],
    folk: [
      [
        'Was bedeutet "danke"?',
        'What does "danke" mean?',
        ['thank you', 'please', 'good morning'],
        'danke = thank you.'
      ],
      [
        'Was bedeutet "bitte"?',
        'What does "bitte" mean?',
        ['please', 'thank you', 'goodbye'],
        "bitte = please or you're welcome."
      ],
      [
        'Ist "Frau" maskulin oder feminin?',
        'Is "Frau" masculine or feminine?',
        ['feminin: die Frau', 'maskulin: der Frau', 'neutral: das Frau'],
        'die Frau = feminine.'
      ],
      [
        'Was ist der Plural von "Kind"?',
        'What is the plural of "Kind"?',
        ['Kinder', 'Kinds', 'Kindern'],
        'das Kind, die Kinder.'
      ],
      [
        'Wie sagt man "good morning"?',
        'How do you say "good morning"?',
        ['guten Morgen', 'guten Tag', 'guten Abend'],
        'guten Morgen = good morning.'
      ]
    ]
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
    b: ['Guten Appetit!', 'Enjoy your meal!'],
    folk: [
      [
        'Was isst man zum Frühstück?',
        'What do you eat for breakfast?',
        ['Brot mit Käse', 'Brot mit Auto', 'Käse mit Haus'],
        'Brot = bread, Käse = cheese.'
      ],
      [
        'Was ist "Apfel" auf Englisch?',
        'What is "Apfel" in English?',
        ['apple', 'egg', 'water'],
        'der Apfel = apple.'
      ],
      [
        'Welcher Artikel hat "Wasser"?',
        'Which article does "Wasser" take?',
        ['das', 'der', 'die'],
        'das Wasser = neuter.'
      ],
      [
        'Was ist der Plural von "Apfel"?',
        'What is the plural of "Apfel"?',
        ['Äpfel', 'Appeln', 'Apfels'],
        'der Apfel, die Äpfel (umlaut).'
      ],
      ['Ich ___ Milch.', 'I drink milk.', ['trinke', 'trinkst', 'trinken'], 'ich trinke (ich takes -e).']
    ]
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
    b: ['Bis bald!', 'See you soon!'],
    folk: [
      [
        'Was ist "Tür" auf Englisch?',
        'What is "Tür" in English?',
        ['door', 'table', 'chair'],
        'die Tür = door.'
      ],
      [
        'Was ist der Plural von "Stuhl"?',
        'What is the plural of "Stuhl"?',
        ['Stühle', 'Stuhle', 'Stühlen'],
        'der Stuhl, die Stühle (umlaut + e).'
      ],
      ['Das Haus ist sehr ___.', 'The house is very big.', ['groß', 'klein', 'rot'], 'groß = big.'],
      [
        'Was ist das Gegenteil von "groß"?',
        'What is the opposite of "groß"?',
        ['klein', 'rot', 'gut'],
        'groß = big, klein = small.'
      ],
      [
        'Welcher Artikel hat "Fenster"?',
        'Which article does "Fenster" take?',
        ['das', 'der', 'die'],
        'das Fenster = neuter.'
      ]
    ]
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
    b: ['Viel Glück!', 'Good luck!'],
    folk: [
      [
        'Wie heißt "dog" auf Deutsch?',
        'How do you say "dog" in German?',
        ['der Hund', 'die Katze', 'der Vogel'],
        'der Hund = dog.'
      ],
      [
        'Was ist der Plural von "Hund"?',
        'What is the plural of "Hund"?',
        ['Hunde', 'Hünde', 'Hunds'],
        'der Hund, die Hunde.'
      ],
      [
        'Was bedeutet "sehen"?',
        'What does "sehen" mean?',
        ['to see', 'to hear', 'to run'],
        'sehen = to see, hören = to hear.'
      ],
      ['Er ___ einen Vogel.', 'He sees a bird.', ['sieht', 'seht', 'sehen'], 'sehen: er sieht (e→ie).'],
      [
        'Welches Tier kann fliegen?',
        'Which animal can fly?',
        ['der Vogel', 'der Hund', 'der Fisch'],
        'der Vogel = bird.'
      ]
    ]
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
    b: ['Der Wald dankt dir.', 'The forest thanks you.'],
    folk: [
      [
        'Was ist "Baum" auf Englisch?',
        'What is "Baum" in English?',
        ['tree', 'flower', 'river'],
        'der Baum = tree.'
      ],
      [
        'Welcher Artikel hat "Blume"?',
        'Which article does "Blume" take?',
        ['die', 'der', 'das'],
        'die Blume = feminine.'
      ],
      [
        'Was ist der Plural von "Berg"?',
        'What is the plural of "Berg"?',
        ['Berge', 'Bürge', 'Bergs'],
        'der Berg, die Berge.'
      ],
      [
        'Die Sonne ___ am Himmel.',
        'The sun shines in the sky.',
        ['scheint', 'regnet', 'schneit'],
        'scheinen = to shine.'
      ],
      [
        'Es regnet. Was braucht man?',
        'It is raining. What do you need?',
        ['einen Regenschirm', 'eine Sonne', 'einen Berg'],
        'der Regen = rain.'
      ]
    ]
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
    b: ['Gute Reise!', 'Have a good trip!'],
    folk: [
      ['Welche Farbe hat der Himmel?', 'What colour is the sky?', ['blau', 'rot', 'grün'], 'blau = blue.'],
      [
        'Was ist das Gegenteil von "gehen"?',
        'What is the opposite of "gehen"?',
        ['kommen', 'laufen', 'schlafen'],
        'gehen = to go, kommen = to come.'
      ],
      ['Er ___ sehr schnell.', 'He runs very fast.', ['läuft', 'lauft', 'laufen'], 'laufen: er läuft (a→ä).'],
      [
        'Was bedeutet "schlafen"?',
        'What does "schlafen" mean?',
        ['to sleep', 'to run', 'to go'],
        'schlafen = to sleep.'
      ],
      ['Welche Farbe hat Gras?', 'What colour is grass?', ['grün', 'blau', 'rot'], 'grün = green.']
    ]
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
    b: ['Sei mutig!', 'Be brave!'],
    folk: [
      [
        'Was ist "Schlüssel" auf Englisch?',
        'What is "Schlüssel" in English?',
        ['key', 'book', 'letter'],
        'der Schlüssel = key.'
      ],
      [
        'Was ist der Plural von "Buch"?',
        'What is the plural of "Buch"?',
        ['Bücher', 'Buchs', 'Büche'],
        'das Buch, die Bücher (umlaut + er).'
      ],
      [
        'Ich ___ einen Brief.',
        'I write a letter.',
        ['schreibe', 'schreibst', 'schreiben'],
        'ich schreibe (ich takes -e).'
      ],
      [
        'Was bedeutet "öffnen"?',
        'What does "öffnen" mean?',
        ['to open', 'to read', 'to write'],
        'öffnen = to open.'
      ],
      ['Er ___ ein Buch.', 'He reads a book.', ['liest', 'lest', 'lesen'], 'lesen: er liest (e→ie).']
    ]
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
    b: ['Tick, tack!', 'Tick, tock!'],
    folk: [
      [
        'Was bedeutet "heute"?',
        'What does "heute" mean?',
        ['today', 'tomorrow', 'yesterday'],
        'heute = today.'
      ],
      [
        'Was ist das Gegenteil von "gestern"?',
        'What is the opposite of "gestern"?',
        ['morgen', 'heute', 'jetzt'],
        'gestern = yesterday, morgen = tomorrow.'
      ],
      [
        'Wie viel Uhr ist es? 7:00',
        'What time is it?',
        ['sieben Uhr', 'acht Uhr', 'sechs Uhr'],
        "sieben Uhr = 7 o'clock."
      ],
      ['Was bedeutet "Nacht"?', 'What does "Nacht" mean?', ['night', 'day', 'time'], 'die Nacht = night.'],
      [
        'Er fragt: "___ ist es?"',
        'He asks: "What time is it?"',
        ['Wie viel Uhr', 'Wo', 'Warum'],
        'Wie viel Uhr ist es? = What time is it?'
      ]
    ]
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
    b: ['Du bist unser Held!', 'You are our hero!'],
    folk: [
      ['___ ist das?', 'Who is that?', ['Wer', 'Wo', 'Warum'], 'Wer = who, Wo = where, Warum = why.'],
      ['Was bedeutet "müde"?', 'What does "müde" mean?', ['tired', 'happy', 'hungry'], 'müde = tired.'],
      [
        'Was ist das Gegenteil von "müde"?',
        'What is the opposite of "müde"?',
        ['wach', 'glücklich', 'traurig'],
        'müde = tired, wach = awake.'
      ],
      ['Er ___ mir.', 'He helps me.', ['hilft', 'helft', 'helfen'], 'helfen: er hilft (e→i).'],
      ['Ich bin sehr ___.', 'I am very happy.', ['glücklich', 'müde', 'groß'], 'glücklich = happy.']
    ]
  },
  /* --- New NPCs: Netzwerk Neu A1 vocabulary --- */
  {
    a: 0,
    x: 8,
    y: 10,
    n: 'Studentin Sara',
    w: [60, 70],
    p: { h: '#2b2330', c: '#e86aa6', d: '#b54379' },
    t: [
      'Hallo! Woher kommst du?',
      'Hello! Where are you from? Learn about languages, countries and hobbies.'
    ],
    b: ['Tschüss! Bis bald!', 'Bye! See you soon!'],
    folk: [
      ['Woher ___ du?', 'Where do you come from?', ['kommst', 'komme', 'kommen'], 'du takes -st: kommst.'],
      [
        'Welcher Artikel hat "Hobby"?',
        'Which article does "Hobby" take?',
        ['das', 'der', 'die'],
        'das Hobby = neuter.'
      ],
      [
        'Was bedeutet "arbeiten"?',
        'What does "arbeiten" mean?',
        ['to work', 'to play', 'to live'],
        'arbeiten = to work.'
      ],
      [
        'Ich ___ Deutsch und Englisch.',
        'I speak German and English.',
        ['spreche', 'sprichst', 'sprechen'],
        'ich spreche (ich takes -e).'
      ],
      [
        'Was ist "Beruf" auf Englisch?',
        'What is "Beruf" in English?',
        ['profession', 'hobby', 'sport'],
        'der Beruf = profession.'
      ]
    ]
  },
  {
    a: 0,
    x: 15,
    y: 10,
    n: 'Marktfrau Hilde',
    w: [70, 80],
    hat: '#d9822b',
    p: { h: '#c8502a', c: '#4b7a3c', d: '#33562a' },
    t: ['Willkommen auf dem Markt!', 'Welcome to the market! Learn the food and cooking words.'],
    b: ['Alles frisch!', 'Everything is fresh!'],
    folk: [
      [
        'Was ist "Kartoffel" auf Englisch?',
        'What is "Kartoffel" in English?',
        ['potato', 'tomato', 'egg'],
        'die Kartoffel = potato.'
      ],
      [
        'Welcher Artikel hat "Gemüse"?',
        'Which article does "Gemüse" take?',
        ['das', 'der', 'die'],
        'das Gemüse = neuter.'
      ],
      [
        'Was bedeutet "kochen"?',
        'What does "kochen" mean?',
        ['to cook', 'to eat', 'to drink'],
        'kochen = to cook.'
      ],
      ['Er ___ gern Kuchen.', 'He likes baking cake.', ['backt', 'backe', 'backen'], 'backen: er backt.'],
      [
        'Was ist der Plural von "Ei"?',
        'What is the plural of "Ei"?',
        ['Eier', 'Eis', 'Eien'],
        'das Ei, die Eier.'
      ]
    ]
  },
  {
    a: 1,
    x: 14,
    y: 11,
    n: 'Wanderin Klara',
    w: [80, 90],
    p: { h: '#c8502a', c: '#c23b4e', d: '#8b2435' },
    t: ['Meine Familie ist groß!', 'My family is big! Learn the family and time words.'],
    b: ['Bis morgen!', 'See you tomorrow!'],
    folk: [
      [
        'Was ist "Schwester" auf Englisch?',
        'What is "Schwester" in English?',
        ['sister', 'brother', 'mother'],
        'die Schwester = sister.'
      ],
      [
        'Der Vater ___ um sechs Uhr auf.',
        'The father gets up at six.',
        ['steht', 'stehe', 'stehen'],
        'aufstehen: er steht ... auf.'
      ],
      [
        'Was bedeutet "frühstücken"?',
        'What does "frühstücken" mean?',
        ['to have breakfast', 'to get up', 'to sleep'],
        'frühstücken = to have breakfast.'
      ],
      [
        'Wie viel Uhr ist es? 6:30',
        'What time is it? 6:30',
        ['halb sieben', 'halb sechs', 'sechs Uhr'],
        'halb sieben = half past six (6:30).'
      ],
      [
        'Was ist der Plural von "Mutter"?',
        'What is the plural of "Mutter"?',
        ['Mütter', 'Mutters', 'Muttern'],
        'die Mutter, die Mütter (umlaut).'
      ]
    ]
  },
  {
    a: 1,
    x: 14,
    y: 4,
    n: 'Heiler Florian',
    w: [90, 100],
    p: { h: '#e4dfea', c: '#ffffff', d: '#c9d4e2' },
    t: ['Wo tut es weh?', 'Where does it hurt? Learn the body parts and health words.'],
    b: ['Gute Besserung!', 'Get well soon!'],
    folk: [
      ['Was bedeutet "Kopf"?', 'What does "Kopf" mean?', ['head', 'arm', 'leg'], 'der Kopf = head.'],
      ['Mein Bauch tut ___.', 'My belly hurts.', ['weh', 'gut', 'schön'], 'wehtun: tut weh = hurts.'],
      [
        'Was ist "Krankenhaus" auf Englisch?',
        'What is "Krankenhaus" in English?',
        ['hospital', 'pharmacy', 'doctor'],
        'das Krankenhaus = hospital.'
      ],
      [
        'Was ist der Plural von "Hand"?',
        'What is the plural of "Hand"?',
        ['Hände', 'Hands', 'Handen'],
        'die Hand, die Hände (umlaut + e).'
      ],
      [
        'Du ___ eine Tablette nehmen.',
        'You should take a pill.',
        ['sollst', 'musst', 'darfst'],
        "sollen: du sollst (doctor's advice)."
      ]
    ]
  },
  {
    a: 2,
    x: 14,
    y: 11,
    n: 'Einrichterin Mia',
    w: [100, 110],
    p: { h: '#e2a02d', c: '#5cc7c0', d: '#38918b' },
    t: ['Wie sieht dein Zimmer aus?', 'What does your room look like? Learn rooms, furniture and colours.'],
    b: ['Schön gemütlich!', 'Nice and cosy!'],
    folk: [
      [
        'Welcher Artikel hat "Küche"?',
        'Which article does "Küche" take?',
        ['die', 'der', 'das'],
        'die Küche = feminine.'
      ],
      [
        'Was ist das Gegenteil von "weiß"?',
        'What is the opposite of "weiß"?',
        ['schwarz', 'gelb', 'rot'],
        'weiß = white, schwarz = black.'
      ],
      [
        'Das Bild hängt ___ der Wand.',
        'The picture hangs on the wall.',
        ['an', 'auf', 'in'],
        'Wo? an + Dativ: an der Wand.'
      ],
      [
        'Ich ___ die Lampe auf den Tisch.',
        'I put the lamp on the table.',
        ['stelle', 'stehe', 'lege'],
        'stellen = put upright (action).'
      ],
      [
        'Was bedeutet "gemütlich"?',
        'What does "gemütlich" mean?',
        ['cosy', 'cheap', 'dark'],
        'gemütlich = cosy.'
      ]
    ]
  },
  {
    a: 2,
    x: 7,
    y: 11,
    n: 'Reisender Max',
    w: [110, 120],
    hat: '#2c5a35',
    p: { h: '#7a4422', c: '#d9822b', d: '#a35c17' },
    t: ['Ich fahre gern mit dem Zug!', 'I like travelling by train! Learn clothing and transport words.'],
    b: ['Gute Reise!', 'Have a good trip!'],
    folk: [
      [
        'Wie heißt "train" auf Deutsch?',
        'How do you say "train" in German?',
        ['der Zug', 'das Auto', 'das Fahrrad'],
        'der Zug = train.'
      ],
      ['Wir fahren ___ dem Zug.', 'We travel by train.', ['mit', 'auf', 'in'], 'mit + Dativ: mit dem Zug.'],
      [
        'Was bedeutet "kaufen"?',
        'What does "kaufen" mean?',
        ['to buy', 'to wear', 'to drive'],
        'kaufen = to buy.'
      ],
      [
        'Was ist der Plural von "Schuh"?',
        'What is the plural of "Schuh"?',
        ['Schuhe', 'Schühe', 'Schuhs'],
        'der Schuh, die Schuhe.'
      ],
      [
        'Ich ___ eine schwarze Jacke.',
        'I wear a black jacket.',
        ['trage', 'trägst', 'tragen'],
        'tragen: ich trage (no umlaut for ich).'
      ]
    ]
  }
];
