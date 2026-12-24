/* ---------- Jungle: exploring ----------
   Tiles: b bush, f fruit tree, v vines, q broken bridge, c campfire, l big stone, u statue, n signpost, m stone tablet, k boat, p plank, D temple door, 1-4 coloured plates */
let jungleLevel = 0,
  beasts = [],
  seenCells = null,
  usedThings = new Set(),
  plate = null;
const PLANKS = [
    [38, 19],
    [33, 27],
    [15, 27]
  ],
  PLATE_COLOURS = [
    ['Rot', 'red', '#e63a3a'],
    ['Blau', 'blue', '#3d8fd6'],
    ['Grün', 'green', '#3fae62'],
    ['Gelb', 'yellow', '#ffd03b']
  ];
let JBASE = null;
function jungleGrid() {
  if (!JBASE) {
    let sd = 4242;
    const rn = n => (sd = (sd * 16807) % 2147483647) % n,
      g = [...Array(JUNGLE_H)].map(() => Array(JUNGLE_W).fill('T')),
      fill = (c, x, y, w, h) => {
        for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) g[j][i] = c;
      };
    fill('.', 1, 16, 42, 12);
    fill('.', 1, 2, 29, 12);
    fill('.', 31, 2, 12, 12);
    fill('~', 0, 14, JUNGLE_W, 2);
    fill('q', 22, 14, 1, 2);
    fill('S', 34, 2, 5, 4);
    const put = [
        ['v', 30, 8],
        ['D', 36, 5],
        ['c', 8, 23],
        ['l', 12, 8],
        ['u', 24, 4],
        ['n', 24, 12],
        ['m', 34, 8],
        ['1', 36, 8],
        ['2', 38, 8],
        ['3', 36, 10],
        ['4', 38, 10],
        ['k', 2, 26],
        ...PLANKS.map(p => ['p', ...p]),
        ...[
          [12, 19],
          [20, 25],
          [28, 20],
          [36, 24],
          [6, 5],
          [18, 10],
          [27, 6],
          [41, 12]
        ].map(p => ['f', ...p])
      ],
      keep = new Set(['5,24', '6,22', '22,13', '22,16', '36,6']);
    for (const [c, x, y] of put) g[y][x] = c;
    for (const [, x, y] of put)
      for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) keep.add(x + i + ',' + (y + j));
    for (let j = -1; j < 2; j++)
      for (let i = -1; i < 2; i++)
        for (const [x, y] of [
          [5, 24],
          [6, 22],
          [22, 13],
          [22, 16],
          [36, 7]
        ])
          keep.add(x + i + ',' + (y + j));
    const ok = c => c == '.' || (c >= '1' && c <= '4'),
      area = [
        [5, 24, 1, 16, 42, 12],
        [22, 13, 1, 2, 29, 12],
        [36, 7, 31, 2, 12, 12]
      ],
      linked = ([sx, sy, ax, ay, aw, ah]) => {
        let all = 0;
        for (let j = ay; j < ay + ah; j++) for (let i = ax; i < ax + aw; i++) if (ok(g[j][i])) all++;
        const q = [[sx, sy]],
          s = new Set([sx + ',' + sy]);
        while (q.length) {
          const [x, y] = q.pop();
          for (const [a, b] of Object.values(DIRECTIONS)) {
            const k = x + a + ',' + (y + b);
            if (
              !s.has(k) &&
              g[y + b] &&
              ok(g[y + b][x + a]) &&
              x + a >= ax &&
              x + a < ax + aw &&
              y + b >= ay &&
              y + b < ay + ah
            ) {
              s.add(k);
              q.push([x + a, y + b]);
            }
          }
        }
        return s.size == all;
      };
    for (const [A, tr, bu] of [
      [area[0], 150, 18],
      [area[1], 110, 14],
      [area[2], 26, 5]
    ])
      for (let i = 0; i < tr + bu; i++) {
        const x = A[2] + rn(A[4]),
          y = A[3] + rn(A[5]);
        if (g[y][x] != '.' || keep.has(x + ',' + y)) continue;
        g[y][x] = i < bu ? 'b' : 'T';
        if (!linked(A)) g[y][x] = '.';
      }
    JBASE = g;
  }
  const g = JBASE.map(r => [...r]),
    j = state.jg;
  if (j.br) g[14][22] = g[15][22] = 'B';
  if (j.vi) g[8][30] = '.';
  for (const i of j.pl) g[PLANKS[i][1]][PLANKS[i][0]] = '.';
  return g;
}
const rebake = () => {
  MAPS[JUNGLE].g = jungleGrid();
  MAP_IMAGES[JUNGLE] = paintMap(MAPS[JUNGLE], JUNGLE);
};
const FOG_W = JUNGLE_W / 2,
  packFog = () => {
    let h = '';
    for (let i = 0; i < seenCells.length; i += 4)
      h += (
        seenCells[i] * 8 +
        (seenCells[i + 1] || 0) * 4 +
        (seenCells[i + 2] || 0) * 2 +
        (seenCells[i + 3] || 0)
      ).toString(16);
    state.jg.fog = h;
  },
  fogCell = (x, y) => (y >> 1) * FOG_W + (x >> 1);
