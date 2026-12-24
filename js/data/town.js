/* ---------- Market town: dialogues [German, English, replies (correct first), reason] ---------- */
const TOWN = 9,
  CAVE = 10;
LEVEL_OF_AREA.push('Town', 'Cave');
HERO_LEVEL_FOR_AREA.push(1, 1);
AREAS.push(
  {
    n: 'Die Marktstadt',
    id: 'the market town'
  },
  {
    n: 'Die Höhle',
    id: 'the cave'
  }
);
const SHOPS = {
  bar: {
    n: 'Bar',
    k: 'Barkeeper Milo',
    p: {
      h: '#2b2330',
      c: '#7a2f3f',
      d: '#541f2b'
    },
    wall: '#6b3a3a',
    fl: '#4a2a22',
    v: 'Ich hätte gern ___.',
    ask: 'Was möchtest du trinken?',
    ae: 'What would you like to drink?',
    note: 'Drinks give you a stronger attack for 3 battles.',
    talk: [
      [
        'Was darf es sein?',
        'What can I get you?',
        [
          'Ich hätte gern etwas zu trinken.',
          'Ich hatte gern etwas zu trinken.',
          'Ich bin gern etwas zu trinken.'
        ],
        'Ich hätte gern is the polite way to order. Mind the umlaut: hatte means had.'
      ],
      [
        'Möchtest du drinnen oder draußen sitzen?',
        'Would you like to sit inside or outside?',
        ['Lieber draußen, bitte.', 'Ja, bitte.', 'Um acht Uhr.'],
        'A question with oder needs a choice, not ja or nein.'
      ],
      [
        'Zusammen oder getrennt?',
        'Together or separately?',
        ['Getrennt, bitte.', 'Mit Milch, bitte.', 'Gute Besserung!'],
        'You hear this when it is time to pay: one bill, or one each.'
      ]
    ],
    it: [
      ['einen Kaffee', 'coffee', 6, 'ein Kaffee|eine Kaffee', 'der Kaffee'],
      ['einen Kakao', 'hot chocolate', 6, 'ein Kakao|eine Kakao', 'der Kakao'],
      ['eine Limonade', 'lemonade', 6, 'ein Limonade|einen Limonade', 'die Limonade'],
      ['ein Wasser', 'water', 5, 'einen Wasser|eine Wasser', 'das Wasser']
    ]
  },
  hair: {
    n: 'Friseur',
    k: 'Friseurin Aylin',
    p: {
      h: '#8a3b9e',
      c: '#f4eee6',
      d: '#c9bfb2'
    },
    wall: '#8fc7c9',
    fl: '#d9d4dd',
    v: 'Ich hätte gern ___ Haare.',
    ask: 'Was machen wir heute?',
    ae: 'What are we doing today?',
    note: 'A new look shows on your hero everywhere.',
    talk: [
      [
        'Haben Sie einen Termin?',
        'Do you have an appointment?',
        ['Ja, um drei Uhr.', 'Ja, seit drei Kilo.', 'Ja, mit drei Personen.'],
        'Use um for a clock time.'
      ],
      [
        'Wie kurz soll es sein?',
        'How short should it be?',
        ['Nur die Spitzen, bitte.', 'Nur zwei Stunden, bitte.', 'Nur mit Karte, bitte.'],
        'die Spitzen are the tips of the hair: just a trim.'
      ],
      [
        'Gefällt Ihnen der Schnitt?',
        'Do you like the cut?',
        ['Ja, er gefällt mir sehr gut.', 'Ja, er gefällt mich sehr gut.', 'Ja, ich gefalle ihn sehr gut.'],
        'gefallen takes the dative: er gefällt mir.'
      ]
    ],
    it: [
      ['kurze', 'short hair', 8, 'kurzen|kurz', '', 's', 'short'],
      ['lange', 'long hair', 8, 'langen|lang', '', 's', 'long'],
      ['lockige', 'curly hair', 8, 'lockigen|lockig', '', 's', 'curly'],
      ['rote', 'red hair', 10, 'roten|rot', '', 'h', '#c8502a'],
      ['blonde', 'blonde hair', 10, 'blonden|blond', '', 'h', '#e8b83e'],
      ['schwarze', 'black hair', 10, 'schwarzen|schwarz', '', 'h', '#2f2838'],
      ['braune', 'brown hair', 10, 'braunen|braun', '', 'h', '#7a4a2a'],
      ['blaue', 'blue hair', 10, 'blauen|blau', '', 'h', '#3f8fe0']
    ]
  },
  mode: {
    n: 'Modeladen',
    k: 'Verkäufer Leo',
    p: {
      h: '#e2a02d',
      c: '#2d8c83',
      d: '#1c5f59'
    },
    wall: '#e9b9cf',
    fl: '#a8708c',
    v: 'Ich nehme ___.',
    ask: 'Was gefällt Ihnen?',
    ae: 'What do you like?',
    note: 'Clothes you own are kept in the wardrobe at home.',
    talk: [
      [
        'Kann ich Ihnen helfen?',
        'Can I help you?',
        ['Ja, ich suche eine Jacke.', 'Ja, ich suche ein Jacke.', 'Ja, ich besuche eine Jacke.'],
        'die Jacke, so eine Jacke. besuchen means to visit.'
      ],
      [
        'Passt die Jacke?',
        'Does the jacket fit?',
        ['Nein, sie ist zu eng.', 'Nein, er ist zu eng.', 'Nein, sie ist zu müde.'],
        'die Jacke becomes sie. eng means tight.'
      ],
      [
        'Wie möchten Sie bezahlen?',
        'How would you like to pay?',
        ['Mit Karte, bitte.', 'In Karte, bitte.', 'Auf Karte, bitte.'],
        'Pay mit Karte, but in bar for cash.'
      ]
    ],
    it: [
      [
        'den grünen Mantel',
        'the green coat',
        20,
        'der grüne Mantel|dem grünen Mantel',
        'der Mantel',
        'o',
        '#3f8f4f'
      ],
      ['die rote Jacke', 'the red jacket', 20, 'der roten Jacke|den rote Jacke', 'die Jacke', 'o', '#d13b3b'],
      [
        'das gelbe Hemd',
        'the yellow shirt',
        18,
        'den gelben Hemd|dem gelben Hemd',
        'das Hemd',
        'o',
        '#f0b92e'
      ],
      [
        'den schwarzen Pullover',
        'the black jumper',
        18,
        'der schwarze Pullover|das schwarze Pullover',
        'der Pullover',
        'o',
        '#443c50'
      ],
      ['die rosa Bluse', 'the pink blouse', 18, 'der rosa Bluse|den rosa Bluse', 'die Bluse', 'o', '#ea7fb0'],
      ['den gelben Hut', 'the yellow hat', 14, 'der gelbe Hut|das gelbe Hut', 'der Hut', 'c', '#ffd98a'],
      [
        'die blaue Mütze',
        'the blue cap',
        14,
        'den blauen Mütze|der blauen Mütze',
        'die Mütze',
        'c',
        '#2f6fd0'
      ],
      [
        'die goldene Krone',
        'the golden crown',
        60,
        'den goldenen Krone|das goldene Krone',
        'die Krone',
        'c',
        '#ffd03b'
      ]
    ]
  },
  food: {
    n: 'Restaurant',
    k: 'Kellnerin Frida',
    p: {
      h: '#7a4422',
      c: '#2c1338',
      d: '#160620'
    },
    wall: '#c9a06a',
    fl: '#7a3b2c',
    v: 'Ich nehme ___, bitte.',
    ask: 'Haben Sie schon gewählt?',
    ae: 'Have you decided yet?',
    note: 'A meal restores your HP and protects you for 3 battles.',
    talk: [
      [
        'Guten Abend! Haben Sie reserviert?',
        'Good evening! Do you have a reservation?',
        ['Ja, auf den Namen Held.', 'Ja, ich bin sehr lecker.', 'Ja, auf dem Dach Held.'],
        'auf den Namen ... is how you give the name for a booking.'
      ],
      [
        'Hat es Ihnen geschmeckt?',
        'Did you enjoy your meal?',
        ['Ja, es war sehr lecker.', 'Ja, ich war sehr lecker.', 'Ja, es ist mir lecker.'],
        'The food is lecker, so use es.'
      ],
      [
        'Möchten Sie noch etwas trinken?',
        'Would you like anything else to drink?',
        ['Ja, ein Wasser, bitte.', 'Ja, einen Wasser, bitte.', 'Ja, am Fenster, bitte.'],
        'das Wasser, so ein Wasser.'
      ]
    ],
    it: [
      ['die Suppe', 'the soup', 8, 'den Suppe|der Suppe', 'die Suppe'],
      ['den Salat', 'the salad', 8, 'der Salat|dem Salat', 'der Salat'],
      ['das Schnitzel', 'the schnitzel', 12, 'den Schnitzel|dem Schnitzel', 'das Schnitzel'],
      ['den Fisch', 'the fish', 12, 'der Fisch|das Fisch', 'der Fisch'],
      [
        'die Kartoffeln mit Quark',
        'potatoes with quark',
        9,
        'den Kartoffeln mit Quark|der Kartoffeln mit Quark',
        'die Kartoffeln (plural)'
      ],
      ['den Apfelstrudel', 'the apple strudel', 9, 'der Apfelstrudel|das Apfelstrudel', 'der Apfelstrudel']
    ]
  },
  farm: {
    n: 'Bauernhof',
    k: 'Bäuerin Hanna',
    p: {
      h: '#c8502a',
      c: '#3f6fb5',
      d: '#284a7c'
    },
    hat: '#e8c86a',
    wall: '#a8643a',
    fl: '#c9a45c',
    v: 'Ich kaufe ___.',
    ask: 'Willst du helfen oder etwas kaufen?',
    ae: 'Do you want to help or buy something?',
    note: 'Help on the farm to earn coins.',
    talk: [
      [
        'Guten Morgen! Bist du schon lange wach?',
        'Good morning! Have you been up long?',
        ['Ja, seit sechs Uhr.', 'Ja, für sechs Uhr.', 'Ja, nach sechs Uhr.'],
        'seit is for something that began in the past and still goes on.'
      ],
      [
        'Hast du Angst vor Kühen?',
        'Are you afraid of cows?',
        ['Nein, ich mag Kühe.', 'Nein, ich mag Kuh.', 'Nein, ich habe keine Kühe Hunger.'],
        'Speaking of cows in general, use the plural: Kühe.'
      ],
      [
        'Kannst du mir kurz helfen?',
        'Can you help me for a moment?',
        [
          'Ja, gern. Was soll ich machen?',
          'Ja, gern. Was soll ich gemacht?',
          'Ja, gern. Was ich soll machen?'
        ],
        'Question word, verb, subject, then the infinitive at the end.'
      ]
    ],
    it: [
      ['einen Heiltrank', 'a potion', 8, 'ein Heiltrank|eine Heiltrank', 'der Heiltrank', 'pot', 1],
      ['eine Lupe', 'a magnifying glass', 10, 'einen Lupe|ein Lupe', 'die Lupe', 'lup', 1]
    ]
  },
  home: {
    n: 'Mein Haus',
    wall: '#7d92c4',
    fl: '#a8764a'
  },
  cave: {
    n: 'Höhle'
  }
};
