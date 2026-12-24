/* ---------- Equipment and skills ----------
   Bonus keys (0.1 = 10%): atk all attacks, quick / strong / special one attack, armour less damage, strike less damage from strikes,
   time seconds to block, hp max HP, coins, xp, charge right answers fewer before a special, heal HP per right answer,
   counter a block hits back, mercy the first mistake in a battle costs nothing. */
const GEAR_SLOTS = {
  w: ['die Waffe', 'Weapon'],
  r: ['die Rüstung', 'Armour'],
  t: ['der Glücksbringer', 'Charm']
};
/* key: {slot, name: [der/die/das, noun], en, price, need: bosses beaten before the smith sells it, bonus, text, look} */
const GEAR = {
  holz: {
    slot: 'w',
    name: ['das', 'Holzschwert'],
    en: 'wooden sword',
    price: 0,
    bonus: {},
    text: 'Your first sword.',
    look: 'sword',
    colour: '#c98a4a'
  },
  kurz: {
    slot: 'w',
    name: ['das', 'Kurzschwert'],
    en: 'short sword',
    price: 40,
    bonus: { atk: 0.1 },
    text: 'All attacks +10%',
    look: 'sword',
    colour: '#c4ccd8'
  },
  axt: {
    slot: 'w',
    name: ['die', 'Axt'],
    en: 'axe',
    price: 90,
    bonus: { strong: 0.3 },
    text: 'Strong attacks +30%',
    look: 'axe',
    colour: '#c4ccd8'
  },
  bogen: {
    slot: 'w',
    name: ['der', 'Bogen'],
    en: 'bow',
    price: 90,
    bonus: { quick: 0.3 },
    text: 'Quick attacks +30%',
    look: 'bow',
    colour: '#c98a4a'
  },
  stab: {
    slot: 'w',
    name: ['der', 'Zauberstab'],
    en: 'magic wand',
    price: 110,
    bonus: { special: 0.45 },
    text: 'Special attacks +45%',
    look: 'staff',
    colour: '#b48be8'
  },
  drachen: {
    slot: 'w',
    name: ['das', 'Drachenschwert'],
    en: 'dragon sword',
    price: 280,
    need: 3,
    bonus: { atk: 0.25 },
    text: 'All attacks +25%',
    look: 'sword',
    colour: '#ff7a4a'
  },
  licht: {
    slot: 'w',
    name: ['die', 'Lichtklinge'],
    en: 'blade of light',
    price: 550,
    need: 6,
    bonus: { atk: 0.4 },
    text: 'All attacks +40%',
    look: 'sword',
    colour: '#fff3a0'
  },
  hemd: {
    slot: 'r',
    name: ['das', 'Hemd'],
    en: 'shirt',
    price: 0,
    bonus: {},
    text: 'Comfortable, but no protection.',
    look: 'shirt',
    colour: '#7fb0e8'
  },
  leder: {
    slot: 'r',
    name: ['die', 'Lederjacke'],
    en: 'leather jacket',
    price: 50,
    bonus: { armour: 0.1 },
    text: '10% less damage',
    look: 'shirt',
    colour: '#a5662f'
  },
  schild: {
    slot: 'r',
    name: ['der', 'Schild'],
    en: 'shield',
    price: 110,
    bonus: { time: 5, strike: 0.25 },
    text: '5 more seconds to block, strikes do 25% less',
    look: 'shield',
    colour: '#3d8fd6'
  },
  kette: {
    slot: 'r',
    name: ['das', 'Kettenhemd'],
    en: 'chain mail',
    price: 140,
    bonus: { armour: 0.2 },
    text: '20% less damage',
    look: 'mail',
    colour: '#a9b4c4'
  },
  platte: {
    slot: 'r',
    name: ['die', 'Ritterrüstung'],
    en: 'suit of armour',
    price: 320,
    need: 3,
    bonus: { armour: 0.3 },
    text: '30% less damage',
    look: 'mail',
    colour: '#dfe6f0'
  },
  sterne: {
    slot: 'r',
    name: ['der', 'Sternenmantel'],
    en: 'cloak of stars',
    price: 600,
    need: 6,
    bonus: { armour: 0.3, hp: 30 },
    text: '30% less damage, +30 max HP',
    look: 'shirt',
    colour: '#5a4fc0'
  },
  klee: {
    slot: 't',
    name: ['das', 'Kleeblatt'],
    en: 'four-leaf clover',
    price: 70,
    bonus: { coins: 0.25 },
    text: '25% more coins from battles',
    look: 'clover',
    colour: '#4fae4a'
  },
  ring: {
    slot: 't',
    name: ['der', 'Ring'],
    en: 'ring',
    price: 90,
    bonus: { hp: 15 },
    text: '+15 max HP',
    look: 'ring',
    colour: '#ffd03b'
  },
  brille: {
    slot: 't',
    name: ['die', 'Brille'],
    en: 'glasses',
    price: 120,
    bonus: { xp: 0.25 },
    text: '25% more XP',
    look: 'glasses',
    colour: '#443c50'
  },
  feder: {
    slot: 't',
    name: ['die', 'Feder'],
    en: 'feather',
    price: 200,
    need: 2,
    bonus: { charge: 1 },
    text: 'Special is ready after 1 right answer fewer',
    look: 'feather',
    colour: '#8fd0ff'
  },
  amulett: {
    slot: 't',
    name: ['das', 'Amulett'],
    en: 'amulet',
    price: 260,
    need: 4,
    bonus: { heal: 3 },
    text: '3 HP for each right answer in battle',
    look: 'ring',
    colour: '#e0609a'
  }
};
/* Pictures, 10 x 10: b colour, l light, d dark, h handle */
const GEAR_PIXELS = {
  sword: [
    '.......kkk',
    '......kblk',
    '.....kblbk',
    '....kblbk.',
    '.k.kblbk..',
    '.kkblbk...',
    '..kkbk....',
    '.khkkk....',
    'khk..k....',
    'kk........'
  ],
  axe: [
    '...kkk.kk.',
    '..kbbbkhk.',
    '.kblbbhkk.',
    '.kblbhbbk.',
    '.kbbhkbbk.',
    '..khk.kk..',
    '..hk......',
    '.hk.......',
    'khk.......',
    'kk........'
  ],
  bow: [
    '..kkkk....',
    '..kbbbkk..',
    '...kk.bbk.',
    '....l..kbk',
    '.....l..bk',
    '......l.bk',
    '.......lbk',
    '........kk',
    '..........',
    '..........'
  ],
  staff: [
    '......kkk.',
    '.....kblbk',
    '.....kllbk',
    '.....kbbbk',
    '.....hkkk.',
    '....hk....',
    '...hk.....',
    '..hk......',
    '.hk.......',
    'kk........'
  ],
  shirt: [
    '.kk....kk.',
    'kbbkkkkbbk',
    'kbbbllbbbk',
    'kkbbbbbbkk',
    '.kbbbbbbk.',
    '.kblbbbbk.',
    '.kblbbbbk.',
    '.kbbbbbdk.',
    '.kbbbbddk.',
    '.kkkkkkkk.'
  ],
  mail: [
    '.kk....kk.',
    'kblkkkkblk',
    'kblblblblk',
    'kkdbdbdbkk',
    '.klblblbk.',
    '.kbdbdbdk.',
    '.klblblbk.',
    '.kbdbdbdk.',
    '.klblblbk.',
    '.kkkkkkkk.'
  ],
  shield: [
    '.kkkkkkkk.',
    'kllllllllk',
    'klbbllbblk',
    'klbbllbblk',
    'kllllllllk',
    'klbbllbblk',
    '.kbbllbbk.',
    '.kkbllbkk.',
    '..kkllkk..',
    '....kk....'
  ],
  clover: [
    '..kk..kk..',
    '.kbbkkbbk.',
    '.kblbblbk.',
    '..kbbbbk..',
    '.kblbblbk.',
    '.kbbkkbbk.',
    '..kkkdkk..',
    '....kdk...',
    '.....kd...',
    '......k...'
  ],
  ring: [
    '...kkkk...',
    '...kllk...',
    '..kklckk..'.replace('c', 'l'),
    '.kbbkkbbk.',
    'kbk....kbk',
    'kbk....kbk',
    'kbk....kbk',
    'kbbk..kbbk',
    '.kbbbbbbk.',
    '..kkkkkk..'
  ],
  glasses: [
    '..........',
    '..........',
    'kkkk..kkkk',
    'kllkkkkllk',
    'kllkbbkllk',
    'kllk..kllk',
    'kkkk..kkkk',
    '..........',
    '..........',
    '..........'
  ],
  feather: [
    '.......kk.',
    '.....kkbk.',
    '....kblbk.',
    '...kblbk..',
    '..kbblbk..',
    '..kblbk...',
    '.kblbk....',
    '.kbkk.....',
    '.dk.......',
    'd.........'
  ]
};
/* Skills. Every rank costs one point. need: points already spent in the same branch. */
const SKILLS = {
  kraft: {
    name: 'die Kraft',
    en: 'Strength',
    colour: '#e63a5c',
    list: [
      ['k1', 'Starker Arm', 'Du schlägst stärker zu.', 'All attacks +5% per rank', 3, 0, { atk: 0.05 }],
      [
        'k2',
        'Scharfe Zunge',
        'Getippte Wörter treffen härter.',
        'Strong attacks +10% per rank',
        3,
        2,
        { strong: 0.1 }
      ],
      ['k3', 'Redekunst', 'Deine Sätze sind mächtig.', 'Special attacks +50%', 1, 5, { special: 0.5 }]
    ]
  },
  schutz: {
    name: 'der Schutz',
    en: 'Protection',
    colour: '#3d8fd6',
    list: [
      ['s1', 'Dicke Haut', 'Du hältst mehr aus.', '+8 max HP per rank', 3, 0, { hp: 8 }],
      [
        's2',
        'Ruhige Hand',
        'Du hast mehr Zeit zum Blocken.',
        '+2 seconds to block per rank',
        3,
        2,
        { time: 2 }
      ],
      [
        's3',
        'Gegenangriff',
        'Wer blockt, schlägt zurück.',
        'Every block also does the damage of a Quick attack',
        1,
        5,
        { counter: 1 }
      ]
    ]
  },
  wissen: {
    name: 'das Wissen',
    en: 'Knowledge',
    colour: '#3f8f4f',
    list: [
      ['w1', 'Schnelles Lernen', 'Du sammelst schneller Erfahrung.', 'XP +8% per rank', 3, 0, { xp: 0.08 }],
      [
        'w2',
        'Neue Energie',
        'Richtige Antworten geben dir Kraft.',
        '1 HP per right answer and rank',
        3,
        2,
        { heal: 1 }
      ],
      [
        'w3',
        'Fehler erlaubt',
        'Dein erster Fehler im Kampf ist nicht schlimm.',
        'The first mistake in each battle costs no HP and keeps your streak',
        1,
        5,
        { mercy: 1 }
      ]
    ]
  }
};