function openFog() {
  seenCells = new Uint8Array((FOG_W * JUNGLE_H) / 2);
  const f = state.jg.fog || '';
  for (let i = 0; i < f.length; i++) {
    const v = parseInt(f[i], 16);
    for (let k = 0; k < 4; k++) if (i * 4 + k < seenCells.length) seenCells[i * 4 + k] = (v >> (3 - k)) & 1;
  }
}
const reveal = (x, y, r) => {
    for (let j = -r; j <= r; j++)
      for (let i = -r; i <= r; i++)
        if (i * i + j * j <= r * r + 1 && x + i >= 0 && x + i < JUNGLE_W && y + j >= 0 && y + j < JUNGLE_H)
          seenCells[fogCell(x + i, y + j)] = 1;
    packFog();
  },
  explored = () => Math.round((seenCells.reduce((a, b) => a + b, 0) / seenCells.length) * 100);
function enterJungle(msg) {
  cave = null;
  state.a = JUNGLE;
  state.x = 5;
  state.y = 24;
  jungleLevel = randomInt(Math.min(8, state.top || 0) + 1);
  usedThings = new Set();
  plate = null;
  openFog();
  MAPS[JUNGLE] = {
    f: [],
    m: [],
    c: [],
    g: null
  };
  rebake();
  placeHero();
  monsters = [];
  beasts = [];
  labels();
  const spot = t => {
      for (let i = 0; i < 400; i++) {
        const x = 1 + randomInt(JUNGLE_W - 2),
          y = 2 + randomInt(JUNGLE_H - 4);
        if (
          (t ? t(x, y) : 1) &&
          MAPS[JUNGLE].g[y][x] == '.' &&
          Math.abs(x - 5) + Math.abs(y - 24) > 7 &&
          !monsters.concat(beasts).some(o => o.x == x && o.y == y)
        )
          return [x, y];
      }
    },
    A = AREAS[jungleLevel],
    kinds = [
      ['Dschungelschleim', 'slime'],
      ['Giftpilz', 'shroom'],
      ['Flughund', 'bat'],
      ['Waldgeist', 'ghost']
    ];
  for (let i = 0; i < 8; i++) {
    const p = spot(i < 4 ? (x, y) => y > 16 : (x, y) => y < 14);
    if (!p) continue;
    const k = kinds[randomInt(4)];
    monsters.push({
      x: p[0],
      y: p[1],
      hx: p[0],
      hy: p[1],
      fx: p[0],
      fy: p[1],
      t: 1,
      n: k[0],
      s: k[1],
      w: randomInt(2000),
      dead: 0,
      hp: A.hp,
      d: A.d,
      xp: A.xp,
      au: 5 + jungleLevel + randomInt(3)
    });
  }
  const home = {
    affe: (x, y) => y > 16 && x > 14,
    papagei: (x, y) => y > 17,
    schildkroete: (x, y) => y == 16,
    frosch: (x, y) => y == 13 && x < 30,
    schlange: (x, y) => y < 12 && x < 29,
    schmetterling: (x, y) => y > 18 && x < 20,
    jaguar: (x, y) => x > 31 && y < 14,
    faultier: (x, y) => y < 11 && x < 29
  };
  for (const id in BEASTS) {
    const p = spot(home[id]);
    if (p)
      beasts.push({
        id,
        x: p[0],
        y: p[1],
        hx: p[0],
        hy: p[1],
        fx: p[0],
        fy: p[1],
        t: 1,
        w: randomInt(2500)
      });
  }
  reveal(5, 24, 5);
  explore(msg || 'Willkommen im Dschungel! Talk to Rangerin Luisa by the campfire, or just start exploring.');
}
const jquest = () => {
  const j = state.jg;
  return !j.br
    ? j.pl.length < 3
      ? `Such drei Bretter! Find planks for the bridge: ${j.pl.length} of 3.`
      : 'Reparier die Brücke! Go to the broken bridge over the river.'
    : !j.ma
      ? j.t
        ? 'Grab den Schatz aus! Follow the directions and dig.'
        : 'Lies das Schild! Read the signpost north of the bridge.'
      : !j.vi
        ? 'Schneide die Lianen durch! Find the vines in the east.'
        : !j.dn
          ? 'Öffne den Tempel! Read the stone tablet near the temple.'
          : 'Der Dschungel gehört dir! Find more treasure and all the animals.';
};
const saveAndExplore = m => {
    save();
    explore(m);
  },
  bilingual = (d, e) => `<b lang="de">${d}</b> ${e}`;
