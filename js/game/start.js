/* ---------- Input ---------- */
const MOVE_KEYS = {
  ArrowUp: 'up',
  w: 'up',
  ArrowDown: 'down',
  s: 'down',
  ArrowLeft: 'left',
  a: 'left',
  ArrowRight: 'right',
  d: 'right'
};
addEventListener('keydown', e => {
  if (!$('world').hidden) {
    if (e.key == 'Escape') {
      unworld();
      explore();
    }
    return;
  }
  if (!$('menu').hidden) {
    if (e.key == 'Escape') showMenu(0);
    return;
  }
  if (!$('exam').hidden) return;
  if (!$('book').hidden) {
    if (e.key == 'Escape') book(0);
    return;
  }
  const d = MOVE_KEYS[e.key.length == 1 ? e.key.toLowerCase() : e.key];
  if (screenMode == 'map' && state.a == JUNGLE && e.key == ' ' && e.target.tagName != 'BUTTON') {
    e.preventDefault();
    return dig();
  }
  if (screenMode == 'map' && d) {
    e.preventDefault();
    heldDirection = d;
    walkPath = [];
  }
  if (
    (screenMode == 'fight' || screenMode == 'shop' || screenMode == 'talk') &&
    /^[1-4]$/.test(e.key) &&
    !/INPUT|TEXTAREA/.test(e.target.tagName)
  )
    panelBox.querySelectorAll('.opts button')[e.key - 1]?.click();
});
addEventListener('keyup', e => {
  if (MOVE_KEYS[e.key.length == 1 ? e.key.toLowerCase() : e.key] == heldDirection) heldDirection = null;
});
addEventListener('blur', () => (heldDirection = null));
/* Touch: drag anywhere on the map to walk, tap to go to a place */
let joystick = null;
const joyEnd = () => {
  if (joystick?.on) heldDirection = null;
  $('joy').hidden = true;
  const w = joystick?.on;
  joystick = null;
  return w;
};
canvas.addEventListener('pointerdown', e => {
  if (screenMode != 'map' || !e.isPrimary) return;
  joystick = {
    x: e.clientX,
    y: e.clientY,
    on: 0,
    id: e.pointerId
  };
  try {
    canvas.setPointerCapture(e.pointerId);
  } catch (x) {}
});
canvas.addEventListener('pointermove', e => {
  if (!joystick || e.pointerId != joystick.id) return;
  if (screenMode != 'map') {
    joyEnd();
    joystick = null;
    return;
  }
  const x = e.clientX - joystick.x,
    y = e.clientY - joystick.y,
    l = Math.hypot(x, y);
  if (!joystick.on && l < 14) return;
  const q = $('joy'),
    r = canvas.getBoundingClientRect();
  if (!joystick.on) {
    joystick.on = 1;
    walkPath = [];
    q.style.left = joystick.x - r.left + 'px';
    q.style.top = joystick.y - r.top + 'px';
    q.hidden = false;
  }
  const k = Math.min(1, 30 / (l || 1));
  q.firstChild.style.transform = `translate(${x * k}px,${y * k}px)`;
  heldDirection =
    l < 10 ? null : Math.abs(x) > Math.abs(y) ? (x > 0 ? 'right' : 'left') : y > 0 ? 'down' : 'up';
});
let dragged = 0;
for (const ev of ['pointerup', 'pointercancel'])
  canvas.addEventListener(ev, () => {
    if (joystick) {
      dragged = joyEnd();
      setTimeout(() => (dragged = 0), 60);
    }
  });
