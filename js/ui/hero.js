/* ---------- The hero: equipment and skills ----------
   state.eq: worn gear by slot, state.og: gear owned, state.sk: ranks by skill, state.hs: houses done without a mistake */
const allSkills = Object.values(SKILLS).flatMap(b => b.list),
  rank = id => state.sk[id] || 0;
/* The sum of one bonus from everything worn and learned */
function bonus(key) {
  let n = 0;
  for (const slot in state.eq) n += GEAR[state.eq[slot]]?.bonus[key] || 0;
  for (const [id, , , , , , b] of allSkills) n += (b[key] || 0) * rank(id);
  return n;
}
const skillPointsEarned = () => state.lv - 1 + Object.keys(state.hs).length,
  skillPointsSpent = () => allSkills.reduce((n, s) => n + rank(s[0]), 0),
  skillPoints = () => Math.max(0, skillPointsEarned() - skillPointsSpent()),
  chargeNeeded = () => Math.max(1, CHARGE_NEEDED - bonus('charge')),
  gearName = k => GEAR[k].name.join(' '),
  gearAccusative = k => ({ der: 'den', die: 'die', das: 'das' })[GEAR[k].name[0]] + ' ' + GEAR[k].name[1],
  ownsGear = k => !GEAR[k].price || state.og.includes(k);
const gearPictures = {};
function gearPicture(k) {
  const { look, colour } = GEAR[k];
  return (gearPictures[k] ||= makeSprite(GEAR_PIXELS[look], {
    ...PALETTE,
    b: colour,
    l: look == 'glasses' ? '#cfeefa' : look == 'bow' ? '#e8e0f0' : '#ffffff',
    d: darker(colour),
    h: '#8f5a30'
  }));
}
const gearImage = k => `<img src="${gearPicture(k).toDataURL()}" alt="">`;
/* Tabs at the top of the bag, the equipment and the skills */
const HERO_TABS = [
  ['Tasche', 'Bag', () => openBag()],
  ['Ausrüstung', 'Equipment', () => gearPage()],
  ['Fähigkeiten', 'Skills', () => skillPage()]
];
const heroTabs = now =>
    `<div class="hd"><div class="row tabs" role="tablist">${HERO_TABS.map(([de, en], i) => `<button role="tab" data-tab="${i}" aria-selected="${i == now}" class="${i == now ? 'go' : ''}"><b lang="de">${de}</b><small>${en}${i == 2 && skillPoints() ? ` (${skillPoints()})` : ''}</small></button>`).join('')}</div><button id="gx">Close</button></div>`,
  heroTabEvents = { '#gx': () => closeBag(), '[data-tab]': b => HERO_TABS[b.dataset.tab][2]() };

