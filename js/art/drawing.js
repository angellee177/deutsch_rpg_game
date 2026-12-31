/* ---------- Drawing ---------- */
const canvas = $('cv'),
  ctx = canvas.getContext('2d');
let dirty = 1,
  zoom = 2,
  cameraX = 0,
  cameraY = 0;
function resizeCanvas() {
  const w = $('stage').clientWidth,
    h = $('stage').clientHeight;
  if (!w || !h) return;
  zoom = Math.max(1.5, Math.floor(Math.min(w / 160, h / 112)));
  zoom = Math.max(zoom, Math.ceil(w / (MAP_W * TILE)));
  canvas.width = Math.ceil(w / zoom);
  canvas.height = Math.ceil(h / zoom);
  canvas.style.width = canvas.width * zoom + 'px';
  canvas.style.height = canvas.height * zoom + 'px';
  ctx.imageSmoothingEnabled = false;
}
const resizeWatcher = new ResizeObserver(() => (dirty = 1));
resizeWatcher.observe($('stage'));
const shadow = (x, y, w) => {
  ctx.fillStyle = 'rgba(25,12,35,.3)';
  ctx.fillRect(Math.round(x - w / 2), y - 1, w, 3);
  ctx.fillRect(Math.round(x - w / 2 + 2), y + 2, w - 4, 1);
};
function drawWorld(t, dt) {
  const m = MAPS[state.a],
    w = canvas.width,
    h = canvas.height;
  if (screenMode == 'map' && state.a == JUNGLE)
    for (const o of beasts) {
      if (o.t < 1) o.t = Math.min(1, o.t + dt / 500);
      o.w -= dt;
      if (o.w < 0) {
        o.w = 1800 + randomInt(2600);
        const d = Object.values(DIRECTIONS)[randomInt(4)],
          x = o.x + d[0],
          y = o.y + d[1];
        if (
          Math.abs(x - o.hx) < 3 &&
          Math.abs(y - o.hy) < 2 &&
          MAPS[JUNGLE].g[y][x] == '.' &&
          isFree(x, y) &&
          !(x == player.x && y == player.y)
        ) {
          o.fx = o.x;
          o.fy = o.y;
          o.x = x;
          o.y = y;
          o.t = 0;
        }
      }
    }
  if (screenMode == 'map') {
    strollPeople(dt);
    if (player.t < 1) player.t = Math.min(1, player.t + dt / 165);
    if (player.t >= 1) {
      const d = heldDirection || walkPath.shift();
      if (d) stepHero(d);
    }
    if (screenMode != 'map') return;
    for (const o of monsters) {
      if (o.dead) {
        if (state.a != CAVE && t - o.dead > 25000 && !(player.x == o.hx && player.y == o.hy)) {
          Object.assign(o, {
            dead: 0,
            x: o.hx,
            y: o.hy,
            fx: o.hx,
            fy: o.hy
          });
        }
        continue;
      }
      if (o.t < 1) o.t = Math.min(1, o.t + dt / 420);
      o.w -= dt;
      if (o.w < 0) {
        o.w = 1400 + randomInt(2200);
        const d = Object.values(DIRECTIONS)[randomInt(4)],
          x = o.x + d[0],
          y = o.y + d[1];
        if (
          Math.abs(x - o.hx) < 3 &&
          Math.abs(y - o.hy) < 3 &&
          (y != 7 || state.a == CAVE || state.a == JUNGLE) &&
          isFree(x, y) &&
          !(x == player.x && y == player.y)
        ) {
          o.fx = o.x;
          o.fy = o.y;
          o.x = x;
          o.y = y;
          o.t = 0;
        }
      }
    }
  }
  const L = (o, k) => (o.t === undefined ? o[k] : o['f' + k] + (o[k] - o['f' + k]) * o.t) * TILE,
    px = L(player, 'x'),
    py = L(player, 'y'),
    cl = (v, a) => (a < 0 ? a / 2 : Math.max(0, Math.min(a, v)));
  cameraX = Math.round(cl(px + 8 - w / 2, MAPS[state.a].g[0].length * TILE - w));
  cameraY = Math.round(cl(py + 8 - h / 2, MAPS[state.a].g.length * TILE - h));
  ctx.fillStyle = INDOOR_AREAS.includes(state.a) ? AREA_COLOURS[state.a].s[2] : AREA_COLOURS[state.a].tr[0];
  ctx.fillRect(0, 0, w, h);
  ctx.save();
  ctx.translate(-cameraX, -cameraY);
  ctx.drawImage(MAP_IMAGES[state.a], 0, 0);
  const L2 = [];
  m.c.forEach(([x, y], i) =>
    L2.push([
      y * TILE,
      () => {
        const X = x * TILE,
          Y = y * TILE,
          op = (state.a == CAVE ? cave.ch : state.ch)[state.a + '-' + i];
        shadow(X + 8, Y + 14, 14);
        ctx.fillStyle = '#4a2a14';
        ctx.fillRect(X + 1, Y + 3, 14, 12);
        ctx.fillStyle = op ? '#2a160a' : '#b06a2c';
        ctx.fillRect(X + 2, Y + 4, 12, 4);
        ctx.fillStyle = '#8f5020';
        ctx.fillRect(X + 2, Y + 9, 12, 5);
        ctx.fillStyle = '#ffd03b';
        ctx.fillRect(X + 7, Y + 7, 2, 4);
      }
    ])
  );
  CHARACTERS.forEach((n, i) => {
    if (n.a != state.a) return;
    L2.push([
      n.walks ? L(n, 'y') : n.y * TILE,
      () => {
        const X = n.walks ? Math.round(L(n, 'x')) : n.x * TILE,
          Y = n.walks ? Math.round(L(n, 'y')) : n.y * TILE,
          moving = n.walks && n.t < 1,
          look = n.s[moving ? n.d : 'down'][moving ? 1 + (Math.floor(t / 160) % 2) : 0];
        shadow(X + 8, Y + 14, 12);
        ctx.drawImage(look, X + (n.cow ? 0 : 1), Y + 14 - look.height);
        if (
          (!state.npc[i] && (n.w || !n.folk)) ||
          (typeof npcHasChallenge === 'function' && npcHasChallenge(i))
        ) {
          const b = still ? 0 : Math.round(Math.sin(t / 260) * 1.5);
          ctx.fillStyle = PALETTE.k;
          ctx.fillRect(X + 5, Y - 15 + b, 6, 12);
          ctx.fillStyle = '#ffd03b';
          ctx.fillRect(X + 7, Y - 14 + b, 2, 6);
          ctx.fillRect(X + 7, Y - 6 + b, 2, 2);
        }
      }
    ]);
  });
  for (const o of monsters)
    if (!o.dead)
      L2.push([
        L(o, 'y'),
        () => {
          const X = Math.round(L(o, 'x')),
            Y = Math.round(L(o, 'y')),
            b = still ? 0 : Math.round(Math.sin(t / 240 + o.hx));
          const q = MONSTER_SPRITES[o.s];
          shadow(X + 8, Y + 14, (q.width * 0.75) | 0);
          ctx.drawImage(q, X + 8 - q.width / 2, Y + 14 - q.height + b);
        }
      ]);
  if (state.a == JUNGLE)
    for (const o of beasts)
      L2.push([
        L(o, 'y'),
        () => {
          const X = Math.round(L(o, 'x')),
            Y = Math.round(L(o, 'y')),
            q = BEAST_SPRITES[o.id],
            b = still ? 0 : Math.round(Math.sin(t / 300 + o.hx));
          shadow(X + 8, Y + 14, q.width - 2);
          ctx.drawImage(
            q,
            Math.round(X + 8 - q.width / 2),
            Y + 14 - q.height + (o.id == 'schmetterling' ? b * 2 - 5 : (b * 0.5) | 0)
          );
          if (!state.jg.an.includes(o.id)) {
            ctx.fillStyle = PALETTE.k;
            ctx.fillRect(X + 5, Y - 10, 7, 8);
            ctx.fillStyle = '#fff';
            ctx.fillRect(X + 7, Y - 9, 3, 1);
            ctx.fillRect(X + 9, Y - 8, 1, 2);
            ctx.fillRect(X + 8, Y - 6, 1, 1);
            ctx.fillRect(X + 8, Y - 4, 1, 1);
          }
        }
      ]);
  if (state.a == TOWN) {
    const cn = {
      c: 0,
      s: 0,
      h: 0
    };
    state.an.forEach(a => {
      const i = cn[a.t]++,
        X = 13 * TILE + 3 + i * 14 + (a.t == 'h' ? 4 : 0),
        Y = 12 * TILE + (a.t == 'c' ? 14 : a.t == 's' ? 21 : 30),
        q = FARM_SPRITES[a.t],
        b = still ? 0 : Math.round(Math.sin(t / 500 + i * 2 + Y));
      L2.push([Y - 14, () => ctx.drawImage(q, X - 1 + b, Y - q.height)]);
    });
  }
  if (state.a < 9 && !state.b[state.a]) {
    const s = MONSTER_SPRITES[AREAS[state.a].boss.s];
    L2.push([
      7 * TILE,
      () => {
        shadow(bossX(state.a) * TILE + 8, 7 * TILE + 14, 24);
        ctx.drawImage(
          s,
          bossX(state.a) * TILE + 8 - s.width / 2,
          8 * TILE - 1 - s.height + (still ? 0 : Math.round(Math.sin(t / 300)))
        );
      }
    ]);
  }
  L2.push([
    py + 0.1,
    () => {
      shadow(px + 8, py + 14, 12);
      ctx.drawImage(
        heroSprites[player.d][player.t < 1 ? 1 + ((player.x + player.y) % 2) : 0],
        Math.round(px) + 1,
        Math.round(py) - 2
      );
      if (piepIsHere()) drawPiep(px - 5, py - 9, 1, t);
      if (fishing) drawRod(t, px, py);
    }
  ]);
  L2.sort((a, b) => a[0] - b[0]).forEach(o => o[1]());
  ctx.restore();
  if (state.a == CAVE) {
    const X = px + 8 - cameraX,
      Y = py + 6 - cameraY,
      G = ctx.createRadialGradient(X, Y, 26, X, Y, 100);
    G.addColorStop(0, 'rgba(12,6,20,0)');
    G.addColorStop(1, 'rgba(12,6,20,.86)');
    ctx.fillStyle = G;
    ctx.fillRect(0, 0, w, h);
  }
  if (state.a == JUNGLE) drawFog(w, h);
  if (screenMode == 'map') drawGoalArrow(t, w, h);
  if (MAPS[state.a].sh)
    for (const l of $('lbs').children) {
      l.style.transform = `translate(${Math.round((l.dataset.x * TILE - cameraX) * zoom)}px,${Math.round((l.dataset.y * TILE - cameraY) * zoom)}px) translate(-50%,-100%)`;
    }
}
const SKIES = [
  ['#5db8ee', '#d3f0fa', '#9bd08a', '#6cb552'],
  ['#256b6b', '#9fd6b0', '#3b8463', '#3c7f4a'],
  ['#4a2b66', '#d9789a', '#5b4378', '#7d7494'],
  ['#3f9fe0', '#dff4fb', '#3d8fd6', '#e8cb86'],
  ['#f09a6a', '#ffe2b8', '#a88fb0', '#a9a1b8'],
  ['#6fb4e6', '#eef9ff', '#b9d6ea', '#e6f1f9'],
  ['#2f5f66', '#f0cf96', '#7a5238', '#a87343'],
  ['#3a1830', '#ef6a35', '#4a2a38', '#5e4a55'],
  ['#7f8fe8', '#ffe6f2', '#d9ccf6', '#ded5f7'],
  ['#5db8ee', '#d3f0fa', '#9bd08a', '#d8c3a5'],
  ['#1a1424', '#4a3f66', '#2b2438', '#5d566c']
];
/* Signs around the monster: armour, a coming strike, and the burst of a strong hit */
function drawBattleSigns(t, x, bottom, w, h) {
  const middle = bottom - h / 2,
    dots = (n, rx, ry, size, colour, turn) => {
      ctx.fillStyle = colour;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + turn;
        ctx.fillRect(Math.round(x + Math.cos(a) * rx), Math.round(middle + Math.sin(a) * ry), size, size);
      }
    };
  if (armoured()) dots(18, w * 0.62, h * 0.62, 3, '#dfe8f5', still ? 0 : t / 1600);
  if (battle.blast) {
    const r = 1.2 - battle.blast;
    dots(14, w * r, h * r, 4, '#ffd03b', 0.2);
    dots(14, w * r * 0.7, h * r * 0.7, 3, '#fff', 0);
  }
  if (battle.wait <= 0) {
    const y = Math.max(2, Math.round(bottom - h - 16 + (still ? 0 : Math.sin(t / 90) * 2)));
    ctx.fillStyle = '#2c1338';
    ctx.fillRect(Math.round(x) - 4, y - 2, 8, 17);
    ctx.fillStyle = '#ff5a6e';
    ctx.fillRect(Math.round(x) - 2, y, 4, 8);
    ctx.fillRect(Math.round(x) - 2, y + 10, 4, 3);
  }
}
/* Sky, hills and trees of an area. ti: the title screen */
function drawBackdrop(a, ti) {
  const w = canvas.width,
    h = canvas.height,
    q =
      SKIES[a] ||
      (a == OFFICE
        ? ['#7fa3bd', '#e6eff4', '#aebccb', '#9aa7b2']
        : a == JUNGLE
          ? ['#3f9f8a', '#d6f0b0', '#3f8a4a', '#4c9a40']
          : SKIES[0]),
    y0 = Math.round(h * (ti ? 0.7 : 0.6));
  const G = ctx.createLinearGradient(0, 0, 0, y0);
  G.addColorStop(0, q[0]);
  G.addColorStop(1, q[1]);
  ctx.fillStyle = G;
  ctx.fillRect(0, 0, w, h);
  if (a != 10 && a != OFFICE)
    fillDisc(
      ctx,
      Math.round(w * 0.18),
      Math.round(h * 0.2),
      Math.round(h * 0.09),
      a == 2 || a == 7 ? '#ffe3b0' : '#fff4c2'
    );
  const hill = (c, b, am, f, o) => {
    ctx.fillStyle = c;
    for (let x = 0; x < w; x++) {
      const y = Math.round(y0 - b - Math.sin(x / f + o) * am - Math.sin((x / f) * 2.3 + o) * am * 0.4);
      ctx.fillRect(x, y, 1, h - y);
    }
  };
  hill(q[1], h * 0.2, h * 0.07, 38, 1);
  ctx.globalAlpha = 0.5;
  hill(q[2], h * 0.2, h * 0.07, 38, 1);
  ctx.globalAlpha = 1;
  if ((a < 9 && ![1, 3, 5].includes(a)) || ti) {
    const x = Math.round(w * 0.5),
      y = Math.round(y0 - h * 0.3),
      c = ['#8d7fb0', 0, '#3b2756', 0, '#7a5f8c', 0, '#4a3026', '#28121f', '#f0b93a'][a];
    ctx.fillStyle = c;
    ctx.fillRect(x - 22, y, 44, 60);
    for (const i of [-28, 14]) {
      ctx.fillRect(x + i, y - 18, 14, 80);
      for (let j = 0; j < 14; j++)
        ctx.fillRect(x + i + 7 - Math.ceil(j / 2), y - 32 + j, Math.ceil(j / 2) * 2, 1);
    }
    for (let i = -20; i < 14; i += 8) ctx.fillRect(x + i, y - 4, 4, 4);
    ctx.fillStyle = '#ffd98a';
    ctx.fillRect(x - 23, y - 10, 3, 5);
    ctx.fillRect(x + 20, y - 10, 3, 5);
    ctx.fillRect(x - 3, y + 8, 5, 7);
  }
  hill(q[2], h * 0.06, h * 0.03, 24, 3);
  if (!INDOOR_AREAS.includes(a) && a != 7)
    for (let i = 0; i < w / 13; i++) {
      const x = i * 13 + ((i * 7) % 6),
        y = Math.round(y0 - h * 0.06 - ((i * 5) % 7));
      if (Math.abs(x - w * 0.5) < 26) continue;
      fillDisc(ctx, x, y, 7, AREA_COLOURS[a].tr[0]);
      fillDisc(ctx, x - 1, y - 2, 5, AREA_COLOURS[a].tr[1]);
    }
  ctx.fillStyle = q[3];
  ctx.fillRect(0, y0, w, h);
  ctx.fillStyle = 'rgba(255,255,255,.13)';
  for (let i = 0; i < 40; i++) ctx.fillRect((i * 53) % w, y0 + 4 + ((i * i * 7) % Math.max(1, h - y0)), 5, 1);
}
const drawPiep = (x, y, k, t) =>
  ctx.drawImage(
    PIEP_SPRITE,
    Math.round(x),
    Math.round(y + (still ? 0 : Math.sin(t / 260) * k)),
    PIEP_SPRITE.width * k,
    PIEP_SPRITE.height * k
  );
