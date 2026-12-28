/* ---------- Guided start, unlocking and the objective arrow ----------
   S.tu: 0 walk, 1 learn, 2 fight, 3 open the book, 4 or more finished. S.old: saves from before unlocking existed keep everything open. */
const LOCKS = {
  markt: ['Finish the first steps with the people of Das Dorf.', () => state.tu > 3 || state.top > 0],
  dschungel: ['Beat the boss of Das Dorf and enter Der Wald.', () => state.top > 0],
  city: ['Beat the boss of Der Wald and enter Die Burg.', () => state.top > 1],
  buero: ['Beat the boss of Die Burg and reach level A2.', () => state.top > 2],
  speak: ['Beat the boss of Die Burg and reach level A2.', () => state.top > 2]
};
const lockOf = id => (LOCKS[id] ? id : CITIES.some(c => c.id == id) ? 'city' : ''),
  unlocked = id => {
    const k = lockOf(id);
    return !k || state.old || LOCKS[k][1]();
  };
const NEWS = {
  markt: 'Die Marktstadt is open! Walk west out of Das Dorf, or use the World map.',
  dschungel: 'Der Dschungel is open! Find it on the World map.',
  city: 'Six real cities are open! Travel there by train from the World map.',
  speak: 'The speaking exam hall is open! Use the Speak button at the top.',
  buero: 'Das Büro is open! Learn work words there. Find it on the World map.'
};
function announceUnlocks() {
  if (state.old) return;
  for (const k in NEWS)
    if (!state.seen.includes(k) && LOCKS[k][1]()) {
      state.seen.push(k);
      save();
      toast(NEWS[k]);
      return void setTimeout(announceUnlocks, 7500);
    }
}
let steps = 0;
const tutorialOn = () => state.tu < 4 && state.a < 9,
  firstNew = () => CHARACTERS.find((n, i) => n.a == state.a && !n.folk && !state.npc[i]);
