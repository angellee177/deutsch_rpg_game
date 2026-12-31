/* ---------- Chapter Quests ----------
   Turns the 12 course chapters (A1–A12) into story-driven quests.
   state.kq = { A1: 0|1|2, … }  0 = not started, 1 = intro seen (in progress), 2 = completed */

/* ── Scene playback (lightweight, uses showPanel like story.js) ── */
let questScene = null;

function playQuestScene(steps, after) {
  screenMode = 'talk';
  heldDirection = null;
  walkPath = [];
  questScene = { who: '' };
  updateHud();

  const list = steps.slice();
  const finish = () => {
    stopSpeaking();
    questScene = null;
    after();
  };

  const show = i => {
    const next = () => (i + 1 < list.length ? show(i + 1) : finish());
    const step = list[i];
    if (step.ask) return showQuestChoice(step.ask, list[i - 1], next);
    showQuestLine(step, next, i === 0);
  };
  show(0);
}

function showQuestLine([who, de, en], next, first) {
  if (who) questScene.who = who;
  const name = who ? (QUEST_CAST[who] || CAST[who] || { n: who }).n : '';
  say(de, voiceOf(name));
  showPanel(
    `${name ? `<p class="who">${name}</p>` : ''}<p class="de ${who ? '' : 'tell'}" lang="de">${de}</p><p class="tr" ${state.st.en ? '' : 'hidden'}>${en}</p><div class="row"><button class="go" id="nx">Continue</button><button id="sp">Listen</button><button id="en" aria-pressed="${!!state.st.en}">${state.st.en ? 'Hide English' : 'Show English'}</button>${first ? '<button id="sk">Skip</button>' : ''}</div>`,
    {
      '#nx': next,
      '#sp': () => say(de, voiceOf(name)),
      '#en': b => {
        state.st.en = state.st.en ? 0 : 1;
        for (const e of panelBox.querySelectorAll('.tr')) e.hidden = !state.st.en;
        b.textContent = state.st.en ? 'Hide English' : 'Show English';
        b.setAttribute('aria-pressed', !!state.st.en);
        save();
      },
      '#sk': () => finish()
    }
  );
  $('nx').focus({ preventScroll: true });
}

function showQuestChoice(options, prev, next) {
  const [who, de] = prev || ['', ''];
  const name = who ? (QUEST_CAST[who] || CAST[who] || { n: who }).n : '';
  showPanel(
    `${name ? `<p class="who">${name}</p>` : ''}<p lang="de">${de}</p><p class="who">What do you say?</p><div class="opts one">${options.map((o, i) => `<button data-o="${i}"><span lang="de">${o[0]}</span><small class="tr" ${state.st.en ? '' : 'hidden'}>${o[1]}</small></button>`).join('')}</div>`,
    {
      '[data-o]': b => {
        const reply = options[b.dataset.o][2];
        showQuestLine(reply, next, false);
      }
    }
  );
}

/* ── Quest progress: a chapter quest is completable when 80%+ of its words are met ── */
const QUEST_WORD_THRESHOLD = 0.8;
const chapterQuestReady = id => {
  const chapter = CHAPTERS.find(c => c.id === id);
  if (!chapter) return false;
  const met = chapter.words.filter(i => state.w[i]).length;
  return met >= Math.ceil(chapter.words.length * QUEST_WORD_THRESHOLD);
};

/* ── Quest state helpers ── */
const questState = id => (state.kq && state.kq[id]) || 0;
const QUEST_COINS = 15;

/* ── Mid-scene helpers ── */
const questMidSeen = id => (state.qm && state.qm[id]) || 0;
const questMidReady = id => {
  const q = CHAPTER_QUESTS[id];
  if (!q || !q.mid || questState(id) !== 1) return -1;
  const chapter = CHAPTERS.find(c => c.id === id);
  if (!chapter) return -1;
  const met = chapter.words.filter(i => state.w[i]).length;
  const seen = questMidSeen(id);
  for (let i = seen; i < q.mid.length; i++) {
    if (met >= Math.ceil(chapter.words.length * q.mid[i].at)) return i;
  }
  return -1;
};