canvas.oncontextmenu = e => e.preventDefault();
canvas.onclick = e => {
  if (screenMode != 'map' || dragged) return;
  const r = canvas.getBoundingClientRect(),
    x = Math.floor(((e.clientX - r.left) / zoom + cameraX) / TILE),
    y = Math.floor(((e.clientY - r.top) / zoom + cameraY) / TILE);
  const hs = (MAPS[state.a].sh || []).find(h => x >= h[1] && x < h[1] + 4 && y >= h[2] - 1 && y < h[2] + 3);
  walkPath = hs ? findPath(hs[1] + 1, hs[2] + 2) : findPath(x, y);
  if (!walkPath.length && state.a < 9 && x > bossX(state.a) - 1) walkPath = findPath(bossX(state.a), 7);
};
function bookLv(l) {
  const tabs = [
    ...Object.keys(STARTS),
    ...(OFFICE_DATA ? ['Work'] : []),
    'Course',
    t('mistakes'),
    t('achievements')
  ];
  const tabLabel = k => (k === 'Work' ? t('workTab') : k === 'Course' ? t('courseTab') : k);
  $('bl').innerHTML =
    `<div class="row">${tabs.map(k => `<button data-k="${k}" class="${k == l ? 'go' : ''}" aria-pressed="${k == l}">${tabLabel(k)}</button>`).join('')}</div>` +
    (l == t('achievements') && typeof badgesHtml === 'function' ? badgesHtml() : '') +
    (l == t('mistakes') && typeof mistakeJournal === 'function' ? mistakeJournal() : '') +
    (l == 'Course' ? '<div id="cp"></div>' : '') +
    CHARACTERS.map((n, i) =>
      LEVEL_OF_AREA[n.a] != l || n.folk
        ? ''
        : `<h3>${n.n}</h3>` +
          (!state.npc[i]
            ? `<p>${t('notLearnedYet', { area: AREAS[n.a].id })}</p>`
            : n.gr
              ? GRAMMAR[n.gr]
                  .map(g => `<p><b>${g[0]}</b><br>${g[1]}<br><i lang="de">${g[2].join(' ')}</i></p>`)
                  .join('')
              : `<div class="wl">${WORDS.slice(...n.w)
                  .map(
                    w =>
                      `<div><span><b lang="de">${wordHtml(w)}</b><br>${w.id}${w.pl ? `<small>${t('pluralDie', { pl: w.pl }).toLowerCase()}</small>` : ''}<small>${dueText(state.w[w.i].n)}</small></span><meter max="5" value="${state.w[w.i].s}" aria-label="${t('memoryNofFive', { n: state.w[w.i].s })}"></meter><button data-w="${w.i}" aria-label="${t('listenToWord', { word: w.de })}">${t('listen')}</button>${typeof practisePronunciation === 'function' ? `<button data-pr="${w.i}" class="pr-btn">${t('practise_')}</button>` : ''}</div>`
                  )
                  .join('')}</div>`)
    ).join('');
  if (l == 'Course') coursePage();
  for (const b of $('bl').querySelectorAll('[data-w]')) b.onclick = () => say(WORDS[b.dataset.w].full);
  for (const b of $('bl').querySelectorAll('[data-pr]'))
    b.onclick = () => {
      const w = WORDS[b.dataset.pr];
      b.disabled = true;
      b.textContent = t('listening') + '...';
      practisePronunciation(w.full, result => {
        if (result) {
          b.insertAdjacentHTML('afterend', pronunciationHtml(result));
          b.textContent = result.score + '%';
        } else {
          b.textContent = t('practise_');
        }
        b.disabled = false;
      });
    };
  for (const b of $('bl').querySelectorAll('[data-k]')) b.onclick = () => bookLv(b.dataset.k);
}
function book(o) {
  $('book').hidden = !o;
  heldDirection = null;
  if (!o) {
    if (screenMode == 'map' && state.tu == 3) tutorialEvent('book');
    return $('bBook').focus();
  }
  bookLv(
    LEVEL_OF_AREA[
      state.a == CAVE ? questionArea() : state.a < 9 || state.a == OFFICE ? state.a : state.top || 0
    ]
  );
  $('bClose').focus();
}
$('bMap').onclick = openMap;
$('bDay').onclick = daily;
$('bGr').onclick = () => {
  book(0);
  if (screenMode == 'map') school();
  else toast(t('finishFirstGrammar'));
};
$('bEx').onclick = () => {
  book(0);
  if (screenMode == 'map') examPractice();
  else toast(t('finishFirstExam'));
};
$('bSt').onclick = () => {
  book(0);
  storyPage();
};
$('bW').onclick = () => {
  unworld();
  explore();
};
$('bSpk').onclick = () => showExam(1);
$('bX').onclick = () => showExam(0);
$('bBook').onclick = () => book(1);
$('bClose').onclick = () => book(0);
$('bMenu').onclick = () => showMenu(1);
function start(c) {
  unmain();
  if (c) {
    state = {
      ...fresh(),
      ...saved
    };
    for (const k of ['k', 'b']) state[k] = fresh()[k].map((_, i) => state[k][i] || 0);
    state.top = Math.min(
      8,
      Math.max(
        saved.top || 0,
        state.a < 9 ? state.a : 0,
        state.b.lastIndexOf(1) + 1,
        ...CHARACTERS.map((n, i) => (state.npc[i] && n.a < 9 ? n.a : 0))
      )
    );
    CHARACTERS.forEach((n, i) => {
      if (n.kl && n.a < state.top) state.npc[i] = 1;
    });
  }
  if (state.a == CAVE) {
    state.a = TOWN;
    state.x = 18;
    state.y = 12;
  }
  if (state.a == JUNGLE) {
    state.lk = {
      ...fresh().lk,
      ...state.lk
    };
    state.bf = {
      ...state.bf
    };
    dress();
    state.hp = state.hp || maxHp();
    return enterJungle(t('welcomeBackJungle'));
  }
  if (state.a == OFFICE) {
    state.lk = {
      ...fresh().lk,
      ...state.lk
    };
    state.bf = {
      ...state.bf
    };
    dress();
    state.hp = state.hp || maxHp();
    return enterOffice(t('welcomeBackOffice'));
  }
  state.lk = {
    ...fresh().lk,
    ...state.lk
  };
  state.bf = {
    ...fresh().bf,
    ...state.bf
  };
  dress();
  const x = state.x,
    y = state.y,
    h = state.hp;
  enterArea(state.a, 2);
  if (c) {
    state.x = x;
    state.y = y;
    state.hp = h || maxHp();
    if (!isFree(x, y)) [state.x, state.y] = [2, 7]; // something new was built here
    placeHero();
    const m = monsters.find(m => m.x == x && m.y == y);
    if (m) m.dead = performance.now();
  }
  explore(c ? t('welcomeBack') : '');
  steps = 0;
}
function title() {
  screenMode = 'title';
  updateHud();
  showPanel(
    `<p class="who">${t('titleIntro', { n: WORDS.length })}</p><p>${t('titleDesc')}</p>${saved ? `<p><b>${t('yourSave', { lv: saved.lv, area: AREAS[Math.min(saved.top ?? saved.a, 8)].n })}</b></p>` : ''}<div class="row">${saved ? `<button class="go" id="co">${t('continue_')}</button><button id="st">${t('newGame')}</button>` : `<button class="go" id="st">${t('startAdventure')}</button>`}<button id="tm">${saved ? t('menu') : t('iHaveBackup')}</button></div><p id="cs1" style="font-size:14px;margin-top:8px"></p>`,
    {
      '#tm': () => showMenu(1),
      '#co': () => start(1),
      '#st': e => {
        if (saved && !e.dataset.y) {
          e.dataset.y = 1;
          e.textContent = t('eraseAndRestart');
          return;
        }
        intro();
      }
    }
  );
  if (saved || cloud == 'checking') showSaveStatus();
  mainMenu();
}
/* Main menu page. title() above stays as a plain fallback if main_menu.html is missing. */
let menuTimer = 0;
const mframe = () => $('main').querySelector('iframe'),
  unmain = () => {
    clearTimeout(menuTimer);
    $('main').hidden = true;
    mframe()?.remove();
  };
