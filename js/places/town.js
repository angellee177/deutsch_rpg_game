/* ---------- Town, shops and cave ---------- */
let currentShop = null,
  cave = null;
const questionArea = () =>
  state.a == CAVE
    ? cave.ra
    : state.a == JUNGLE
      ? jungleLevel
      : state.a == OFFICE
        ? OFFICE
        : Math.min(state.a, 8);
const dress = () => {
  const l = state.lk;
  heroSprites = person(
    {
      h: l.h,
      c: l.o,
      d: darker(l.o)
    },
    l.c,
    l.s
  );
};
const CHOOSE_REPLY = t('chooseReply');
function quiz(who, de, en, label, op, why, full, cb) {
  const ok = op[0];
  const speakable = label == CHOOSE_REPLY;
  let done = 0;
  if (de) say(de, voiceOf(who));
  showPanel(
    `${who ? `<p class="who">${who}</p>` : ''}<p class="de" lang="de">${de || label}</p><p>${en}</p>${de && label ? `<p>${label}</p>` : ''}<div class="opts" style="grid-template-columns:minmax(0,1fr)">${shuffle(
      op
    )
      .map(o => `<button data-v="${o}" lang="de">${o}</button>`)
      .join('')}</div>${speakable ? answerField(t('orSayOrType'), 'Answer') : ''}<div id="fb"></div>`,
    {
      '[data-v]': e => {
        if (done) return;
        done = 1;
        panelBox.querySelector('.answer')?.remove();
        if (micActive()) stopMic();
        const y = e.dataset.v == ok;
        for (const b of panelBox.querySelectorAll('.opts button')) {
          b.disabled = true;
          if (b.dataset.v == ok) b.classList.add('r');
        }
        if (!y) e.classList.add('f');
        beep(...(y ? [660, 880] : [200, 140]));
        say(full || ok);
        $('fb').innerHTML =
          `<p class="fb ${y ? 'y' : 'n'}">${y ? t('correct') : t('notQuite')}</p><p>${why}</p><button class="go" id="ct">${t('continue_')}</button>`;
        $('ct').onclick = () => cb(y);
        $('ct').focus();
        $('ct').scrollIntoView({
          block: 'nearest'
        });
      }
    }
  );
  if (speakable)
    connectAnswerField(text => {
      const reply = closestReply(text, op);
      if (!reply)
        return ($('tn').textContent =
          `You said: “${text}”. That does not match a reply. Read one of them aloud.`);
      [...panelBox.querySelectorAll('[data-v]')].find(b => b.dataset.v == reply).click();
    });
}
const addCoins = n => {
  state.gold = Math.max(0, state.gold + n);
  updateHud();
  save();
};
/* Coins and city stamps after a chat, whichever way it went */
function finishChat(n, good, coins, tip) {
  if (coins) addCoins(coins);
  const got = t('youGotCoins', { n: coins });
  if (good && n.city) {
    const met = (state.ct[n.city] = state.ct[n.city] || []),
      c = CITIES.find(c => c.id == n.city);
    if (!met.includes(n.k)) {
      met.push(n.k);
      if (met.length == 3) {
        addCoins(25);
        beep(520, 660, 780, 1040);
        return explore(t('earnedStamp', { city: c.n, stamps: stamps().length, total: CITIES.length }));
      }
      if (met.length == c.people.length) {
        addCoins(60);
        beep(520, 660, 780, 1040, 1320);
        return explore(t('everyoneKnows', { city: c.n }));
      }
      save();
      return explore(t('enjoyedChat', { name: n.n, extra: got + ' ' + cityLeft(c) }));
    }
  }
  explore(good ? t('enjoyedChat', { name: n.n, extra: got }) : tip);
}
function chatQuiz(n, q) {
  screenMode = 'talk';
  heldDirection = null;
  walkPath = [];
  updateHud();
  lookAt(n);
  quiz(n.n, q[0], q[1], CHOOSE_REPLY, q[2], q[3], null, y =>
    finishChat(n, y, y ? 3 : 0, t('talkAgainPractise'))
  );
}
function chatWith(n) {
  // Not the same question twice in a row
  const fresh = n.folk.filter(f => n.folk.length < 2 || f != n.lastTopic),
    q = (n.lastTopic = fresh[randomInt(fresh.length)]);
  askClaude ? freeChat(n, q) : chatQuiz(n, q);
}
function enterShop(id) {
  if (id == 'cave') return caveDoor();
  if (id == 'bahn') return openMap();
  currentShop = id;
  screenMode = 'shop';
  heldDirection = null;
  walkPath = [];
  updateHud();
  if (id == 'home') return home();
  if (HOUSE_TASKS[id]) return enterHouse(id);
  const s = SHOPS[id],
    nx = id == 'sell' ? market : id == 'schmied' ? smithy : showWares,
    q = s.talk[randomInt(s.talk.length)];
  quiz(s.k, q[0], q[1], CHOOSE_REPLY, q[2], q[3], null, y => {
    if (y) addCoins(3);
    nx(y ? t('goodConversation') : '');
  });
}
const owned = i => (i[5] == 'o' || i[5] == 'c' ? state.own.includes(i[6]) : 0),
  worn = i => i[5] && state.lk[i[5]] == i[6];