const cheapestFish = () =>
  Object.keys(ITEMS)
    .filter(k => (k == 'fisc' || k.startsWith('f_')) && itemCount(k) > 0)
    .sort((a, b) => ITEMS[a][1] - ITEMS[b][1])[0];
function useJungleThing(o) {
  const j = state.jg,
    k = o.x + ',' + o.y,
    no = ['Weitergehen (walk on)', () => explore()];
  switch (o.jg) {
    case 'b':
      return usedThings.has(k)
        ? explore(bilingual('Der Busch ist leer.', 'You have already searched this bush.'))
        : talk(
            'Der Busch',
            'Etwas raschelt im Busch.',
            'Something is rustling in the bush. What do you do?',
            [
              [
                'Im Busch suchen (search it)',
                () => {
                  usedThings.add(k);
                  const z = Math.random();
                  if (z < 0.4) {
                    const n = 1 + randomInt(3);
                    giveItem('beer', n);
                    beep(660, 880);
                    return saveAndExplore(
                      bilingual(
                        n > 1 ? `Du hast ${NUMBERS[n]} Beeren gefunden.` : 'Du hast eine Beere gefunden.',
                        `You found ${n} ${n > 1 ? 'berries' : 'berry'}.`
                      )
                    );
                  }
                  if (z < 0.6) {
                    const n = 4 + randomInt(8);
                    state.gold += n;
                    beep(880, 1040);
                    return saveAndExplore(bilingual('Du hast Geld gefunden!', `You found ${n} coins.`));
                  }
                  if (z < 0.72) {
                    state.pot++;
                    return saveAndExplore(
                      bilingual('Du hast einen Heiltrank gefunden.', 'You found a potion.')
                    );
                  }
                  if (z < 0.86 && Object.keys(state.w).length) {
                    const A = AREAS[jungleLevel];
                    return fight({
                      n: 'Buschgeist',
                      s: 'ghost',
                      hp: Math.round(A.hp * 0.8),
                      d: A.d,
                      xp: A.xp,
                      au: 7 + jungleLevel
                    });
                  }
                  explore(bilingual('Es war nur der Wind.', 'It was only the wind.'));
                }
              ],
              no
            ]
          );
    case 'f':
      return talk(
        'Der Obstbaum',
        'Dieser Baum trägt viele Früchte.',
        'This tree has a lot of fruit. What do you do?',
        [
          ...(usedThings.has(k)
            ? []
            : [
                [
                  'Den Baum schütteln (shake it)',
                  () => {
                    usedThings.add(k);
                    const f = ['bana', 'mang', 'koko'][randomInt(3)],
                      n = 1 + randomInt(3);
                    giveItem(f, n);
                    beep(330, 440, 550);
                    saveAndExplore(
                      bilingual(
                        n > 1
                          ? `${NUMBERS[n][0].toUpperCase() + NUMBERS[n].slice(1)} ${ITEMS[f][4]} fallen herunter!`
                          : `${ITEMS[f][2][0].toUpperCase() + ITEMS[f][2].slice(1)} fällt herunter!`,
                        `You got ${n} x ${ITEMS[f][0]}.`
                      )
                    );
                  }
                ]
              ]),
          [
            'Auf den Baum klettern (climb it)',
            () => {
              reveal(o.x, o.y, 9);
              save();
              explore(
                bilingual(
                  'Von oben siehst du weit über den Dschungel.',
                  'From the top you can see far across the jungle. A large part of your map is now uncovered.'
                )
              );
            }
          ],
          no
        ]
      );
    case 'p':
      j.pl.push(PLANKS.findIndex(p => p[0] == o.x && p[1] == o.y));
      rebake();
      beep(660, 880);
      return saveAndExplore(
        bilingual(`Du hast ein Brett gefunden!`, `You found a plank: ${j.pl.length} of 3.`)
      );
    case 'q':
      if (j.pl.length < 3)
        return explore(
          bilingual(
            'Die Brücke ist kaputt.',
            `The bridge is broken. You need three planks and have ${j.pl.length}.`
          )
        );
      return quiz(
        'Die Brücke',
        '',
        'I am repairing the bridge with three planks.',
        'Ich repariere ___ Brücke mit drei Brettern.',
        ['die', 'der', 'den'],
        'die Brücke is the object, and die stays die in the accusative. mit takes the dative plural: Brettern.',
        'Ich repariere die Brücke mit drei Brettern.',
        () => {
          j.br = 1;
          rebake();
          beep(330, 440, 550, 660);
          saveAndExplore(bilingual('Die Brücke ist repariert!', 'You can now cross the river.'));
        }
      );
    case 'v':
      if (!j.ma)
        return explore(
          bilingual('Die Lianen sind zu dick.', 'The vines are too thick. You need a tool to cut them.')
        );
      return quiz(
        'Die Lianen',
        '',
        'I am cutting through the vines with the machete.',
        'Ich schneide die Lianen mit ___ Machete durch.',
        ['der', 'die', 'dem'],
        'mit takes the dative: die Machete becomes der Machete. durchschneiden splits.',
        'Ich schneide die Lianen mit der Machete durch.',
        () => {
          j.vi = 1;
          rebake();
          beep(220, 330, 440);
          saveAndExplore(bilingual('Der Weg ist frei!', 'The way to the temple is clear.'));
        }
      );
    case 'c':
      return talk('Das Lagerfeuer', 'Das Feuer ist schön warm.', 'The fire is nice and warm.', [
        [
          'Am Feuer ausruhen (rest)',
          () => {
            state.hp = maxHp();
            beep(440, 550);
            saveAndExplore(bilingual('Du fühlst dich wieder fit.', 'Your HP is full.'));
          }
        ],
        ...(cheapestFish()
          ? [
              [
                'Einen Fisch grillen (grill a fish)',
                () => {
                  takeItem(cheapestFish(), 1);
                  state.hp = maxHp();
                  state.bf.a = 3;
                  saveAndExplore(
                    bilingual(
                      'Der Fisch schmeckt köstlich!',
                      'HP is full and your attack is 25% stronger for 3 battles.'
                    )
                  );
                }
              ]
            ]
          : []),
        no
      ]);
    case 'l':
      return explore(
        bilingual('Das ist der große Stein.', 'This is the big stone. Directions may start here.')
      );
    case 'u':
      return explore(
        bilingual('Das ist die alte Statue.', 'This is the old statue. Directions may start here.')
      );
    case 'k':
      return talk('Das Boot', 'Möchtest du den Dschungel verlassen?', 'Do you want to leave the jungle?', [
        ['Ja, bitte! (open the world map)', () => openMap()],
        ['Nein, noch nicht. (stay)', () => explore()]
      ]);
    case 'n':
      if (!j.t) newTreasure();
      save();
      return readNote();
    case 'm':
      return tablet();
    case 'D':
      if (j.dn)
        return explore(bilingual('Der Tempel ist offen und leer.', 'You already have the golden idol.'));
      if (!plate?.ok)
        return explore(bilingual('Die Tür ist verschlossen.', 'The door is locked. Read the stone tablet.'));
      j.dn = 1;
      state.gold += 150;
      giveItem('edel', 2);
      state.hp = maxHp();
      beep(520, 660, 780, 1040, 1320);
      return (
        save(),
        talk(
          'Der Tempel',
          'Du hast den goldenen Schatz gefunden!',
          `You found the golden treasure: 150 coins, 2 gemstones and an amulet that raises your max HP by 10. You have explored ${explored()}% of the jungle.`,
          [['Fantastisch!', () => explore()]]
        )
      );
    case '~':
      return explore(
        bilingual('Hier kann man gut angeln.', 'A good place to fish: press the round button with the rod.')
      );
  }
}
/* Treasure directions */
function newTreasure() {
  const j = state.jg,
    ms = j.ma ? ['l', 'u', 'c'] : ['l', 'u'];
  for (let i = 0; i < 900; i++) {
    const m = ms[randomInt(ms.length)],
      M = JUNGLE_LANDMARKS[m],
      dx = (2 + randomInt(6)) * (randomInt(2) ? 1 : -1),
      dy = (2 + randomInt(5)) * (randomInt(2) ? 1 : -1),
      x = M[0] + dx,
      y = M[1] + dy;
    // First choice: a place whose directions have a recording
    if (i < 600 && !hasRecording(directionsTo({ m, x, y })[0])) continue;
    if (MAPS[JUNGLE].g[y]?.[x] == '.' && !thingAt(x, y) && findPath(x, y).length) {
      j.t = {
        m,
        x,
        y
      };
      return;
    }
  }
}
const directionsTo = t => {
  const M = JUNGLE_LANDMARKS[t.m],
    dx = t.x - M[0],
    dy = t.y - M[1];
  return [
    `Geh ${M[2]} ${NUMBERS[Math.abs(dx)]} Schritte nach ${dx > 0 ? 'Osten' : 'Westen'} und dann ${NUMBERS[Math.abs(dy)]} Schritte nach ${dy > 0 ? 'Süden' : 'Norden'}. Grab dort!`,
    `From ${M[3]}, go ${Math.abs(dx)} steps ${dx > 0 ? 'east' : 'west'} and then ${Math.abs(dy)} steps ${dy > 0 ? 'south' : 'north'}. Dig there!`
  ];
};
const secret = (who, g, e, extra = []) => {
  screenMode = 'talk';
  heldDirection = null;
  walkPath = [];
  say(g);
  showPanel(
    `<p class="who">${who}</p><p class="de" lang="de">${g}</p><p id="tr" hidden>${e}</p><div class="row"><button class="go" id="ok">Los geht's!</button><button id="tl">Show the English</button><button id="sp">Listen</button></div>`,
    {
      '#ok': () => explore(),
      '#tl': b => {
        $('tr').hidden = false;
        b.hidden = true;
      },
      '#sp': () => say(g)
    }
  );
};
const readNote = () =>
  state.jg.t ? secret('Das Schild', ...directionsTo(state.jg.t)) : explore('The signpost is empty.');