function gearPage(message = '') {
  const worn = Object.keys(GEAR_SLOTS)
    .map(slot => state.eq[slot])
    .filter(Boolean);
  overlay(
    `${heroTabs(1)}${message ? `<p class="fb y" role="status">${message}</p>` : ''}<div class="wearing"><canvas id="hc" width="96" height="84" role="img" aria-label="Your hero with the equipment"></canvas><div>${
      worn
        .map(k => GEAR[k].text)
        .filter((_, i) => GEAR[worn[i]].price)
        .map(t => `<p>${t}</p>`)
        .join('') ||
      '<p>No bonuses yet. Buy equipment from the smith in Die Marktstadt, Die Stadt or a city.</p>'
    }<p class="sm">Max HP ${maxHp()}. You have ${state.gold} coins.</p></div></div>${Object.entries(
      GEAR_SLOTS
    )
      .map(
        ([slot, [de, en]]) =>
          `<h3><span lang="de">${colourArticle(de)}</span> <small>${en}</small></h3><div class="gear">${
            Object.keys(GEAR)
              .filter(k => GEAR[k].slot == slot && ownsGear(k))
              .map(
                k =>
                  `<button data-g="${k}" aria-pressed="${state.eq[slot] == k}" class="${state.eq[slot] == k ? 'go' : ''}">${gearImage(k)}<span><b lang="de">${colourArticle(gearName(k))}</b><small>${GEAR[k].en}</small><small>${GEAR[k].text}</small></span></button>`
              )
              .join('') || '<p>You do not own a charm yet.</p>'
          }</div>`
      )
      .join('')}`,
    {
      ...heroTabEvents,
      '[data-g]': b => {
        const k = b.dataset.g,
          { slot } = GEAR[k];
        if (slot == 't' && state.eq.t == k) state.eq.t = '';
        else state.eq[slot] = k;
        state.hp = Math.min(state.hp, maxHp());
        beep(440, 660);
        updateHud();
        save();
        const de =
          state.eq[slot] == k ? `Ich nehme ${gearAccusative(k)}.` : `Ich lege ${gearAccusative(k)} weg.`;
        say(de);
        gearPage(`<span lang="de">${de}</span>`);
      }
    }
  );
  const c = $('hc'),
    g = c.getContext('2d');
  g.imageSmoothingEnabled = false;
  g.drawImage(heroSprites.right[0], 20, 30, 42, 48);
  drawGear(g, 20, 78, 3);
}
/* Weapon and shield in the hero's hands. x, y: left foot, k: size */
function drawGear(g, x, y, k) {
  const { look, colour } = GEAR[state.eq.w] || GEAR.holz,
    P = (c, a, b, w = 1, h = 1) => {
      g.fillStyle = c;
      g.fillRect(Math.round(x + a * k), Math.round(y + b * k), Math.ceil(w * k), Math.ceil(h * k));
    },
    ink = PALETTE.k;
  if (look == 'bow') {
    for (let i = -5; i <= 5; i++) P(ink, 14.6 - (i * i) / 9, -7 + i, 2, 1.2);
    for (let i = -5; i <= 5; i++) P(colour, 15 - (i * i) / 9, -7 + i, 1, 1);
    P('#fff', 12, -11, 0.4, 9);
  } else {
    const long = look == 'sword' ? 9 : 10,
      shaft = look == 'sword' ? colour : '#8f5a30';
    for (let i = 0; i < long; i++) P(ink, 12 + i - 0.4, -9 - i - 0.4, 1.8, 1.8);
    for (let i = 1; i < long; i++) P(shaft, 12 + i, -9 - i);
    if (look == 'sword') {
      for (let i = 3; i < long; i += 2) P('#fff', 12 + i, -9 - i, 0.5, 0.5);
      P('#ffd03b', 11, -10, 2, 2);
    }
    if (look == 'axe') {
      P(ink, 16.5, -19.5, 6, 6);
      P(colour, 17, -19, 5, 5);
      P('#fff', 17, -19, 5, 1);
    }
    if (look == 'staff') {
      P(ink, 19.5, -21.5, 5, 5);
      P(colour, 20, -21, 4, 4);
      P('#fff', 21, -20, 1, 1);
    }
  }
  if (state.eq.r == 'schild') {
    P(ink, -2, -9, 6, 8);
    P(GEAR.schild.colour, -1.4, -8.4, 4.8, 6.8);
    P('#fff', 0.5, -8.4, 1, 6.8);
  } else if (GEAR[state.eq.r]?.look == 'mail') {
    P(GEAR[state.eq.r].colour, 4, -7, 6, 3);
    for (let i = 0; i < 3; i++) P(darker(GEAR[state.eq.r].colour), 4 + i * 2, -6.5, 0.7, 2);
  }
}

