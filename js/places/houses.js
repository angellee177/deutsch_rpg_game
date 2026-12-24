/* ---------- Tasks in the houses ----------
   HOUSE_TASKS[kind]() makes one new question:
   {key, de, label, picture, options: [[text or html, right]], layout, why, typed} . key: what it is about, so a visit has no repeats. */
const ONES =
    'null eins zwei drei vier fünf sechs sieben acht neun zehn elf zwölf dreizehn vierzehn fünfzehn sechzehn siebzehn achtzehn neunzehn'.split(
      ' '
    ),
  TENS = '  zwanzig dreißig vierzig fünfzig sechzig siebzig achtzig neunzig'.split(' ');
function germanNumber(n) {
  if (n < 20) return ONES[n];
  if (n < 100) {
    const one = n % 10,
      ten = TENS[Math.floor(n / 10)];
    return one ? (one == 1 ? 'ein' : ONES[one]) + 'und' + ten : ten;
  }
  const hundreds = Math.floor(n / 100),
    rest = n % 100;
  return (hundreds == 1 ? 'ein' : ONES[hundreds]) + 'hundert' + (rest ? germanNumber(rest) : '');
}
const pick = list => list[randomInt(list.length)],
  someOf = (list, n) => shuffle([...list]).slice(0, n),
  euros = c => `${Math.floor(c / 100)},${String(c % 100).padStart(2, '0')} €`,
  sayEuros = c => {
    const e = Math.floor(c / 100),
      rest = c % 100;
    return [
      e ? (e == 1 ? 'ein' : germanNumber(e)) + ' Euro' : '',
      rest ? germanNumber(rest) + (e ? '' : ' Cent') : ''
    ]
      .filter(Boolean)
      .join(' ');
  };
/* 24 and 42 sound alike in German, so the swapped number is always one of the wrong answers */
const swapDigits = n => +String(n).padStart(2, '0').split('').reverse().join('');
const introduction = (first, last, born, home, job, date) =>
  `Guten Tag, ich heiße ${first} ${last}. Ich bin am ${date} in ${born} geboren, aber heute wohne ich in ${home}. Ich arbeite als ${job}.`;
