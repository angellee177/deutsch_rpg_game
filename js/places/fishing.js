/* ---------- Fishing ----------
   The round rod button appears next to water. Phases: cast -> wait -> bite (keep tapping) -> caught or lost. */
let fishing = null, // {phase, time, x, y, dx, dy, wait, line, taps}
  catchView = null; // the picture with the fish in the hand: {fish, size}
const isWater = (x, y) =>
  !NO_FISH_AREAS.includes(state.a) && !!MAPS[state.a].g[y]?.[x] && [...MAPS[state.a].g[y][x]].includes('~');
/* The side with water, looking first where the hero is facing */
function waterSide() {
  return [player.d, ...Object.keys(DIRECTIONS)].find(d => {
    const [dx, dy] = DIRECTIONS[d] || [0, 0];
    return (dx || dy) && isWater(player.x + dx, player.y + dy);
  });
}
const canFish = () => screenMode == 'map' && !tutorialOn() && player.t >= 1 && !!waterSide();
function vibrate(pattern) {
  try {
    navigator.vibrate?.(pattern);
  } catch (e) {}
}
const fishText = (de, en) =>
  showPanel(
    `<p class="who">Angeln</p><p class="de" lang="de" role="status">${de}</p><p>${en}</p><div class="row"><button id="fx">Aufhören (stop)</button></div>`,
    { '#fx': () => explore() }
  );
function setPhase(phase) {
  fishing.phase = phase;
  fishing.time = 0;
}
function castRod() {
  const d = waterSide();
  if (!d) return;
  const [dx, dy] = DIRECTIONS[d];
  let n = 1;
  while (n < 3 && isWater(player.x + dx * (n + 1), player.y + dy * (n + 1))) n++;
  player.d = d;
  screenMode = 'fish';
  heldDirection = null;
  walkPath = [];
  catchView = null;
  const [least, most] = FISHING.wait;
  fishing = {
    dx,
    dy,
    x: player.x + dx * n,
    y: player.y + dy * n,
    wait: least + randomInt(most - least),
    line: FISHING.start,
    fish: pickFish()
  };
  setPhase('cast');
  updateHud();
  beep(520, 390, 260);
  say('Die Angel fliegt ins Wasser.');
  fishText('Die Angel fliegt ins Wasser.', 'Wait until the rod shakes.');
}
const waterKind = () =>
  state.a == JUNGLE
    ? 'jungle'
    : SEA_AREAS.includes(state.a)
      ? 'sea'
      : RIVER_AREAS.includes(state.a)
        ? 'river'
        : 'lake';
/* Rare fish bite less often */
function pickFish() {
  const list = Object.keys(FISH).filter(k => FISH[k].where.includes(waterKind()));
  let r = Math.random() * list.reduce((n, k) => n + FISHING.chance[FISH[k].rare], 0);
  return list.find(k => (r -= FISHING.chance[FISH[k].rare]) <= 0) || list[0];
}
/* One tap on the round button */
function tapRod() {
  if (!fishing) return canFish() && castRod();
  if (fishing.phase == 'wait' && fishing.time > 500)
    return endFishing('Zu früh! Da war noch kein Fisch.', 'Too early! There was no fish yet.');
  if (fishing.phase != 'bite') return;
  fishing.line += FISHING.pull[FISH[fishing.fish].rare];
  fishing.taps = performance.now();
  vibrate(35);
  if (fishing.line >= 1) landFish();
}
function endFishing(de, en) {
  beep(200, 140);
  explore(bilingual(de, en));
}
/* Runs on every frame. Waits while another page covers the game. */
function updateFishing(dt) {
  const f = fishing;
  if (!f || isCovered()) return;
  f.time += dt;
  if (f.phase == 'cast' && f.time > FISHING.cast) {
    setPhase('wait');
    fishText('Warte …', 'Wait. Do not pull yet.');
  } else if (f.phase == 'wait' && f.time > f.wait) {
    setPhase('bite');
    vibrate([200, 80, 200, 80, 300]);
    beep(880, 660, 880);
    say('Ein Fisch! Zieh!');
    fishText(
      'Ein Fisch! Zieh!',
      FISH[f.fish].rare > 2
        ? 'It is a strong one! Tap as fast as you can.'
        : 'A fish! Keep tapping the round button.'
    );
  } else if (f.phase == 'bite') {
    if (Math.floor(f.time / 700) != Math.floor((f.time - dt) / 700)) vibrate(120);
    if (f.time > FISHING.react) f.line -= (FISHING.slack * dt) / 1000;
    if (f.line <= 0) endFishing('Der Fisch ist weg!', 'The fish got away. Tap faster next time.');
  }
}
function landFish() {
  const k = fishing.fish,
    fish = FISH[k],
    [article, name] = fish.name,
    [least, most] = fish.cm,
    size = least + randomInt(most - least + 1),
    first = !state.fi[k],
    record = !first && size > state.fi[k];
  fishing = null;
  screenMode = 'talk';
  catchView = { fish: k, size, from: performance.now() };
  state.fi[k] = Math.max(size, state.fi[k] || 0);
  giveItem('f_' + k);
  save();
  vibrate([60, 60, 60, 60, 250]);
  beep(660, 880, 1040, 1320);
  const de = `Du hast ${oneFish(fish)} gefangen!`,
    news = first ? 'New in your fish book!' : record ? 'Your longest one so far!' : '';
  say(de);
  showPanel(
    `<p class="de" lang="de">${de}</p><p>${news ? `<span class="tag">${news}</span> ` : ''}You caught a${/^[aeiou]/.test(fish.en) ? 'n' : ''} ${fish.en}: <b lang="de"><span class="${article}">${article}</span> ${name}</b>, ${size} cm, ${fish.price} coins. It is in your bag now.</p><div class="row"><button class="go" id="fa">Noch einmal angeln (again)</button><button id="fb2">Tasche öffnen (bag)</button><button id="fx">Weitergehen (walk on)</button></div>`,
    {
      '#fa': castRod,
      '#fb2': () => {
        explore();
        openBag();
      },
      '#fx': () => explore()
    }
  );
}

