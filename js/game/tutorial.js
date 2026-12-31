/* ---------- Guided start, unlocking and the objective arrow ----------
   S.tu: 0 walk, 1 learn, 2 fight, 3 open the book, 4 or more finished. S.old: saves from before unlocking existed keep everything open. */
const LOCKS = {
  markt: ['lockMarkt', () => state.tu > 3 || state.top > 0],
  dschungel: ['lockDschungel', () => state.top > 0],
  city: ['lockCity', () => state.top > 1],
  buero: ['lockBuero', () => state.top > 2],
  speak: ['lockBuero', () => state.top > 2]
};
const lockOf = id => (LOCKS[id] ? id : CITIES.some(c => c.id == id) ? 'city' : ''),
  unlocked = id => {
    const k = lockOf(id);
    return !k || state.old || LOCKS[k][1]();
  };
const NEWS = {
  markt: () => t('newsMarkt'),
  dschungel: () => t('newsDschungel'),
  city: () => t('newsCity'),
  speak: () => t('newsSpeak'),
  buero: () => t('newsBuero')
};
function announceUnlocks() {
  if (state.old) return;
  for (const k in NEWS)
    if (!state.seen.includes(k) && LOCKS[k][1]()) {
      state.seen.push(k);
      save();
      toast(NEWS[k]());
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
    explore(t('tutorialDone'));
    announceUnlocks();
  }
}
const tuText = () => {
  const nm = firstNew()?.n || t('aVillager'),
    pad = padsOn();
  return [
    [t('walkAround'), pad ? t('dragOrArrow') : t('useArrowsOrClick')],
    [t('learnFirstWords'), t('followArrowTo', { name: nm })],
    [t('fightAMonster'), t('walkUpToMonster')],
    [t('lookAtWords'), t('pressBook')]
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
    tools = `${state.a == JUNGLE ? '<button id="dig" class="go">Graben (dig)</button><button id="nb">Notizbuch</button>' : ''}${P && state.hp >= maxHp() ? '' : `<button id="up" ${state.pot && state.hp < maxHp() ? '' : 'disabled'}>${P ? t('potion') : t('drinkPotion')} (${state.pot})</button>`}`,
    hint =
      state.a == OFFICE
        ? t('hintOffice')
        : state.a == JUNGLE
          ? t('hintJungle')
          : state.a == TOWN || state.a >= FIRST_CITY
            ? t('hintTown')
            : t('walkHint'),
    pad = `<div class="pad"><i></i><button data-d="up" aria-label="Up">${arrow(0)}</button><i></i><button data-d="left" aria-label="Left">${arrow(-90)}</button><button data-d="down" aria-label="Down">${arrow(180)}</button><button data-d="right" aria-label="Right">${arrow(90)}</button></div>`,
    EV = {
      '#dig': dig,
      '#nb': notebook,
      '#up': () => {
        potion();
        explore(t('drankPotion'));
      },
      '#sk': () => {
        state.tu = 4;
        explore(t('tutorialSkipped'));
        announceUnlocks();
      }
    };
  const cqh = !tl && typeof chapterQuestHtml === 'function' ? chapterQuestHtml() : '';
  const qh = !tl && typeof questStatusHtml === 'function' ? questStatusHtml() : '';
  showPanel(
    `<div class="ex">${tl ? `<p class="who" id="q"><span class="tag">${t('stepNofM', { n: state.tu + 1, m: 4 })}</span> ${tl[0]}</p>${msg ? `<p>${msg}</p>` : ''}<p>${tl[1]}</p>` : `<p class="who" id="q">${quest()}</p><p>${msg || hint}</p>`}${bs ? `<p class="sm">${bs}</p>` : ''}${cqh}${qh}${!tl && !P ? `<p class="sm">${t('moveHint')}</p>` : ''}${P && !tl ? '' : `<div class="row tools">${P ? '' : tools}${tl ? `<button id="sk">${t('skipTutorial')}</button>` : ''}</div>`}</div>`,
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
  if (!continueStory(msg) && typeof continueQuest === 'function') continueQuest(msg);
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
    return talk('Herr Komma', 'Willkommen in der Sprachschule!', t('welcomeGrammarSchool'), [
      [
        t('openGrammarSchool'),
        () => {
          explore();
          school();
        }
      ],
      [t('notNow'), () => explore()]
    ]);
  if (typeof trackQuest === 'function') trackQuest('npcs');
  if (CHARACTERS[i].folk && !CHARACTERS[i].w) return chatWith(CHARACTERS[i]);
  const n = CHARACTERS[i],
    L = n.gr ? grammar : lesson;
  state.npc[i]
    ? talk(n.n, ...n.b, [
        ...(n.folk
          ? [
              [
                t('quizMe'),
                () => {
                  const fresh = n.folk.filter(f => n.folk.length < 2 || f != n.lastTopic);
                  chatQuiz(n, (n.lastTopic = fresh[randomInt(fresh.length)]));
                }
              ]
            ]
          : []),
        ...(npcHasChallenge(i) ? [[t('npcChallenge'), () => npcChallenge(i)]] : []),
        ...(askClaude ? [[t('chatInGerman'), () => freeChat(n)]] : []),
        [t('continueAdventure'), () => explore()],
        ...(n.n == 'Prüferin Adam' ? [[t('practiseLesenHoeren'), examPractice]] : []),
        [t('repeatLesson'), () => L(i, 0)]
      ])
    : talk(n.n, ...n.t, [[t('startLearning'), () => L(i, 0)]]);
}
function lesson(i, j) {
  const n = CHARACTERS[i],
    l = WORDS.slice(...n.w),
    w = l[j];
  screenMode = 'talk';
  say(w.full);
  showPanel(
    `<p>${t('wordNofM', { name: n.n, n: j + 1, m: l.length })}</p><p class="word" lang="de">${wordHtml(w)}</p><p class="de">${w.id}</p><p>${w.art ? (w.pl ? t('pluralDie', { pl: w.pl }) : t('noPlural')) + t('learnWithArticle') : w.k == 'v' ? t('verbInfinitive') : w.k == 'a' ? t('adjective_') : t('phraseOrFunction')}</p><div class="row"><button class="go" id="nx">${j < l.length - 1 ? t('nextWord') : t('done_')}</button><button id="sp">${t('listen')}</button>${j ? `<button id="pv">${t('back_')}</button>` : ''}</div>`,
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
        explore(nw ? t('newWordsAdded', { n: l.length }) : t('lessonRepeated'));
      },
      '#sp': () => say(w.full),
      '#pv': () => lesson(i, j - 1)
    }
  );
}
function grammar(i, j) {
  const G = GRAMMAR[CHARACTERS[i].gr],
    [gTitle, ex, sm] = G[j];
  screenMode = 'talk';
  say(sm[0]);
  showPanel(
    `<p>${t('grammarLevelNofM', { level: LEVEL_OF_AREA[CHARACTERS[i].a], n: j + 1, m: G.length })}</p><p class="who">${gTitle}</p><p>${ex}</p>${sm.map((s, k) => `<p class="de" lang="de">${s} <button data-s="${k}">${t('listen')}</button></p>`).join('')}<div class="row"><button class="go" id="nx">${j < G.length - 1 ? t('nextTopic') : t('done_')}</button>${j ? `<button id="pv">${t('back_')}</button>` : ''}</div>`,
    {
      '[data-s]': e => say(sm[e.dataset.s]),
      '#pv': () => grammar(i, j - 1),
      '#nx': () => {
        if (j < G.length - 1) return grammar(i, j + 1);
        state.npc[i] = 1;
        tutorialEvent('learn');
        beep(520, 660, 880);
        explore(t('grammarInBattle'));
      }
    }
  );
}
/* ── NPC Challenge: level-up quizzes ──
   3 tiers unlock as the player beats area bosses. Each tier asks 3 questions
   about the NPC's word range, progressively harder. */
