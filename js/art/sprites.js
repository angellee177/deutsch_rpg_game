/* ---------- Sprites: pixel strings, monsters are mirrored ---------- */
const PERSON_PIXELS = [
  '....kkkkkk....',
  '...khhhhhhk...',
  '..khhhhhhhhk..',
  '..khhhhhhhhk..',
  '..khsssssshk..',
  '..kssessessk..',
  '..kssessessk..',
  '...kssssssk...',
  '..kkcccccckk..',
  '.kcccccccccck.',
  '.kccccaaccck..',
  '.kskccccccksk.',
  '..kkddddddkk..',
  '...kppkkppk...',
  '...kppkkppk...',
  '...kkk..kkk...'
];
PERSON_PIXELS[10] = '.kscccaacccsk.';
const MONSTER_PIXELS = {
  slime: [
    '........',
    '........',
    '.....kkk',
    '...kkbbb',
    '..kbllbb',
    '.kbllbbb',
    '.kblbbbb',
    'kbbbbbbb',
    'kbbwwbbb',
    'kbbwkbbb',
    'kbbwkbbb',
    'kbbbbbbk',
    'kbbbbbbr',
    'kdbbbbbb',
    '.kdddddd',
    '..kkkkkk'
  ],
  shroom: [
    '.....kkk',
    '...kkbbb',
    '..kbbbww',
    '.kbwwbww',
    'kbbwwbbb',
    'kbbbbbbb',
    'kdbbbwwb',
    '.kkkkkkk',
    '...kssss',
    '...kskss',
    '...kskss',
    '...krsss',
    '...kssks',
    '..kksssk',
    '..kpkkpp',
    '...kkkkk'
  ],
  bat: [
    '........',
    'kk......',
    'kbkk..kk',
    'kbbbk.kb',
    'kbbbbkkb',
    'kbbbbbbb',
    'kdbbbbbb',
    'kdbbbwwb',
    'kddbbwkb',
    'kdkkbbbb',
    'kk..kbbk',
    '....kbwb',
    '.....kbb',
    '.....kdd',
    '......kk',
    '........'
  ],
  ghost: [
    '.....kkk',
    '...kkbbb',
    '..kbbbbb',
    '..kbbbbb',
    '.kbbkkbb',
    '.kbbkkbb',
    '.kbbkkbb',
    '.kbbbbbb',
    '.kbrrbkk',
    '.kbbbbkk',
    '.kbbbbbb',
    '.kbbbbbb',
    '.kdbbdbb',
    '.kdkbdkd',
    '..k.kk.k',
    '........'
  ],
  king: [
    '.......k...k',
    '......kyk.ky',
    '......kyykyy',
    '......kyyyry',
    '......kyyyyy',
    '....kkkkkkkk',
    '...kbbbbbbbb',
    '..kbllbbbbbb',
    '.kbllbbbbbbb',
    '.kblbbbbbbbb',
    'kbbbbwwwbbbb',
    'kbbbbwkkbbbb',
    'kbbbbwkkbbbb',
    'kbbbbbbbbbbb',
    'kbbbbbbkkkkk',
    'kbbbbbbbkwrr',
    'kdbbbbbbbkkk',
    'kddbbbbbbbbb',
    '.kdddddddddd',
    '..kkkkkkkkkk'
  ],
  owl: [
    '.kk.........',
    '.kbkk....yky',
    '.kbbbkkkkyyy',
    '.kbbbbbbkkkk',
    '.kbwwwwbbbbb',
    '.kwwyyyywbbb',
    '.kwyykkywwbb',
    '.kwyykkywwyy',
    '.kwwyyywwbyy',
    '.kbwwwwbbbky',
    'kkbbbbbbbbbk',
    'kdkbbllbbllb',
    'kddkblllblll',
    'kddkbbllbbll',
    'kddkblllblll',
    'kdddkbllbbll',
    '.kddkbbbbbbb',
    '..kkkkbbbbbb',
    '.....kykykkk',
    '.....kkkkk..'
  ],
  dragon: [
    '...kk.........',
    '...kwk........',
    '....kwwk..kkkk',
    '.....kwwkkbbbb',
    '......kkbbbbbb',
    'k......kbbbbbb',
    'kk.....kbyykbb',
    'krk....kbykkbb',
    'krrk...kbbbbbb',
    'krrrk..kbbbbbb',
    'krrrrk.kdbbbkb',
    'krrrrrkkkdbbbb',
    'krdrrrkbkwkwkw',
    'krrdrrkbbkkkkk',
    'kk.krdkbbbllll',
    'k...kkkbbbllll',
    '....kbbkbbllll',
    '....kwbkbbllll',
    '....kkkkbbllll',
    '......kbbbblll',
    '.....kbbbkkkkk',
    '.....kwbwk....',
    '.....kkkkk....'
  ]
};
Object.assign(MONSTER_PIXELS, {
  crab: [
    '........',
    '.kk..kk.',
    'kbbkkbk.',
    'kbbbkbk.',
    'kbbbbbk.',
    '.kbbbk.k',
    '..kbkkkw',
    '..kbkkkk',
    '..kkbbbb',
    '..kbllbb',
    '.kbbbbbb',
    '.kbbbbkk',
    '.kdbbbbb',
    'kdkddddd',
    'kk.kkkkk',
    '..kk.kk.'
  ],
  book: [
    '..kkkkkk',
    '.kbbbbbb',
    'kbbbbbbb',
    'kbyyybbb',
    'kbbwwkbb',
    'kbbwkkbb',
    'kbbbbbbb',
    'kkkkkkkk',
    'kwkwkwkw',
    'krrrrrrr',
    'krrrrrrr',
    'kwkwkwkw',
    'kkkkkkkk',
    'klllllll',
    'kdbbbbbb',
    '.kkkkkkk'
  ],
  tome: [
    '............',
    '...kk..kk..k',
    '..kyykkyykky',
    '..kkkkkkkkkk',
    '.kbbbbbbbbbb',
    'kbyybbbbbbbb',
    'kbybbbbbbbbb',
    'kbbkkkkbbbbb',
    'kbbwwwkkbbbb',
    'kbbwrrwkbbbb',
    'kbbbwwwbbbbb',
    'kbbbbbbbbbyy',
    'kkkkkkkkkkkk',
    'kwwkwwkwwkww',
    'kkrrrrrrrrrr',
    'krrrrrrraaaa',
    'kwwkwwkwwkww',
    'kkkkkkkkkkkk',
    'klllllllllll',
    'kddbbbbbbbbb',
    '.kkkkkkkkkkk'
  ],
  kraken: [
    '......kkkkkk',
    '....kkbbbbbb',
    '...kbbllbbbb',
    '..kbbllbbbbb',
    '..kbblbbbbbb',
    '..kbbbbbbbbb',
    '..kbbbbbbbbb',
    '..kbkwwwkbbb',
    '..kbwwkkwbbb',
    '..kbwwkkwbbb',
    '..kbbwwwbbbb',
    '...kbbbbbbkk',
    'kk.kbbbbbkww',
    'kbkkbbbbbbkk',
    'kbbbbbbbbbbb',
    '.kkbbdbbbdbb',
    '..kbdkbbdkbb',
    '.kbbkkbdkkbd',
    'kbbk.kbbk.kb',
    'kkk..kkkk.kk'
  ],
  yeti: [
    '....kk......',
    '...kwkkkkkkk',
    '...kwkbbbbbb',
    '....kbbbbbbb',
    '...kbbssssss',
    '...kbbkkssss',
    '...kbsswkkss',
    '...kbbssssss',
    '..kkbbsskkkk',
    '.kbbbbbskwkw',
    'kbbbbbbbkkkk',
    'kbbdbbbbbbbb',
    'kbbdbbllllll',
    'kbbdkbllllll',
    'kbbkkbllllll',
    'kbbkkbbbllll',
    'kwkkbbbbbbbb',
    '.kk.kbbbbkkk',
    '....kbbbk...',
    '...kwbwbk...',
    '...kkkkkk...'
  ],
  golem: [
    '......kkkkkk',
    '.....kbbbbbb',
    '.....kblbbbb',
    '.....kyykbbb',
    '.....kyykbbb',
    '.....kbbbbbb',
    '.....kbkykyk',
    '.kkkkkkkkkkk',
    'kbbbkbbblbbb',
    'kblbkbblbbyy',
    'kbbbkbbbbyyy',
    'kdddkbbbbbyy',
    '.kkkkdbbbbbb',
    '.kbbkkdddddd',
    'kbbbk.kkkkkk',
    'kbdbk.kbbbkk',
    'kdddk.kbbbk.',
    '.kkk..kbdbk.',
    '.....kbbbbk.',
    '.....kddddk.',
    '.....kkkkkk.'
  ]
});
const PALETTE = {
  k: '#241030',
  w: '#fff',
  y: '#ffd03b',
  r: '#e63a5c',
  e: '#241030',
  s: '#f7cfa8',
  a: '#ffd03b',
  p: '#5a3d6b'
};
const MONSTER_LOOKS = {
  slime: ['slime', '#58c26a', '#2f8a4a', '#b8f0b0'],
  slime2: ['slime', '#9b6be0', '#6840a8', '#d9c2ff'],
  shroom: ['shroom', '#e3514d', '#a32f3a'],
  shroom2: ['shroom', '#d98b2b', '#9a5a14'],
  bat: ['bat', '#7a5fb8', '#4d3a80'],
  ghost: ['ghost', '#eef3ff', '#a9b8dd'],
  king: ['king', '#3fae62', '#23743f', '#a6eba4'],
  owl: ['owl', '#8f5a34', '#5e371d', '#e8c18f'],
  dragon: ['dragon', '#6a3fa0', '#432470', '#f2c979'],
  crab: ['crab', '#ef6a3a', '#b5402a', '#ffc09a'],
  lavacrab: ['crab', '#6b4a58', '#3d2833', '#ff9a3a'],
  jelly: ['ghost', '#ff9ac6', '#d8609a'],
  soot: ['ghost', '#6f6880', '#4a4458'],
  puddle: ['slime', '#7f9bb8', '#56718e', '#d5e6f5'],
  snow: ['ghost', '#d4f1ff', '#8cc4e0'],
  icebat: ['bat', '#58b4dc', '#2f7ea6'],
  book: ['book', '#a8483a', '#6e2a22', '#f4e6c8'],
  book2: ['book', '#3f4fb0', '#28337a', '#f4e6c8'],
  ink: ['slime', '#3c3f7c', '#25264f', '#9aa0e6'],
  fire: ['ghost', '#ffa53a', '#e2542a'],
  bug: ['crab', '#4f6b8f', '#33475f', '#9fc0e0'],
  loop: ['ghost', '#8fe0c8', '#4fa08a'],
  shade: ['ghost', '#8a78b8', '#5a4a86'],
  kraken: ['kraken', '#d8567a', '#9a3355', '#ffb3c4'],
  clock: ['golem', '#c99a3c', '#8a6420', '#ffe9a8'],
  yeti: ['yeti', '#eaf4ff', '#a9c4dd', '#c9e0f2'],
  tome: ['tome', '#7a2f6a', '#4d1a44', '#f4e6c8'],
  golem: ['golem', '#5a4650', '#382a32', '#8d7580'],
  emperor: ['dragon', '#f0b93a', '#b57a1c', '#fff3cf']
};
const makeSprite = (rows, pal) => {
  const c = document.createElement('canvas');
  c.width = rows[0].length;
  c.height = rows.length;
  const g = c.getContext('2d');
  rows.forEach((r, y) =>
    [...r].forEach((ch, x) => {
      const q = pal[ch];
      if (q) {
        g.fillStyle = q;
        g.fillRect(x, y, 1, 1);
      }
    })
  );
  return c;
};
const MONSTER_SPRITES = {};
for (const n in MONSTER_LOOKS) {
  const [b, c, d, l] = MONSTER_LOOKS[n],
    w = MONSTER_PIXELS[b][0].length;
  MONSTER_SPRITES[n] = makeSprite(
    MONSTER_PIXELS[b].map(r => (r = r.padEnd(w, '.').slice(0, w)) + [...r].reverse().join('')),
    {
      ...PALETTE,
      b: c,
      d,
      l
    }
  );
}
const person = (p, hat, sty) => {
  const o = {},
    pal = {
      ...PALETTE,
      ...p
    };
  for (const d of ['down', 'up', 'left', 'right'])
    o[d] = [0, 1, 2].map(f => {
      const r = [...PERSON_PIXELS];
      if (d == 'up') for (let i = 4; i < 8; i++) r[i] = r[i].replace(/[se]/g, 'h');
      if (d == 'right') {
        r[4] = '..khhhssssk...';
        r[5] = '..khhsssesk...';
        r[6] = '..khhsssesk...';
      }
      if (d == 'left') {
        r[4] = '...ksssshhhk..';
        r[5] = '...ksessshhk..';
        r[6] = '...ksessshhk..';
      }
      if (f == 1) {
        r[14] = '...kppkkkk....';
        r[15] = '...kkk........';
      }
      if (f == 2) {
        r[14] = '....kkkkppk...';
        r[15] = '........kkk...';
      }
      const c = makeSprite(r, pal);
      if (sty == 'long' || sty == 'curly') {
        const g = c.getContext('2d'),
          R4 = (k, ...a) => {
            g.fillStyle = k;
            g.fillRect(...a);
          };
        if (sty == 'curly') {
          R4(pal.k, 0, 3, 14, 4);
          R4(pal.k, 2, 0, 10, 1);
          R4(pal.h, 1, 3, 2, 4);
          R4(pal.h, 11, 3, 2, 4);
          R4(pal.h, 3, 0, 2, 2);
          R4(pal.h, 7, 0, 2, 2);
          R4(pal.h, 3, 3, 8, 1);
          if (d == 'down')
            (R4(pal.s, 4, 4, 6, 3),
              R4(pal.k, 5, 5, 1, 2),
              R4(pal.k, 8, 5, 1, 2),
              R4(pal.h, 3, 4, 1, 3),
              R4(pal.h, 10, 4, 1, 3));
          else if (d == 'up') R4(pal.h, 3, 4, 8, 3);
          else if (d == 'right') (R4(pal.h, 3, 4, 4, 3), R4(pal.s, 7, 4, 3, 3), R4(pal.k, 8, 5, 1, 2));
          else (R4(pal.h, 7, 4, 4, 3), R4(pal.s, 4, 4, 3, 3), R4(pal.k, 5, 5, 1, 2));
        } else if (d == 'up') {
          R4(pal.k, 2, 7, 10, 5);
          R4(pal.h, 3, 7, 8, 4);
        } else if (d == 'down') {
          R4(pal.k, 1, 6, 2, 6);
          R4(pal.k, 11, 6, 2, 6);
          R4(pal.h, 2, 6, 1, 5);
          R4(pal.h, 11, 6, 1, 5);
        } else {
          const x = d == 'right' ? 2 : 8;
          R4(pal.k, x, 7, 4, 5);
          R4(pal.h, x + (d == 'right' ? 1 : 0), 7, 3, 4);
        }
      }
      if (hat) {
        const g = c.getContext('2d');
        g.fillStyle = PALETTE.k;
        g.fillRect(3, 0, 8, 1);
        g.fillRect(1, 3, 12, 2);
        g.fillStyle = hat;
        g.fillRect(4, 1, 6, 2);
        g.fillRect(2, 3, 10, 1);
      }
      return c;
    });
  return o;
};
let heroSprites = person({
  h: '#c8502a',
  c: '#2f6fd0',
  d: '#214e96'
});
const COW_SPRITE = makeSprite(
  [
    '..kk......kk....',
    '.kwwkkkkkkwwk...',
    '..kkwwkkwwkk....',
    '...kwkwwkwk.....',
    '...kwwwwwwkkkkk.',
    '...krrrrrrwwkkwk',
    '...krkrrkrwkkkwk',
    '....kkkkkkwwkkwk',
    '.....kwwwwwwwwwk',
    '.....kwwkkkwwwwk',
    '.....kwkrrrkwwk.',
    '.....kwk...kwk..',
    '.....kkk...kkk..'
  ],
  {
    ...PALETTE,
    r: '#f0a0b0'
  }
);
const FARM_SPRITES = {
  c: COW_SPRITE,
  s: makeSprite(
    [
      '...kkkkkkkk...',
      '..kwwwwwwwwk..',
      'kkkwwwwwwwwwk.',
      'kppkwwwwwwwwk.',
      'kpwkwwwwwwwwk.',
      'kpppkwwwwwwwk.',
      '.kkkwwwwwwwwk.',
      '..kwwwwwwwwk..',
      '...kkkkkkkk...',
      '...kpk..kpk...',
      '...kkk..kkk...'
    ],
    {
      ...PALETTE,
      p: '#5a4650'
    }
  ),
  h: makeSprite(
    [
      '..rr......',
      '.kkkk.....',
      'kwwwwk..kk',
      'okkwwk.kwk',
      'okwwwwkwwk',
      '.krwwwwwwk',
      '.kwwwwwwk.',
      '..kkwwkk..',
      '...o..o...',
      '..oo.oo...'
    ],
    {
      ...PALETTE,
      o: '#ef8a3a'
    }
  )
};
const BEAST_SPRITES = {};
for (const k in BEAST_PIXELS)
  BEAST_SPRITES[k] = makeSprite(BEAST_PIXELS[k][0], {
    ...PALETTE,
    ...BEAST_PIXELS[k][1]
  });
