/* ---------- Battle ----------
   A turn: chooseAttack -> a question (questions.js) -> result -> nextTurn. When battle.wait reaches 0 the monster strikes
   and the player answers one question in time to block. Special rules come from js/data/battle-rules.js. */
/* Monsters grow when the player is stronger than the area expects */
const extraLevels = () =>
  Math.max(0, Math.min(GROWTH.most, state.lv - (HERO_LEVEL_FOR_AREA[questionArea()] || 1) - GROWTH.free));
function fight(m, boss) {
  const a = AREAS[state.a],
    foe = boss ? a.boss : m;
  if (!Object.keys(state.w).length)
    return explore(
      'You have no words to fight with yet. Learn from a villager with an exclamation mark first.'
    );
  screenMode = 'fight';
  heldDirection = null;
  walkPath = [];
  updateHud();
  scene = null;
  const isElite = !boss && m?.elite,
    eliteHp = isElite ? ELITE.hp : 1,
    eliteStr = isElite ? ELITE.strength : 1,
    help = boss && state.a == 8 ? helpersCount() : 0,
    extra = extraLevels(),
    kapDone = kapitelCoveredCount(questionArea()),
    kapHp = 1 + kapDone * KAPITEL_SCALING.hp,
    kapStr = 1 + kapDone * KAPITEL_SCALING.strength,
    hp = Math.round(
      (foe.hp || a.hp || 1) *
        (boss ? BOSS_HEALTH : 1) *
        eliteHp *
        (state.bf.e ? 0.85 : 1) *
        (1 + extra * GROWTH.hp) *
        kapHp
    ),
    rule = (boss ? BOSS_RULES[foe.s] : MONSTER_RULES[MONSTER_LOOKS[foe.s]?.[0]]) || {},
    baseEvery = rule.every || TURNS_UNTIL_ATTACK,
    every = Math.max(2, baseEvery - (kapDone >= 4 ? KAPITEL_SCALING.every : 0) - (isElite ? 1 : 0));
  battle = {
    m,
    boss,
    rule,
    every,
    s: foe.s, // sprite
    n: foe.n, // name
    hp: Math.round(hp * (1 - help * HELPER_POWER)),
    max: hp,
    d: (foe.d || a.d) * (1 + extra * GROWTH.strength) * kapStr * eliteStr,
    elite: isElite,
    extra,
    wait: state.tu < 4 ? Infinity : boss ? every : every - 1, // no strikes during the tutorial
    charge: 0,
    st: 0, // right answers in a row
    poison: 0,
    frozen: 0,
    held: '',
    open: 0, // turns the armour stays broken
    last: 'quick',
    blitz: null,
    news: help
      ? `Your ${help > 1 ? 'friends have' : 'friend has'} already weakened him.`
      : isElite
        ? 'An Elite monster! Harder questions, but better rewards.'
        : '',
    hit: 0,
    hurt: 0,
    guard: 0,
    blast: 0
  };
  $('foe').hidden = false;
  $('fname').textContent = battle.n;
  updateFoeBar();
  beep(220, 330, 220);
  if (state.tu == 2) toast('Choose the right answer to attack. A wrong answer costs HP.');
  if (!boss) return chooseAttack();
  talk(foe.n, ...foe.say, [
    [
      'Fight!',
      () => {
        screenMode = 'fight';
        chooseAttack();
      }
    ]
  ]);
  screenMode = 'fight';
}
function updateFoeBar() {
  $('fhp').style.width = Math.max(0, (battle.hp / battle.max) * 100) + '%';
  $('fnext').hidden = battle.wait == Infinity;
  $('fnext').textContent =
    battle.wait > 0 ? `Attacks in ${battle.wait} ${battle.wait == 1 ? 'turn' : 'turns'}` : 'Attacks now!';
  $('fnext').classList.toggle('now', battle.wait <= 0);
}
const showDamage = (t, x, y) => {
  const p = $('pop');
  p.textContent = t;
  p.style.left = x;
  p.style.top = y;
  p.className = '';
  void p.offsetWidth;
  p.className = 'on';
};