function tutorialEvent(ev) {
  if (state.tu > 3) return;
  if (ev == 'walk' && state.tu == 0 && ++steps >= 3) {
    state.tu = 1;
    const h = heldDirection,
      p = walkPath;
    explore();
    heldDirection = h;
    walkPath = p;
  } else if (ev == 'learn' && state.tu < 2) state.tu = 2;
  else if (ev == 'win' && state.tu == 2) {
    state.tu = 3;
    $('toast').hidden = true;
  } else if (ev == 'book' && state.tu == 3) {
    state.tu = 4;
    state.gold += 10;
    beep(520, 660, 880, 1040);
    explore(
      'Well done, you know the basics! You got 10 coins. The yellow arrow always shows your next goal.'
    );
    announceUnlocks();
  }
}
const tuText = () => {
  const n = firstNew()?.n || 'a villager',
    t = padsOn();
  return [
    [
      `Walk around`,
      t
        ? 'Drag on the map or hold an arrow button.'
        : 'Use the arrow keys or WASD, or click a place on the map.'
    ],
    [`Learn your first words`, `Follow the yellow arrow and walk up to ${n}.`],
    ['Fight a monster', 'Walk up to the monster under the arrow. Right answers attack it.'],
    ['Look at your words', 'Press Book at the top to see everything you have learned.']
  ][state.tu];
};
/* Where the player should go next, in tiles */
function findGoal() {
  const a = state.a,
    near = () => {
      let r = null,
        d = 1e9;
      for (const m of monsters)
        if (!m.dead) {
          const q = Math.abs(m.x - player.x) + Math.abs(m.y - player.y);
          if (q < d) {
            d = q;
            r = m;
          }
        }
      return r;
    };
  if (a < 9) {
    if (tutorialOn()) {
      if (state.tu == 0 || state.tu == 3) return null;
      if (state.tu == 2) return near();
    }
    const n = firstNew();
    if (n) return n;
    if (!state.b[a])
      return state.k[a] < 4
        ? near()
        : {
            x: bossX(a),
            y: 7
          };
    return a < 8
      ? {
          x: mapW(a) - 1,
          y: 7
        }
      : null;
  }
  if (a >= FIRST_CITY && a < JUNGLE)
    return CHARACTERS.find(n => n.a == a && !(state.ct[n.city] || []).includes(n.k));
  if (a == OFFICE)
    return (
      firstNew() ||
      (state.tk.length < OFFICE_DATA.tickets.length
        ? {
            x: 8,
            y: 1
          }
        : null)
    );
  if (a == JUNGLE) {
    const j = state.jg;
    return !j.br
      ? j.pl.length > 2
        ? {
            x: 22,
            y: 16
          }
        : null
      : !j.ma
        ? j.t
          ? null
          : {
              x: 24,
              y: 12
            }
        : !j.vi
          ? {
              x: 30,
              y: 8
            }
          : !j.dn
            ? plate
              ? plate.ok
                ? {
                    x: 36,
                    y: 5
                  }
                : null
              : {
                  x: 34,
                  y: 8
                }
            : null;
  }
  return null;
}
function drawGoalArrow(t, w, h) {
  const o = findGoal();
  if (!o) return;
  const b = still ? 0 : Math.round(Math.sin(t / 170) * 2),
    fx = o.t < 1 && o.fx !== undefined ? o.fx + (o.x - o.fx) * o.t : o.x,
    fy = o.t < 1 && o.fy !== undefined ? o.fy + (o.y - o.fy) * o.t : o.y;
  let x = fx * TILE + 8 - cameraX,
    y = fy * TILE - 20 - cameraY;
  const top = 16,
    inx = x > 10 && x < w - 10,
    iny = y > top && y < h - 12,
    tri = (x, y, dx, dy) => {
      for (const [c, g2] of [
        ['#2c1338', 2],
        ['#ffd03b', 0]
      ])
        for (let i = 0; i < 7 + g2; i++) {
          const q = 6 + g2 - i + (g2 ? 0 : 0);
          ctx.fillStyle = c;
          if (dy)
            ctx.fillRect(
              Math.round(x - q),
              Math.round(y + (i - (g2 ? 1 : 0)) * dy - (dy < 0 ? 1 : 0)),
              q * 2 + 1,
              1
            );
          else
            ctx.fillRect(
              Math.round(x + (i - (g2 ? 1 : 0)) * dx - (dx < 0 ? 1 : 0)),
              Math.round(y - q),
              1,
              q * 2 + 1
            );
        }
    };
  if (inx && iny) return tri(x, y + b, 0, 1);
  const X = Math.max(12, Math.min(w - 14, x)),
    Y = Math.max(top + 4, Math.min(h - 16, y + 20)),
    ox = x - w / 2,
    oy = y - h / 2;
  Math.abs(ox) / w > Math.abs(oy) / h
    ? tri(ox > 0 ? w - 14 + b : 14 - b, Y, ox > 0 ? 1 : -1, 0)
    : tri(X, oy > 0 ? h - 14 + b : top + 6 - b, 0, oy > 0 ? 1 : -1);
}
function explore(msg) {
  screenMode = 'map';
  currentShop = null;
  if (pendingCloudSave && !pendingCloudSave.seen) {
    pendingCloudSave.seen = 1;
    setTimeout(askWhichSave);
  }
  heldDirection = null;
  walkPath = [];
  goal = null;
  battle = null;
  scene = null;
  chat = null;
  fishing = null;
  catchView = null;
  $('foe').hidden = true;
  $('ttl').hidden = true;
  updateHud();
  save();
  const P = padsOn(),
    bs = boostText(),
    tl = tutorialOn() ? tuText() : null,
    tools = `${state.a == JUNGLE ? '<button id="dig" class="go">Graben (dig)</button><button id="nb">Notizbuch</button>' : ''}${P && state.hp >= maxHp() ? '' : `<button id="up" ${state.pot && state.hp < maxHp() ? '' : 'disabled'}>${P ? 'Potion' : 'Drink potion'} (${state.pot})</button>`}`,
    hint =
      state.a == OFFICE
        ? 'Talk to colleagues, fix bugs, and open the ticket board at the top.'
        : state.a == JUNGLE
          ? 'Walk into things to use them: bushes, fruit trees, animals. Fish with the round button next to the river.'
          : state.a == TOWN || state.a >= FIRST_CITY
            ? 'Walk up to people to chat, or through a door to go in.'
            : 'Walk up to villagers to learn and to monsters to fight.',
    pad = `<div class="pad"><i></i><button data-d="up" aria-label="Up">${arrow(0)}</button><i></i><button data-d="left" aria-label="Left">${arrow(-90)}</button><button data-d="down" aria-label="Down">${arrow(180)}</button><button data-d="right" aria-label="Right">${arrow(90)}</button></div>`,
    EV = {
      '#dig': dig,
      '#nb': notebook,
      '#up': () => {
        potion();
        explore('You drank a potion and recovered HP.');
      },
      '#sk': () => {
        state.tu = 4;
        explore('Tutorial skipped. The yellow arrow always shows your next goal.');
        announceUnlocks();
      }
    };
  const qh = !tl && typeof questStatusHtml === 'function' ? questStatusHtml() : '';
  showPanel(
    `<div class="ex">${tl ? `<p class="who" id="q"><span class="tag">Step ${state.tu + 1} of 4</span> ${tl[0]}</p>${msg ? `<p>${msg}</p>` : ''}<p>${tl[1]}</p>` : `<p class="who" id="q">${quest()}</p><p>${msg || hint}</p>`}${bs ? `<p class="sm">Boosts: ${bs}</p>` : ''}${qh}${!tl && !P ? '<p class="sm">Move with the arrow keys or WASD, or click the map.</p>' : ''}${P && !tl ? '' : `<div class="row tools">${P ? '' : tools}${tl ? '<button id="sk">Skip the tutorial</button>' : ''}</div>`}</div>`,
    EV
  );
  $('ov').innerHTML = P ? `<div class="ovt">${tools}</div>${pad}` : '';
  for (const k in EV) for (const e of $('ov').querySelectorAll(k)) e.onclick = () => EV[k](e);
  $('bBook').classList.toggle('pulse', tutorialOn() && state.tu == 3);
  for (const b of $('ov').querySelectorAll('[data-d]')) {
    b.onpointerdown = e => {
      e.preventDefault();
      heldDirection = b.dataset.d;
      walkPath = [];
    };
    b.onpointerup = b.onpointerleave = b.onpointercancel = () => (heldDirection = null);
    b.oncontextmenu = e => e.preventDefault();
  }
  continueStory(msg);
}
const potion = () => {
  if (!state.pot) return;
  state.pot--;
  state.hp = Math.min(maxHp(), state.hp + 25);
  beep(520, 660, 780);
  updateHud();
  save();
};
function talk(who, de, id, btns) {
  screenMode = 'talk';
  heldDirection = null;
  walkPath = [];
  updateHud();
  say(de, voiceOf(who));
  showPanel(
    `<p class="who">${who}</p><p class="de">${de}</p><p>${id}</p><div class="row">${btns.map((b, i) => `<button data-i="${i}" class="${i ? '' : 'go'}">${b[0]}</button>`).join('')}</div>`,
    {
      '[data-i]': e => btns[e.dataset.i][1]()
    }
  );
}
function talkTo(i) {
  if (CHARACTERS[i].jr) return ranger();
  if (CHARACTERS[i].sch)
    return talk(
      'Herr Komma',
      'Willkommen in der Sprachschule!',
      'Welcome to the grammar school! Here you can practise every topic on the way to B2.',
      [
        [
          'Open the grammar school',
          () => {
            explore();
            school();
          }
        ],
        ['Not now', () => explore()]
      ]
    );
  if (typeof trackQuest === 'function') trackQuest('npcs');
  if (CHARACTERS[i].folk && !CHARACTERS[i].w) return chatWith(CHARACTERS[i]);
  const n = CHARACTERS[i],
    L = n.gr ? grammar : lesson;
  state.npc[i]
    ? talk(n.n, ...n.b, [
        ...(n.folk
          ? [['Quiz me!', () => (typeof aiChatWith === 'function' ? aiChatWith(n) : chatWith(n))]]
          : []),
        ...(askClaude ? [['Chat in German', () => freeChat(n)]] : []),
        ['Continue the adventure', () => explore()],
        ...(n.n == 'Prüferin Adam' ? [['Practise Lesen and Hören', examPractice]] : []),
        ['Repeat the lesson', () => L(i, 0)]
      ])
    : talk(n.n, ...n.t, [['Start learning', () => L(i, 0)]]);
}
function lesson(i, j) {
  const n = CHARACTERS[i],
    l = WORDS.slice(...n.w),
    w = l[j];
  screenMode = 'talk';
  say(w.full);
  showPanel(
    `<p>${n.n}, word ${j + 1} of ${l.length}</p><p class="word" lang="de">${wordHtml(w)}</p><p class="de">${w.id}</p><p>${w.art ? (w.pl ? 'Plural: die ' + w.pl : 'Not usually used in the plural') + '. Learn it together with its article.' : w.k == 'v' ? 'Verb, infinitive form.' : w.k == 'a' ? 'Adjective.' : 'Phrase or function word.'}</p><div class="row"><button class="go" id="nx">${j < l.length - 1 ? 'Next word' : 'Done'}</button><button id="sp">Listen</button>${j ? '<button id="pv">Back</button>' : ''}</div>`,
    {
      '#nx': () => {
        if (j < l.length - 1) return lesson(i, j + 1);
        const nw = !state.npc[i];
        state.npc[i] = 1;
        tutorialEvent('learn');
        for (const q of l)
          state.w[q.i] = state.w[q.i] || {
            s: 0,
            p: 0,
            n: day() + 1,
            v: 0
          };
        beep(520, 660, 880);
        explore(
          nw
            ? `${l.length} new words added to your book. Now test them by fighting monsters!`
            : 'Lesson repeated.'
        );
      },
      '#sp': () => say(w.full),
      '#pv': () => lesson(i, j - 1)
    }
  );
}
function grammar(i, j) {
  const G = GRAMMAR[CHARACTERS[i].gr],
    [t, ex, sm] = G[j];
  screenMode = 'talk';
  say(sm[0]);
  showPanel(
    `<p>Grammar ${LEVEL_OF_AREA[CHARACTERS[i].a]}, ${j + 1} of ${G.length}</p><p class="who">${t}</p><p>${ex}</p>${sm.map((s, k) => `<p class="de" lang="de">${s} <button data-s="${k}">Listen</button></p>`).join('')}<div class="row"><button class="go" id="nx">${j < G.length - 1 ? 'Next topic' : 'Done'}</button>${j ? '<button id="pv">Back</button>' : ''}</div>`,
    {
      '[data-s]': e => say(sm[e.dataset.s]),
      '#pv': () => grammar(i, j - 1),
      '#nx': () => {
        if (j < G.length - 1) return grammar(i, j + 1);
        state.npc[i] = 1;
        tutorialEvent('learn');
        beep(520, 660, 880);
        explore('Grammar questions now appear in battle. You can reread the explanations in the Book.');
      }
    }
  );
}