CHARACTERS.forEach(
  n =>
    (n.s = n.cow
      ? {
          down: [COW_SPRITE]
        }
      : person(n.p, n.hat))
);
const PIEP_SPRITE = makeSprite(
  [
    '..kkkk...',
    '.kyyyyk..',
    '.kyyeykk.',
    '.kyyyyook',
    'kkyyyykk.',
    'kdyyyyk..',
    '.kddyk...',
    '..kkk....',
    '..o.o....'
  ],
  { ...PALETTE, d: '#d99a1c', o: '#ef7a2a' }
);
/* Pictures for the story: people look at the hero, the voice from the clouds is only a shadow */
const CAST_SPRITES = {};
for (const k in CAST) {
  const { n, monster, shadow, look } = CAST[k];
  let c = monster
    ? MONSTER_SPRITES[monster]
    : (look ? person(look) : CHARACTERS.find(o => o.n == n)?.s)?.left[0];
  if (shadow) {
    const o = document.createElement('canvas');
    o.width = c.width;
    o.height = c.height;
    const g = o.getContext('2d');
    g.drawImage(c, 0, 0);
    g.globalCompositeOperation = 'source-in';
    g.fillStyle = '#1c0c2b';
    g.fillRect(0, 0, o.width, o.height);
    c = o;
  }
  if (c) CAST_SPRITES[k] = c;
}
