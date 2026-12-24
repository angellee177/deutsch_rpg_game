/* ---------- Backgrounds ---------- */
const AREA_COLOURS = [
  {
    g: '#7cc957',
    g2: '#6ab648',
    p: '#e8c98a',
    p2: '#d1ac68',
    tr: ['#1f6b3a', '#2f8f48', '#58b558']
  },
  {
    g: '#4c9a5a',
    g2: '#3f874d',
    p: '#b99a6a',
    p2: '#9b7d50',
    tr: ['#14463a', '#1f6650', '#35876a']
  },
  {
    g: '#8d86a3',
    g2: '#7f7896',
    p: '#b3324f',
    p2: '#d8a83a',
    tr: ['#14463a', '#1f6650', '#35876a'],
    l: '#9c95b2',
    s: ['#4a4260', '#6a6184', '#352e48']
  },
  {
    g: '#f0d592',
    g2: '#dcbb70',
    p: '#c79a62',
    p2: '#a87a45',
    tr: ['#1b6b52', '#2c9270', '#5dbd8f'],
    nf: 1
  },
  {
    g: '#b9b2c4',
    g2: '#a59db3',
    p: '#8d849f',
    p2: '#776e8a',
    tr: ['#1f6b3a', '#2f8f48', '#58b558'],
    l: '#c9c3d3'
  },
  {
    g: '#eef5fb',
    g2: '#c9dcea',
    p: '#c3b7b0',
    p2: '#a3958e',
    tr: ['#2d5f73', '#7fb3c8', '#f4fbff'],
    wa: ['#a8dcf0', '#e8f9ff'],
    e: '#ffffff',
    nf: 1
  },
  {
    g: '#c08a56',
    g2: '#a87343',
    p: '#2f6b5e',
    p2: '#d8a83a',
    tr: ['#14463a', '#1f6650', '#35876a'],
    l: '#cf9b67',
    s: ['#6e4128', '#8f5a3a', '#4e2c1a']
  },
  {
    g: '#6a5560',
    g2: '#584551',
    p: '#9a7f7c',
    p2: '#806663',
    tr: ['#3a2430', '#5b3440', '#8a4a48'],
    wa: ['#e8501f', '#ffc23a'],
    e: '#38262e',
    nf: 1
  },
  {
    g: '#e9e3fb',
    g2: '#cfc4ee',
    p: '#e0a92e',
    p2: '#fff0b8',
    tr: ['#7a68b8', '#9a88d4', '#c0b2ec'],
    l: '#f7f3ff',
    s: ['#7e6cc0', '#a796e0', '#5c4b9a'],
    wa: ['#8fc7f5', '#ffffff'],
    e: '#ffffff'
  },
  {
    g: '#d8c3a5',
    g2: '#c4ad8c',
    p: '#b3937a',
    p2: '#9c7d65',
    tr: ['#1f6b3a', '#2f8f48', '#58b558'],
    l: '#e6d5bb'
  },
  {
    g: '#5d566c',
    g2: '#4d475b',
    p: '#5d566c',
    p2: '#4d475b',
    tr: ['#2e2a3a', '#454057', '#5d566c'],
    l: '#746c86',
    s: ['#332d42', '#4b4460', '#201b2b']
  },
  ...CITIES.map((_, i) => ({
    g: ['#c9d3dc', '#dcc7bd', '#d3cdb8', '#dfd2b4', '#dccbd6', '#cfd8cf'][i % 6],
    g2: ['#b3bfca', '#c9b1a6', '#beb79f', '#cbbc9a', '#c8b4c1', '#b9c4b9'][i % 6],
    p: ['#9aa8b5', '#b89a8c', '#a89f86', '#b8a57e', '#b29aac', '#9fae9f'][i % 6],
    p2: ['#8593a1', '#a38577', '#938a72', '#a3906a', '#9d8597', '#8a998a'][i % 6],
    tr: ['#1f6b3a', '#2f8f48', '#58b558'],
    l: '#f1ece4'
  })),
  {
    g: '#5fb04e',
    g2: '#4c9a40',
    p: '#c9a45c',
    p2: '#a8854a',
    tr: ['#15522f', '#1f7a40', '#46a552'],
    s: ['#8d86a3', '#b5aec6', '#5d5570']
  },
  {
    g: '#c9d2d8',
    g2: '#b4bfc7',
    p: '#c9d2d8',
    p2: '#b4bfc7',
    tr: ['#1f6b3a', '#2f8f48', '#58b558'],
    l: '#e2e8ec',
    s: ['#5b6b8c', '#7d8db0', '#43506b']
  }
];
const fillDisc = (g, x, y, r, c) => {
  g.fillStyle = c;
  for (let j = -r; j <= r; j++) {
    const w = Math.round(Math.sqrt(r * r - j * j));
    g.fillRect(x - w, y + j, w * 2, 1);
  }
};
const darker = c =>
  '#' +
  [1, 3, 5]
    .map(i =>
      Math.round(parseInt(c.slice(i, i + 2), 16) * 0.68)
        .toString(16)
        .padStart(2, '0')
    )
    .join('');
