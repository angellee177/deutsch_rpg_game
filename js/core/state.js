/* ---------- State ---------- */
const fresh = () => ({
  v: 1,
  a: 0,
  x: 2,
  y: 7,
  hp: 36,
  lv: 1,
  xp: 0,
  pot: 2,
  lup: 2,
  w: {},
  npc: {},
  k: Array(9).fill(0),
  b: Array(9).fill(0),
  ch: {},
  g: {},
  lang: 'en',
  snd: 1,
  gold: 20,
  lk: {
    h: '#c8502a',
    o: '#2f6fd0',
    c: 0,
    s: 'short'
  },
  own: [],
  bf: {},
  deep: 0,
  jg: {
    pl: [],
    br: 0,
    ma: 0,
    vi: 0,
    dn: 0,
    an: [],
    fog: '',
    t: null
  },
  inv: {},
  an: [],
  pd: {},
  ct: {},
  dy: {
    d: 0,
    st: 0
  },
  dg: 10,
  kp: 0,
  wl: null,
  xr: {},
  tm: 0,
  fi: {},
  gt: {},
  ks: {},
  kq: {},
  qm: {},
  nc: {},
  mj: [],
  pr: { total: 0, good: 0, best: 0, streak: 0 },
  ach: [],
  qd: { d: 0, quests: [], progress: {}, streak: 0, done: false },
  tk: [],
  eq: { w: 'holz', r: 'hemd', t: '' },
  og: [],
  sk: {},
  hs: {},
  tu: 0,
  old: 0,
  seen: [],
  st: { s: [], h: {}, en: 1, from: 0 }
});
let state = fresh(),
  saved = null,
  screenMode = 'title',
  monsters = [],
  player = {},
  walkPath = [],
  goal = null,
  heldDirection = null,
  battle = null,
  lastWordIndex = -1;
const maxHp = () =>
    30 +
    (window.XP_LEVELS_DB?.[state.lv]?.hp_bonus || 6 * state.lv) +
    (state.bf?.m ? 30 : 0) +
    (state.jg?.dn ? 10 : 0) +
    bonus('hp'),
  xpNeeded = () =>
    window.XP_LEVELS_DB?.[state.lv]?.xp_required ||
    XP_STEPS.base + XP_STEPS.level * state.lv + XP_STEPS.square * state.lv ** 2,
  lessonsDone = a => CHARACTERS.filter((n, i) => n.a == a && !n.folk && state.npc[i]).length,
  lessonsTotal = a => CHARACTERS.filter(n => n.a == a && !n.folk).length,
  bossReady = a => a < 9 && lessonsDone(a) == lessonsTotal(a) && state.k[a] >= 4;
/* Grammar gate: check whether all required grammar topics for a level are passed (80%+) */
const grammarGateCheck = a => {
  const level = typeof LEVEL_GATE_AREA !== 'undefined' && LEVEL_GATE_AREA[a];
  if (!level) return { ready: true, missing: [], total: 0, passed: 0 };
  const required = GRAMMAR_GATE[level] || [];
  const missing = required.filter(id => {
    const o = topic(id);
    if (!o) return false;
    return !(state.gt[id]?.b >= o.t[3].length * 0.8);
  });
  return {
    ready: missing.length === 0,
    missing,
    total: required.length,
    passed: required.length - missing.length
  };
};
/* Kapitel progress: a chapter is "covered" when the player gets enough quick and strong answers right */
const KAPITEL_THRESHOLD = { q: 6, s: 4 };
const kapitelCovered = id => {
  const r = state.ks?.[id];
  return r && r.q >= KAPITEL_THRESHOLD.q && r.s >= KAPITEL_THRESHOLD.s;
};
const kapitelCoveredCount = area =>
  window.KAPITEL_DATA ? window.KAPITEL_DATA.filter(k => k.area === area && kapitelCovered(k.id)).length : 0;
const allKapitelCovered = () => !window.KAPITEL_DATA || window.KAPITEL_DATA.every(k => kapitelCovered(k.id));
/* Kapitel gate: the area-2 boss requires all 12 Kapitel to be covered */
const kapitelGateCheck = a => {
  if (a !== 2 || !window.KAPITEL_DATA) return { ready: true, missing: [], total: 0, passed: 0 };
  const all = window.KAPITEL_DATA;
  const missing = all.filter(k => !kapitelCovered(k.id));
  return { ready: missing.length === 0, missing, total: all.length, passed: all.length - missing.length };
};
const bossReadyFull = a => bossReady(a) && grammarGateCheck(a).ready && kapitelGateCheck(a).ready;
const useCapability = n => {
  try {
    return Promise.resolve(window.claude?.use ? window.claude.use(n) : null).catch(() => null);
  } catch (e) {
    return Promise.resolve(null);
  }
};