const npcTierAvailable = i => {
  const n = CHARACTERS[i];
  if (!state.npc[i] || !n.w) return 0;
  let tier = 1;
  if (state.b[n.a]) tier = 2;
  if (n.a + 1 < state.b.length && state.b[n.a + 1]) tier = 3;
  return tier;
};
const npcTierDone = i => (state.nc && state.nc[i]) || 0;
const npcHasChallenge = i => npcTierAvailable(i) > npcTierDone(i);

function npcChallenge(i) {
  const tier = npcTierDone(i) + 1;
  const n = CHARACTERS[i];
  const words = WORDS.slice(...n.w);
  const questions = npcQuizQuestions(words, tier);
  const intro = [
    ['Ich habe ein paar Fragen für dich!', 'I have some questions for you!'],
    ['Du bist stärker geworden! Versuch es auf Deutsch!', 'You have grown stronger! Try it in German!'],
    ['Eine letzte Prüfung! Kennst du die Artikel?', 'One final test! Do you know the articles?']
  ][tier - 1];
  talk(n.n, intro[0], intro[1], [[t('start'), () => runNpcQuiz(i, tier, questions, 0, 0)]]);
}

function npcQuizQuestions(words, tier) {
  const picks = shuffle(words.slice()).slice(0, Math.min(3, words.length));
  return picks.map(w => {
    const others = shuffle(words.filter(d => d.i !== w.i));
    if (tier === 1) {
      return {
        de: `Was bedeutet \u201e${w.art ? w.art + ' ' + w.de : w.de}\u201c?`,
        en: `What does "${w.art ? w.art + ' ' + w.de : w.de}" mean?`,
        op: [w.id, others[0]?.id || 'nothing', others[1]?.id || 'everything'],
        why: `${w.art ? w.art + ' ' : ''}${w.de} = ${w.id}`
      };
    }
    if (tier === 2) {
      const full = w.art ? w.art + ' ' + w.de : w.de;
      const d1 = others[0]
        ? others[0].art
          ? others[0].art + ' ' + others[0].de
          : others[0].de
        : 'die Katze';
      const d2 = others[1] ? (others[1].art ? others[1].art + ' ' + others[1].de : others[1].de) : 'der Hund';
      return {
        de: `Wie sagt man \u201e${w.id}\u201c auf Deutsch?`,
        en: `How do you say "${w.id}" in German?`,
        op: [full, d1, d2],
        why: `${w.id} = ${full}`
      };
    }
    if (w.art) {
      return {
        de: `Welcher Artikel? ___ ${w.de}`,
        en: `Which article? ___ ${w.de}`,
        op: [w.art, ...['der', 'die', 'das'].filter(a => a !== w.art).slice(0, 2)],
        why: `${w.art} ${w.de} (${w.id})`
      };
    }
    return {
      de: `Was bedeutet \u201e${w.id}\u201c?`,
      en: `What is "${w.id}" in German?`,
      op: [w.de, others[0]?.de || 'laufen', others[1]?.de || 'schlafen'],
      why: `${w.id} = ${w.de}`
    };
  });
}

function runNpcQuiz(i, tier, questions, qi, score) {
  if (qi >= questions.length) return finishNpcQuiz(i, tier, score, questions.length);
  const q = questions[qi];
  screenMode = 'talk';
  heldDirection = null;
  walkPath = [];
  updateHud();
  quiz(CHARACTERS[i].n, q.de, q.en, t('chooseTheAnswer'), q.op, q.why, null, y =>
    runNpcQuiz(i, tier, questions, qi + 1, score + (y ? 1 : 0))
  );
}

function finishNpcQuiz(i, tier, score, total) {
  const n = CHARACTERS[i];
  const passed = score === total;
  const coins = [5, 8, 12][tier - 1];
  if (passed) {
    if (!state.nc) state.nc = {};
    state.nc[i] = tier;
    addCoins(coins);
    save();
    beep(520, 660, 780, 1040);
  }
  talk(
    n.n,
    passed
      ? `Sehr gut! ${score} von ${total} richtig! +${coins} Münzen!`
      : `${score} von ${total} richtig. Versuch es noch einmal!`,
    passed
      ? `Very good! ${score} of ${total} correct! +${coins} coins!`
      : `${score} of ${total} correct. Try again!`,
    [[t('continue_'), () => explore()]]
  );
}
