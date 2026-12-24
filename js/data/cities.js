/* ---------- Cities: content comes from world_data.js ---------- */
const BIG_W = 44,
  BIG_H = 26;
const CITIES = window.WORLD?.cities || [],
  FIRST_CITY = 11,
  PLACE = window.WORLD?.journey.map(p => p.id) || [];
/* Where people stand: the first three around the landmark, the others in the new districts */
const CITY_SPOTS = [
  [8, 8],
  [13, 9],
  [18, 6],
  [27, 9],
  [36, 7],
  [13, 21],
  [35, 21],
  [21, 20]
];
/* Turns [name, hair, clothes, hat, dialogues] into a person who walks around and chats */
const folkFrom = ([n, h, c, hat, folk]) => ({
  n,
  hat,
  folk,
  walks: 1,
  p: {
    h,
    c,
    d:
      '#' +
      [1, 3, 5]
        .map(j =>
          Math.round(parseInt(c.slice(j, j + 2), 16) * 0.68)
            .toString(16)
            .padStart(2, '0')
        )
        .join('')
  }
});
CITIES.forEach((c, i) => {
  LEVEL_OF_AREA.push('City');
  HERO_LEVEL_FOR_AREA.push(1);
  AREAS.push({
    n: c.n,
    id: c.n
  });
  c.people.forEach((p, k) =>
    CHARACTERS.push({
      ...folkFrom(p),
      a: FIRST_CITY + i,
      x: CITY_SPOTS[k][0],
      y: CITY_SPOTS[k][1],
      city: c.id,
      k
    })
  );
});
const WATER = {
  hamburg: [
    ['~', 7, 11, 15, 3],
    ['V', 9, 11, 4, 2],
    ['V', 16, 11, 4, 2]
  ],
  koeln: [['~', 7, 11, 15, 3]],
  zuerich: [['~', 7, 12, 15, 2]],
  berlin: [
    ['T', 9, 12],
    ['T', 12, 12],
    ['T', 15, 12],
    ['T', 18, 12]
  ],
  muenchen: [
    ['T', 9, 11],
    ['T', 14, 12],
    ['T', 19, 11],
    ['T', 17, 13]
  ],
  wien: [
    ['T', 9, 12],
    ['T', 11, 11],
    ['T', 16, 12],
    ['T', 20, 11]
  ]
};
/* The districts east and south of the old centre. Tiles: = street, H house, g grass, e fountain, x bench, j lamp, r car, M stall */
const DISTRICTS = [
  ['=', 24, 1, 1, 24],
  ['=', 1, 17, 38, 1],
  ['H', 27, 2, 4, 3],
  ['H', 32, 2, 4, 3],
  ['H', 27, 11, 4, 3],
  ['H', 33, 11, 4, 3],
  ['H', 2, 13, 4, 3],
  ['T', 22, 11],
  ['T', 38, 9],
  ['T', 32, 14],
  ['j', 26, 6],
  ['j', 37, 6],
  ['j', 23, 16],
  ['j', 26, 18],
  ['j', 13, 16],
  ['r', 29, 8, 2, 1],
  ['r', 34, 16, 2, 1],
  ['r', 16, 16, 2, 1]
];
/* The park and the market square swap places from city to city */
const PARK = x => [
  ['g', x, 19, 13, 6],
  ['e', x + 6, 21, 2, 2],
  ['x', x + 3, 20],
  ['x', x + 10, 20],
  ['x', x + 3, 23],
  ['x', x + 10, 23],
  ['T', x, 19],
  ['T', x + 12, 19],
  ['T', x, 24],
  ['T', x + 12, 24],
  ['T', x + 5, 24],
  ['T', x + 1, 22]
];
const SQUARE = x => [
  ['M', x + 1, 20, 2, 1],
  ['M', x + 5, 20, 2, 1],
  ['M', x + 9, 23, 2, 1],
  ['W', x + 2, 23],
  ['j', x + 4, 23],
  ['x', x + 6, 23],
  ['j', x + 12, 20]
];
const districts = i => ({
  f: [...DISTRICTS, ...(i % 2 ? [...PARK(26), ...SQUARE(5)] : [...PARK(5), ...SQUARE(26)])],
  lb:
    i % 2
      ? [
          [32.5, 18.7, 'Stadtpark'],
          [11, 18.7, 'Marktplatz']
        ]
      : [
          [11.5, 18.7, 'Stadtpark'],
          [32, 18.7, 'Marktplatz']
        ]
});
const cityMap = (c, i) => ({
  w: BIG_W,
  h: BIG_H,
  f: [
    ['H', 2, 2, 4, 3],
    ['H', 2, 9, 4, 3],
    ['L', 9, 1, 6, 5],
    ['W', 20, 9],
    ['T', 7, 2],
    ['T', 16, 2],
    ['T', 20, 3],
    ['T', 1, 1],
    ...(WATER[c.id] || []),
    ['H', 38, 2, 4, 3],
    ['H', 38, 11, 4, 3],
    ['=', 39, 17, 4, 1],
    ...districts(i).f
  ],
  m: [],
  c: [],
  city: c.id,
  sh: [['bahn', 2, 2, '#5b6b8c'], ['kiosk', 2, 9, '#e0609a'], ...houseDoors(c.id)],
  lb: [[12, 6.95, c.lm], ...districts(i).lb]
});
/* Landmarks, 96 x 80 pixels. F(colour,x,y,w,h) */
const LANDMARK = {
  hamburg: F => {
    F('#8a4a35', 0, 46, 96, 34);
    for (let j = 50; j < 78; j += 6) for (let i = 4; i < 92; i += 8) F('#5e2f22', i, j, 3, 3);
    F('#fff', 0, 43, 96, 3);
    for (let i = 0; i < 96; i++) {
      const h = 24 + Math.round(9 * Math.sin(i / 11) + 5 * Math.sin(i / 5 + 1) + (96 - i) * 0.06);
      F(i % 8 < 1 ? '#7fa9c4' : i % 8 < 4 ? '#cfeaf7' : '#b4d8ec', i, 43 - h, 1, h);
      F('#fff', i, 42 - h, 1, 2);
    }
  },
  koeln: F => {
    F('#5a5568', 18, 44, 60, 36);
    F('#6e687e', 18, 44, 60, 3);
    for (const x of [20, 56]) {
      F('#4a4558', x, 30, 20, 50);
      for (let i = 0; i < 30; i++) {
        const w = Math.max(1, Math.round(20 * (1 - i / 30)));
        F(i % 5 ? '#5f5970' : '#7b758c', x + 10 - w / 2, 29 - i, w, 1);
      }
      F('#8a849a', x + 2, 34, 2, 44);
      F('#8a849a', x + 16, 34, 2, 44);
      F('#2c2438', x + 7, 44, 6, 14);
    }
    F('#2c2438', 41, 60, 14, 20);
    F('#8a849a', 44, 50, 8, 7);
    F('#3d8fd6', 46, 51, 4, 5);
    for (let i = 0; i < 12; i++) F('#4a4558', 48 - i, 32 + i, i * 2, 1);
  },
  berlin: F => {
    F('#cdb98f', 2, 28, 92, 12);
    F('#e6d5ad', 2, 28, 92, 3);
    F('#b39d72', 2, 37, 92, 3);
    F('#cdb98f', 26, 18, 44, 10);
    F('#e6d5ad', 26, 18, 44, 2);
    for (let i = 0; i < 6; i++) {
      const x = (4 + i * 16.4) | 0;
      F('#dcc99c', x, 40, 9, 36);
      F('#b39d72', x + 6, 40, 3, 36);
      F('#e6d5ad', x - 1, 40, 11, 2);
      F('#b39d72', x - 1, 74, 11, 3);
    }
    F('#a8946b', 0, 77, 96, 3);
    F('#3f8f74', 34, 10, 28, 8);
    for (let i = 0; i < 4; i++) {
      F('#4fa888', 35 + i * 7, 5, 4, 8);
      F('#2f7560', 35 + i * 7, 12, 1, 6);
    }
    F('#4fa888', 46, 0, 4, 9);
    F('#2f7560', 43, 2, 10, 2);
  },
  muenchen: F => {
    F('#a5503c', 20, 42, 56, 38);
    for (let i = 0; i < 18; i++)
      F(i % 4 ? '#8f3a2c' : '#a84a38', 20 + i * 1.2, 42 - i * 0.9, 56 - i * 2.4, 1);
    for (const x of [14, 64]) {
      F('#b85c45', x, 22, 18, 58);
      F('#8f4432', x + 13, 22, 5, 58);
      F('#f4eee6', x, 22, 18, 2);
      F('#f4eee6', x, 38, 18, 1);
      F('#2c1338', x + 6, 28, 5, 8);
      F('#2c1338', x + 6, 46, 4, 9);
      for (let i = 0; i < 16; i++) {
        const w = Math.round(18 * Math.sqrt(1 - Math.pow(i / 16, 2)));
        F(i % 5 ? '#4fa888' : '#6fc0a4', x + 9 - w / 2, 21 - i, w, 1);
      }
      F('#e0a92e', x + 8, 1, 2, 5);
    }
    F('#2c1338', 42, 60, 12, 20);
    F('#f4eee6', 44, 48, 8, 8);
  },
  wien: (F, disc) => {
    F('#7a6a8a', 40, 40, 3, 40);
    F('#7a6a8a', 53, 40, 3, 40);
    F('#5b4d6b', 30, 76, 36, 4);
    for (let a = 0; a < 360; a += 3) {
      const r = (a * Math.PI) / 180;
      F('#5b4d6b', 48 + 34 * Math.cos(r) - 1, 38 + 34 * Math.sin(r) - 1, 2, 2);
      F('#8d7f9c', 48 + 29 * Math.cos(r), 38 + 29 * Math.sin(r), 1, 1);
    }
    for (let a = 0; a < 360; a += 24) {
      const r = (a * Math.PI) / 180;
      for (let i = 4; i < 34; i += 2) F('#8d7f9c', 48 + i * Math.cos(r), 38 + i * Math.sin(r), 1, 1);
      F('#c23b4e', 48 + 36 * Math.cos(r) - 4, 38 + 36 * Math.sin(r) - 2, 8, 6);
      F('#fff', 48 + 36 * Math.cos(r) - 3, 38 + 36 * Math.sin(r) - 1, 6, 2);
    }
    disc(48, 38, 4, '#2c1338');
  },
  zuerich: F => {
    F('#cfc4ae', 22, 44, 52, 36);
    F('#8f8574', 20, 40, 56, 5);
    for (const x of [18, 60]) {
      F('#ddd3bf', x, 20, 18, 60);
      F('#b3a88f', x + 13, 20, 5, 60);
      F('#8f8574', x, 34, 18, 1);
      F('#8f8574', x, 50, 18, 1);
      F('#2c1338', x + 4, 38, 3, 8);
      F('#2c1338', x + 10, 38, 3, 8);
      F('#efe8d8', x + 1, 12, 16, 8);
      F('#2c1338', x + 4, 14, 3, 5);
      F('#2c1338', x + 10, 14, 3, 5);
      for (let i = 0; i < 10; i++) F('#6f8f86', x + 9 - (9 - i), 12 - i, (9 - i) * 2, 1);
      F('#e0a92e', x + 8, 0, 2, 4);
    }
    F('#2c1338', 42, 62, 12, 18);
    F('#8f8574', 44, 50, 8, 8);
  }
};
SHOPS.bahn = {
  n: 'Bahnhof'
};
SHOPS.kiosk = {
  n: 'Kiosk'
};
const kiosk = c => ({
  n: 'Kiosk',
  k: 'Kioskbesitzer Ali',
  p: {
    h: '#2b2330',
    c: '#e0609a',
    d: '#a03f6c'
  },
  wall: '#f0c26a',
  fl: '#8a5a4a',
  v: 'Ich nehme ___, bitte.',
  ask: 'Was darf es sein?',
  ae: 'What can I get you?',
  note: `Specialities from ${c.n}.`,
  talk: [
    [
      'Sonst noch etwas?',
      'Anything else?',
      ['Nein danke, das ist alles.', 'Nein danke, das ist alle.', 'Nein danke, ich bin alles.'],
      'das ist alles means that is everything.'
    ],
    [
      'Haben Sie es klein?',
      'Do you have the right change?',
      ['Nein, leider nur einen Schein.', 'Nein, leider nur ein Schein.', 'Nein, ich bin leider groß.'],
      'der Schein is a banknote. As the object it is einen Schein.'
    ],
    [
      'Sind Sie zu Besuch hier?',
      'Are you visiting?',
      [
        `Ja, ich bleibe zwei Tage in ${c.n}.`,
        `Ja, ich bleibe zwei Tage nach ${c.n}.`,
        `Ja, ich bleibe zwei Tag in ${c.n}.`
      ],
      'Staying somewhere: in. Going somewhere: nach.'
    ]
  ],
  it: c.food.map(f => [
    f[0],
    f[1],
    f[2],
    f[3],
    f[4],
    'fx',
    {
      hp: f[5],
      b: f[6]
    },
    f[7]
  ])
});