/* ---------- Choosing an attack ---------- */
const armoured = () => battle.rule.armour && !battle.open;
function attackDamage(kind, isWord) {
  const { bf } = state,
    streak = 1 + Math.min(battle.st, 4) * (bf.k ? 0.2 : 0.1),
    weak = (armoured() && kind != 'special') || (battle.rule.fade && kind == 'quick');
  return Math.round(
    (8 + 2 * state.lv) *
      ATTACKS[kind].power *
      (bf.a ? 1.25 : 1) *
      (bf.b ? 1.5 : 1) *
      (isWord !== undefined && bf[isWord ? 'w' : 'g'] ? 1.5 : 1) *
      (1 + bonus('atk') + bonus(kind)) *
      streak *
      (weak ? 0.5 : 1)
  );
}
/* Why an attack cannot be used now, or '' */
function notReady(kind) {
  if (kind == 'quick') return '';
  if (kind == 'strong' && !Object.entries(state.w).some(([i, r]) => readyToType(WORDS[i], r)))
    return 'First get one quick hit right';
  if (kind == 'special' && sentenceArea() < 0) return 'Finish the lessons here first';
  if (kind == 'blitz' && battle.st < BLITZ_STREAK) return `Streak: ${battle.st} of ${BLITZ_STREAK}`;
  if (battle.frozen) return `Frozen for ${battle.frozen} ${battle.frozen == 1 ? 'turn' : 'turns'}`;
  if (kind == 'special' && battle.charge < chargeNeeded())
    return `Charge: ${battle.charge} of ${chargeNeeded()}`;
  return '';
}
const isHeld = kind =>
  battle.rule.hold &&
  battle.held == kind &&
  Object.keys(ATTACKS).some(other => other != kind && !notReady(other));
function chooseAttack() {
  battle.done = 1;
  battle.blocking = 0;
  updateFoeBar();
  const news = battle.news;
  battle.news = '';
  const button = kind => {
    const why = isHeld(kind) ? 'Held this turn' : notReady(kind);
    return `<button data-a="${kind}" class="act ${kind}" ${why ? 'disabled' : ''}><b>${ATTACKS[kind].name}</b><span>${why || ATTACKS[kind].how}</span><em>${attackDamage(kind)} damage</em></button>`;
  };
  showPanel(
    `${news ? `<p class="fb">${news}</p>` : ''}<p class="who">Choose your attack</p>${battle.rule.tip ? `<p class="tip">${battle.rule.tip}</p>` : ''}<div class="acts">${Object.keys(ATTACKS).map(button).join('')}</div>${toolButtons()}`,
    { ...toolEvents(), '[data-a]': e => attack(e.dataset.a) }
  );
  (
    panelBox.querySelector(`[data-a="${battle.last}"]:enabled`) || panelBox.querySelector('.act:enabled')
  ).focus({ preventScroll: true });
}
function attack(kind) {
  battle.last = battle.held = kind;
  battle.long = false;
  if (kind == 'special') battle.charge = 0;
  if (kind == 'blitz') {
    battle.blitz = { hits: 0, round: 0, total: BLITZ_QUESTIONS };
    battle.st = 0; // reset streak after using blitz
  }
  ({ quick: askQuestion, strong: askStrong, special: askSentence, blitz: askQuestion })[kind]();
}
/* The monster strikes: one short question, against the clock */
function askBlock() {
  battle.blocking = 1;
  updateFoeBar();
  beep(180, 180);
  const topics = knownTopics();
  battle.rule.grammar && topics.length ? askGrammar(pickTopic(topics)) : askWord();
}

/* ---------- Time limits ---------- Waits while another page covers the game */
let timer = 0;
const isCovered = () =>
  document.hidden || ['menu', 'book', 'world', 'exam', 'main'].some(id => !$(id).hidden);