const HOUSE_TASKS = {
  baecker() {
    if (Math.random() < 0.5) {
      const cents = pick(BAKERY_PRICES),
        e = Math.floor(cents / 100),
        c = cents % 100,
        swapped = swapDigits(c) != c ? swapDigits(c) : c > 50 ? c - 11 : c + 11,
        de = `Das macht zusammen ${sayEuros(cents)}.`;
      return {
        key: 'price' + cents,
        de,
        label: 'Which price is it?',
        options: [
          [euros(cents), 1],
          [euros(e * 100 + swapped)],
          [euros((e + 10) * 100 + c)],
          [euros((e + 1) * 100 + swapped)]
        ],
        layout: 'two',
        why: `German says the ones first: ${germanNumber(c)} is ${c}.`
      };
    }
    const [a, b] = someOf(BAKERY, 2),
      n = 2 + randomInt(4),
      other = BAKERY.find(x => x != a && x != b),
      text = (many, one) => `${many[0]} ${many[1][3]}, 1 ${one[2]}`;
    return {
      key: a[1] + n,
      de: `Guten Tag! Ich hätte gern ${germanNumber(n)} ${a[1]} und ${b[0]}, bitte.`,
      label: 'What does the customer want?',
      options: [[text([n, a], b), 1], [text([n + 1, a], b)], [text([n, b], a)], [text([n, a], other)]],
      why: `${germanNumber(n)} ${a[1]} = ${n} ${a[3]}, ${b[0]} = one ${b[2]}.`
    };
  },
  arzt() {
    const [p, a, b] = someOf(PATIENTS, 3);
    return {
      key: p[0],
      de: p[0],
      label: 'What do you advise?',
      options: [[p[2], 1], [a[2]], [b[2]]],
      why: `${p[1]} ${p[3]}`
    };
  },
  post() {
    const f = randomInt(3),
      s = randomInt(3),
      who = pick(FAMILIES),
      family = who.startsWith('Familie');
    return {
      key: `${f}${s}`,
      de: `Das Paket ist für ${who}. ${family ? 'Sie wohnt' : who.startsWith('Herr') ? 'Er wohnt' : 'Sie wohnt'} ${FLOORS[f][0]} ${SIDES[s][0]}.`,
      label: 'Tap the right door.',
      options: FLOORS.flatMap((x, i) =>
        SIDES.map((y, j) => [
          `<i class="door"></i><span class="vh">Row ${i + 1} from the top, door ${j + 1}</span>`,
          i == f && j == s ? 1 : 0
        ])
      ),
      layout: 'doors',
      fixed: 1,
      why: `${FLOORS[f][0]} = ${FLOORS[f][1]}, ${SIDES[s][0]} = ${SIDES[s][1]}. The ground floor is das Erdgeschoss, and der erste Stock is one floor up.`
    };
  },
  biblio() {
    const n = randomInt(READINGS.length),
      [text, question, right, w1, w2, why] = READINGS[n],
      [qEn, ...answers] = READINGS_ENGLISH[n],
      both = (de, k) => `<span lang="de">${de}</span><small>${answers[k]}</small>`;
    return {
      key: question,
      de: text,
      small: 1,
      label: `<b lang="de">${question}</b><small>${qEn}</small>`,
      options: [[both(right, 0), 1], [both(w1, 1)], [both(w2, 2)]],
      why
    };
  },
  bank() {
    const [n, [de, en]] = pick(BANK_JOBS);
    return {
      key: 'n' + n,
      de: de.replace('#', germanNumber(n)),
      label: 'Type the amount in digits.',
      typed: String(n),
      why: `${germanNumber(n)} = ${n}. ${en}`
    };
  },
  polizei() {
    const hair = pick(HAIR_COLOURS),
      jacket = pick(JACKETS),
      hat = randomInt(2),
      // Everyone else differs in at least one thing
      others = shuffle(
        HAIR_COLOURS.flatMap(h => JACKETS.flatMap(j => [0, 1].map(o => [h, j, o]))).filter(
          ([h, j, o]) => (h != hair) + (j != jacket) + (o != hat) == 1
        )
      ).slice(0, 3),
      face = ([h, j, o]) =>
        `<img src="${person({ h: h[1], c: j[1], d: darker(j[1]) }, o ? '#443c50' : 0, 'long').down[0].toDataURL()}" alt="${h[2]} hair, ${j[2]} jacket, ${o ? 'hat' : 'no hat'}">`;
    return {
      key: hair[0] + jacket[0] + hat,
      de: `Die Person hat ${hair[0]} Haare und trägt eine ${jacket[0]} Jacke${hat ? ' und einen Hut' : ', aber keinen Hut'}.`,
      label: 'Who is it?',
      options: [[face([hair, jacket, hat]), 1], ...others.map(o => [face(o)])],
      layout: 'faces',
      why: `${hair[0]} Haare = ${hair[2]} hair, eine ${jacket[0]} Jacke = a ${jacket[2]} jacket.`
    };
  },
  apotheke() {
    const d = pick(DOSES),
      t = pick(TIMES),
      m = pick(MEALS),
      other = (list, x) => pick(list.filter(y => y != x)),
      text = (a, b, c) => `${a[1]}, ${b[1]}, ${c[1]}`;
    return {
      key: d[0] + t[0] + m[0],
      de: `Nehmen Sie ${t[0]} ${d[0]} ${m[0]}.`,
      label: 'What does the label say?',
      options: [
        [text(d, t, m), 1],
        [text(d, other(TIMES, t), m)],
        [text(d, t, other(MEALS, m))],
        [text(other(DOSES, d), t, m)]
      ],
      why: `${t[0]} = ${t[1]}, ${m[0]} = ${m[1]}.`
    };
  },
  rathaus() {
    const { first, last, born, home, job, date } = pick(CITIZENS),
      fields = {
        Vorname: ['first name', first],
        Familienname: ['surname', last],
        Geburtsort: ['place of birth', born],
        Wohnort: ['place of residence', home],
        Beruf: ['occupation', job],
        Geburtsdatum: ['date of birth', date]
      },
      name = pick(Object.keys(fields)),
      [en, right] = fields[name];
    return {
      key: name,
      de: introduction(first, last, born, home, job, date),
      small: 1,
      label: `What goes into this field? <span class="field" lang="de">${name}: ________</span>`,
      options: [
        [right, 1],
        ...someOf(
          Object.values(fields)
            .map(f => f[1])
            .filter(v => v != right),
          3
        ).map(v => [v])
      ],
      layout: 'two',
      why: `${name} means ${en}.`
    };
  }
};
const HOUSE_ROUNDS = 3,
  HOUSE_COINS = 4;