/* A story scene: the hero and Piep on the left, the other speaker on the right */
function drawScene(t) {
  drawBackdrop(scene.area);
  const w = canvas.width,
    h = canvas.height,
    k = h > 115 ? 3 : 2,
    ground = Math.round(h * 0.92),
    hop = who => (scene.talking == who && !still ? Math.abs(Math.round(Math.sin(t / 150) * 3)) : 0),
    { who } = scene;
  shadow(w * 0.24, ground - 2, 13 * k);
  ctx.drawImage(heroSprites.right[0], Math.round(w * 0.24 - 7 * k), ground - 16 * k, 14 * k, 16 * k);
  drawPiep(w * 0.24 + 6 * k, ground - 24 * k - hop('piep') * 2, k, t);
  const s = scene.person ? (scene.person.s.left || scene.person.s.down)[0] : CAST_SPRITES[who];
  if (!s) return;
  if (CAST[who]?.shadow) {
    ctx.globalAlpha = 0.8;
    ctx.drawImage(
      s,
      Math.round(w * 0.68 - (s.width * k) / 2),
      Math.round(h * 0.06),
      s.width * k,
      s.height * k
    );
    ctx.globalAlpha = 1;
    return;
  }
  shadow(w * 0.7, ground - 2, s.width * k * 0.8);
  ctx.drawImage(
    s,
    Math.round(w * 0.7 - (s.width * k) / 2),
    ground - s.height * k - hop(scene.person ? 'person' : who),
    s.width * k,
    s.height * k
  );
}
function drawBattle(t, a, sp, ti) {
  const w = canvas.width,
    h = canvas.height;
  drawBackdrop(a, ti);
  const hu = battle?.hurt > 0,
    hi = battle?.hit > 0;
  if (battle) {
    battle.hurt = Math.max(0, battle.hurt - 0.04);
    battle.hit = Math.max(0, battle.hit - 0.04);
    battle.guard = Math.max(0, battle.guard - 0.02);
    battle.blast = Math.max(0, battle.blast - 0.03);
    if (battle.rule.letters) {
      ctx.fillStyle = 'rgba(18,10,48,.45)';
      ctx.fillRect(0, 0, w, h);
    }
  }
  const s = MONSTER_SPRITES[sp],
    k = s.width > 20 ? (h > 170 ? 4 : h > 115 ? 3 : 2) : h > 115 ? 3 : 2,
    bob = still ? 0 : Math.round(Math.sin(t / 330) * 2),
    by = Math.round(h * 0.86),
    fx =
      Math.round(w * 0.7 - (s.width * k) / 2) +
      (hi && !still ? randomInt(5) - 2 : 0) -
      (hu && !still ? 8 : 0);
  shadow(w * 0.7, by - 2, (s.width * k * 0.8) | 0);
  const alive = !battle || battle.hp > 0;
  if (alive && battle?.changed && battle.rule.split) {
    const z = Math.max(1, Math.min(k - 1, Math.floor((w * 0.56) / (s.width * 2.1))));
    for (const side of [-0.55, 0.55])
      ctx.drawImage(
        s,
        Math.round(w * 0.7 + (side - 0.5) * s.width * z),
        by - s.height * z + (side < 0 ? bob : -bob),
        s.width * z,
        s.height * z
      );
  } else if (alive) ctx.drawImage(s, fx, by - s.height * k + bob, s.width * k, s.height * k);
  if (battle && alive) drawBattleSigns(t, w * 0.7, by, s.width * k, s.height * k);
  if (hi) {
    ctx.fillStyle = '#fff';
    for (let i = 0; i < 5; i++)
      ctx.fillRect(Math.round(w * 0.7 - 20 + i * 9), Math.round(by - s.height * k * 0.6 - 10 + i * 7), 12, 2);
  }
  const c = heroSprites[ti ? 'right' : 'right'][0],
    hk = h > 115 ? 3 : 2,
    hx = Math.round(w * 0.24 - 7 * hk) + (hi && !still ? 10 : 0) + (hu && !still ? randomInt(5) - 3 : 0),
    hy = Math.round(h * 0.94);
  shadow(w * 0.24, hy - 2, 13 * hk);
  ctx.drawImage(c, hx, hy - 16 * hk, 14 * hk, 16 * hk);
  if (battle?.guard) {
    ctx.globalAlpha = Math.min(1, battle.guard * 1.5);
    ctx.fillStyle = '#2c1338';
    ctx.fillRect(hx + 15 * hk, hy - 15 * hk, 5 * hk, 13 * hk);
    ctx.fillStyle = '#8fd0ff';
    ctx.fillRect(hx + 16 * hk, hy - 14 * hk, 3 * hk, 11 * hk);
    ctx.globalAlpha = 1;
  }
  if (battle && piepIsHere()) drawPiep(hx - 7 * hk, hy - 21 * hk, hk, t);
  drawGear(ctx, hx, hy, hk);
}
let lastFrameTime = 0;
function gameLoop(t) {
  if (dirty) {
    dirty = 0;
    resizeCanvas();
  }
  document.body.classList.toggle('walk', screenMode == 'map');
  $('ov').hidden = screenMode != 'map';
  $('lbs').hidden =
    !MAPS[state.a].sh || screenMode == 'title' || !!currentShop || !!battle || !!scene || !!catchView;
  const dt = Math.min(60, t - lastFrameTime);
  lastFrameTime = t;
  updateFishing(dt);
  updateRodButton();
  if (canvas.width > 1) {
    if (screenMode == 'title') drawBattle(t, 0, 'dragon', 1);
    else if (currentShop) drawShop(t);
    else if (battle) drawBattle(t, state.a, battle.s);
    else if (scene) drawScene(t);
    else if (catchView) drawCatch(t);
    else drawWorld(t, dt);
  }
  requestAnimationFrame(gameLoop);
}