function showWares(msg) {
  const id = currentShop,
    s = SHOPS[id];
  screenMode = 'shop';
  say(s.ask, voiceOf(s.k));
  showPanel(
    `<p class="who">${s.k}</p><p class="de" lang="de">${s.ask}</p><p>${s.ae} ${msg || s.note}</p><div class="opts">${id == 'farm' ? `<button id="job" class="go"><b>Auf dem Hof helfen</b><br><small>${t('farmHelp')}</small></button><button id="anb"><b>Tiere kaufen</b><br><small>${t('buyAnimalsBtn')}</small></button><button id="anm"><b>Meine Tiere</b><br><small>${t('animalHome').split('.')[0]}</small></button>` : ''}${s.it.map((i, k) => `<button data-k="${k}" ${state.gold < i[2] || owned(i) || (id == 'hair' && worn(i)) ? 'disabled' : ''}><b${i[5] == 'fx' ? ` lang="de">${i[4].replace(/^(der|die|das) | \(plural\)/g, '')}</b><br><small>${i[1]}</small>` : `>${i[1]}</b>`}<br><small>${owned(i) ? t('inWardrobe') : id == 'hair' && worn(i) ? t('yourLookNow') : t('nCoins', { n: i[2] }) + (i[7] && i[5] == 'fx' ? '. ' + i[7] : '')}</small></button>`).join('')}</div><p>${t('youHaveNCoins', { n: state.gold })} ${t('orderDiscount')}</p><button id="by">${t('aufWiedersehen')}</button>`,
    {
      '#by': () => {
        say(t('aufWiedersehen'));
        explore();
      },
      '#anb': animalShop,
      '#anm': () => barn(),
      '#job': () => farmJob(shuffle(FARM_TASKS).slice(0, 5), 0, 0),
      '[data-k]': e => buyItem(s.it[e.dataset.k])
    }
  );
}
function buyItem(i) {
  const s = SHOPS[currentShop];
  quiz(
    s.k,
    '',
    t('youWant', { item: i[1] }),
    s.v,
    [i[0], ...i[3].split('|')],
    currentShop == 'hair'
      ? `Without an article, plural adjectives end in -e: ${i[0]} Haare.`
      : `${i[4]}: as the object it is <b>${i[0]}</b>.`,
    s.v.replace('___', i[0]),
    y => {
      const c = y ? Math.round(i[2] * 0.75) : i[2];
      state.gold -= c;
      let m = t('youPaid', { n: c });
      if (i[5] == 'fx') {
        const f = i[6];
        Object.assign(state.bf, f.b);
        state.hp = Math.min(maxHp(), state.hp + f.hp);
        m += i[7] + '.';
      } else if (i[5] == 'pot' || i[5] == 'lup') state[i[5]]++;
      else {
        state.lk[i[5]] = i[6];
        if (i[5] != 'h' && i[5] != 's') state.own.push(i[6]);
        dress();
        m += t('itSuitsYou');
      }
      updateHud();
      save();
      showWares(m);
    }
  );
}
function farmJob(q, i, n) {
  if (i == q.length) {
    addCoins(n * 4);
    return showWares(t('farmJobDone', { right: n, total: q.length, coins: n * 4 }));
  }
  const [c, en, o, why] = q[i],
    op = o.split('|');
  quiz(`${SHOPS.farm.k}, task ${i + 1} of ${q.length}`, '', en, c, op, why, c.replace('___', op[0]), y =>
    farmJob(q, i + 1, n + !!y)
  );
}
/* Selling and animals */
const itemCount = k => (k == 'pot' || k == 'lup' ? state[k] : state.inv[k] || 0),
  takeItem = (k, n) => {
    if (k == 'pot' || k == 'lup') state[k] -= n;
    else state.inv[k] -= n;
  },
  giveItem = (k, n = 1) => {
    state.inv[k] = (state.inv[k] || 0) + n;
  };