function enterHouse(id) {
  const s = SHOPS[id];
  say(s.hello[0], voiceOf(s.k));
  showPanel(
    `<p class="who">${s.k}</p><p class="de" lang="de">${s.hello[0]}</p><p>${s.hello[1]}</p><p class="sm">${HOUSE_ROUNDS} tasks, ${HOUSE_COINS} coins for each right answer.${state.hs[id] ? ' You have already done this without a mistake.' : ' Do them all without a mistake for a skill point.'}</p><div class="row"><button class="go" id="hj">Gern! (start)</button><button id="by">Auf Wiedersehen!</button></div>`,
    {
      '#hj': () => houseRound(id, 0, 0, []),
      '#by': () => {
        say('Auf Wiedersehen!');
        explore();
      }
    }
  );
}
function houseRound(id, i, right, seen) {
  const s = SHOPS[id];
  if (i == HOUSE_ROUNDS) return houseDone(id, right);
  let q = HOUSE_TASKS[id]();
  for (let tries = 0; seen.includes(q.key) && tries < 30; tries++) q = HOUSE_TASKS[id]();
  const options = q.options && (q.fixed ? q.options : shuffle([...q.options])),
    answer = (ok, chosen) => {
      if (panelBox.querySelector('#ct')) return;
      for (const b of panelBox.querySelectorAll('.opts button, #hf *')) b.disabled = true;
      if (options) {
        panelBox.querySelector(`[data-n="${options.findIndex(o => o[1])}"]`).classList.add('r');
        if (!ok) chosen.classList.add('f');
      }
      beep(...(ok ? [660, 880] : [200, 140]));
      $('fb').innerHTML =
        `<p class="fb ${ok ? 'y' : 'n'}">${ok ? 'Richtig!' : 'Not quite.' + (q.typed ? ` It was ${q.typed}.` : '')}</p><p>${q.why}</p><button class="go" id="ct">Continue</button>`;
      $('ct').onclick = () => houseRound(id, i + 1, right + (ok ? 1 : 0), [...seen, q.key]);
      $('ct').focus();
      $('ct').scrollIntoView({ block: 'nearest' });
    };
  say(q.de, houseVoice(id, q.de));
  showPanel(
    `<p class="who">${s.n}, task ${i + 1} of ${HOUSE_ROUNDS}</p><p class="de ${q.small ? 'text' : ''}" lang="de">${q.de}</p><div class="row"><button id="sp">Listen</button></div><p class="ask">${q.label}</p>${
      q.typed
        ? '<form class="row" id="hf"><input id="ha" inputmode="numeric" autocomplete="off" aria-label="Amount in digits"><button class="go">Fertig</button></form>'
        : `<div class="opts ${q.layout || 'one'}">${options.map((o, n) => `<button data-n="${n}">${o[0]}</button>`).join('')}</div>`
    }<div id="fb"></div>`,
    { '#sp': () => say(q.de, houseVoice(id, q.de)), '[data-n]': b => answer(!!options[b.dataset.n][1], b) }
  );
  if (!q.typed) return;
  $('ha').focus();
  $('hf').onsubmit = e => {
    e.preventDefault();
    const n = $('ha').value.replace(/[^0-9]/g, '');
    if (n) answer(n == q.typed);
  };
}
function houseDone(id, right) {
  const all = right == HOUSE_ROUNDS,
    star = all && !state.hs[id];
  if (star) state.hs[id] = 1;
  if (right) addCoins(right * HOUSE_COINS);
  save();
  if (all) beep(520, 660, 780, 1040);
  showPanel(
    `<p class="who">${SHOPS[id].k}</p><p class="de" lang="de">${all ? 'Ausgezeichnet! Vielen Dank für deine Hilfe.' : right ? 'Danke für deine Hilfe!' : 'Das üben wir noch einmal, ja?'}</p><p>${right} of ${HOUSE_ROUNDS} right${right ? `, so you earned ${right * HOUSE_COINS} coins` : ''}.${star ? ' <b class="fb y">You also got a skill point!</b> Spend it in your bag, under Fähigkeiten.' : ''}</p><div class="row"><button class="go" id="hj">Noch einmal (again)</button><button id="by">Auf Wiedersehen!</button></div>`,
    { '#hj': () => houseRound(id, 0, 0, []), '#by': () => explore() }
  );
}