function playMidScene(id) {
  const q = CHAPTER_QUESTS[id];
  const idx = questMidReady(id);
  if (!q || idx < 0) return;
  playQuestScene(q.mid[idx].steps, () => {
    if (!state.qm) state.qm = {};
    state.qm[id] = idx + 1;
    save();
    explore();
  });
}

/* ── Auto-trigger quest events during exploration ── */
function continueQuest(message) {
  if (state.a < 3 || state.a > 5) return false;
  if (typeof seenScene === 'function' && !seenScene('in' + state.a)) return false;

  const questIds = Object.keys(CHAPTER_QUESTS).filter(id => CHAPTER_QUESTS[id].area === state.a);

  /* Check active quest for mid-scene or completion */
  const activeId = questIds.find(id => questState(id) === 1);
  if (activeId) {
    const midIdx = questMidReady(activeId);
    if (midIdx >= 0) {
      playMidScene(activeId);
      return true;
    }
    if (chapterQuestReady(activeId) && (questMidSeen(activeId) > 0 || !CHAPTER_QUESTS[activeId].mid)) {
      completeQuest(activeId);
      return true;
    }
    return false;
  }

  /* Start the next quest in sequence (Kapitel 1 → 2 → … → 12 across areas) */
  const nextId = questIds.find(id => questState(id) === 0);
  if (nextId) {
    const allIds = Object.keys(CHAPTER_QUESTS);
    const globalIdx = allIds.indexOf(nextId);
    if (globalIdx > 0 && questState(allIds[globalIdx - 1]) !== 2) return false;
    startQuest(nextId);
    return true;
  }
  return false;
}

/* ── Quest objective shown in the exploration panel ── */
function chapterQuestHtml() {
  if (state.a < 3 || state.a > 5) return '';
  const questIds = Object.keys(CHAPTER_QUESTS).filter(id => CHAPTER_QUESTS[id].area === state.a);
  const activeId = questIds.find(id => questState(id) === 1);
  if (!activeId) return '';
  const q = CHAPTER_QUESTS[activeId];
  if (!q.steps || q.steps.length < 3) return '';

  const chapter = CHAPTERS.find(c => c.id === activeId);
  const met = chapter ? wordsMet(chapter) : 0;
  const total = chapter ? chapter.words.length : 1;
  const pct = Math.min(100, Math.round((met / total) * 100));
  const midSeen = questMidSeen(activeId);
  const ready = chapterQuestReady(activeId);
  const stepsDone = [true, midSeen > 0 || !q.mid, false];
  const stepActive = [false, questMidReady(activeId) >= 0, stepsDone[1] && ready];

  return (
    `<div class="quests"><h3 lang="de">${q.title}</h3>` +
    q.steps
      .map((s, si) => {
        const done = stepsDone[si];
        const active = stepActive[si];
        const icon = done ? '✓' : active ? '▸' : '○';
        return `<div class="quest ${done ? 'done' : ''}" style="${active ? 'font-weight:bold' : ''}">${icon} <span lang="de">${s[0]}</span>${state.st.en ? ` <small style="opacity:0.6">(${s[1]})</small>` : ''}</div>`;
      })
      .join('') +
    `<div class="bar" style="width:100%;background:var(--soft);margin-top:6px"><i style="width:${pct}%;background:var(--sun)"></i></div>` +
    `<small>${t('nOfMWordsMet', { n: met, m: total })} (${pct}%)</small></div>`
  );
}

function startQuest(id) {
  const q = CHAPTER_QUESTS[id];
  if (!q) return;
  playQuestScene(q.intro, () => {
    if (!state.kq) state.kq = {};
    state.kq[id] = 1;
    /* Activate this chapter so monsters use its words */
    const idx = CHAPTERS.findIndex(c => c.id === id);
    if (idx >= 0) {
      state.kp = idx + 1;
      toast(t('monstersUseChapter', { chapter: chapterName(CHAPTERS[idx]) }));
    }
    save();
    explore();
  });
}