function startTimer() {
  clearInterval(timer);
  const seconds =
    (battle.blocking
      ? BLOCK_SECONDS + bonus('time')
      : battle.rule.timed
        ? ATTACKS[battle.last].seconds * (battle.long ? 2 : 1)
        : 0) * TIME_LIMITS[state.tm || 0][1];
  if (!seconds) return;
  const bar = document.createElement('div'),
    mine = battle;
  bar.className = 'timer';
  bar.innerHTML = '<i></i>';
  panelBox.prepend(bar);
  let left = seconds * 1000,
    before = performance.now();
  timer = setInterval(() => {
    const now = performance.now();
    if (battle != mine || battle.done) return clearInterval(timer);
    if (!isCovered()) left -= Math.min(1000, now - before);
    before = now;
    bar.firstChild.style.width = Math.max(0, left / seconds / 10) + '%';
    bar.classList.toggle('low', left < seconds * 300);
    if (left > 0) return;
    clearInterval(timer);
    battle.miss('Time is up.');
  }, 100);
}

/* ---------- After an answer ---------- */
function hurtHero(share) {
  const shield = state.bf.s && !battle.sh;
  if (shield) battle.sh = 1;
  const d = shield
    ? 0
    : Math.round(
        battle.d *
          share *
          (state.bf.d ? 0.7 : 1) *
          (1 - bonus('armour')) *
          (battle.blocking ? 1 - bonus('strike') : 1)
      );
  state.hp = Math.max(0, state.hp - d);
  battle.hurt = 1;
  showDamage(d ? '-' + d : 'Blocked!', '22%', '48%');
}
/* {right, part, note, explain, word, speak, isNew, silent} */
function result({ right, part, note = '', explain, word, speak, isNew, silent }) {
  battle.done = 1;
  clearInterval(timer);
  for (const b of panelBox.querySelectorAll('.tools button')) b.disabled = true;
  const r = word && state.w[word.i],
    { rule, blocking } = battle,
    kind = battle.last;
  if (!silent) say(speak || word.full);
  let text;
  if (right) {
    if (r && !part) {
      r.s = Math.min(5, r.s + (kind == 'strong' && !blocking ? 2 : 1));
      r.p = Math.max(0, r.p - 1);
    }
    if (part) r.p = Math.max(1, r.p);
    /* Track quest progress for correct answers */
    if (typeof trackQuest === 'function' && !blocking) {
      if (kind === 'quick' || kind === 'blitz') trackQuest('quick');
      if (kind === 'strong') trackQuest('strong');
      if (kind === 'special') trackQuest('special');
      if (kind === 'blitz') trackQuest('blitz');
      trackQuest('streak');
    }
    state.hp = Math.min(maxHp(), state.hp + (state.bf.h ? 5 : 0) + bonus('heal'));
    if (blocking) text = blocked();
    else {
      const d = Math.round(attackDamage(kind, !!word) * (part ? 0.5 : 1));
      battle.hp -= d;
      battle.st++;
      battle.hit = 1;
      battle.blast = kind == 'quick' ? 0 : 1;
      showDamage('-' + d, '68%', '38%');
      text = part
        ? 'Half a hit.'
        : battle.st > 2
          ? `Correct! ${battle.st} in a row, your attack grows.`
          : 'Correct!';
      halfHealth();
    }
    if (!part && (blocking || kind != 'special')) battle.charge = Math.min(chargeNeeded(), battle.charge + 1);
    beep(660, 880);
  } else {
    const mercy = bonus('mercy') && !battle.mercy && !isNew;
    if (isNew) {
      // First meeting with this word: nothing is lost
    } else if (mercy) {
      battle.mercy = 1;
      showDamage('Fehler erlaubt!', '16%', '48%');
    } else {
      battle.st = 0;
      hurtHero(blocking ? STRIKE_DAMAGE : MISS_DAMAGE);
    }
    if (r) {
      if (!note) r.s = Math.max(0, r.s - 1);
      r.p = 2;
      r.n = Math.min(r.n ?? 0, day());
    }
    beep(200, 140);
    text = isNew ? 'Now you know it.' : note ? '' : 'Not quite.';
    if (rule.poison && !isNew) battle.poison = rule.poison;
    if (rule.freeze && !isNew) battle.frozen = rule.freeze + 1;
    if (rule.heal && !isNew) {
      battle.hp = Math.min(battle.max, battle.hp + Math.round(battle.max * rule.heal));
      battle.news = `${battle.n} ate your mistake and won back some HP.`;
    }
  }
  if (blocking) battle.wait = battle.every;
  else battle.wait--;
  updateFoeBar();
  updateHud();
  save();
  /* Blitz mode: track hits and chain questions */
  const inBlitz = battle.blitz && !blocking;
  if (inBlitz) {
    battle.blitz.round++;
    if (right) battle.blitz.hits++;
  }
  const blitzDone = inBlitz && (battle.blitz.round >= battle.blitz.total || !right);
  if (blitzDone) {
    const h = battle.blitz.hits;
    const bonus = h === battle.blitz.total ? ' Perfect blitz!' : '';
    text = `Blitz: ${h} of ${battle.blitz.total} correct.${bonus}`;
    battle.blitz = null;
  }
  const blitzNext = inBlitz && !blitzDone;
  $('fb').innerHTML =
    `<p class="fb ${right ? 'y' : 'n'}">${[text, note, !right && word ? 'This word will come back.' : ''].filter(Boolean).join(' ')}</p>${blitzNext ? `<p class="fb y">Blitz ${battle.blitz.round}/${battle.blitz.total}</p>` : ''}<p>${explain}</p><button class="go" id="ct">${blitzNext ? 'Next!' : 'Continue'}</button>`;
  $('ct').onclick = blitzNext ? () => askQuestion() : nextTurn;
  $('ct').focus();
  $('ct').scrollIntoView({ block: 'nearest' });
}
function blocked() {
  battle.guard = 1;
  showDamage('Blocked!', '22%', '40%');
  let text = 'Blocked! No damage.';
  if (bonus('counter')) {
    const d = attackDamage('quick');
    battle.hp -= d;
    battle.hit = 1;
    showDamage('-' + d, '68%', '38%');
    text = 'Blocked, and you hit back!';
    halfHealth();
  }
  if (!armoured()) return text;
  battle.open = battle.rule.reopen ? battle.rule.reopen + 1 : Infinity;
  return 'Blocked, and the armour breaks! Now hit hard.';
}
/* Some bosses change at half health */
function halfHealth() {
  const { rule } = battle;
  if (battle.changed || battle.hp <= 0 || battle.hp > battle.max / 2 || !(rule.split || rule.rage)) return;
  battle.changed = 1;
  battle.every = 2;
  battle.wait = Math.min(battle.wait, 3);
  battle.news = rule.split
    ? `${battle.n} splits in two! Now they attack every 2 turns.`
    : `${battle.n} is furious! Now he attacks every 2 turns.`;
}
function nextTurn() {
  if (battle.hp <= 0) return winBattle();
  if (state.hp > 0 && battle.poison) {
    battle.poison--;
    const d = Math.min(state.hp - 1, Math.ceil(battle.d * 0.2));
    state.hp -= d;
    if (d) battle.news = `The poison costs you ${d} HP.`;
    updateHud();
  }
  if (state.hp <= 0) {
    if (!state.bf.v) return faint();
    state.bf.v = 0;
    state.hp = Math.round(maxHp() / 2);
    updateHud();
    showDamage('Rescued!', '20%', '40%');
  }
  if (battle.frozen) battle.frozen--;
  if (battle.open) {
    battle.open--;
    if (!battle.open) battle.news = 'The armour has closed again.';
  }
  battle.wait <= 0 ? askBlock() : chooseAttack();
}
function faint() {
  state.hp = maxHp();
  if (state.a == OFFICE)
    return enterOffice('You fainted and woke up at the entrance with full HP. Have a coffee first.');
  if (state.a == JUNGLE)
    return enterJungle('You fainted, and Rangerin Luisa brought you back to the campfire. Your HP is full.');
  if (state.a == CAVE) {
    leave();
    state.x = 3;
    state.y = 12;
    placeHero();
    return explore(
      'You fainted in the cave and woke up in front of your house with full HP. You kept your coins.'
    );
  }
  state.x = 2;
  state.y = 7;
  placeHero();
  return explore(
    'You fainted and woke up at the entrance with full HP. Words you missed will appear more often.'
  );
}
function winBattle() {
  const a = AREAS[state.a],
    b = battle.boss;
  const eliteBonus = battle.elite;
  let t = `${battle.n} defeated! `,
    g = Math.round(
      (b ? a.xp * 4 : battle.m.xp || a.xp) * (1 + battle.extra * GROWTH.xp) * (eliteBonus ? ELITE.xp : 1)
    ),
    au = Math.round(
      (b ? 30 + state.a * 5 : battle.m.au || 4 + state.a + randomInt(3)) * (eliteBonus ? ELITE.au : 1)
    );
  if (state.bf.x) g = Math.round(g * 1.5);
  if (state.bf.c) au = Math.round(au * 1.5);
  g = Math.round(g * (1 + bonus('xp')));
  au = Math.round(au * (1 + bonus('coins')));
  state.xp += g;
  state.gold += au;
  t += `+${g} XP, +${au} coins. `;
  const sp = b || battle.n.startsWith('Elite') ? 'edel' : DROPS[MONSTER_LOOKS[battle.s]?.[0]] || 'edel';
  if (b || eliteBonus || state.bf.l || Math.random() < 0.6) {
    giveItem(sp);
    t += `It dropped: ${ITEMS[sp][0]}. `;
  }
  /* Track daily quests */
  if (typeof trackQuest === 'function') {
    trackQuest('kills');
    trackQuest('coinsEarned', au);
    if (eliteBonus) trackQuest('elites');
  }
  for (const x of state.an) state.pd[x.t] = (state.pd[x.t] || 0) + 1;
  if (state.bf.r) state.hp = Math.min(maxHp(), state.hp + 12);
  for (const k in state.bf) if (k != 'v' && state.bf[k] > 0) state.bf[k]--;
  state.hp = Math.min(maxHp(), state.hp);
  while (state.xp >= xpNeeded()) {
    state.xp -= xpNeeded();
    state.lv++;
    state.hp = maxHp();
    t += `You reached level ${state.lv}, HP restored, +1 skill point! The next level needs ${xpNeeded()} XP. `;
  }
  if (b) {
    state.b[state.a] = 1;
    state.pot += 2;
    state.lup += 2;
    t += 'You got 2 potions and 2 magnifying glasses.';
  } else {
    if (state.a < 9) state.k[state.a]++;
    battle.m.dead = performance.now();
    if (Math.random() < 0.35) {
      state.pot++;
      t += 'You found a potion.';
    } else if (Math.random() < 0.3) {
      state.lup++;
      t += 'You found a magnifying glass.';
    }
  }
  beep(520, 660, 780, 1040);
  tutorialEvent('win');
  const was = state.a;
  if (b && LEVEL_OF_AREA[was] != LEVEL_OF_AREA[was + 1]) t += `  ${LEVEL_OF_AREA[was]} complete!`;
  explore(t);
}
const areaOpen = a => a <= Math.max(state.top, state.b.lastIndexOf(1) + 1);
function travel(a) {
  state.lv = Math.max(state.lv, HERO_LEVEL_FOR_AREA[a]);
  state.hp = maxHp();
  enterArea(a, 2);
  explore(
    a == TOWN
      ? 'Welcome to the market town. Go into a shop through its door.'
      : `You have arrived in ${AREAS[a].id}. Level ${LEVEL_OF_AREA[a]}.`
  );
  announceUnlocks();
}