function dig() {
  const j = state.jg,
    t = j.t;
  if (screenMode != 'map' || state.a != JUNGLE) return;
  if (MAPS[JUNGLE].g[state.y][state.x] != '.')
    return explore(bilingual('Hier kannst du nicht graben.', 'You cannot dig here.'));
  if (!t)
    return explore(
      bilingual(
        'Hier ist nichts.',
        'There is nothing here. The signpost north of the bridge tells you where to dig.'
      )
    );
  const d = Math.abs(t.x - state.x) + Math.abs(t.y - state.y);
  beep(180, 140);
  if (d)
    return explore(
      d < 3
        ? bilingual('Heiß! Der Schatz ist ganz nah.', 'Hot! The treasure is very close.')
        : d < 7
          ? bilingual('Warm! Du bist auf dem richtigen Weg.', 'Warm! You are on the right track.')
          : bilingual(
              'Kalt! Hier ist nichts.',
              'Cold! There is nothing here. Read the directions again in your notebook.'
            )
    );
  j.t = null;
  beep(520, 660, 880, 1040);
  if (!j.ma) {
    j.ma = 1;
    state.gold += 20;
    return saveAndExplore(
      bilingual('Du hast eine Machete gefunden!', 'You found a machete and 20 coins. Now you can cut vines.')
    );
  }
  const n = 15 + randomInt(26) + jungleLevel * 3;
  state.gold += n;
  if (randomInt(3) == 0) giveItem('edel');
  saveAndExplore(
    bilingual(
      'Du hast einen Schatz gefunden!',
      `You found ${n} coins. The signpost has new directions for you.`
    )
  );
}
/* Temple plates */
function tablet() {
  if (state.jg.dn)
    return explore(
      bilingual('Die Tafel leuchtet nicht mehr.', 'The tablet no longer glows. You have solved it.')
    );
  if (!plate || plate.ok !== 1) {
    const o = shuffle([0, 1, 2, 3]),
      [a, b, c, d] = o.map(i => PLATE_COLOURS[i][0]),
      [A, B2, C2, D] = o.map(i => PLATE_COLOURS[i][1]);
    const v = [
      [
        `Tritt zuerst auf ${a}, dann auf ${b}, danach auf ${c} und zum Schluss auf ${d}.`,
        `First step on ${A}, then on ${B2}, after that on ${C2} and finally on ${D}.`
      ],
      [
        `Tritt zuerst auf ${a}. Bevor du auf ${c} trittst, tritt auf ${b}. ${d} kommt zum Schluss.`,
        `First step on ${A}. Before you step on ${C2}, step on ${B2}. ${D[0].toUpperCase() + D.slice(1)} comes last.`
      ],
      [
        `Fang mit ${a} an. Nachdem du auf ${a} getreten bist, tritt auf ${b}. Die letzte Farbe ist ${d}.`,
        `Start with ${A}. After you have stepped on ${A}, step on ${B2}. The last colour is ${D}.`
      ]
    ][randomInt(3)];
    plate = {
      o,
      i: 0,
      ok: 0,
      v
    };
  }
  secret('Die Steintafel', ...plate.v);
}
function jstep() {
  reveal(state.x, state.y, 4);
  const c = MAPS[JUNGLE].g[state.y][state.x];
  if (c >= '1' && c <= '4' && !state.jg.dn) {
    if (!plate)
      return explore('A coloured plate clicks under your feet. The stone tablet may explain the order.');
    if (plate.ok) return;
    const n = +c - 1;
    if (plate.o[plate.i] == n) {
      plate.i++;
      beep(440 + plate.i * 110);
      if (plate.i == 4) {
        plate.ok = 1;
        beep(520, 660, 880, 1040);
        walkPath = [];
        return explore(bilingual('Die Tür ist offen!', 'The temple door is open. Go in!'));
      }
      explore(bilingual(`${PLATE_COLOURS[n][0]} ist richtig!`, `Correct: ${plate.i} of 4.`));
    } else if (plate.i && plate.o[plate.i - 1] == n) return;
    else {
      plate.i = 0;
      beep(200, 140);
      explore(
        bilingual(`${PLATE_COLOURS[n][0]} ist falsch.`, 'Wrong plate. Start again from the first colour.')
      );
    }
  }
}
/* Animals */
function animal(b) {
  const A = BEASTS[b.id],
    got = state.jg.an.includes(b.id),
    others = shuffle(Object.keys(BEASTS).filter(k => k != b.id))
      .slice(0, 3)
      .map(k => BEASTS[k][0]);
  if (got)
    return talk(A[0][0].toUpperCase() + A[0].slice(1), A[2], A[3], [['Tschüss! (bye)', () => explore()]]);
  quiz(
    'Welches Tier bin ich?',
    A[2],
    'Which animal am I?',
    'Choose the animal:',
    [A[0], ...others],
    `${A[3]} <b>${A[0]}</b> means ${A[1]}.`,
    A[0],
    y => {
      if (!y) return explore('Look at the animal again and try once more.');
      state.jg.an.push(b.id);
      const n = state.jg.an.length;
      state.gold += 6;
      let m = `${A[0]} is now in your notebook: ${n} of ${Object.keys(BEASTS).length} animals. You got 6 coins.`;
      if (n == Object.keys(BEASTS).length) {
        state.gold += 60;
        m += ' You found every animal and get 60 extra coins!';
        beep(520, 660, 880, 1040);
      }
      saveAndExplore(m);
    }
  );
}
function ranger() {
  const j = state.jg,
    q = !j.br
      ? [
          [
            'Hallo! Die Brücke ist kaputt. Kannst du mir drei Bretter bringen?',
            'Hello! The bridge is broken. Can you find three planks? They are somewhere south of the river. Climb a fruit tree to see further.'
          ],
          [
            'Danke! Mit den Brettern kannst du die Brücke reparieren.',
            'Thank you! With the planks you can repair the bridge. It is in the middle of the river.'
          ]
        ][+(j.pl.length > 2)]
      : !j.ma
        ? [
            'Auf der anderen Seite steht ein Schild. Es zeigt dir den Weg zu einem Werkzeug.',
            'There is a signpost on the other side. It shows the way to a tool. Press Dig when you are in the right place.'
          ]
        : !j.dn
          ? [
              'Im Osten steht ein alter Tempel. Niemand hat ihn je geöffnet.',
              'There is an old temple in the east. No one has ever opened it.'
            ]
          : [
              'Du bist ein echter Entdecker! Hast du schon alle Tiere gesehen?',
              'You are a real explorer! Have you seen all the animals yet?'
            ];
  talk('Rangerin Luisa', ...q, [
    ['Alles klar!', () => explore()],
    ['Tschüss!', () => explore()]
  ]);
}
function notebook() {
  screenMode = 'talk';
  heldDirection = null;
  walkPath = [];
  const j = state.jg,
    ids = Object.keys(BEASTS);
  showPanel(
    `<p class="who">Mein Notizbuch</p><div class="row" style="align-items:flex-start;gap:16px"><canvas id="jm" width="${JUNGLE_W * 4}" height="${JUNGLE_H * 4}" style="width:min(300px,100%);image-rendering:pixelated;border:2px solid var(--plum);border-radius:6px" role="img" aria-label="Map of the explored jungle"></canvas><div style="flex:1 1 220px"><p><b>${explored()}% explored.</b> The red dot is you.</p>${j.t ? `<p class="de" style="font-size:18px" lang="de">${directionsTo(j.t)[0]}</p><p id="tr" hidden>${directionsTo(j.t)[1]}</p><button id="tl">Show the English</button>` : ''}<p style="margin-top:8px"><b>Animals: ${j.an.length} of ${ids.length}</b><br>${ids.map(i => (j.an.includes(i) ? `${BEASTS[i][0]} (${BEASTS[i][1]})` : '?')).join(', ')}</p></div></div><button class="go" id="ok">Close</button>`,
    {
      '#ok': () => explore(),
      '#tl': b => {
        $('tr').hidden = false;
        b.hidden = true;
      }
    }
  );
  const c = $('jm').getContext('2d'),
    K = {
      T: '#1f5c38',
      '~': '#3d8fd6',
      S: '#8d86a3',
      D: '#ffd03b',
      b: '#4fa45f',
      f: '#ef8a3a',
      B: '#b98a5a',
      q: '#7a4a26',
      n: '#fff',
      m: '#fff',
      l: '#cfc7dc',
      u: '#cfc7dc',
      c: '#ff6a3a',
      k: '#7a4a26',
      v: '#2f8a4a',
      p: '#e0b870'
    };
  for (let y = 0; y < JUNGLE_H; y++)
    for (let x = 0; x < JUNGLE_W; x++) {
      const t = MAPS[JUNGLE].g[y][x];
      c.fillStyle = !seenCells[fogCell(x, y)]
        ? '#17352a'
        : t >= '1' && t <= '4'
          ? PLATE_COLOURS[t - 1][2]
          : K[t] || '#8fce6a';
      c.fillRect(x * 4, y * 4, 4, 4);
    }
  c.fillStyle = '#fff';
  c.fillRect(state.x * 4 - 2, state.y * 4 - 2, 8, 8);
  c.fillStyle = '#e63a5c';
  c.fillRect(state.x * 4 - 1, state.y * 4 - 1, 6, 6);
}
function drawFog(w, h) {
  const x0 = Math.max(0, Math.floor(cameraX / TILE)),
    y0 = Math.max(0, Math.floor(cameraY / TILE)),
    x1 = Math.min(JUNGLE_W - 1, Math.ceil((cameraX + w) / TILE)),
    y1 = Math.min(JUNGLE_H - 1, Math.ceil((cameraY + h) / TILE)),
    is = (x, y) => (x < 0 || y < 0 || x >= JUNGLE_W || y >= JUNGLE_H ? 0 : seenCells[fogCell(x, y)]);
  for (let y = y0; y <= y1; y++)
    for (let x = x0; x <= x1; x++)
      if (!is(x, y)) {
        const near = is(x - 1, y) || is(x + 1, y) || is(x, y - 1) || is(x, y + 1);
        ctx.fillStyle = near ? 'rgba(14,42,30,.82)' : '#0e2a1e';
        ctx.fillRect(x * TILE - cameraX, y * TILE - cameraY, TILE, TILE);
        if (!near && (x * 7 + y * 13) % 5 == 0) {
          ctx.fillStyle = '#143626';
          ctx.fillRect(x * TILE - cameraX + 3, y * TILE - cameraY + 4, 8, 5);
        }
      }
}
