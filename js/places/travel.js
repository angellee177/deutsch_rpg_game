/* World map page and train travel */
function placeId(a) {
  return a == JUNGLE
    ? 'dschungel'
    : a == OFFICE
      ? 'buero'
      : a < 9
        ? PLACE[a]
        : a == TOWN || a == CAVE
          ? 'markt'
          : CITIES[a - FIRST_CITY]?.id;
}
const currentPlace = () => placeId(state.a),
  stamps = () => CITIES.filter(c => (state.ct[c.id] || []).length >= 3).map(c => c.id);
let mapTimer = 0,
  mapLoaded = 0;
const frame = () => $('wf').firstChild;
function openMap() {
  if (!PLACE.length) return atlas();
  heldDirection = null;
  walkPath = [];
  mapLoaded = 0;
  const f = document.createElement('iframe');
  f.src = 'world_map.html';
  f.title = 'World map';
  $('wf').replaceChildren(f);
  $('world').hidden = false;
  $('bW').focus();
  clearTimeout(mapTimer);
  mapTimer = setTimeout(() => {
    if (!mapLoaded && !$('world').hidden) {
      unworld();
      atlas();
    }
  }, 6000);
}
const unworld = () => {
  clearTimeout(mapTimer);
  $('world').hidden = true;
  $('wf').replaceChildren();
};
addEventListener('message', e => {
  const f = frame();
  if (!f || e.source !== f.contentWindow || !e.data) return;
  const m = e.data;
  if (m.wh == 'ready') {
    mapLoaded = 1;
    $('world').classList.add('ok');
    f.contentWindow.postMessage(
      {
        wh: 'state',
        world: window.WORLD,
        st: {
          here: currentPlace(),
          open: [...PLACE.filter((_, a) => areaOpen(a))],
          done: PLACE.filter((_, a) => state.b[a]),
          stamps: stamps(),
          coins: state.gold,
          lock: Object.fromEntries(
            ['markt', 'dschungel', 'buero', ...CITIES.map(c => c.id)]
              .filter(i => !unlocked(i))
              .map(i => [i, LOCKS[lockOf(i)][0]])
          )
        }
      },
      '*'
    );
    f.focus();
  } else if (m.wh == 'close') {
    unworld();
    explore();
  } else if (m.wh == 'go') {
    unworld();
    goPlace(String(m.id));
  }
});
function goPlace(id) {
  if (!unlocked(id)) return explore('That place is still locked. ' + LOCKS[lockOf(id)][0]);
  if (id == 'dschungel') return enterJungle();
  if (id == 'buero' && OFFICE_DATA) return enterOffice();
  const a = id == 'markt' ? TOWN : PLACE.indexOf(id);
  if (a >= 0) return a == TOWN || areaOpen(a) ? travel(a) : explore('That area is still locked.');
  const c = CITIES.find(c => c.id == id);
  if (!c) return explore();
  const n = c.n,
    Q = [
      [`Einmal nach ${n}, bitte.`, `Einmal zu ${n}, bitte.`, `Einmal in ${n}, bitte.`],
      [
        `Wann fährt der nächste Zug nach ${n}?`,
        `Wann fahrt der nächste Zug nach ${n}?`,
        `Wann der nächste Zug nach ${n} fährt?`
      ],
      [
        `Ich möchte eine Fahrkarte nach ${n}.`,
        `Ich möchte ein Fahrkarte nach ${n}.`,
        `Ich möchte eine Fahrkarte zu ${n}.`
      ],
      [`Fährt dieser Zug nach ${n}?`, `Fährt dieses Zug nach ${n}?`, `Fährt dieser Zug zu ${n}?`]
    ],
    i = randomInt(4);
  screenMode = 'talk';
  heldDirection = null;
  walkPath = [];
  updateHud();
  quiz(
    'Am Fahrkartenschalter',
    'Guten Tag! Wohin möchten Sie fahren?',
    `You want to go to ${n}. A ticket costs ${c.price} coins, or half if you ask correctly.`,
    'Choose the correct German:',
    Q[i],
    [
      'Cities and countries without an article take nach.',
      'fahren becomes fährt, and the verb follows the question word.',
      'die Fahrkarte, so eine Fahrkarte, and nach for cities.',
      'der Zug, so dieser Zug, and nach for cities.'
    ][i],
    null,
    y => {
      const p = Math.min(state.gold, y ? Math.ceil(c.price / 2) : c.price);
      state.gold -= p;
      arrive(CITIES.indexOf(c), `Willkommen in ${n}! You paid ${p} coins for the train.`);
    }
  );
}
function arrive(i, msg) {
  const c = CITIES[i];
  enterArea(FIRST_CITY + i, 3);
  state.y = 5;
  placeHero();
  explore(msg + ' ' + cityLeft(c));
}
const cityLeft = c => {
  const n = (state.ct[c.id] || []).length;
  return n >= c.people.length
    ? 'You have the stamp and know everyone here.'
    : n >= 3
      ? `You have the stamp. ${c.people.length - n} more people to meet.`
      : `City stamp: ${n} of 3 good chats.`;
};
function setKiosk() {
  const c = CITIES[state.a - FIRST_CITY];
  if (c && SHOPS.kiosk.c != c.id) {
    SHOPS.kiosk = {
      ...kiosk(c),
      c: c.id
    };
    KEEPER_SPRITES.kiosk = person(SHOPS.kiosk.p).down[0];
  }
}
function labels() {
  const m = MAPS[state.a];
  $('lbs').innerHTML = [
    ...(m.sh || []).map(h => [h[1] + 2, h[4] || h[2] - 0.7, SHOPS[h[0]].n]),
    ...(m.lb || [])
  ]
    .map(l => `<span data-x="${l[0]}" data-y="${l[1]}">${l[2]}</span>`)
    .join('');
}
const viaHash = () => {
  const m = /^#go-([a-z]{3,12})$/.exec(location.hash);
  if (!m) return;
  try {
    history.replaceState(null, '', location.pathname);
  } catch (e) {
    try {
      location.hash = '';
    } catch (x) {}
  }
  if (screenMode == 'map') goPlace(m[1]);
};
function atlas() {
  screenMode = 'talk';
  heldDirection = null;
  walkPath = [];
  updateHud();
  showPanel(
    `<p class="who">World map</p><p>Your journey runs from A1 to B2. Beat each boss to open the next area, and return here to revisit earlier ones.</p>${Object.keys(
      STARTS
    )
      .map(
        l =>
          `<div class="row" style="margin-bottom:8px"><span class="tag">${l}</span>${AREAS.map((A, a) => (LEVEL_OF_AREA[a] == l ? `<button data-a="${a}" class="${a == state.a ? 'go' : ''}" ${areaOpen(a) ? '' : 'disabled'}>${A.n}${state.b[a] ? ' (done)' : ''}</button>` : '')).join('')}</div>`
      )
      .join(
        ''
      )}<div class="row" style="margin-bottom:8px"><span class="tag">Town</span><button data-a="9" class="${state.a == TOWN ? 'go' : ''}">Die Marktstadt</button></div><div class="row"><button id="x" class="go">Close map</button><button id="pl">Take the placement test</button></div>`,
    {
      '#pl': () => placementTest(1),
      '[data-a]': e => (+e.dataset.a == state.a ? explore() : travel(+e.dataset.a)),
      '#x': () => explore()
    }
  );
}
