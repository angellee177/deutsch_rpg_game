/* ---------- Jungle: data and drawings ---------- */
const JUNGLE = FIRST_CITY + CITIES.length,
  JUNGLE_W = 44,
  JUNGLE_H = 30,
  BEASTS = window.WORLD?.jungle?.animals || {};
LEVEL_OF_AREA.push('Wild');
HERO_LEVEL_FOR_AREA.push(1);
AREAS.push({
  n: 'Der Dschungel',
  id: 'the jungle'
});
Object.assign(ITEMS, {
  beer: [
    'berry',
    2,
    'eine Beere',
    'ein Beere|einen Beere',
    'Beeren',
    'Beere|Beeres',
    'die Beere, die Beeren'
  ],
  bana: [
    'banana',
    3,
    'eine Banane',
    'ein Banane|einen Banane',
    'Bananen',
    'Banane|Bananes',
    'die Banane, die Bananen'
  ],
  mang: [
    'mango',
    5,
    'eine Mango',
    'ein Mango|einen Mango',
    'Mangos',
    'Mango|Mangoen',
    'die Mango, die Mangos'
  ],
  koko: [
    'coconut',
    6,
    'eine Kokosnuss',
    'ein Kokosnuss|einen Kokosnuss',
    'Kokosnüsse',
    'Kokosnuss|Kokosnusse',
    'die Kokosnuss, die Kokosnüsse'
  ],
  fisc: ['fish', 8, 'einen Fisch', 'ein Fisch|eine Fisch', 'Fische', 'Fisch|Fischen', 'der Fisch, die Fische']
});
CHARACTERS.push({
  a: JUNGLE,
  x: 6,
  y: 22,
  n: 'Rangerin Luisa',
  folk: [],
  jr: 1,
  hat: '#c9a45c',
  p: {
    h: '#7a4422',
    c: '#6b7a3a',
    d: '#48532a'
  }
});
/* Must stay above the saving code, which checks treasure positions */
const JUNGLE_LANDMARKS = {
  l: [12, 8, 'vom großen Stein', 'the big stone'],
  u: [24, 4, 'von der alten Statue', 'the old statue'],
  c: [8, 23, 'vom Lagerfeuer', 'the campfire']
};
const BEAST_PIXELS = {
  affe: [
    [
      '...kkkkkk...',
      '..kbbbbbbk..',
      '.kkbssssbkk.',
      'ksbskssksbsk',
      'ksbssssssbsk',
      '.kkbsddsbkk.',
      '...kbbbbk...',
      '..kbbssbbk.k',
      '.kbkbssbkbkb',
      '.kbkbssbkbkb',
      '..kkbbbbkkbk',
      '...kbkkbkkk.',
      '...kkk.kkk..'
    ],
    {
      b: '#8a5a34',
      s: '#f0c99a',
      d: '#5e3a20'
    }
  ],
  papagei: [
    [
      '...kkkk...',
      '..kbbbbk..',
      '.kbbwkbbk.',
      '.kbbwwyyk.',
      '.kbbbbyk..',
      '.kgggbbk..',
      'kguggbbk..',
      'kuuggbbk..',
      'kuugbbk...',
      '.kuukk....',
      '.kuuk.....',
      '..kkk.....'
    ],
    {
      b: '#e63a3a',
      g: '#3fae62',
      u: '#3d8fd6'
    }
  ],
  schildkroete: [
    [
      '....kkkkk.....',
      '...kggdggk....',
      '..kgdgggdgk.kk',
      '.kggggdggggkbk',
      '.kdggggggdkbbk',
      'kbkkkkkkkkbbkk',
      '.kbbbbbbbbbbk.',
      '.kbbk..kbbk...',
      '.kkk...kkk....'
    ],
    {
      g: '#4f8a3a',
      b: '#b5d47a',
      d: '#2f5c28'
    }
  ],
  frosch: [
    [
      '.kk....kk.',
      'kwkk..kkwk',
      'kwkbbbbkwk',
      'kbbbbbbbbk',
      'kbkkkkkkbk',
      'kbbllllbbk',
      '.kbllllbk.',
      'kbkllllkbk',
      'kbbkkkkbbk',
      '.kkk..kkk.'
    ],
    {
      b: '#5fc04a',
      l: '#d4f5b0'
    }
  ],
  schlange: [
    [
      '..kkkk........',
      '.kbbbbk.......',
      '.kbwkbk.......',
      '.kbbbbrr......',
      '..kbdk....kk..',
      '..kbbk...kbbk.',
      '..kdbkkkkbdbk.',
      '...kbbdbbbkbbk',
      '....kkkkkk.kk.'
    ],
    {
      b: '#d9b13f',
      d: '#7a5a1c'
    }
  ],
  jaguar: [
    [
      'kk..kk........',
      'kbkkbk........',
      'kbbbbbkkkkkkk.',
      'kwkbwkbbdbbdbk',
      'kbbbbbbdbbdbbk',
      '.ksskbbbbdbbbk',
      '..kkkbdbbbbdbk',
      '...kbbkkkkbbk.',
      '...kbk...kbk..',
      '...kkk...kkk..'
    ],
    {
      b: '#e8a83a',
      d: '#5a3414',
      s: '#fff0d0'
    }
  ],
  schmetterling: [
    ['kk......kk', 'kbbk..kbbk', 'kbybkkbybk', 'kbbbkkbbbk', '.kbbkkbbk.', '.kbykkybk.', '..kk..kk..'],
    {
      b: '#ef6fb0'
    }
  ],
  faultier: [
    [
      '..kkkkkk..',
      '.kbbbbbbk.',
      'kbssssssbk',
      'kbkdssdkbk',
      'kbssddssbk',
      '.kbssssbk.',
      'kbbbbbbbbk',
      'kbkbbbbkbk',
      'kbkbbbbkbk',
      '.kkbbbbkk.',
      '..kbkkbk..',
      '..kkk.kkk.'
    ],
    {
      b: '#a08a6a',
      s: '#eadcb6',
      d: '#5e4a34'
    }
  ]
};