function skillPage(message = '') {
  const left = skillPoints();
  overlay(
    `${heroTabs(2)}${message ? `<p class="fb y" role="status">${message}</p>` : ''}<p><b>${left} ${left == 1 ? 'point' : 'points'} to spend.</b> You get one for every level, and one for each kind of house where you do all tasks without a mistake (${Object.keys(state.hs).length} of ${Object.keys(HOUSES).length - 1}).</p><div class="branches">${Object.values(
      SKILLS
    )
      .map(b => {
        const spent = b.list.reduce((n, s) => n + rank(s[0]), 0);
        return `<section style="--branch:${b.colour}"><h3><span lang="de">${b.name}</span> <small>${b.en}</small></h3>${b.list
          .map(([id, name, de, en, max, need]) => {
            const have = rank(id),
              locked = spent < need;
            return `<button data-k="${id}" class="skill" ${have >= max || locked || !left ? 'disabled' : ''}><b lang="de">${name}</b><span class="dots" role="img" aria-label="Rank ${have} of ${max}">${Array.from({ length: max }, (_, i) => `<i class="${i < have ? 'on' : ''}"></i>`).join('')}</span><span lang="de">${de}</span><small>${en}</small>${locked ? `<small>Needs ${need} points in this branch</small>` : ''}</button>`;
          })
          .join('')}</section>`;
      })
      .join(
        ''
      )}</div>${skillPointsSpent() ? '<button id="sr">Neu verteilen (take all points back)</button>' : ''}`,
    {
      ...heroTabEvents,
      '[data-k]': b => {
        const s = allSkills.find(s => s[0] == b.dataset.k);
        if (!skillPoints() || rank(s[0]) >= s[4]) return;
        state.sk[s[0]] = rank(s[0]) + 1;
        beep(520, 780, 1040);
        say(s[2]);
        updateHud();
        save();
        skillPage(`<span lang="de">${s[2]}</span>`);
      },
      '#sr': () => {
        state.sk = {};
        state.hp = Math.min(state.hp, maxHp());
        updateHud();
        save();
        skillPage('You have all your points back.');
      }
    }
  );
}
/* The smith */
const bossesBeaten = () => Math.max(state.top || 0, state.b.filter(Boolean).length);
function smithy(message = '') {
  currentShop = 'schmied';
  screenMode = 'shop';
  const s = SHOPS.schmied;
  say('Was möchtest du kaufen?', voiceOf(s.k));
  showPanel(
    `<p class="who">${s.k}</p><p class="de" lang="de">Was möchtest du kaufen?</p><p>${message || 'What would you like to buy? Say it correctly and you pay a quarter less.'}</p>${Object.entries(
      GEAR_SLOTS
    )
      .map(
        ([slot, [de, en]]) =>
          `<p><b lang="de">${de}</b> (${en})</p><div class="gear">${Object.keys(GEAR)
            .filter(k => GEAR[k].slot == slot && GEAR[k].price)
            .map(k => {
              const o = GEAR[k],
                locked = (o.need || 0) > bossesBeaten();
              return `<button data-g="${k}" ${ownsGear(k) || locked || state.gold < o.price ? 'disabled' : ''}>${gearImage(k)}<span><b>${o.en}</b><small>${o.text}</small><small>${ownsGear(k) ? 'You own this' : locked ? `After ${o.need} bosses` : o.price + ' coins'}</small></span></button>`;
            })
            .join('')}</div>`
      )
      .join('')}<p>You have ${state.gold} coins.</p><button id="by">Auf Wiedersehen!</button>`,
    {
      '#by': () => {
        say('Auf Wiedersehen!');
        explore();
      },
      '[data-g]': b => buyGear(b.dataset.g)
    }
  );
}
function buyGear(k) {
  const o = GEAR[k],
    ok = gearAccusative(k),
    wrong = ['der', 'den', 'die', 'das', 'dem']
      .map(a => a + ' ' + o.name[1])
      .filter(x => x != ok)
      .slice(0, 2);
  quiz(
    SHOPS.schmied.k,
    '',
    `You want: the ${o.en}. Complete the sentence.`,
    'Ich nehme ___.',
    [ok, ...wrong],
    `${gearName(k)}: as the object it is <b>${ok}</b>.`,
    `Ich nehme ${ok}.`,
    y => {
      const cost = y ? Math.round(o.price * 0.75) : o.price;
      state.og.push(k);
      state.eq[o.slot] = k;
      addCoins(-cost);
      beep(520, 660, 880);
      smithy(`You paid ${cost} coins and put it on straight away. Change it in your bag, under Ausrüstung.`);
    }
  );
}
