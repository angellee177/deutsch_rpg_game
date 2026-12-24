/* ---------- Fish ----------
   key: {name: [article, singular, plural, two wrong plurals], en, price, where, rare: 1 common, 2 unusual, 3 rare,
         look: a shape in FISH_SHAPES, colour, belly, cm: [shortest, longest]}
   Every fish also becomes an item (key "f_" + name) that can be sold at the market. */
const FISH = {
  hering: {
    name: ['der', 'Hering', 'Heringe', 'Heringen|Herings'],
    en: 'herring',
    price: 6,
    where: ['sea'],
    rare: 1,
    look: 'slim',
    colour: '#6f94b8',
    belly: '#dfeaf2',
    cm: [20, 38]
  },
  makrele: {
    name: ['die', 'Makrele', 'Makrelen', 'Makreles|Makreler'],
    en: 'mackerel',
    price: 8,
    where: ['sea'],
    rare: 1,
    look: 'slim',
    colour: '#3f8f8a',
    belly: '#d8efe4',
    cm: [28, 50]
  },
  scholle: {
    name: ['die', 'Scholle', 'Schollen', 'Scholles|Schöller'],
    en: 'plaice',
    price: 9,
    where: ['sea'],
    rare: 1,
    look: 'flat',
    colour: '#b08a58',
    belly: '#e8d8b0',
    cm: [25, 60]
  },
  kabeljau: {
    name: ['der', 'Kabeljau', 'Kabeljaue', 'Kabeljauen|Kabeljäuer'],
    en: 'cod',
    price: 12,
    where: ['sea'],
    rare: 2,
    look: 'round',
    colour: '#a08a52',
    belly: '#efe6c4',
    cm: [45, 110]
  },
  tintenfisch: {
    name: ['der', 'Tintenfisch', 'Tintenfische', 'Tintenfischen|Tintenfischer'],
    en: 'squid',
    price: 16,
    where: ['sea'],
    rare: 2,
    look: 'squid',
    colour: '#e58fa8',
    belly: '#ffd6e0',
    cm: [20, 60]
  },
  hummer: {
    name: ['der', 'Hummer', 'Hummer', 'Hummern|Hümmer'],
    en: 'lobster',
    price: 32,
    where: ['sea'],
    rare: 3,
    look: 'lobster',
    colour: '#d8482f',
    belly: '#f0a080',
    cm: [25, 55]
  },
  hai: {
    name: ['der', 'Hai', 'Haie', 'Haien|Haier'],
    en: 'shark',
    price: 60,
    where: ['sea'],
    rare: 3,
    look: 'shark',
    colour: '#7f93a6',
    belly: '#e9eff4',
    cm: [120, 260]
  },
  forelle: {
    name: ['die', 'Forelle', 'Forellen', 'Forelles|Foreller'],
    en: 'trout',
    price: 7,
    where: ['river', 'lake'],
    rare: 1,
    look: 'slim',
    colour: '#8a9a4a',
    belly: '#f3d9c0',
    cm: [22, 48]
  },
  barsch: {
    name: ['der', 'Barsch', 'Barsche', 'Barschen|Bärscher'],
    en: 'perch',
    price: 7,
    where: ['river', 'lake'],
    rare: 1,
    look: 'round',
    colour: '#5f9a58',
    belly: '#f0e0a8',
    cm: [18, 45]
  },
  karpfen: {
    name: ['der', 'Karpfen', 'Karpfen', 'Karpfens|Kärpfe'],
    en: 'carp',
    price: 9,
    where: ['lake'],
    rare: 1,
    look: 'round',
    colour: '#c98a35',
    belly: '#f7dc9c',
    cm: [35, 80]
  },
  lachs: {
    name: ['der', 'Lachs', 'Lachse', 'Lachsen|Lächse'],
    en: 'salmon',
    price: 14,
    where: ['river'],
    rare: 2,
    look: 'slim',
    colour: '#e07f6a',
    belly: '#f8d8cc',
    cm: [50, 105]
  },
  hecht: {
    name: ['der', 'Hecht', 'Hechte', 'Hechten|Hechter'],
    en: 'pike',
    price: 12,
    where: ['river', 'lake'],
    rare: 2,
    look: 'slim',
    colour: '#4f8a4a',
    belly: '#e2ecc0',
    cm: [45, 110]
  },
  aal: {
    name: ['der', 'Aal', 'Aale', 'Aalen|Äler'],
    en: 'eel',
    price: 18,
    where: ['river'],
    rare: 2,
    look: 'eel',
    colour: '#5a6b52',
    belly: '#cfd6a8',
    cm: [40, 95]
  },
  goldfisch: {
    name: ['der', 'Goldfisch', 'Goldfische', 'Goldfischen|Goldfischer'],
    en: 'goldfish',
    price: 25,
    where: ['lake'],
    rare: 3,
    look: 'round',
    colour: '#ff9a2e',
    belly: '#ffe08a',
    cm: [10, 30]
  },
  wels: {
    name: ['der', 'Wels', 'Welse', 'Welsen|Welser'],
    en: 'catfish',
    price: 35,
    where: ['river', 'lake'],
    rare: 3,
    look: 'catfish',
    colour: '#6b6478',
    belly: '#d6cfd8',
    cm: [90, 220]
  },
  stoer: {
    name: ['der', 'Stör', 'Störe', 'Stören|Störer'],
    en: 'sturgeon',
    price: 45,
    where: ['river'],
    rare: 3,
    look: 'shark',
    colour: '#8a7a5f',
    belly: '#efe4c8',
    cm: [80, 200]
  },
  buntbarsch: {
    name: ['der', 'Buntbarsch', 'Buntbarsche', 'Buntbarschen|Buntbärscher'],
    en: 'cichlid',
    price: 9,
    where: ['jungle'],
    rare: 1,
    look: 'round',
    colour: '#3fa7d6',
    belly: '#ffd86b',
    cm: [10, 30]
  },
  piranha: {
    name: ['der', 'Piranha', 'Piranhas', 'Piranhen|Piranher'],
    en: 'piranha',
    price: 12,
    where: ['jungle'],
    rare: 1,
    look: 'round',
    colour: '#5d6f80',
    belly: '#e8503a',
    cm: [15, 35]
  },
  kugelfisch: {
    name: ['der', 'Kugelfisch', 'Kugelfische', 'Kugelfischen|Kugelfischer'],
    en: 'pufferfish',
    price: 22,
    where: ['jungle'],
    rare: 2,
    look: 'puffer',
    colour: '#d9b23a',
    belly: '#fff3cf',
    cm: [12, 40]
  },
  zitteraal: {
    name: ['der', 'Zitteraal', 'Zitteraale', 'Zitteraalen|Zitteräler'],
    en: 'electric eel',
    price: 38,
    where: ['jungle'],
    rare: 3,
    look: 'eel',
    colour: '#4a5fb0',
    belly: '#ffe06a',
    cm: [90, 230]
  }
};
const FISH_SHAPES = {
  round: [
    '......kkkkkk......',
    'kk..kkbbbbbbkk....',
    'kbkkbbbbbbbbbbkk..',
    'kbbbbbbdbbbbkbbbk.',
    '.kbbbbddbbbbbbbbbk',
    'kbbllldlllllbbbkk.',
    'kbkkllllllllllk...',
    'kk..kkllllllkk....',
    '......kkkkkk......'
  ],
  slim: [
    'kk....kkkkkkkk....',
    'kbkkkkbbbbbbbbkk..',
    '.kbbbbbbbbbbbkbbk.',
    '.kbbbbdbbbbbbbbbbk',
    '.kbllldlllllllbkk.',
    'kbkkkkllllllkkk...',
    'kk....kkkkkk......'
  ],
  eel: [
    '..kkk.......kkkk..',
    '.kbbbkk...kkbkbbk.',
    'kbblbbbkkkbbbbbbbk',
    'kbk.kbbbbbbllllkk.',
    'kk...kkblllkkkk...',
    '.......kkkk.......'
  ],
  flat: [
    '.....kkkkkk.......',
    '...kkbbbbbbkk.....',
    'kkkbbdbbbdbbbkk...',
    'kbbbbbbdbbbbkbbk..',
    'kbbbdbbbbbdbbkbbk.',
    'kbbbbbdbbbbbbbbk..',
    'kkkbbbbbbdbbkk....',
    '...kkbbbbbkk......',
    '.....kkkkk........'
  ],
  squid: [
    '...kkkkkk.........',
    '.kkbbbbbbkkkkkkk..',
    'kbbbbbbbbbkbbbbbk.',
    'kbbdbbbbkwkkkkkkk.',
    'kbbbbbbbbbkbbbbbbk',
    'kbbdbbbbkwkkkkkkk.',
    'kbbbbbbbbbkbbbbbk.',
    '.kkbbbbbbkkkkkkk..',
    '...kkkkkk.........'
  ],
  lobster: [
    '............kkk...',
    '.kk..kkkkkkkbbbk..',
    'kbbkkbbdbbdkbkbbk.',
    'kbbbbbbdbbdbbkkk..',
    '.kbbbbbdbbdbbbbbkk',
    'kbbbbbbdbbdbbkkk..',
    'kbbkkbbdbbdkbkbbk.',
    '.kk..kkkkkkkbbbk..',
    '............kkk...'
  ],
  shark: [
    '........kk........',
    '.......kbbk.......',
    'kk....kkbbbkkkk...',
    'kbk.kkbbbbbbbbbkk.',
    '.kbkbbbbbbbbbkbbbk',
    '.kbbbbbbbbbbbbbbbk',
    'kbbkllllllllllkwk.',
    'kbk.kkklbbkllkkk..',
    'kk.....kbk........',
    '.......kk.........'
  ],
  puffer: [
    '....k..k..k.......',
    '...kkkkkkkkk......',
    '.kkbbbbbbbbbkk....',
    'kkbbdbbdbbbbbbk...',
    'kbbbbbbbbbbkbbbk..',
    'kkbbllllllllbbbkk.',
    '.kkllllllllllllk..',
    '...kllllllllllk...',
    '....kkkkkkkkkk....',
    '.....k..k..k......'
  ],
  catfish: [
    'kk.....kkkkkkkk...',
    'kbkkkkkbbbbbbbbkk.',
    '.kbbbbbbbbbbbkbbbk',
    '.kbbbbbbbbbbbbbbbk',
    'kbbllllllllllllkk.',
    'kbkkkkkllllllkk.k.',
    'kk.....kkkkkk.k.k.'
  ]
};
const FISH_PLACES = {
    sea: 'the harbour and Hamburg',
    river: 'Der Wald and Köln',
    lake: 'Das Dorf, Das Gebirge and Zürich',
    jungle: 'Der Dschungel'
  },
  SEA_AREAS = [3, 11],
  RIVER_AREAS = [1, 12],
  NO_FISH_AREAS = [7, 8], // lava and clouds
  RARITY = [null, 'common', 'unusual', 'rare'];
/* The numbers of the mini-game. The line starts at start, every tap adds pull, and the fish takes slack back every second.
   chance and pull: common, unusual, rare */
const FISHING = {
  cast: 600,
  wait: [1500, 4500],
  react: 1500,
  start: 0.25,
  pull: [0, 0.09, 0.075, 0.06],
  slack: 0.12,
  chance: [0, 10, 4, 1.5]
};
/* The accusative after "Ich verkaufe" and "Du hast ... gefangen" */
const oneFish = ({ name: [article, name] }) => ({ der: 'einen ', die: 'eine ', das: 'ein ' })[article] + name;
for (const k in FISH) {
  const f = FISH[k],
    [article, name, plural, wrong] = f.name,
    right = oneFish(f);
  ITEMS['f_' + k] = [
    f.en,
    f.price,
    right,
    ['ein ', 'einen ', 'eine ']
      .map(a => a + name)
      .filter(x => x != right)
      .join('|'),
    plural,
    wrong,
    `${article} ${name}, die ${plural}`
  ];
}
