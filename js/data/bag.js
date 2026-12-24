/* ---------- The bag ---------- Food you can eat straight from the bag: HP it gives, and the German sentence */
const FOOD = {
  beer: [5, 'Du isst eine Beere.'],
  bana: [10, 'Du isst eine Banane.'],
  mang: [12, 'Du isst eine Mango.'],
  koko: [12, 'Du isst eine Kokosnuss.'],
  milc: [15, 'Du trinkst eine Flasche Milch.']
};
const POCKETS = [
  ['Nützliches', 'Useful', k => k == 'pot' || k == 'lup' || !!FOOD[k]],
  ['Fische', 'Fish', k => k == 'fisc' || k.startsWith('f_')],
  ['Fundstücke', 'Things to sell', () => true]
];
/* Small pictures: [colours for b, l and d, rows]. k is the outline. */
const ITEM_PIXELS = {
  pot: [
    ['#e63a5c', '#ff9ab0', '#c9a45c'],
    [
      '...kkkk...',
      '...kddk...',
      '...kwwk...',
      '..kwwwwk..',
      '.kwwwwwwk.',
      '.kbbbbbbk.',
      '.kblbbbbk.',
      '.kblbbbbk.',
      '..kbbbbk..',
      '...kkkk...'
    ]
  ],
  lup: [
    ['#8fd0ff', '#ffffff', '#c98a35'],
    [
      '..kkkk....',
      '.kbbbbk...',
      'kblbbbbk..',
      'kblbbbbk..',
      'kbbbbbbk..',
      '.kbbbbk...',
      '..kkkkkk..',
      '.....kddk.',
      '......kddk',
      '.......kk.'
    ]
  ],
  perl: [
    ['#7fd8a8', '#ffffff', '#4fa87a'],
    [
      '...kkkk...',
      '..kbbbbk..',
      '.kbllbbbk.',
      'kbllbbbbbk',
      'kblbbbbbbk',
      'kbbbbbbbdk',
      'kbbbbbbddk',
      '.kbbbbddk.',
      '..kbdddk..',
      '...kkkk...'
    ]
  ],
  pilz: [
    ['#e3514d', '#ffffff', '#f4e0c0'],
    [
      '...kkkk...',
      '..kblbbk..',
      '.kbbbblbk.',
      'kblbbbbbbk',
      'kbbbblbbbk',
      'kkkkkkkkkk',
      '..kddddk..',
      '..kddddk..',
      '..kddddk..',
      '...kkkk...'
    ]
  ],
  kral: [
    ['#efe6d0', '#ffffff', '#b8a888'],
    [
      '......kkk.',
      '....kkblk.',
      '...kbblk..',
      '..kbblk...',
      '.kbbbk....',
      '.kbbbk....',
      'kbbbdk....',
      'kbbddk....',
      'kddddk....',
      '.kkkk.....'
    ]
  ],
  late: [
    ['#8fe8ff', '#ffffff', '#5a4a86'],
    [
      '...kkkk...',
      '..kd..dk..',
      '..kkkkkk..',
      '.kddddddk.',
      '.kbblbbdk.',
      '.kbllbbdk.',
      '.kbblbbdk.',
      '.kbbbbbdk.',
      '.kddddddk.',
      '..kkkkkk..'
    ]
  ],
  musc: [
    ['#ffb38a', '#ffe0cc', '#d97a50'],
    [
      '...kkkk...',
      '.kkblbbkk.',
      'kbdblbdbbk',
      'kbdblbdbbk',
      'kbdblbdbbk',
      '.kbdlbdbk.',
      '.kbdlbdbk.',
      '..kbdbbk..',
      '...kddk...',
      '....kk....'
    ]
  ],
  seit: [
    ['#f4e6c8', '#ffffff', '#6840a8'],
    [
      '.kkkkkkk..',
      '.kbbbbbkk.',
      '.kbddbbbk.',
      '.kbbbbbbk.',
      '.kbddddbk.',
      '.kbbbbbbk.',
      '.kbdddbbk.',
      '.kbbbbbbk.',
      '.kbbbbbbk.',
      '.kkkkkkkk.'
    ]
  ],
  edel: [
    ['#4fc3f0', '#d8f6ff', '#2f7fb0'],
    [
      '..kkkkkk..',
      '.kllbbbdk.',
      'kllbbbbddk',
      'kkkkkkkkkk',
      '.klbbbbdk.',
      '..klbbdk..',
      '..klbbdk..',
      '...kbdk...',
      '....kk....',
      '..........'
    ]
  ],
  ei: [
    ['#fff3dc', '#ffffff', '#e0c8a0'],
    [
      '....kk....',
      '...kbbk...',
      '..kblbbk..',
      '.kblbbbbk.',
      '.kbbbbbbk.',
      'kbbbbbbbdk',
      'kbbbbbbbdk',
      '.kbbbbbdk.',
      '..kbbddk..',
      '...kkkk...'
    ]
  ],
  woll: [
    ['#d9b98a', '#ffffff', '#a88450'],
    [
      '..kkkkkk..',
      '.kllllllk.',
      '.kkkkkkkk.',
      '..kddddk..',
      '.kbbbbbbk.',
      'kbbbbbbbbk',
      'kbbbbbbbdk',
      'kbbbbbbddk',
      '.kbbbbddk.',
      '..kkkkkk..'
    ]
  ],
  milc: [
    ['#ffffff', '#ffffff', '#8fb8d8'],
    [
      '...kkkk...',
      '...kddk...',
      '...kbbk...',
      '..kbbbbk..',
      '..kbbbbk..',
      '..kddddk..',
      '..kbbbbk..',
      '..kbbbbk..',
      '..kbbbbk..',
      '...kkkk...'
    ]
  ],
  beer: [
    ['#5a4fc0', '#a8a0ff', '#4c9a40'],
    [
      '....kdk...',
      '..kkdddk..',
      '.kbbkkkk..',
      'kblbbkbbk.',
      'kbbbkblbbk',
      '.kkkkbbbbk',
      '..kbbkbbk.',
      '.kblbbkk..',
      '.kbbbbk...',
      '..kkkk....'
    ]
  ],
  bana: [
    ['#ffd84a', '#fff0a0', '#a8842a'],
    [
      '......kk..',
      '.....kddk.',
      '.....kbbk.',
      '.....kbbk.',
      '....klbbk.',
      '...klbbbk.',
      '.kklbbbk..',
      'kdbbbbk...',
      '.kkkkk....',
      '..........'
    ]
  ],
  mang: [
    ['#ff9a3a', '#ffd06a', '#4c9a40'],
    [
      '.....kk...',
      '...kkddk..',
      '..kbbkk...',
      '.kblbbbk..',
      'kbllbbbbk.',
      'kblbbbbbk.',
      'kbbbbbbbk.',
      '.kbbbbbk..',
      '..kkkkk...',
      '..........'
    ]
  ],
  koko: [
    ['#7a4a2a', '#a8704a', '#3a2010'],
    [
      '...kkkk...',
      '..kbbbbk..',
      '.kbdbdbbk.',
      'kbbbbbbbbk',
      'kblbdbbbbk',
      'kbbbbbbbbk',
      'kblbbbbbbk',
      '.kbbbbbbk.',
      '..kbbbbk..',
      '...kkkk...'
    ]
  ]
};
