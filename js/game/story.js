/* ---------- Story scenes ----------
   Plays the scenes from js/data/story.js. state.st: s = scenes seen, h = bosses helped (1) or not (0), en = show English,
   from = first area whose scenes start by themselves (set when a player skips older scenes). */
let scene = null; // what is on the stage now: {area, who, talking}
const sceneById = id => STORY.find(s => s.id == id),
  sceneArea = id => +id.replace(/\D/g, ''),
  seenScene = id => state.st.s.includes(id),
  sceneOpen = ({ id }) => {
    const a = sceneArea(id);
    if (id.startsWith('out')) return !!state.b[a] || (state.top || 0) > a;
    if (id == 'pre8') return !!state.b[8] || seenScene(id);
    return (state.top || 0) >= a;
  },
  piepIsHere = () => seenScene('in0') || (state.top || 0) > 0,
  helpersCount = () => Object.values(state.st.h).filter(Boolean).length;

/* Called whenever the player is free to walk. Returns true if a scene or question takes over. */
function continueStory(message) {
  if (state.a > 8 || (state.tu > 0 && state.tu < 4)) return false;
  const waiting = STORY.filter(s => sceneOpen(s) && !seenScene(s.id) && sceneArea(s.id) >= state.st.from);
  if (!waiting.length) return false;
  if (waiting.length > 1) return (offerStory(waiting, message), true);
  if (sceneArea(waiting[0].id) != state.a) return false;
  playScene(waiting[0].id, () => explore(message));
  return true;
}
/* For players who are already further on: older saves and the placement test */
function offerStory(waiting, message) {
  screenMode = 'talk';
  updateHud();
  showPanel(
    `<p class="who">Piep! The game now tells a story.</p><p>You are in the middle of it. ${waiting.length} short scenes explain what has happened so far.</p><div class="row"><button class="go" id="s1">Watch from the beginning</button><button id="s2">Later</button></div><p class="sm">You can always find them in the Book, under Story.</p>`,
    {
      '#s1': () =>
        playScenes(
          waiting.map(s => s.id),
          message
        ),
      '#s2': () => {
        state.st.from = (state.top || 0) + 1;
        explore(message);
      }
    }
  );
}
function playScenes(ids, message) {
  if (!ids.length) return explore(message);
  playScene(ids[0], skipped => {
    if (skipped) state.st.from = (state.top || 0) + 1;
    skipped ? explore(message) : playScenes(ids.slice(1), message);
  });
}

function playScene(id, after) {
  const { title, steps } = sceneById(id),
    area = sceneArea(id),
    first = !seenScene(id);
  screenMode = 'talk';
  heldDirection = null;
  walkPath = [];
  scene = { area, who: '', talking: '' };
  updateHud();
  const finish = skipped => {
    if (first && !seenScene(id)) state.st.s.push(id);
    stopSpeaking();
    scene = null;
    save();
    after(skipped);
  };
  // Steps that depend on earlier choices become plain steps here
  const list = steps.flatMap(s => {
    if (!s.helpers) return [s];
    const there = Object.keys(HELPERS).filter(a => state.st.h[a]);
    return there.length ? there.map(a => HELPERS[a]) : [NO_HELPERS];
  });
  const show = i => {
    const next = () => (i + 1 < list.length ? show(i + 1) : finish());
    const step = list[i];
    if (step.page) return showPage(step.page, first, next);
    if (step.ask) return showChoice(step.ask, area, list[i - 1], next);
    showLine(step, next, { title: i ? '' : title, skip: () => finish(1) });
  };
  show(0);
}
const english = text => `<p class="tr" ${state.st.en ? '' : 'hidden'}>${text}</p>`,
  englishButton = () =>
    `<button id="en" aria-pressed="${!!state.st.en}">${state.st.en ? 'Hide English' : 'Show English'}</button>`,
  englishEvent = {
    '#en': b => {
      state.st.en = state.st.en ? 0 : 1;
      for (const e of panelBox.querySelectorAll('.tr')) e.hidden = !state.st.en;
      b.textContent = state.st.en ? 'Hide English' : 'Show English';
      b.setAttribute('aria-pressed', !!state.st.en);
      save();
    }
  };
