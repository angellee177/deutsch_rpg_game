/* ---------- Placement test: 6 questions per level, moves up with 5 or more right ---------- */
const PLACEMENT_STAGES = [
  ['A1', [0, 1, 2], ['k0', 'k1', 'k2']],
  ['A2', [3, 4], [3, 4]],
  ['B1', [5, 6], [5, 6]],
  ['B2', [7, 8], [7, 8]]
];
function intro() {
  unmain();
  forgetEveryone();
  screenMode = 'title';
  $('ttl').hidden = false;
  updateHud();
  showPanel(
    `<p class="who">${t('doYouKnowGerman')}</p><p>${t('placementIntro')}</p><div class="row"><button class="go" id="pl">${t('takeTest')}</button><button id="nw">${t('newToGerman')}</button></div>`,
    {
      '#pl': () => placementTest(0),
      '#nw': () => {
        state = fresh();
        start(0);
      }
    }
  );
}
function placementTest(inGame) {
  const res = [];
  let l = 0,
    i = 0,
    right = 0,
    qs;
  const vq = (as, rev) => {
      const a = as[randomInt(as.length)],
        w = WORDS[a * 20 + randomInt(20)],
        o = shuffle(WORDS.filter(z => z.k == w.k && z.i != w.i && as.includes(Math.floor(z.i / 20)))).slice(
          0,
          3
        ),
        f = rev ? 'full' : 'id';
      return {
        k: w.i,
        l: rev ? t('whatIsInGerman') : t('whatDoesItMean'),
        q: rev ? w.id : wordHtml(w),
        op: shuffle([w, ...o]).map(z => z[f]),
        ok: w[f]
      };
    },
    gq = k => {
      const qs = GRAMMAR[k][randomInt(GRAMMAR[k].length)][3],
        c = qs[randomInt(qs.length)];
      return {
        k: c[0],
        l: t('fillTheGap', { hint: c[2] }),
        q: c[0],
        op: shuffle(c[1].split('|')),
        ok: c[1].split('|')[0]
      };
    };
  const load = () => {
    const [, as, gs] = PLACEMENT_STAGES[l],
      seen = new Set();
    qs = [];
    i = right = 0;
    const add = f => {
      let q,
        n = 0;
      do q = f();
      while (seen.has(q.k) && n++ < 60);
      seen.add(q.k);
      qs.push(q);
    };
    add(() => vq(as, 0));
    add(() => gq(gs[0]));
    add(() => vq(as, 1));
    add(() => gq(gs[1]));
    add(() => vq(as, 0));
    add(() => gq(gs[gs.length - 1]));
  };
  const show = () => {
    if (i == 6) {
      res.push(right);
      if (right >= 5 && l < 3) {
        l++;
        load();
      } else return done();
    }
    const q = qs[i];
    showPanel(
      `<p>${t('placementQuestion', { n: l * 6 + i + 1 })}</p><div class="word" style="font-size:clamp(22px,5vw,32px)">${q.q}</div><p style="margin-top:6px">${q.l}</p><div class="opts ${q.op.length == 3 ? 'three' : ''}">${q.op.map(o => `<button data-v="${o}">${o}</button>`).join('')}</div><div class="row tools"><button id="dk">${t('iDontKnow')}</button><button id="qt">${t('stopTheTest')}</button></div>`,
      {
        '[data-v]': e => {
          if (e.dataset.v == q.ok) right++;
          i++;
          show();
        },
        '#dk': () => {
          i++;
          show();
        },
        '#qt': () => (inGame ? explore() : intro())
      }
    );
  };
  const done = () => {
    const a = STARTS[PLACEMENT_STAGES[l][0]],
      top = inGame ? state.top : 0,
      ahead = !inGame || a > top;
    showPanel(
      `<p class="who">${l == 3 && right >= 5 ? t('didWellEveryLevel') : t('startingPoint', { level: PLACEMENT_STAGES[l][0] })}</p>${res.map((r, k) => `<div class="row" style="margin-bottom:6px"><span class="tag">${PLACEMENT_STAGES[k][0]}</span><div class="bar" style="background:var(--soft);width:160px"><i style="width:${(r / 6) * 100}%;background:${r >= 5 ? 'var(--ok)' : 'var(--die)'}"></i></div>${t('nOf6', { n: r })}</div>`).join('')}<p>${ahead ? (a ? t('placementStartIn', { area: AREAS[a].n }) : t('placementStartBasics')) : t('placementAlreadyPassed')}${t('placementRoughGuide')}</p><div class="row"><button class="go" id="go">${ahead ? t('startHere') : t('backToGame')}</button></div>`,
      {
        '#go': () => {
          if (!ahead) return explore();
          if (!inGame) state = fresh();
          if (!a) return start(0);
          CHARACTERS.forEach((n, j) => {
            if (n.a >= a || n.folk) return;
            state.npc[j] = 1;
            if (n.w)
              for (const w of WORDS.slice(...n.w))
                state.w[w.i] = state.w[w.i] || {
                  s: 2,
                  p: 0
                };
          });
          travel(a);
          explore(t('welcomeToArea', { area: AREAS[a].id }));
          announceUnlocks();
        }
      }
    );
  };
  if (inGame) {
    screenMode = 'talk';
    heldDirection = null;
    walkPath = [];
    updateHud();
  }
  load();
  show();
}