const SHOP_ICONS = {
  schmied: [
    '............',
    '.kkkkkkkk...',
    '.kbbbbbbkkk.',
    '.kkkkkkkk...',
    '...kbbk.....',
    '...kbbk.....',
    '..kbbbbk....',
    '..kkkkkk....'
  ],
  baecker: [
    '............',
    '..kkkkkk....',
    '.kooooook...',
    'kooyooyook..',
    'kyooyooyok..',
    'kooooooook..',
    '.kkkkkkkk...',
    '............'
  ],
  arzt: [
    '............',
    '....rrr.....',
    '....rrr.....',
    '..rrrrrrr...',
    '..rrrrrrr...',
    '....rrr.....',
    '....rrr.....',
    '............'
  ],
  post: [
    '............',
    '.kkkkkkkkk..',
    '.kykkkkkyk..',
    '.kyykkkyyk..',
    '.kyyykyyyk..',
    '.kyyyyyyyk..',
    '.kkkkkkkkk..',
    '............'
  ],
  biblio: [
    '............',
    '.kkkk.kkkk..',
    '.kbbbkbbbk..',
    '.kbbbkbbbk..',
    '.kbbbkbbbk..',
    '.kbbbkbbbk..',
    '.kkkkkkkkk..',
    '.....k......'
  ],
  bank: [
    '....kkk.....',
    '..kkyyykk...',
    '.kyyyyyyyk..',
    'kkkkkkkkkkk.',
    '..kykykyk...',
    '..kykykyk...',
    '..kykykyk...',
    '.kkkkkkkkk..'
  ],
  polizei: [
    '.....k......',
    '....kyk.....',
    '.kkkyyykkk..',
    '..kyyyyyk...',
    '...kyyyk....',
    '..kyykyyk...',
    '..kk...kk...',
    '............'
  ],
  apotheke: [
    '..kkkkkk....',
    '..kggggk....',
    '..kkkkkk....',
    '.kgg..ggk...',
    '.kg....gk...',
    '.kgg..ggk...',
    '.kggggggk...',
    '.kkkkkkkk...'
  ],
  rathaus: [
    '.kkkkkkk....',
    '.kyyyyyk....',
    '.kykkkyk....',
    '.kyyyyyk....',
    '.kykkkyk....',
    '.kyyyyyk....',
    '.kykkyyk....',
    '.kkkkkkk....'
  ],
  bahn: [
    '............',
    '..kkkkkkk...',
    '..kbbbbbk...',
    '..kbbbbbk...',
    '..krrrrrk...',
    '..kykrkyk...',
    '..kkkkkkk...',
    '...k...k....'
  ],
  kiosk: [
    '.rrrrrrrr...',
    '.rwrwrwrw...'.replaceAll('w', '.'),
    '..k....k....',
    '..kooogk....',
    '..kkkkkk....',
    '..kyyyyk....',
    '..kkkkkk....',
    '............'
  ],
  bar: [
    '............',
    '.kkkkkkk....',
    '.kyyyyykkk..',
    '.kyyyyyk.k..',
    '.kyyyyyk.k..',
    '.kyyyyykkk..',
    '.kyyyyyk....',
    '.kkkkkkk....'
  ],
  hair: [
    '..k.....k...',
    '..kk...kk...',
    '...kk.kk....',
    '....kkk.....',
    '.....k......',
    '..rrk.krr...',
    '.r..r.r..r..',
    '..rr...rr...'
  ],
  mode: [
    '...kk.kk....',
    '.kbbkkbbk...',
    'kbbbbbbbbk..',
    'kkbbbbbbkk..',
    '..bbbbbb....',
    '..bbbbbb....',
    '..bbbbbb....',
    '..kkkkkk....'
  ],
  food: [
    '.k.k.k..kk..',
    '.k.k.k..kkk.',
    '.k.k.k..kkk.',
    '.kkkkk..kkk.',
    '...k....kk..',
    '...k....k...',
    '...k....k...',
    '...k....k...'
  ],
  home: [
    '.....r......',
    '....rrr.....',
    '...rrrrr....',
    '..rrrrrrr...',
    '...bbbbb....',
    '...bbkbb....',
    '...bbkbb....',
    '............'
  ],
  farm: [
    '......g.g...',
    '.....gggg...',
    '....oogg....',
    '...oooo.....',
    '..oooo......',
    '.ooo........',
    '.oo.........',
    '............'
  ]
};
const paintMap = (m, a) => {
    const c = document.createElement('canvas');
    c.width = m.g[0].length * TILE;
    c.height = m.g.length * TILE;
    const g = c.getContext('2d'),
      q = AREA_COLOURS[a];
    let sd = 7 + a;
    const rn = n => (sd = (sd * 16807) % 2147483647) % n,
      F = (k, x, y, w, h) => {
        g.fillStyle = k;
        g.fillRect(x, y, w, h);
      };
    for (let y = 0; y < m.g.length; y++)
      for (let x = 0; x < m.g[0].length; x++) {
        const X = x * TILE,
          Y = y * TILE,
          t = m.g[y][x];
        F(q.g, X, Y, TILE, TILE);
        if (STONE_FLOOR_AREAS.includes(a)) {
          F(q.g2, X, Y + 15, 16, 1);
          F(q.g2, X + (y % 2 ? 7 : 15), Y, 1, 16);
          if (rn(5) == 0) F(q.l, X + 3, Y + 4, 4, 1);
        } else if (t != '=') {
          for (let i = 0; i < 3; i++) {
            const u = rn(14),
              v = rn(13);
            F(q.g2, X + u, Y + v, 1, 3);
            F(q.g2, X + u + 2, Y + v + 1, 1, 2);
          }
          if (t == '.' && !q.nf && rn(7) == 0) {
            const u = 3 + rn(9),
              v = 3 + rn(9),
              k = ['#fff', '#ff8fb8', '#ffe06a'][rn(3)];
            F(k, X + u - 1, Y + v, 3, 1);
            F(k, X + u, Y + v - 1, 1, 3);
            F('#d98b2b', X + u, Y + v, 1, 1);
          }
        }
        // Park: grass, also under its trees and benches
        if (t == 'g' || ('Txe'.includes(t) && [m.g[y][x - 1], m.g[y][x + 1]].includes('g'))) {
          F('#7cc957', X, Y, TILE, TILE);
          for (let i = 0; i < 3; i++) F('#6ab648', X + rn(14), Y + rn(13), 1, 3);
          if (t == 'g' && rn(4) == 0) {
            const u = 3 + rn(10),
              v = 3 + rn(10);
            F(['#fff', '#ff8fb8', '#ffe06a'][rn(3)], X + u - 1, Y + v, 3, 1);
            F('#fff', X + u, Y + v - 1, 1, 3);
          }
        }
        if (t == '=') {
          F(q.p, X, Y, TILE, TILE);
          if (INDOOR_AREAS.includes(a)) {
            F(q.p2, X, Y + 1, 16, 1);
            F(q.p2, X, Y + 14, 16, 1);
          } else for (let i = 0; i < 4; i++) F(q.p2, X + rn(14), Y + rn(15), 2, 1);
        }
        if (t == '~' || t == 'V' || t == 'q') {
          const [wa, wb] = q.wa || ['#3d8fd6', '#7cc0f0'];
          F(wa, X, Y, TILE, TILE);
          F(wb, X + rn(8), Y + 3 + rn(4), 6, 1);
          F(wb, X + rn(8), Y + 10 + rn(4), 4, 1);
          if (t != '~') continue;
          const e = q.e || '#d9c58a';
          if (!'~V'.includes(m.g[y - 1]?.[x])) F(e, X, Y, 16, 2);
          if (x && !'~BVq'.includes(m.g[y][x - 1])) F(e, X, Y, 2, 16);
          if (m.g[y][x + 1] && !'~BVq'.includes(m.g[y][x + 1])) F(e, X + 14, Y, 2, 16);
        }
        if (t == 'B') {
          F('#8a5a30', X, Y, TILE, TILE);
          for (let i = 0; i < 16; i += 4) F('#5e3a1b', X + i, Y, 1, 16);
          F('#5e3a1b', X, Y, 16, 2);
          F('#5e3a1b', X, Y + 14, 16, 2);
        }
        if (t == 'S') {
          F(q.s[0], X, Y, TILE, TILE);
          F(q.s[1], X, Y, 16, 3);
          for (let j = 0; j < 3; j++) {
            F(q.s[2], X, Y + 3 + j * 4, 16, 1);
            F(q.s[2], X + (j % 2 ? 4 : 11), Y + 3 + j * 4, 1, 4);
          }
        }
      }
    for (let y = 0; y < m.g.length; y++)
      for (let x = 0; x < m.g[0].length; x++) {
        const X = x * TILE,
          Y = y * TILE,
          t = m.g[y][x];
        if (a == JUNGLE && 'bfvqclunmkpD1234'.includes(t)) {
          const sh = (x0, w) => F('rgba(10,30,15,.3)', X + x0, Y + 13, w, 3);
          if (t == 'b') {
            sh(1, 15);
            fillDisc(g, X + 5, Y + 9, 5, '#1f7a40');
            fillDisc(g, X + 11, Y + 8, 5, '#2a8f4c');
            fillDisc(g, X + 8, Y + 6, 5, '#4fb060');
            for (const [i, j] of [
              [4, 8],
              [9, 4],
              [12, 9],
              [7, 11]
            ])
              F('#e63a5c', X + i, Y + j, 2, 2);
          }
          if (t == 'f') {
            sh(1, 15);
            F('#7a4a26', X + 7, Y - 6, 3, 21);
            F('#5e3720', X + 9, Y - 6, 1, 21);
            for (const [i, j, w] of [
              [-5, -9, 10],
              [11, -9, 10],
              [-3, -14, 9],
              [11, -14, 9],
              [-6, -5, 9],
              [13, -5, 9]
            ]) {
              F('#1f7a40', X + i, Y + j, w, 4);
              F('#46a552', X + i, Y + j, w, 1);
            }
            fillDisc(g, X + 8, Y - 10, 6, '#2a8f4c');
            fillDisc(g, X + 7, Y - 12, 3, '#5cc06a');
            for (const [i, j] of [
              [4, -6],
              [10, -5],
              [7, -3]
            ])
              fillDisc(g, X + i, Y + j, 2, '#ffb52e');
          }
          if (t == 'v')
            for (let i = 0; i < 5; i++) {
              F('#1f7a40', X + i * 3 + 1, Y - 10, 2, 26);
              for (let j = 0; j < 5; j++) F('#46a552', X + i * 3 + (j % 2 ? -1 : 2), Y - 8 + j * 5 + i, 3, 2);
            }
          if (t == 'q') {
            F('#8a5a30', X, Y + (m.g[y - 1][x] == 'q' ? 10 : 0), 16, 6);
            F('#5e3a1b', X + 4, Y + (m.g[y - 1][x] == 'q' ? 10 : 0), 2, 6);
            F('#5e3a1b', X + 11, Y + (m.g[y - 1][x] == 'q' ? 8 : 0), 2, 8);
          }
          if (t == 'c') {
            sh(0, 16);
            for (let i = 0; i < 4; i++) fillDisc(g, X + 2 + i * 4, Y + 13, 2, '#8f8a9c');
            F('#7a4a26', X + 2, Y + 9, 12, 3);
            fillDisc(g, X + 8, Y + 6, 5, '#ff6a2a');
            fillDisc(g, X + 8, Y + 7, 3, '#ffd03b');
            F('#ff6a2a', X + 7, Y - 2, 3, 5);
          }
          if (t == 'l') {
            sh(-1, 19);
            fillDisc(g, X + 8, Y + 4, 10, '#7b748c');
            fillDisc(g, X + 6, Y + 1, 7, '#a09ab0');
            fillDisc(g, X + 4, Y - 1, 3, '#c4bed0');
            F('#4f8a3a', X + 1, Y + 9, 6, 3);
          }
          if (t == 'u') {
            sh(0, 17);
            F('#8f887c', X + 1, Y + 8, 14, 7);
            F('#b3ab9c', X + 3, Y - 10, 10, 18);
            F('#8f887c', X + 10, Y - 10, 3, 18);
            F('#4a4438', X + 5, Y - 6, 2, 2);
            F('#4a4438', X + 9, Y - 6, 2, 2);
            F('#4a4438', X + 6, Y - 2, 4, 1);
            F('#4f8a3a', X + 3, Y - 11, 6, 2);
          }
          if (t == 'n') {
            sh(3, 11);
            F('#6e4128', X + 7, Y - 2, 3, 17);
            F('#a5662f', X, Y - 8, 16, 9);
            F('#c98a4a', X, Y - 8, 16, 2);
            for (let j = 0; j < 2; j++) F('#4a2a14', X + 3, Y - 5 + j * 3, 10 - j * 3, 1);
          }
          if (t == 'm') {
            sh(1, 15);
            F('#7b748c', X + 2, Y - 6, 12, 20);
            F('#a09ab0', X + 2, Y - 6, 12, 2);
            for (let j = 0; j < 4; j++)
              F(['#e63a3a', '#3d8fd6', '#3fae62', '#ffd03b'][j], X + 5, Y - 2 + j * 4, 6, 2);
          }
          if (t == 'k') {
            sh(-1, 20);
            F('#7a4a26', X - 2, Y + 6, 20, 6);
            F('#a5662f', X - 3, Y + 4, 22, 3);
            F('#5e3720', X + 1, Y + 12, 14, 2);
            F('#e0b870', X + 7, Y - 4, 2, 12);
          }
          if (t == 'p') {
            sh(1, 14);
            F('#c98a4a', X + 1, Y + 5, 14, 4);
            F('#e0b870', X + 1, Y + 5, 14, 1);
            F('#a5662f', X + 2, Y + 9, 13, 3);
            F('#5e3720', X + 4, Y + 6, 1, 2);
            F('#5e3720', X + 11, Y + 10, 1, 1);
          }
          if (t == 'D') {
            F('#5d5570', X - 2, Y - 14, 20, 30);
            F('#2c1338', X + 1, Y - 8, 14, 24);
            F('#ffd03b', X + 3, Y - 13, 10, 3);
            F('#46a552', X - 2, Y - 14, 5, 2);
            F('#ffd03b', X + 7, Y + 4, 2, 2);
          }
          if (t >= '1' && t <= '4') {
            F('#6f6878', X + 1, Y + 1, 14, 14);
            F(['#e63a3a', '#3d8fd6', '#3fae62', '#ffd03b'][t - 1], X + 3, Y + 3, 10, 10);
            F('rgba(255,255,255,.4)', X + 3, Y + 3, 10, 2);
          }
        }
        if (t == 'T' && a == JUNGLE && (x * 5 + y * 3) % 4 == 0) {
          F('rgba(10,30,15,.3)', X + 1, Y + 13, 15, 3);
          F('#7a4a26', X + 7, Y - 3, 3, 18);
          for (const [i, j, w] of [
            [-6, -7, 10],
            [11, -7, 10],
            [-4, -12, 9],
            [11, -12, 9],
            [-6, -3, 8],
            [13, -3, 8]
          ]) {
            F('#15522f', X + i, Y + j, w, 4);
            F('#3fa04e', X + i, Y + j, w, 1);
          }
          fillDisc(g, X + 8, Y - 8, 5, '#1f7a40');
          continue;
        }
        if (t == 'T') {
          F('rgba(20,30,20,.28)', X + 1, Y + 13, 15, 3);
          F('#5e3a22', X + 6, Y + 10, 4, 6);
          fillDisc(g, X + 8, Y + 4, 8, q.tr[0]);
          fillDisc(g, X + 7, Y + 2, 6, q.tr[1]);
          fillDisc(g, X + 5, Y, 3, q.tr[2]);
        }
        if (t == 'L' && m.g[y - 1][x] != 'L' && m.g[y][x - 1] != 'L') {
          F('rgba(20,15,25,.25)', X + 2, Y + 77, 98, 5);
          LANDMARK[m.city]?.(
            (k, i, j, w, h) => F(k, Math.round(X + i), Math.round(Y + j), Math.round(w), Math.round(h)),
            (i, j, q2, k) => fillDisc(g, X + i, Y + j, q2, k)
          );
        }
        if (a == OFFICE && 'dyho'.includes(t)) {
          if (t == 'd') {
            F('rgba(20,15,25,.25)', X, Y + 13, 17, 3);
            F('#a5713f', X, Y + 4, 16, 5);
            F('#7a4f2a', X, Y + 9, 16, 5);
            F('#c98f58', X, Y + 4, 16, 1);
            F('#2b2f3f', X + 3, Y - 6, 10, 8);
            F('#7fd0e8', X + 4, Y - 5, 8, 6);
            F('#d9f3fa', X + 5, Y - 4, (x % 2) * 2 + 3, 1);
            F('#d9f3fa', X + 5, Y - 2, 5, 1);
            F('#2b2f3f', X + 7, Y + 2, 2, 2);
            F('#e8edf0', X + 4, Y + 5, 7, 2);
          }
          if (t == 'y' && m.g[y][x - 1] != 'y') {
            F('#43506b', X, Y - 8, 48, 22);
            F('#f7fafc', X + 2, Y - 6, 44, 18);
            F('#c9d2d8', X + 16, Y - 6, 1, 18);
            F('#c9d2d8', X + 31, Y - 6, 1, 18);
            for (const [i, j, k] of [
              [4, -3, '#ffd03b'],
              [4, 3, '#ff9ac6'],
              [9, -3, '#8fd0ea'],
              [19, -3, '#ffd03b'],
              [24, 2, '#ff9ac6'],
              [34, -3, '#a8dc8c'],
              [39, -3, '#a8dc8c'],
              [34, 3, '#8fd0ea']
            ])
              F(k, X + i, Y + j, 4, 4);
          }
          if (t == 'h') {
            F('rgba(20,15,25,.25)', X, Y + 13, 17, 3);
            F('#3a3440', X + 2, Y - 8, 12, 22);
            F('#5d5566', X + 2, Y - 8, 12, 3);
            F('#e63a5c', X + 4, Y - 3, 2, 2);
            F('#58c26a', X + 7, Y - 3, 2, 2);
            F('#17131f', X + 4, Y + 3, 8, 8);
            F('#fff', X + 6, Y + 6, 4, 4);
            F('#7a4a26', X + 6, Y + 6, 4, 1);
          }
          if (t == 'o') {
            F('#43506b', X - 1, Y - 2, 18, 18);
            F('#8fb7d9', X + 1, Y, 14, 16);
            F('#cfe6f5', X + 2, Y + 1, 5, 14);
            F('#cfe6f5', X + 9, Y + 1, 5, 14);
            F('#43506b', X + 7, Y, 2, 16);
          }
        }
        if (t == 'e' && m.g[y - 1][x] != 'e' && m.g[y][x - 1] != 'e') {
          F('rgba(20,15,25,.28)', X - 1, Y + 29, 35, 4);
          fillDisc(g, X + 16, Y + 17, 16, '#8f8a9c');
          fillDisc(g, X + 16, Y + 16, 15, '#c4bed0');
          fillDisc(g, X + 16, Y + 16, 12, '#3d8fd6');
          fillDisc(g, X + 16, Y + 16, 5, '#a09ab0');
          F('#c4bed0', X + 14, Y + 2, 4, 14);
          for (const [i, j] of [
            [8, 4],
            [22, 4],
            [6, 9],
            [24, 9],
            [15, -3],
            [11, 0],
            [19, 0]
          ])
            F('#d8f3ff', X + i, Y + j, 2, 4);
        }
        if (t == 'x') {
          F('rgba(20,15,25,.28)', X, Y + 13, 17, 3);
          F('#a5662f', X, Y + 2, 16, 3);
          F('#c98a4a', X, Y + 7, 16, 4);
          F('#5e3720', X, Y + 11, 16, 1);
          F('#43394f', X + 1, Y + 3, 2, 12);
          F('#43394f', X + 13, Y + 3, 2, 12);
        }
        if (t == 'j') {
          F('rgba(20,15,25,.28)', X + 4, Y + 13, 9, 2);
          F('#3a3346', X + 7, Y - 12, 2, 26);
          F('#3a3346', X + 5, Y + 12, 6, 2);
          F('#3a3346', X + 4, Y - 19, 8, 8);
          F('#ffe08a', X + 5, Y - 18, 6, 6);
        }
        if (t == 'r' && m.g[y][x - 1] != 'r') {
          const k = ['#d8482f', '#3d8fd6', '#f0b92e', '#4f8a4a'][rn(4)];
          F('rgba(20,15,25,.28)', X, Y + 13, 33, 3);
          F('#2c1338', X + 7, Y - 4, 17, 8);
          F('#bfe6f7', X + 9, Y - 2, 6, 5);
          F('#bfe6f7', X + 17, Y - 2, 5, 5);
          F('#2c1338', X, Y + 2, 32, 10);
          F(k, X + 1, Y + 3, 30, 7);
          F('#ffe08a', X + 29, Y + 5, 2, 2);
          for (const i of [7, 24]) {
            fillDisc(g, X + i, Y + 11, 4, '#241030');
            fillDisc(g, X + i, Y + 11, 2, '#b8b2c4');
          }
        }
        if (t == 'O') {
          F('rgba(20,15,25,.28)', X + 1, Y + 12, 15, 4);
          fillDisc(g, X + 8, Y + 8, 7, '#6f6878');
          fillDisc(g, X + 7, Y + 6, 5, '#948c9e');
          fillDisc(g, X + 5, Y + 4, 2, a == 5 ? '#fff' : a == 7 ? '#ff8a3a' : '#bdb6c6');
        }
        if (t == 'V' && m.g[y - 1][x] != 'V' && m.g[y][x - 1] != 'V') {
          F('#5e3a1b', X + 30, Y - 14, 3, 34);
          for (let i = 0; i < 20; i++) {
            F('#fff', X + 34, Y - 13 + i, Math.min(22, 4 + i), 1);
            F('#dfe6f2', X + 29 - Math.min(16, 2 + i), Y - 9 + i * 0.8, Math.min(16, 2 + i), 1);
          }
          F('#e63a5c', X + 33, Y - 14, 8, 4);
          for (let i = 0; i < 11; i++)
            F(i < 2 ? '#ffd98a' : i < 4 ? '#c23b4e' : '#7a4a26', X + 2 + i, Y + 18 + i, 60 - i * 2, 1);
          F('#b9e2ff', X + 10, Y + 29, 44, 1);
          for (const i of [16, 30, 44]) fillDisc(g, X + i, Y + 24, 2, '#ffd98a');
        }
        if (t == 'G') {
          F('#7a4a2a', X, Y, 16, 16);
          for (const j of [3, 11]) {
            F('#5e3720', X, Y + j + 3, 16, 2);
            for (const i of [2, 7, 12]) {
              F('#4fae4a', X + i - 1, Y + j - 2, 4, 3);
              F('#3a8a3a', X + i, Y + j - 4, 2, 3);
              F('#ef8a3a', X + i, Y + j + 1, 2, 3);
            }
          }
        }
        if (t == 'Z') {
          F('#7cc957', X, Y, 16, 16);
          for (let i = 0; i < 3; i++) F('#5fae44', X + rn(14), Y + rn(12), 1, 3);
          const w1 = '#fff6e4',
            w2 = '#b98a5a';
          if (m.g[y - 1][x] != 'Z') {
            F(w2, X, Y + 3, 16, 1);
            F(w1, X, Y + 1, 16, 2);
            F(w1, X + 3, Y - 3, 3, 9);
            F(w1, X + 11, Y - 3, 3, 9);
          }
          if (m.g[y][x - 1] != 'Z') F(w1, X, Y, 2, 16);
          if (m.g[y][x + 1] != 'Z') F(w1, X + 14, Y, 2, 16);
        }
        if (t == 'M' && m.g[y][x - 1] != 'M') {
          F('rgba(20,15,25,.28)', X, Y + 13, 34, 4);
          F('#6e4128', X + 1, Y - 14, 2, 28);
          F('#6e4128', X + 29, Y - 14, 2, 28);
          F('#2b2330', X + 11, Y - 10, 10, 4);
          F('#ef8a3a', X + 10, Y - 12, 12, 3);
          F('#f7cfa8', X + 12, Y - 7, 8, 6);
          F('#241030', X + 13, Y - 5, 1, 2);
          F('#241030', X + 18, Y - 5, 1, 2);
          F('#2d8c83', X + 10, Y - 1, 12, 5);
          F('#a5662f', X, Y + 2, 32, 4);
          F('#7a4a26', X + 1, Y + 6, 30, 8);
          for (let i = 0; i < 4; i++)
            F(['#e63a5c', '#ffd03b', '#58c26a', '#b48be8'][i], X + 3 + i * 7, Y - 2, 5, 4);
          for (let i = 0; i < 8; i++) {
            F(i % 2 ? '#fff' : '#e63a5c', (X - 1 + i * 4.25) | 0, Y - 22, 5, 9);
            F(i % 2 ? '#d9c9e2' : '#b32a48', (X - 1 + i * 4.25) | 0, Y - 14, 5, 2);
          }
        }
        if (t == '>') {
          F('#17131f', X + 1, Y + 1, 14, 14);
          for (let i = 0; i < 4; i++)
            F(['#8a819e', '#6d6580', '#514a62', '#383246'][i], X + 2, Y + 2 + i * 3, 12 - i * 2, 2);
        }
        if (t == '<') {
          F('#17131f', X + 2, Y - 4, 12, 19);
          F('#b98a4a', X + 4, Y - 6, 2, 21);
          F('#b98a4a', X + 10, Y - 6, 2, 21);
          for (let i = 0; i < 5; i++) F('#e0b870', X + 4, Y - 3 + i * 4, 8, 1);
        }
        if (a == 10 && t == '.' && rn(16) == 0) {
          const k = ['#5fd0e8', '#c98bf0', '#8be86a'][rn(3)];
          F(k, X + 6, Y + 5, 2, 6);
          F('#fff', X + 6, Y + 5, 1, 3);
          F(k, X + 9, Y + 8, 2, 3);
        }
        if (t == 'C' && m.g[y - 1][x] != 'C' && m.g[y][x - 1] != 'C') {
          F('rgba(20,15,25,.28)', X + 2, Y + 45, 66, 5);
          for (let j = 0; j < 56; j++) {
            const n = Math.round(30 * Math.pow(1 - j / 56, 1.7)),
              v = (j * 7) % 5;
            F('#5f586e', X + n + (v % 3), Y - 8 + j, 64 - n * 2 - (v % 4), 1);
            F('#7d758e', X + n + (v % 3) + 2, Y - 8 + j, Math.max(4, (64 - n * 2) * 0.4), 1);
          }
          for (const [i, j] of [
            [12, 20],
            [48, 14],
            [8, 38],
            [52, 34],
            [30, 2]
          ]) {
            F('#48425a', X + i, Y + j, 7, 2);
            F('#948ca6', X + i, Y + j - 1, 5, 1);
          }
          fillDisc(g, X + 32, Y + 28, 13, '#17101f');
          F('#17101f', X + 19, Y + 28, 26, 20);
          F('#2b2038', X + 22, Y + 44, 20, 4);
          for (const i of [13, 49]) {
            F('#6e4128', X + i, Y + 30, 2, 14);
            F('#ffb52e', X + i - 1, Y + 24, 4, 6);
            F('#fff0a8', X + i, Y + 26, 2, 3);
          }
        }
        if (t == 'P') {
          F('rgba(20,10,30,.3)', X + 3, Y + 12, 13, 4);
          F('#d5cfe2', X + 3, Y - 8, 10, 22);
          F('#a59db8', X + 9, Y - 8, 4, 22);
          F('#efeaf7', X + 1, Y - 10, 14, 3);
          F('#efeaf7', X + 1, Y + 12, 14, 3);
        }
        if (t == 'K') {
          F('#5e3a22', X, Y - 6, 16, 20);
          for (let j = 0; j < 2; j++)
            for (let i = 1; i < 14; i += 3)
              F(['#e63a5c', '#3d8fd6', '#ffd03b', '#58c26a'][rn(4)], X + i, Y - 4 + j * 9, 2, 7);
        }
        if (t == 'W') {
          F('rgba(20,20,20,.3)', X + 1, Y + 12, 15, 4);
          fillDisc(g, X + 8, Y + 8, 7, '#8f8a9c');
          fillDisc(g, X + 8, Y + 7, 5, '#3d8fd6');
          F('#b9e2ff', X + 5, Y + 5, 4, 1);
          F('#6e4222', X + 1, Y - 6, 2, 13);
          F('#6e4222', X + 13, Y - 6, 2, 13);
          F('#c03a3a', X - 1, Y - 9, 18, 4);
          F('#e25c50', X - 1, Y - 9, 18, 1);
        }
        if (t == 'H' && m.g[y - 1][x] != 'H' && m.g[y][x - 1] != 'H') {
          F('rgba(20,30,20,.28)', X + 3, Y + 46, 64, 4);
          F('#fbf3e4', X + 4, Y + 20, 56, 28);
          const b = '#6b3f22';
          for (const i of [4, 20, 42, 57]) F(b, X + i, Y + 20, 3, 28);
          F(b, X + 4, Y + 20, 56, 2);
          F(b, X + 4, Y + 33, 17, 2);
          F(b, X + 44, Y + 33, 15, 2);
          for (let i = 0; i < 12; i++) {
            F(b, X + 7 + i, Y + 34 + i, 2, 1);
            F(b, X + 57 - i, Y + 34 + i, 2, 1);
          }
          F(b, X + 26, Y + 30, 13, 18);
          F('#a5662f', X + 28, Y + 32, 9, 16);
          F('#ffd03b', X + 34, Y + 40, 2, 2);
          for (const i of [9, 48]) {
            F('#3d6fa8', X + i, Y + 23, 8, 8);
            F('#cfeaff', X + i + 1, Y + 24, 6, 6);
            F('#3d6fa8', X + i + 4, Y + 23, 1, 8);
          }
          const sg = (m.sh || []).find(h => h[1] == x && h[2] == y),
            rf = sg?.[3] || '#cf4440',
            rd = sg ? darker(rf) : '#93262f';
          for (let j = 0; j < 24; j++) {
            const n = Math.max(0, 9 - Math.floor(j * 0.42));
            F(j % 5 == 4 ? rd : rf, X + n, Y - 3 + j, 64 - n * 2, 1);
          }
          F(sg ? 'rgba(255,255,255,.35)' : '#f07a62', X + 9, Y - 3, 46, 2);
          if (sg) {
            F('#2c1338', X + 22, Y + 10, 20, 14);
            F('#fff6dc', X + 23, Y + 11, 18, 12);
            SHOP_ICONS[sg[0]].forEach((r, j) =>
              [...r].forEach((c, i) => {
                if (c != '.')
                  F(
                    {
                      k: '#2c1338',
                      r: '#e63a5c',
                      b: '#3d8fd6',
                      g: '#3f8f4f',
                      o: '#ef8a3a',
                      y: '#f0b92e'
                    }[c],
                    X + 26 + i,
                    Y + 12 + j,
                    1,
                    1
                  );
              })
            );
          }
          F('#7d5b50', X + 44, Y - 10, 8, 12);
          F('#a07a6a', X + 43, Y - 11, 10, 3);
        }
      }
    return c;
  },
  MAP_IMAGES = MAPS.map(paintMap);