/* ---------- Interiors ---------- F(colour, x, y, w, h). m: middle, y0: where the floor starts */
const HOUSE_ROOMS = {
  schmied(F, { w, h, y0 }) {
    F('#2c1f28', w * 0.06, y0 - 46, 40, 46);
    F('#ff7a2a', w * 0.06 + 6, y0 - 20, 28, 18);
    F(
      '#ffd03b',
      w * 0.06 + 12,
      y0 - 14 + (still ? 0 : Math.round(Math.sin(performance.now() / 120) * 2)),
      16,
      12
    );
    F('#3a3346', w * 0.9 - 40, h * 0.14, 48, 3);
    ['#c4ccd8', '#ff7a4a', '#fff3a0', '#c98a4a'].forEach((c, i) => {
      F(c, w * 0.9 - 36 + i * 12, h * 0.14 + 3, 3, 22);
      F('#8f5a30', w * 0.9 - 38 + i * 12, h * 0.14 + 20, 7, 2);
    });
    F('#2a2430', w * 0.46, h * 0.86, 26, 5);
    F('#2a2430', w * 0.46 + 8, h * 0.86 + 5, 10, 7);
  },
  baecker(F, { m, h, shelf }) {
    for (const r of [0.2, 0.42])
      shelf(m - 46, h * r, 10, (x, y, i) => {
        F(['#d99a4a', '#c9833a', '#e8b868'][i % 3], x, y - 6, 7, 6);
        F('#f4d08a', x + 1, y - 6, 4, 2);
      });
  },
  arzt(F, { w, h, m, win }) {
    win(w * 0.08);
    F('#fff', m - 12, h * 0.12, 24, 24);
    F('#e63a5c', m - 3, h * 0.12 + 4, 6, 16);
    F('#e63a5c', m - 8, h * 0.12 + 9, 16, 6);
    F('#fff', w * 0.86, h * 0.1, 22, 36);
    for (let i = 0; i < 5; i++) F('#2c1338', w * 0.86 + 4 + i, h * 0.1 + 5 + i * 6, 14 - i * 2, 2);
  },
  post(F, { w, h, m }) {
    for (let j = 0; j < 4; j++)
      for (let i = 0; i < 9; i++) {
        F('#8a5a2a', m - 50 + i * 11, h * 0.1 + j * 11, 10, 10);
        if ((i * 3 + j) % 4) F('#fff', m - 48 + i * 11, h * 0.1 + j * 11 + 5, 6, 4);
      }
    F('#c98a4a', w * 0.88, h * 0.5, 22, 16);
    F('#a5662f', w * 0.88 + 9, h * 0.5, 4, 16);
  },
  biblio(F, { w, h, y0 }) {
    const cs = ['#e63a5c', '#3d8fd6', '#ffd03b', '#58c26a', '#b48be8', '#ef8a3a'];
    for (const x of [w * 0.03, w * 0.33, w * 0.63]) {
      F('#4a2a16', x, h * 0.06, w * 0.29, y0 - h * 0.06);
      for (let j = 0; j < Math.floor((y0 - h * 0.1) / 14); j++)
        for (let i = 0; i < Math.floor((w * 0.29 - 6) / 5); i++)
          F(cs[(i * 5 + j * 3 + (x | 0)) % 6], x + 3 + i * 5, h * 0.06 + 3 + j * 14, 4, 11);
    }
  },
  bank(F, { w, h, y0, m }) {
    for (const x of [w * 0.06, w * 0.3, w * 0.9]) {
      F('#f4f6fa', x, h * 0.08, 9, y0 - h * 0.08);
      F('#b8c0cc', x + 6, h * 0.08, 3, y0 - h * 0.08);
      F('#f4f6fa', x - 3, h * 0.06, 15, 4);
    }
    F('#3f7f68', m - 16, h * 0.12, 32, 18);
    F('#cfe8dc', m - 13, h * 0.12 + 3, 26, 12);
    F('#3f7f68', m - 3, h * 0.12 + 5, 6, 8);
  },
  polizei(F, { w, h, m, win }) {
    win(w * 0.08);
    F('#c98a4a', m - 30, h * 0.08, 60, 36);
    for (let i = 0; i < 4; i++) {
      F('#fff', m - 27 + i * 14, h * 0.08 + 4 + (i % 2) * 8, 11, 14);
      F('#443c50', m - 24 + i * 14, h * 0.08 + 7 + (i % 2) * 8, 5, 5);
      F('#e63a5c', m - 22 + i * 14, h * 0.08 + 3 + (i % 2) * 8, 2, 2);
    }
  },
  apotheke(F, { w, h, m, shelf }) {
    for (const r of [0.2, 0.42])
      shelf(m - 46, h * r, 10, (x, y, i) => {
        F(['#fff', '#8fd0ff', '#ffd9a0', '#b8e8c0'][(i + (r > 0.3 ? 2 : 0)) % 4], x, y - 9, 6, 9);
        F('#58b070', x + 1, y - 6, 4, 2);
      });
    F('#e63a5c', w * 0.88, h * 0.12, 6, 18);
    F('#e63a5c', w * 0.88 - 6, h * 0.12 + 6, 18, 6);
  },
  rathaus(F, { w, h, m, win }) {
    win(w * 0.08);
    F('#8a7a5a', m - 22, h * 0.08, 44, 30);
    F('#fff6dc', m - 19, h * 0.08 + 3, 38, 24);
    for (let i = 0; i < 4; i++) F('#8a7a5a', m - 15, h * 0.08 + 7 + i * 5, 30 - i * 5, 1);
    F('#2c1338', w * 0.88, h * 0.12, 3, 34);
    F('#2c1338', w * 0.88 + 3, h * 0.12, 20, 5);
    F('#d13b3b', w * 0.88 + 3, h * 0.12 + 5, 20, 5);
    F('#ffd03b', w * 0.88 + 3, h * 0.12 + 10, 20, 5);
  }
};
