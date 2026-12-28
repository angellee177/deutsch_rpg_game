/* ---------- World ---------- */
const DIRECTIONS = {
  up: [0, -1],
  down: [0, 1],
  left: [-1, 0],
  right: [1, 0]
};
function placeHero() {
  player = {
    x: state.x,
    y: state.y,
    fx: state.x,
    fy: state.y,
    d: player.d || 'down',
    t: 1
  };
}
function enterArea(a, x) {
  cave = null;
  state.a = a;
  labels();
  setKiosk();
  if (a < 9) state.top = Math.max(state.top || 0, a);
  state.x = x;
  state.y = 7;
  placeHero();
  /* Preload karlsson voice so the narrator can use it for exercises */
  if (typeof prepareVoice === 'function') prepareVoice('man');
  const A = AREAS[a];
  if (typeof spawnGroundItems === 'function') spawnGroundItems(a);
  const isEliteArea = a < 9 && state.b[a];
  monsters = MAPS[a].m.map(([x, y], i) => {
    const elite = isEliteArea && Math.random() < 0.4;
    return {
      x,
      y,
      hx: x,
      hy: y,
      fx: x,
      fy: y,
      t: 1,
      n: elite ? 'Elite ' + A.mon[i % 2][0] : A.mon[i % 2][0],
      s: A.mon[i % 2][1],
      w: randomInt(2000),
      dead: 0,
      elite: elite ? 1 : 0
    };
  });
}
/* People in the bigger places stroll around their spot, and stop when the hero comes close */
function strollPeople(dt) {
  for (const o of CHARACTERS) {
    if (!o.walks || o.a != state.a) continue;
    if (o.t === undefined)
      Object.assign(o, { hx: o.x, hy: o.y, fx: o.x, fy: o.y, t: 1, w: randomInt(3000), d: 'down' });
    if (o.t < 1) o.t = Math.min(1, o.t + dt / 480);
    o.w -= dt;
    if (o.w > 0 || Math.abs(o.x - player.x) + Math.abs(o.y - player.y) < 4) continue;
    o.w = 1200 + randomInt(3200);
    const d = Object.keys(DIRECTIONS)[randomInt(4)],
      x = o.x + DIRECTIONS[d][0],
      y = o.y + DIRECTIONS[d][1];
    if (Math.abs(x - o.hx) > 2 || Math.abs(y - o.hy) > 1 || !isFree(x, y)) continue;
    Object.assign(o, { fx: o.x, fy: o.y, x, y, t: 0, d });
  }
}
const thingAt = (x, y) => {
  const a = state.a;
  let i = CHARACTERS.findIndex(n => n.a == a && n.x == x && n.y == y);
  if (i >= 0)
    return {
      npc: i
    };
  const m = monsters.find(m => !m.dead && m.x == x && m.y == y);
  if (m)
    return {
      m
    };
  if (a < 9 && !state.b[a] && x == bossX(a) && y == 7)
    return {
      boss: 1
    };
  const h = (MAPS[a].sh || []).find(h => (x == h[1] + 1 || x == h[1] + 2) && y == h[2] + 2);
  if (h)
    return {
      shop: h[0]
    };
  const tl = MAPS[a].g[y]?.[x];
  if (tl == '>' || tl == '<')
    return {
      st: tl
    };
  if (tl == 'Z')
    return {
      pas: 1
    };
  if (tl == 'L')
    return {
      lm: 1
    };
  if (a == OFFICE && tl && 'dyho'.includes(tl))
    return {
      of: tl,
      x,
      y
    };
  if (a == JUNGLE) {
    const b = beasts.find(b => b.x == x && b.y == y);
    if (b)
      return {
        beast: b
      };
    if (tl && 'bfvqclunmkpD~'.includes(tl))
      return {
        jg: tl,
        x,
        y
      };
  }
  if (typeof groundItemAt === 'function') {
    const gi = groundItemAt(x, y);
    if (gi) return { ground: gi };
  }
  i = MAPS[a].c.findIndex(c => c[0] == x && c[1] == y);
  if (i >= 0)
    return {
      chest: a + '-' + i
    };
  if (MAPS[a].g[y]?.[x] == 'W')
    return {
      well: 1
    };
};
/* Tiles that cannot be walked on */
const SOLID = 'TS~HPKWOVCG<>ZMLbfvqclunmkpDdyhoexjr';
const isFree = (x, y) => {
  const tile = MAPS[state.a].g[y]?.[x];
  if (!tile || SOLID.includes(tile)) return false;
  const thing = thingAt(x, y);
  return !thing || thing.ground;
};
function useThing(o) {
  if (o.npc >= 0) return talkTo(o.npc);
  if (o.m) return fight(o.m);
  if (o.shop) return enterShop(o.shop);
  if (o.pas) return barn();
  if (o.beast) return animal(o.beast);
  if (o.jg) return useJungleThing(o);
  if (o.of) return useOfficeThing(o);
  if (o.ground) {
    const msg = pickupGroundItem(o.ground.x, o.ground.y);
    if (msg) return explore(msg);
  }
  if (o.lm) {
    const c = CITIES[state.a - FIRST_CITY];
    return talk(c.lm, ...c.fact, [[t('continue_'), () => explore()]]);
  }
  if (o.st == '>') {
    beep(330, 262, 220);
    return delve(cave.fl + 1);
  }
  if (o.st) {
    const f = cave.fl;
    leave();
    return explore(t('climbedOut', { n: f }));
  }
  const A = AREAS[state.a];
  if (o.boss) {
    if (bossReadyFull(state.a))
      return state.a == 8 && !seenScene('pre8') ? playScene('pre8', () => fight(null, 1)) : fight(null, 1);
    if (bossReady(state.a) && !grammarGateCheck(state.a).ready) return grammarGateBlock(state.a);
    if (bossReady(state.a) && !kapitelGateCheck(state.a).ready) return kapitelGateBlock(state.a);
    return talk(A.boss.n, 'Du bist noch zu schwach!', t('bossNotReady', { quest: quest() }), [
      [t('stepBack'), () => explore()]
    ]);
  }
  if (o.well) {
    state.hp = maxHp();
    beep(440, 550, 660);
    return explore(t('wellWater'));
  }
  const cc = state.a == CAVE ? cave.ch : state.ch;
  if (cc[o.chest]) return explore(t('chestEmpty'));
  cc[o.chest] = 1;
  beep(660, 880, 990);
  if (state.a == CAVE) {
    const au = 8 + randomInt(8) + cave.fl * 2;
    state.gold += au;
    randomInt(2) ? state.pot++ : state.lup++;
    return explore(t('chestCaveCoins', { n: au }));
  }
  state.pot++;
  state.lup++;
  explore(t('chestPotionGlass'));
}
function stepHero(d) {
  tutorialEvent('walk');
  const [dx, dy] = DIRECTIONS[d],
    x = player.x + dx,
    y = player.y + dy;
  player.d = d;
  if (state.a != JUNGLE && (x >= mapW(state.a) || x < 0)) {
    if (state.a == 0 && x < 0) {
      if (!unlocked('markt')) {
        walkPath = [];
        heldDirection = null;
        return explore(t('roadToMarket', { lock: LOCKS.markt[0] }));
      }
      enterArea(TOWN, mapW(TOWN) - 2);
      return explore(t('welcomeTown'));
    }
    if (state.a == TOWN) {
      enterArea(0, 1);
      return explore(t('arrivedIn', { area: AREAS[0].id }));
    }
    const n = state.a + (x < 0 ? -1 : 1);
    if (n >= 0 && n < 9) {
      enterArea(n, x < 0 ? (state.b[n] ? mapW(n) - 2 : bossX(n) - 1) : 1);
      return (explore(t('arrivedIn', { area: AREAS[n].id })), announceUnlocks());
    }
    return;
  }
  const o = thingAt(x, y);
  if (o) {
    walkPath = [];
    heldDirection = null;
    return useThing(o);
  }
  if (!isFree(x, y)) {
    walkPath = [];
    return;
  }
  player.fx = player.x;
  player.fy = player.y;
  player.x = state.x = x;
  player.y = state.y = y;
  player.t = 0;
  if (state.a == JUNGLE) jstep();
}
function findPath(tx, ty) {
  const GW = MAPS[state.a].g[0].length,
    k = (x, y) => y * GW + x,
    from = {},
    q = [[player.x, player.y]];
  from[k(player.x, player.y)] = null;
  while (q.length) {
    const [x, y] = q.shift();
    if (x == tx && y == ty) {
      const p = [];
      let c = k(x, y);
      while (from[c]) {
        p.unshift(from[c][1]);
        c = from[c][0];
      }
      return p;
    }
    for (const d in DIRECTIONS) {
      const X = x + DIRECTIONS[d][0],
        Y = y + DIRECTIONS[d][1];
      if (X < 0 || X >= GW || from[k(X, Y)] !== undefined) continue;
      if (isFree(X, Y) || (X == tx && Y == ty && thingAt(X, Y))) {
        from[k(X, Y)] = [k(x, y), d];
        q.push([X, Y]);
      }
    }
  }
  return [];
}