/* The round button */
const rodButton = $('rod');
let rodLook = '';
function updateRodButton() {
  $('bag').hidden = !canOpenBag();
  $('bag').classList.toggle('dot', skillPoints() > 0);
  const look = fishing ? fishing.phase : canFish() ? 'ready' : '';
  if (look != rodLook) {
    rodLook = look;
    rodButton.hidden = !look;
    rodButton.className = look;
    rodButton.setAttribute('aria-label', look == 'bite' ? 'Pull the rod' : 'Fishing rod');
    $('cv').classList.toggle('shake', look == 'bite');
    document.body.classList.toggle('pads', padsOn());
  }
  if (fishing) rodButton.style.setProperty('--line', Math.max(0, Math.min(1, fishing.line)) * 360 + 'deg');
}
// pointerdown, so that fast tapping counts every tap; click is for the keyboard
rodButton.onpointerdown = e => {
  e.preventDefault();
  tapRod();
};
rodButton.onclick = e => e.detail == 0 && tapRod();
rodButton.oncontextmenu = e => e.preventDefault();
addEventListener('keydown', e => {
  if (e.repeat && fishing && (e.key == 'Enter' || e.key == ' ')) return e.preventDefault();
  if (e.repeat || isCovered()) return;
  if (e.key.toLowerCase() == 'f' && (fishing || canFish())) tapRod();
  else if (e.key == ' ' && fishing) {
    e.preventDefault();
    tapRod();
  }
});

