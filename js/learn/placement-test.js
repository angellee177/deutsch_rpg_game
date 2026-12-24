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
    `<p class="who">Do you already know some German?</p><p>The placement test finds the right starting point for you. It stops as soon as it gets too hard, after 6 to 24 questions.</p><div class="row"><button class="go" id="pl">Take the placement test</button><button id="nw">I'm new to German</button></div>`,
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
        l: rev ? 'What is it in German?' : 'What does it mean?',
        q: rev ? w.id : wordHtml(w),
        op: shuffle([w, ...o]).map(z => z[f]),
        ok: w[f]
      };
    },
    gq = k => {
      const t = GRAMMAR[k][randomInt(GRAMMAR[k].length)][3],
        c = t[randomInt(t.length)];
      return {
        k: c[0],
        l: 'Fill the gap: ' + c[2],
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
      `<p>Placement test, question ${l * 6 + i + 1}</p><div class="word" style="font-size:clamp(22px,5vw,32px)">${q.q}</div><p style="margin-top:6px">${q.l}</p><div class="opts ${q.op.length == 3 ? 'three' : ''}">${q.op.map(o => `<button data-v="${o}">${o}</button>`).join('')}</div><div class="row tools"><button id="dk">I don't know</button><button id="qt">Stop the test</button></div>`,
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
      `<p class="who">${l == 3 && right >= 5 ? 'You did well at every level' : 'Your starting point: ' + PLACEMENT_STAGES[l][0]}</p>${res.map((r, k) => `<div class="row" style="margin-bottom:6px"><span class="tag">${PLACEMENT_STAGES[k][0]}</span><div class="bar" style="background:var(--soft);width:160px"><i style="width:${(r / 6) * 100}%;background:${r >= 5 ? 'var(--ok)' : 'var(--die)'}"></i></div>${r} of 6</div>`).join('')}<p>${ahead ? (a ? `You start in ${AREAS[a].n}. Earlier words and Klara's training count as known and will come back as review.` : 'You start in Das Dorf, with the basics.') : 'You have already reached this point in the game, so nothing changes.'} This is a rough guide for the game, not an official result.</p><div class="row"><button class="go" id="go">${ahead ? 'Start here' : 'Back to the game'}</button></div>`,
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
          explore(`Welcome to ${AREAS[a].id}. Find a villager with an exclamation mark to start learning.`);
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