const castVoice = who => voiceOf(CAST[who]?.n);
function setSpeaker(who) {
  scene.talking = who;
  if (who && who != 'piep') scene.who = who;
}
function showLine([who, de, en], next, { title, skip, news } = {}) {
  setSpeaker(who);
  say(de, castVoice(who));
  showPanel(
    `${title ? `<p class="tag chapter" lang="de">${title}</p>` : ''}${who ? `<p class="who">${CAST[who].n}</p>` : ''}<p class="de ${who ? '' : 'tell'}" lang="de">${de}</p>${english(en)}${news ? `<p class="fb y">${news}</p>` : ''}<div class="row"><button class="go" id="nx">Continue</button><button id="sp">Listen</button>${englishButton()}${skip ? '<button id="sk">Skip scene</button>' : ''}</div>`,
    { '#nx': next, '#sp': () => say(de, castVoice(who)), '#sk': skip, ...englishEvent }
  );
  $('nx').focus({ preventScroll: true });
}
function showChoice(options, area, [who, de], next) {
  showPanel(
    `${who ? `<p class="who">${CAST[who].n}</p>` : ''}<p lang="de">${de}</p><p class="who">What do you say?</p><div class="opts one">${options.map((o, i) => `<button data-o="${i}"><span lang="de">${o[0]}</span><small class="tr" ${state.st.en ? '' : 'hidden'}>${o[1]}</small></button>`).join('')}</div><div class="row">${englishButton()}</div>`,
    {
      ...englishEvent,
      '[data-o]': b => {
        const [, , reply, effect] = options[b.dataset.o];
        showLine(reply, next, { news: effect && decide(effect, area, CAST[reply[0]].n) });
      }
    }
  );
}
/* Helping a boss counts once, also when the scene is watched again */
function decide(effect, area, name) {
  if (state.st.h[area] !== undefined) return '';
  state.st.h[area] = effect == 'help' ? 1 : 0;
  if (effect == 'coins') state.gold += STORY_COINS;
  updateHud();
  save();
  return effect == 'help' ? `${name} will remember this.` : `+${STORY_COINS} coins`;
}
function showPage(n, first, next) {
  const { de, en, q } = DIARY[n - 1];
  let answered = 0;
  scene.talking = '';
  say(de);
  showPanel(
    `<div class="paper"><p class="who">A page from a diary (${n} of ${DIARY.length})</p><p lang="de">${de}</p><p id="pe" hidden>${en}</p></div><p class="de" lang="de">${q[0]}</p><div class="opts one">${shuffle(
      q.slice(1)
    )
      .map(o => `<button data-o="${o}" lang="de">${o}</button>`)
      .join('')}</div><div id="fb"></div><div class="row"><button id="sp">Listen</button></div>`,
    {
      '#sp': () => say(de),
      '[data-o]': b => {
        if (answered) return;
        answered = 1;
        const right = b.dataset.o == q[1];
        for (const e of panelBox.querySelectorAll('[data-o]')) {
          e.disabled = true;
          if (e.dataset.o == q[1]) e.classList.add('r');
        }
        if (!right) b.classList.add('f');
        if (right && first) state.gold += PAGE_COINS;
        beep(...(right ? [660, 880] : [200, 140]));
        updateHud();
        $('pe').hidden = false;
        $('fb').innerHTML =
          `<p class="fb ${right ? 'y' : 'n'}">${right ? 'Richtig!' + (first ? ` +${PAGE_COINS} coins` : '') : 'Not quite. Compare the text with the English.'}</p><button class="go" id="nx">Continue</button>`;
        $('nx').onclick = next;
        $('nx').focus();
        $('nx').scrollIntoView({ block: 'nearest' });
      }
    }
  );
}

/* The Story page in the Book */
function storyPage() {
  const open = STORY.filter(sceneOpen),
    pages = DIARY.filter((_, i) => seenScene('out' + i)),
    free = screenMode == 'map';
  overlay(
    `<div class="hd"><h2>Story</h2><button class="go" id="dx">Close</button></div><p>${open.length} of ${STORY.length} scenes found.${free ? '' : ' Finish what you are doing first to watch one.'}</p><div class="scenes">${open
      .map(
        s =>
          `<div><span><b lang="de">${s.title}</b><br>${AREAS[sceneArea(s.id)].n}${seenScene(s.id) ? '' : ' <span class="tag">New</span>'}</span><button data-s="${s.id}" ${free ? '' : 'disabled'}>Watch</button></div>`
      )
      .join('')}</div><h3>The diary</h3>${
      pages.length
        ? pages
            .map(p => `<details class="paper"><summary lang="de">${p.de}</summary><p>${p.en}</p></details>`)
            .join('') + '<p class="sm">Tap a page to see the English.</p>'
        : '<p>Each boss guards one page. You have not found any yet.</p>'
    }`,
    {
      '#dx': () => showMenu(0),
      '[data-s]': b => {
        showMenu(0);
        playScene(b.dataset.s, () => explore());
      }
    }
  );
}