function market(msg) {
  screenMode = 'shop';
  const L = Object.keys(ITEMS).filter(k => itemCount(k) > 0);
  say('Was möchten Sie verkaufen?', voiceOf(SHOPS.sell.k));
  showPanel(
    `<p class="who">${SHOPS.sell.k}</p><p class="de" lang="de">Was möchten Sie verkaufen?</p><p>${msg || t('whatToSell')}</p>${L.length ? `<div class="opts">${L.map(k => `<button data-k="${k}">${picture(k, 'small')}<b>${ITEMS[k][0]} x ${itemCount(k)}</b><br><small>${t('coinsEach', { n: ITEMS[k][1] })}</small></button>`).join('')}</div>` : `<p>${t('nothingToSell')}</p>`}<p>${t('youHaveNCoins', { n: state.gold })}</p><button id="by">${t('aufWiedersehen')}</button>`,
    {
      '#by': () => explore(),
      '[data-k]': e => {
        const k = e.dataset.k,
          n = itemCount(k);
        if (n == 1) return sell(k, 1);
        showPanel(
          `<p class="who">${ITEMS[k][0]}</p><p>${t('youHaveN', { n })}</p><div class="row">${[
            ...new Set([1, Math.floor(n / 2), n])
          ]
            .filter(x => x > 0)
            .map(x => `<button data-n="${x}">${x == n ? t('allN', { n }) : x}</button>`)
            .join('')}<button id="bk">${t('back_')}</button></div>`,
          {
            '[data-n]': b => sell(k, +b.dataset.n),
            '#bk': () => market()
          }
        );
      }
    }
  );
}
function sell(k, n) {
  const i = ITEMS[k],
    one = n == 1,
    v = one ? 'Ich verkaufe ___.' : `Ich verkaufe ${NUMBERS[n] || n} ___.`,
    ok = one ? i[2] : i[4];
  quiz(
    SHOPS.sell.k,
    '',
    t('youAreSelling', { n, item: i[0] }),
    v,
    [ok, ...(one ? i[3] : i[5]).split('|')],
    one ? `${i[6].split(',')[0]}: as the object it is <b>${ok}</b>.` : `${i[6]}.`,
    v.replace('___', ok),
    y => {
      const c = Math.round(i[1] * n * (y ? 1.25 : 1));
      takeItem(k, n);
      addCoins(c);
      beep(880, 1040);
      market(t('soldGot', { n: c }));
    }
  );
}
const animalsOf = ak => state.an.filter(a => a.t == ak),
  productsReady = ak => Math.min(animalsOf(ak).length * 3, Math.floor((state.pd[ak] || 0) / ANIMALS[ak][3]));