/* ---------- Pictures ---------- */
/* Rod, line and float on the map. px, py: the hero's place in pixels */
function drawRod(t, px, py) {
  const f = fishing,
    bite = f.phase == 'bite',
    shake = bite && !still ? randomInt(3) - 1 : 0,
    side = f.dx || 1,
    hand = [px + 8 + side * 5, py + 9],
    tip = [px + 8 + side * 5 + (f.dx ? f.dx * 10 : 4) + shake, py - 4 + f.dy * 5 + (bite ? 3 : 0) + shake],
    go = f.phase == 'cast' ? Math.min(1, f.time / FISHING.cast) : 1,
    end = [f.x * TILE + 8, f.y * TILE + 8],
    pulled = bite ? Math.max(0, f.line - FISHING.start) * 0.8 : 0,
    x = tip[0] + (end[0] - tip[0]) * go * (1 - pulled) + (bite && !still ? Math.sin(t / 45) * 2 : 0),
    y =
      tip[1] +
      (end[1] - tip[1]) * go * (1 - pulled) -
      Math.sin(go * Math.PI) * 14 +
      (f.phase == 'wait' && !still ? Math.sin(t / 350) : 0),
    dots = (from, to, sag, colour, size) => {
      const n = Math.ceil(Math.hypot(to[0] - from[0], to[1] - from[1]));
      ctx.fillStyle = colour;
      for (let i = 0; i <= n; i++) {
        const k = i / (n || 1);
        ctx.fillRect(
          Math.round(from[0] + (to[0] - from[0]) * k),
          Math.round(from[1] + (to[1] - from[1]) * k + Math.sin(k * Math.PI) * sag),
          size,
          size
        );
      }
    };
  dots(tip, [x, y], bite ? 0 : 4, '#fff', 1);
  dots(hand, tip, 0, '#241030', 2);
  dots(hand, tip, 0, '#c98a4a', 1);
  if (go == 1) {
    const ring = bite ? 5 + (Math.floor(t / 90) % 4) : 4 + (Math.floor(t / 400) % 3);
    ctx.fillStyle = 'rgba(255,255,255,.85)';
    ctx.fillRect(Math.round(x) - ring, Math.round(y) + 2, 3, 1);
    ctx.fillRect(Math.round(x) + ring - 2, Math.round(y) + 2, 3, 1);
    if (bite)
      for (let i = 0; i < 6; i++)
        ctx.fillRect(Math.round(x) + randomInt(14) - 7, Math.round(y) - randomInt(8), 1, 2);
  }
  ctx.fillStyle = '#241030';
  ctx.fillRect(Math.round(x) - 2, Math.round(y) - 2, 4, 5);
  ctx.fillStyle = '#e63a5c';
  ctx.fillRect(Math.round(x) - 1, Math.round(y) - 1, 2, 2);
  ctx.fillStyle = '#fff';
  ctx.fillRect(Math.round(x) - 1, Math.round(y) + 1, 2, 1);
}
/* The hero with the rod in the left hand and the fish in the right hand. The hero looks at us, so left is on the right. */
const fishPictures = {};
function fishPicture(k) {
  const { look, colour, belly } = FISH[k];
  return (fishPictures[k] ||= makeSprite(FISH_SHAPES[look], {
    ...PALETTE,
    b: colour,
    l: belly,
    d: darker(colour)
  }));
}
/* The normal picture has its arms down. Here they are raised, so remove them first. */
function heroWithoutArms() {
  const c = document.createElement('canvas');
  c.width = 14;
  c.height = 16;
  const g = c.getContext('2d');
  g.drawImage(heroSprites.down[0], 0, 0);
  for (const [edge, line, body] of [
    [0, 2, 3],
    [12, 11, 10]
  ]) {
    g.clearRect(edge, 8, 2, 5);
    g.fillStyle = PALETTE.k;
    g.fillRect(line, 9, 1, 4);
    g.fillStyle = state.lk.o;
    g.fillRect(body, 9, 1, 3);
  }
  return c;
}
function drawCatch(t) {
  const w = canvas.width,
    h = canvas.height,
    shore = Math.round(h * 0.72),
    k = Math.max(2, Math.floor(Math.min(h / 30, w / 46))),
    { fish, from } = catchView,
    F = (colour, x, y, a, b) => {
      ctx.fillStyle = colour;
      ctx.fillRect(Math.round(x), Math.round(y), Math.round(a), Math.round(b));
    };
  F('#8fd6f2', 0, 0, w, h * 0.4);
  F('#d3f0fa', 0, h * 0.3, w, h * 0.1);
  F('#3d8fd6', 0, h * 0.4, w, h);
  for (let i = 0; i < 26; i++)
    F(
      '#7cc0f0',
      ((i * 47) % w) + (still ? 0 : Math.sin(t / 700 + i) * 3),
      h * 0.43 + ((i * 29) % (h * 0.28)),
      9,
      1
    );
  F('#d9c58a', 0, shore, w, 3);
  F('#6cb552', 0, shore + 3, w, h);
  const x = Math.round(w / 2 - 7 * k),
    y = Math.round(h * 0.94 - 16 * k),
    P = (colour, a, b, c, d) => F(colour, x + a * k, y + b * k, c * k, d * k),
    cloth = state.lk.o,
    skin = PALETTE.s,
    ink = PALETTE.k;
  // Rod in the left hand (right side of the picture), with its line
  for (let i = -3; i < 15; i++) P(ink, 15 + i * 0.3 - 0.3, 8 - i, 1.6, 1.3);
  for (let i = -3; i < 15; i++) P('#c98a4a', 15 + i * 0.3, 8 - i, 1, 1.05);
  F('#fff', x + 19.7 * k, y - 6 * k, 1, 13 * k);
  P('#e63a5c', 19.3, 7, 1, 1);
  shadow(w / 2, h * 0.94 - 2, 14 * k);
  ctx.drawImage(heroWithoutArms(), x, y, 14 * k, 16 * k);
  for (const side of [0, 1]) {
    const m = (a, len) => (side ? a : 14 - a - len);
    P(ink, m(11, 5), 7, 5, 4);
    P(cloth, m(11, 3), 8, 3, 2);
    P(skin, m(14, 1), 8, 1, 2);
  }
  const s = fishPicture(fish),
    grow = still ? 1 : Math.min(1, (performance.now() - from) / 350),
    fw = Math.round(18 * k * 0.8 * grow),
    fh = Math.round(s.height * k * 0.8 * grow),
    wag = still ? 0 : Math.round(Math.sin(t / 130) * k * 0.4);
  ctx.drawImage(s, Math.round(x - 0.5 * k - fw * 0.75), Math.round(y + 5 * k - fh / 2 + wag), fw, fh);
  P(skin, -1.4, 7.4, 1.6, 1.6);
  if (piepIsHere()) drawPiep(x + 3 * k, y - 8 * k, Math.max(2, k - 2), t);
}