function tellMenu() {
  const f = mframe();
  if (!f) return;
  const s = saved,
    note = {
      checking: t('lookingForCloud'),
      off: s ? t('savedInBrowser') : '',
      ok: s ? t('savedDeviceCloud') : '',
      wait: t('savedDeviceCloudFollows'),
      err: s ? t('savedDeviceCloudError') : t('cloudNotReached'),
      bad: t('cloudNotRead')
    }[cloud];
  if (s?.lk) {
    state.lk = {
      ...s.lk
    };
    dress();
  }
  f.contentWindow.postMessage(
    {
      wh: 'menu',
      st: {
        has: !!s,
        text: s ? t('levelArea', { lv: s.lv, area: AREAS[Math.min(s.top ?? s.a, 8)].n }) : '',
        note,
        hero: heroSprites.right[0].toDataURL()
      }
    },
    '*'
  );
}
function mainMenu() {
  if (mframe()) return tellMenu();
  const f = document.createElement('iframe');
  f.src = 'main_menu.html';
  f.title = 'Main menu';
  $('main').append(f);
  $('main').hidden = false;
  clearTimeout(menuTimer);
  menuTimer = setTimeout(unmain, 6000);
}
addEventListener('message', e => {
  const f = mframe();
  if (!f || e.source !== f.contentWindow || !e.data) return;
  const w = e.data.wh;
  if (w == 'menu-ready') {
    clearTimeout(menuTimer);
    tellMenu();
    if ($('menu').hidden) f.focus();
  } else if (w == 'continue') {
    if (saved) start(1);
  } else if (w == 'new') intro();
  else if (w == 'settings') showMenu(1);
  else if (w == 'exit') syncCloud();
});
function toMain() {
  save();
  syncCloud();
  showMenu(0);
  saved = parse(localJson);
  battle = null;
  scene = null;
  if (chat) leaveChat();
  fishing = null;
  catchView = null;
  currentShop = null;
  cave = null;
  $('foe').hidden = true;
  $('ttl').hidden = false;
  if (state.a == CAVE) state.a = TOWN;
  title();
}
const startGame = d => {
  loadSave();
  setPads();
  const h = d?.v ? unpackSave(d) : null;
  if (h) {
    saved = h;
    start(1);
  } else if (saved && /^#go-/.test(location.hash)) {
    start(1);
    viaHash();
  } else {
    const q = location.hash;
    if (/^#(new|continue|backup)$/.test(q)) {
      try {
        history.replaceState(null, '', location.pathname);
      } catch (e) {}
      if (q == '#new') intro();
      else if (q == '#continue' && saved) start(1);
      else {
        title();
        if (q == '#backup') showMenu(1);
      }
    } else title();
  }
  cloudStart();
  requestAnimationFrame(gameLoop);
};
const hotReload = window.claude?.hot;
hotReload?.snapshot?.(() => (screenMode == 'title' ? {} : packSave(state)));
hotReload?.ready ? hotReload.ready(startGame) : startGame(hotReload?.data);