function barn(msg) {
  currentShop = 'farm';
  screenMode = 'shop';
  heldDirection = null;
  walkPath = [];
  updateHud();
  showPanel(
    `<p class="who">Meine Tiere</p><p class="de" lang="de">Hier wohnen deine Tiere.</p><p>${msg || t('animalHome')}</p>${
      state.an.length
        ? `<div class="opts">${Object.keys(ANIMALS)
            .filter(ak => animalsOf(ak).length)
            .map(ak => {
              const n = productsReady(ak),
                A = ANIMALS[ak],
                l = A[3] * (n + 1) - (state.pd[ak] || 0);
              return `<button data-t="${ak}" class="${n ? 'go' : ''}" ${n ? '' : 'disabled'}><b>${animalsOf(
                ak
              )
                .map(a => a.n)
                .join(
                  ', '
                )}</b><br><small>${n ? `Collect ${n} x ${ITEMS[A[4]][0]}` : `Next ${ITEMS[A[4]][0]} in ${Math.max(1, Math.ceil(l / animalsOf(ak).length))} battles`}</small></button>`;
            })
            .join('')}</div>`
        : `<p>${t('noAnimalsYet')}</p>`
    }<div class="row"><button id="buy">${t('buyAnimalsBtn')}</button><button id="fm2">${t('backToFarm')}</button><button id="by">${t('leave_')}</button></div>`,
    {
      '#by': () => explore(),
      '#fm2': () => showWares(),
      '#buy': animalShop,
      '[data-t]': e => {
        const val = e.dataset.t,
          n = productsReady(val),
          A = ANIMALS[val],
          q = ANIMAL_QUESTIONS.filter(c => c[4] == val),
          c = q[randomInt(q.length)],
          op = c[2].split('|');
        quiz(
          animalsOf(val)[randomInt(animalsOf(val).length)].n,
          '',
          c[1],
          c[0],
          op,
          c[3],
          c[0].replace('___', op[0]),
          y => {
            state.pd[val] = 0;
            giveItem(A[4], n + !!y);
            save();
            barn(t('youCollected', { n: n + !!y, item: ITEMS[A[4]][0] }));
          }
        );
      }
    }
  );
}
function animalShop(msg) {
  screenMode = 'shop';
  const s = SHOPS.farm;
  say('Welches Tier möchtest du?', voiceOf(s.k));
  showPanel(
    `<p class="who">${s.k}</p><p class="de" lang="de">Welches Tier möchtest du?</p><p>${typeof msg == 'string' ? msg : t('whichAnimal')}</p><div class="opts">${Object.entries(
      ANIMALS
    )
      .map(
        ([ak, A]) =>
          `<button data-t="${ak}" ${state.gold < A[2] || animalsOf(ak).length > 2 ? 'disabled' : ''}><b>${A[1]} (${animalsOf(ak).length} of 3)</b><br><small>${animalsOf(ak).length > 2 ? t('pastureFull') : `${A[2]} coins. Gives 1 ${ITEMS[A[4]][0]} every ${A[3]} battles, worth ${ITEMS[A[4]][1]} coins`}</small></button>`
      )
      .join(
        ''
      )}</div><p>${t('youHaveNCoins', { n: state.gold })} ${t('orderDiscount')}</p><div class="row"><button id="bk">${t('back_')}</button></div>`,
    {
      '#bk': () => showWares(),
      '[data-t]': e => {
        const val = e.dataset.t,
          A = ANIMALS[val];
        quiz(
          s.k,
          '',
          `You want: a ${A[1]}. Complete the sentence.`,
          s.v,
          [A[0], ...A[6].split('|')],
          `${A[7]}: as the object it is <b>${A[0]}</b>.`,
          s.v.replace('___', A[0]),
          y => {
            const c = y ? Math.round(A[2] * 0.75) : A[2],
              used = animalsOf(val).map(a => a.n),
              n = A[5].find(x => !used.includes(x));
            state.gold -= c;
            state.an.push({
              t: val,
              n
            });
            if (used.length == 0) state.pd[val] = 0;
            beep(520, 660, 880);
            updateHud();
            save();
            animalShop(t('animalBought', { coins: c, name: n, animal: A[1] }));
          }
        );
      }
    }
  );
}
function home(msg) {
  screenMode = 'shop';
  showPanel(
    `<p class="who">Mein Haus</p><p class="de" lang="de">Trautes Heim, Glück allein.</p><p>${msg || t('homeSweetHome')}</p><div class="opts"><button id="bed" class="go"><b>das Bett</b><br><small>${t('sleepRestore')}</small></button><button id="war"><b>der Kleiderschrank</b><br><small>${t('changeClothes')}</small></button><button id="shf"><b>das Bücherregal</b><br><small>${t('openWordBook')}</small></button><button id="by"><b>die Tür</b><br><small>${t('goOutside')}</small></button></div>`,
    {
      '#bed': () => {
        state.hp = maxHp();
        updateHud();
        save();
        beep(440, 350, 262);
        say('Gute Nacht! Schlaf gut!');
        home(t('sleptWell'));
      },
      '#shf': () => book(1),
      '#by': () => explore(),
      '#war': wardrobe
    }
  );
}
function wardrobe() {
  const L = [
    ['das blaue Hemd', 'the blue shirt', 'o', '#2f6fd0'],
    ['kein Hut', 'no hat', 'c', 0],
    ...SHOPS.mode.it.filter(owned).map(i => [i[0], i[1], i[5], i[6]])
  ];
  showPanel(
    `<p class="who">Der Kleiderschrank</p><p class="de" lang="de">Was ziehst du heute an?</p><p>${t('wardrobeWearing')}</p><div class="opts">${L.map((i, k) => `<button data-k="${k}" class="${state.lk[i[2]] == i[3] ? 'go' : ''}"><b>${i[1]}</b></button>`).join('')}</div><button id="bk">${t('closeWardrobe')}</button>`,
    {
      '[data-k]': e => {
        const i = L[e.dataset.k];
        state.lk[i[2]] = i[3];
        dress();
        save();
        say(i[3] ? `Ich trage ${i[0]}.` : 'Ich trage keinen Hut.');
        wardrobe();
      },
      '#bk': () => home()
    }
  );
}
function caveDoor() {
  talk(
    'Die Höhle',
    'Achtung! Hier wohnen Monster.',
    t('caveWarning') + (state.deep ? ' ' + t('yourRecord', { n: state.deep }) : ''),
    [
      [t('enterCave'), () => (Object.keys(state.w).length ? delve(1) : explore(t('learnFirstCave')))],
      [t('notNowBtn'), () => explore()]
    ]
  );
}
function delve(fl) {
  const g = [...Array(MAP_H)].map(() => Array(MAP_W).fill('S')),
    want = 120 + randomInt(50);
  let x = 4 + randomInt(18),
    y = 3 + randomInt(9),
    n = 0,
    d = [1, 0];
  const sx = x,
    sy = y;
  for (let i = 0; i < 9000 && n < want; i++) {
    if (g[y][x] == 'S') {
      g[y][x] = '.';
      n++;
    }
    if (randomInt(3) == 0) d = Object.values(DIRECTIONS)[randomInt(4)];
    const X = x + d[0],
      Y = y + d[1];
    if (X > 0 && X < MAP_W - 1 && Y > 1 && Y < MAP_H - 1) {
      x = X;
      y = Y;
    } else d = Object.values(DIRECTIONS)[randomInt(4)];
  }
  const Q = [[sx, sy, 0]],
    seen = {
      [sy * MAP_W + sx]: 1
    },
    par = new Set();
  for (let i = 0; i < Q.length; i++) {
    const [a, b, e] = Q[i];
    for (const v of Object.values(DIRECTIONS)) {
      const X = a + v[0],
        Y = b + v[1],
        k = Y * MAP_W + X;
      if (g[Y][X] == '.' && !seen[k]) {
        seen[k] = 1;
        par.add(b * MAP_W + a);
        Q.push([X, Y, e + 1]);
      }
    }
  }
  const leaf = Q.filter(q => q[2] > 0 && !par.has(q[1] * MAP_W + q[0])),
    dn = leaf.pop(),
    up = leaf.shift() || Q[1],
    ch = shuffle(leaf).slice(0, 1 + randomInt(2)),
    used = new Set([dn, up, ...ch]),
    ra = randomInt(Math.min(8, state.top) + 1);
  g[dn[1]][dn[0]] = '>';
  g[up[1]][up[0]] = '<';
  const kinds = AREAS.slice(0, 9).flatMap(a => a.mon),
    spots = shuffle(Q.filter(q => q[2] > 3 && !used.has(q))).slice(0, 4 + randomInt(3)),
    k = 1 + Math.min(fl, 20) * 0.04;
  cave = {
    fl,
    ra,
    ch: {}
  };
  MAPS[CAVE] = {
    g,
    c: ch.map(q => [q[0], q[1]]),
    m: []
  };
  MAP_IMAGES[CAVE] = paintMap(MAPS[CAVE], CAVE);
  state.a = CAVE;
  state.x = sx;
  state.y = sy;
  state.deep = Math.max(state.deep || 0, fl);
  placeHero();
  const A = AREAS[ra];
  monsters = spots.map(([x, y], i) => {
    const el = fl % 3 == 0 && i == 0,
      b = AREAS[randomInt(9)].boss,
      t = el ? [b.n, b.s] : kinds[randomInt(kinds.length)];
    return {
      x,
      y,
      hx: x,
      hy: y,
      fx: x,
      fy: y,
      t: 1,
      n: el ? 'Elite: ' + t[0] : t[0],
      s: t[1],
      w: randomInt(2000),
      dead: 0,
      hp: Math.round(A.hp * k * (el ? 2.4 : 1)),
      d: Math.round(A.d * k),
      xp: Math.round(A.xp * (el ? 3 : 1.2)),
      au: 4 + ra + fl + (el ? 15 : 0)
    };
  });
  explore(t('caveFloor', { floor: fl, level: LEVEL_OF_AREA[ra] }));
}
const leave = () => {
  enterArea(TOWN, 2);
  state.x = 18;
  state.y = 12;
  placeHero();
};
/* Shop interiors */
function drawShop(tick) {
  const w = canvas.width,
    h = canvas.height,
    s = SHOPS[currentShop],
    y0 = Math.round(h * 0.62),
    F = (c, x, y, a, b) => {
      ctx.fillStyle = c;
      ctx.fillRect(Math.round(x), Math.round(y), Math.round(a), Math.round(b));
    },
    k = h > 150 ? 4 : h > 105 ? 3 : 2,
    m = w / 2;
  F(s.wall, 0, 0, w, y0);
  ctx.globalAlpha = 0.12;
  for (let x = 0; x < w; x += 16) F('#fff', x, 0, 8, y0);
  ctx.globalAlpha = 1;
  F('#3a2030', 0, y0 - 4, w, 4);
  F(s.fl, 0, y0, w, h - y0);
  for (let y = y0 + 8; y < h; y += 9) F('rgba(20,8,20,.18)', 0, y, w, 1);
  const win = x => {
      F('#4a2a22', x - 2, h * 0.12 - 2, 34, 30);
      F('#9fd8f5', x, h * 0.12, 30, 26);
      F('#e8f8ff', x + 3, h * 0.12 + 3, 9, 8);
      F('#4a2a22', x + 14, h * 0.12, 2, 26);
      F('#4a2a22', x, h * 0.12 + 12, 30, 2);
    },
    shelf = (x, y, n, f) => {
      F('#4a2a22', x, y, n * 9 + 4, 3);
      for (let i = 0; i < n; i++) f(x + 3 + i * 9, y, i);
    },
    cs = ['#58c26a', '#e63a5c', '#ffd03b', '#3d8fd6', '#ef8a3a', '#b48be8'];
  if (currentShop == 'bar') {
    for (const r of [0.2, 0.42])
      shelf(m - 44, h * r, 10, (x, y, i) => {
        F(cs[(i * 2 + (r > 0.3 ? 1 : 0)) % 6], x, y - 11, 5, 11);
        F(cs[(i * 2 + (r > 0.3 ? 1 : 0)) % 6], x + 1, y - 15, 3, 4);
        F('#fff', x + 1, y - 7, 2, 3);
      });
    win(w * 0.08);
  }
  if (currentShop == 'hair') {
    for (const x of [m - 46, m + 16]) {
      F('#f6f0fa', x - 2, h * 0.1 - 2, 34, 44);
      F('#cfeefa', x, h * 0.1, 30, 40);
      F('#fff', x + 4, h * 0.1 + 4, 4, 20);
    }
    for (let i = 0; i < 36; i++)
      F(
        ['#e63a5c', '#fff', '#3d8fd6', '#fff'][Math.floor((i + (still ? 0 : tick / 160)) / 4) % 4],
        w * 0.9 - 6,
        h * 0.1 + i,
        9,
        1
      );
  }
  if (currentShop == 'mode') {
    for (const x of [w * 0.06, w * 0.94 - 60]) {
      F('#4a2a22', x, h * 0.16, 60, 2);
      for (let i = 0; i < 5; i++) {
        const c = ['#3f8f4f', '#d13b3b', '#f0b92e', '#443c50', '#ea7fb0'][i],
          X = x + 2 + i * 12;
        F(c, X, h * 0.16 + 3, 9, 16);
        F(c, X - 1, h * 0.16 + 5, 11, 5);
        F(darker(c), X + 6, h * 0.16 + 6, 3, 13);
      }
    }
    F('#ffd98a', m - 6, h * 0.1, 12, 4);
    F('#ffd98a', m - 10, h * 0.1 + 4, 20, 2);
  }
  if (currentShop == 'food') {
    win(w * 0.08);
    win(w * 0.92 - 30);
    for (const x of [w * 0.12, w * 0.86]) {
      F('#fff', x - 16, y0 + 4, 32, 8);
      F('#d9c9e2', x - 16, y0 + 12, 32, 4);
      F('#4a2a22', x - 2, y0 + 16, 4, 10);
      F('#e63a5c', x - 2, y0 - 1, 4, 5);
      F('#58c26a', x - 1, y0 + 2, 2, 3);
    }
  }
  if (currentShop == 'farm') {
    for (let x = 0; x < w; x += 12) F('rgba(40,15,10,.3)', x, 0, 1, y0);
    for (const x of [w * 0.06, w * 0.94 - 34]) {
      F('#e8c14a', x, y0 - 20, 34, 22);
      F('#c79a2a', x, y0 - 10, 34, 2);
      F('#f6dc84', x + 4, y0 - 18, 14, 2);
    }
    shelf(m - 24, h * 0.28, 5, (x, y, i) => {
      F(['#e63a5c', '#ef8a3a', '#58c26a', '#fff', '#ef8a3a'][i], x, y - 6, 6, 6);
      F('#3f8f4f', x + 2, y - 8, 2, 2);
    });
  }
  if (currentShop == 'farm') {
    state.an.forEach((a, i) => {
      const q = FARM_SPRITES[a.t],
        z = k > 2 ? 2 : 1;
      ctx.drawImage(
        q,
        Math.round(w * 0.5 + (i % 5) * w * 0.1),
        Math.round(h * 0.97 - q.height * z - (i > 4 ? 14 : 0)),
        q.width * z,
        q.height * z
      );
    });
  }
  if (currentShop == 'sell') {
    F('#9bd08a', 0, y0 - 12, w, 12);
    for (let i = 0; i < w; i += 14) F((i / 14) % 2 ? '#fff' : '#e63a5c', i, 0, 14, h * 0.14);
    for (let i = 0; i < w; i += 14) F((i / 14) % 2 ? '#d9c9e2' : '#b32a48', i, h * 0.14, 14, 3);
    for (const x of [w * 0.05, w * 0.8]) {
      F('#8f5a30', x, y0 - 6, 36, 18);
      F('#6e4128', x, y0 + 2, 36, 2);
      for (let i = 0; i < 5; i++) F(cs[i], x + 2 + i * 7, y0 - 12, 6, 6);
    }
  }
  if (currentShop == 'home') {
    win(m - 15);
    const x = w * 0.7,
      y = y0 - 6;
    F('#6e4128', x - 4, y - 14, 5, 32);
    F('#fff', x, y, 16, 10);
    F('#e63a5c', x + 14, y, 36, 16);
    F('#f0708c', x + 14, y, 36, 4);
    F('#6e4128', x, y + 14, 54, 5);
    F('#5e3a22', w * 0.08, y0 - 52, 34, 52);
    for (let j = 0; j < 4; j++)
      for (let i = 0; i < 8; i++) F(cs[(i * 3 + j) % 6], w * 0.08 + 2 + i * 4, y0 - 49 + j * 12, 3, 9);
    F('#3d6fb5', m - 34, h * 0.8, 68, 9);
    F('#ffd03b', m - 30, h * 0.8 + 3, 60, 3);
  }
  HOUSE_ROOMS[currentShop]?.(F, { w, h, y0, m, win, shelf });
  const hk = k,
    hx = currentShop == 'home' ? m - 7 * k : w * 0.3 - 7 * k,
    bob = still ? 0 : Math.round(Math.sin(tick / 420));
  if (s.k) {
    const kx = Math.round(m + w * 0.12 - 7 * k),
      ky = y0 + 4 - 16 * k + bob;
    ctx.drawImage(KEEPER_SPRITES[currentShop], kx, ky, 14 * k, 16 * k);
    const cx = m - w * 0.02,
      cw = w * 0.3 + 14 * k * 0.4;
    F('#6e3f22', cx, y0 - 5 * k * 0.4, cw, 20);
    F('#a5662f', cx - 3, y0 - 5 * k * 0.4 - 4, cw + 6, 6);
    F('#4a2a16', cx, y0 + 17 - 5 * k * 0.4, cw, 3);
  }
  shadow(hx + 7 * k, h * 0.95 - 1, 13 * k);
  ctx.drawImage(
    heroSprites[currentShop == 'home' ? 'down' : 'right'][0],
    Math.round(hx),
    Math.round(h * 0.95 - 16 * hk),
    14 * hk,
    16 * hk
  );
}
const KEEPER_SPRITES = {};
for (const i in SHOPS) if (SHOPS[i].k) KEEPER_SPRITES[i] = person(SHOPS[i].p, SHOPS[i].hat).down[0];