function completeQuest(id) {
  const q = CHAPTER_QUESTS[id];
  if (!q) return;
  playQuestScene(q.outro, () => {
    if (!state.kq) state.kq = {};
    state.kq[id] = 2;
    addCoins(QUEST_COINS);
    save();
    beep(520, 660, 780, 1040);
    explore(t('questComplete', { title: q.title, coins: QUEST_COINS }));
  });
}

/* ── Quest log page (replaces coursePage in the Book) ── */
function questCoursePage() {
  const box = $('bl').querySelector('#cp');
  const questIds = Object.keys(CHAPTER_QUESTS);
  const totalQuests = questIds.length;
  const doneQuests = questIds.filter(id => questState(id) === 2).length;

  box.innerHTML =
    `<h3>${t('questLogTitle')}</h3>` +
    `<p>${t('questLogIntro')}</p>` +
    `<p><b>${t('questProgress', { done: doneQuests, total: totalQuests })}</b></p>` +
    `<div class="bar" style="width:100%;background:var(--soft)"><i style="width:${totalQuests ? (doneQuests / totalQuests) * 100 : 0}%;background:var(--ok)"></i></div>` +
    `<div style="margin-top:12px">` +
    questIds
      .map(id => {
        const q = CHAPTER_QUESTS[id];
        const qs = questState(id);
        const chapter = CHAPTERS.find(c => c.id === id);
        const met = chapter ? wordsMet(chapter) : 0;
        const total = chapter ? chapter.words.length : 1;
        const ready = chapterQuestReady(id);
        const pct = Math.min(100, Math.round((met / total) * 100));
        const statusTag =
          qs === 2
            ? `<span class="tag" style="background:var(--ok);color:#fff">${t('questDone')}</span>`
            : qs === 1
              ? `<span class="tag" style="background:var(--sun);color:#2c1338">${t('questActive')}</span>`
              : `<span class="tag">${t('questNew')}</span>`;

        const midIdx = questMidReady(id);
        const midSeen = questMidSeen(id);
        const hasSteps = q.steps && q.steps.length >= 3;
        const step1Done = qs >= 1;
        const step2Done = midSeen > 0 || !q.mid;
        const step3Done = qs >= 2;
        const stepsDone = [step1Done, step2Done, step3Done];
        const stepActive = [qs === 0, qs === 1 && midIdx >= 0, qs === 1 && step2Done && ready];

        const stepsHtml = hasSteps
          ? `<div style="margin:6px 0 8px;font-size:0.9em;line-height:1.7">${q.steps
              .map((s, si) => {
                const done = stepsDone[si];
                const active = stepActive[si];
                const icon = done ? '✓' : active ? '▸' : '○';
                const color = done ? 'var(--ok)' : active ? 'var(--sun)' : '';
                return (
                  `<div style="${color ? 'color:' + color : ''}${active ? ';font-weight:bold' : ''}">` +
                  `${icon} <span lang="de">${s[0]}</span>` +
                  (state.st.en ? ` <small style="opacity:0.6">(${s[1]})</small>` : '') +
                  `</div>`
                );
              })
              .join('')}</div>`
          : '';

        return (
          `<div class="quest-card" style="border:2px solid var(--soft);border-radius:8px;padding:12px;margin-bottom:10px${qs === 2 ? ';opacity:0.75' : ''}">` +
          `<h4 lang="de" style="margin:0 0 4px">${q.title} ${statusTag}</h4>` +
          `<p style="margin:0 0 6px"><small>${chapter ? chapterName(chapter) : id}</small></p>` +
          stepsHtml +
          (qs >= 1
            ? `<div class="bar" style="width:100%;background:var(--soft);margin-bottom:6px"><i style="width:${pct}%;background:${qs === 2 ? 'var(--ok)' : 'var(--sun)'}"></i></div>` +
              `<small>${t('nOfMWordsMet', { n: met, m: total })} (${pct}%)</small>`
            : '') +
          `<div class="row" style="margin-top:8px">` +
          (qs === 0
            ? `<button class="go" data-qs="${id}">${t('questStart')}</button>`
            : qs === 1 && midIdx >= 0
              ? `<button class="go" data-qm="${id}">${t('questContinueStory')}</button>`
              : qs === 1 && ready
                ? `<button class="go" data-qc="${id}">${t('questFinish')}</button>`
                : qs === 1
                  ? `<button data-qu="${id}">${t('practiseThisChapter')}</button>`
                  : `<button data-qr="${id}">${t('questReplay')}</button>`) +
          `</div></div>`
        );
      })
      .join('') +
    `</div>` +
    /* Original chapter controls below the quest cards */
    `<p style="margin-top:16px">${t('chapterIntro')}</p>` +
    `<p><b>${state.kp ? t('monstersUseChapter', { chapter: chapterName(CHAPTERS[state.kp - 1]) }) : t('areaDecides')}</b></p>` +
    `${state.kp ? `<button data-u="0">${t('letAreaDecide')}</button>` : ''}` +
    `${CHAPTERS.map((c, i) => {
      const n = i + 1,
        met = wordsMet(c);
      return `<h3>${chapterName(c)}</h3><div class="row"><span>${t('nOfMWordsMet', { n: met, m: c.words.length })}</span><button data-o="${n}" aria-expanded="${openChapter == n}">${openChapter == n ? t('hideWords') : t('showWords')}</button>${state.kp == n ? `<b>${t('chosen_')}</b>` : `<button data-u="${n}">${t('practiseThisChapter')}</button>`}</div>${
        openChapter == n
          ? `<div class="wl">${c.words
              .map(k => WORDS[k])
              .map(
                w =>
                  `<div><span><b lang="de">${wordHtml(w)}</b><br>${w.id}${w.pl ? `<small>plural: die ${w.pl}</small>` : ''}<small>${state.w[w.i] ? dueText(state.w[w.i].n) : t('notMetYet')}</small></span><meter max="5" value="${state.w[w.i]?.s || 0}" aria-label="Memory ${state.w[w.i]?.s || 0} of 5"></meter><button data-w="${w.i}" aria-label="Listen to ${w.de}">${t('listen')}</button></div>`
              )
              .join('')}</div>`
          : ''
      }`;
    }).join('')}`;

  /* Event handlers */
  const on = (key, action) => {
    for (const b of box.querySelectorAll(`[data-${key}]`)) b.onclick = () => action(b.dataset[key]);
  };
  on('qs', id => {
    book(0);
    startQuest(id);
  });
  on('qc', id => {
    book(0);
    completeQuest(id);
  });
  on('qm', id => {
    book(0);
    playMidScene(id);
  });
  on('qu', id => {
    const idx = CHAPTERS.findIndex(c => c.id === id);
    if (idx >= 0) {
      state.kp = idx + 1;
      save();
      book(0);
      toast(t('monstersUseChapter', { chapter: chapterName(CHAPTERS[idx]) }));
    }
  });
  on('qr', id => {
    book(0);
    const q = CHAPTER_QUESTS[id];
    if (q) {
      const all = [...q.intro, ...(q.mid ? q.mid.flatMap(m => m.steps) : []), ...q.outro];
      playQuestScene(all, () => explore());
    }
  });
  on('w', i => say(WORDS[i].full));
  on('o', n => {
    openChapter = openChapter == +n ? 0 : +n;
    questCoursePage();
    box.querySelector(`[data-o="${n}"]`)?.focus();
  });
  on('u', n => {
    state.kp = +n;
    save();
    questCoursePage();
    $('book').firstElementChild.scrollTop = 0;
    toast(+n ? t('monstersUseChapter', { chapter: chapterName(CHAPTERS[+n - 1]) }) : t('areaDecidesAgain'));
  });
}
