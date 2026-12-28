/* ---------- Daily review: spaced repetition by date ----------
   Each learned word stores n, the day it is due, and v, its step in GAP. Right moves it on, wrong brings it back tomorrow. */
const REVIEW_DAYS = [1, 3, 7, 14, 30, 60],
  day = () => {
    const d = new Date();
    return Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5);
  },
  dgoal = () => state.dg;
const dueWords = () => {
  const today = day();
  return Object.keys(state.w)
    .map(i => WORDS[i])
    .filter(w => w && (state.w[w.i].n ?? 0) <= today)
    .sort((a, b) => {
      const x = state.w[a.i],
        y = state.w[b.i];
      return y.p - x.p || (x.n ?? 0) - (y.n ?? 0) || x.s - y.s || a.i - b.i;
    });
};
const doneToday = () => state.dy.d == day(),
  dueText = n => {
    const k = (n ?? 0) - day();
    return k <= 0 ? t('reviewToday') : k == 1 ? t('reviewTomorrow') : t('reviewInNDays', { n: k });
  };
const lower = s =>
  s
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss');
function daily() {
  const L = dueWords(),
    next = Object.values(state.w)
      .map(r => r.n ?? 0)
      .filter(n => n > day())
      .sort((a, b) => a - b)[0],
    n = Math.min(dgoal(), L.length),
    gs = Math.min(3, knownTopics().length);
  overlay(
    `<div class="hd"><h2>${t('dailyReview')}</h2><button id="dx">${t('close')}</button></div><p>${doneToday() ? t('finishedTodayReview') : state.dy.st && state.dy.d >= day() - 1 ? t('keepStreak') : t('fewMinutes')}</p>
<div class="row" style="gap:10px 28px;margin:14px 0"><div><b class="word">${L.length}</b><br>${t('wordsDue')}</div><div><b class="word">${state.dy.d >= day() - 1 ? state.dy.st : 0}</b><br>${t('daysInARowLabel')}</div><div><b class="word">${Object.keys(state.w).length}</b><br>${t('wordsLearnedLabel')}</div></div>
${n ? `<p>${t('nWords', { n })}${gs ? ` + ${gs} ${t('grammar_')}` : ''}.${doneToday() ? '' : ` ${t('youEarnCoins', { n: 15 + 2 * Math.min(5, state.dy.d == day() - 1 ? state.dy.st : 0) })}`}</p><button class="go" id="ds" style="font-size:20px;min-height:54px">${doneToday() ? t('doAnotherRound') : t('start')}</button>` : `<p>${t('nothingDue')}${next ? ` ${next - day() == 1 ? t('reviewTomorrow') : t('reviewInNDays', { n: next - day() })}.` : t('learnFromVillagerFirst')}</p>${Object.keys(state.w).length > 3 ? `<button class="go" id="de">${t('practiseNAnyway', { n: dgoal() })}</button>` : ''}`}
<h3>${t('dailyGoal')}</h3><div class="row">${[5, 10, 15, 20].map(k => `<button data-g="${k}" class="${k == dgoal() ? 'go' : ''}" aria-pressed="${k == dgoal()}">${t('nWords', { n: k })}</button>`).join('')}</div><h3>${t('grammar_')}</h3><p>${t('grammarDailyHint')}</p><button id="dgr">${t('openGrammarSchool')}</button><h3>${t('howItWorks')}</h3><p>${t('spacedExplain')}</p>`,
    {
      '#dx': () => {
        showMenu(0);
        if (screenMode == 'map') explore();
      },
      '[data-g]': b => {
        state.dg = +b.dataset.g;
        save();
        daily();
      },
      '#dgr': school,
      '#ds': () => session(L.slice(0, dgoal()), 1),
      '#de': () =>
        session(
          shuffle(Object.keys(state.w).map(i => WORDS[i]))
            .sort((a, b) => state.w[a.i].s - state.w[b.i].s)
            .slice(0, dgoal()),
          0
        )
    }
  );
}
function session(words, real) {
  const gs = shuffle(knownTopics())
      .sort((a, b) => (state.gt[a.id]?.n ?? 0) - (state.gt[b.id]?.n ?? 0))
      .slice(0, 3)
      .map(o => {
        const bad = o.t[3].filter(q => state.g[q[0]]),
          l = bad.length ? bad : o.t[3];
        return {
          q: l[randomInt(l.length)],
          t: o.t[0],
          id: o.id
        };
      }),
    Q = [
      ...words.map(w => ({
        w
      })),
      ...gs
    ],
    total = Q.length;
  let right = 0,
    done = 0;
  const miss = [];
  const head = () =>
    `<div class="hd"><b>${t('nOfM', { n: Math.min(done + 1, total), m: total })}</b><button id="dx">${t('stop_')}</button></div><div class="bar" style="width:100%;background:var(--soft);margin:6px 0 16px"><i style="width:${(done / total) * 100}%;background:var(--ok)"></i></div>`;
  const after = (it, y, txt, sp) => {
    beep(...(y ? [660, 880] : [200, 140]));
    say(sp);
    if (it.w) {
      const r = state.w[it.w.i];
      if (!it.again) {
        if (y) right++;
        else miss.push(it.w);
        if (y) {
          if (real || (r.n ?? 0) <= day()) {
            r.v = Math.min(REVIEW_DAYS.length - 1, r.v === undefined ? (r.s > 2 ? 1 : 0) : r.v + 1);
            r.n = day() + REVIEW_DAYS[r.v];
          }
          r.s = Math.min(5, r.s + 1);
          r.p = Math.max(0, r.p - 1);
        } else {
          r.v = 0;
          r.n = day() + 1;
          r.s = Math.max(0, r.s - 1);
          r.p = 2;
        }
      }
      if (!y)
        Q.push({
          w: it.w,
          again: 1
        });
    } else if (!it.again) {
      if (y) {
        right++;
        delete state.g[it.q[0]];
      } else state.g[it.q[0]] = 1;
      if (real || (state.gt[it.id]?.n ?? 0) <= day()) gmark(it.id, y);
    }
    if (!it.again) done++;
    save();
    $('dfb').innerHTML =
      `<p class="fb ${y ? 'y' : 'n'}">${y ? t('correct') : t('notQuite') + (it.w ? t('youSeeItAgain') : '')}</p><p>${txt}</p><button class="go" id="dn">${t('continue_')}</button>`;
    $('dn').onclick = step2;
    $('dn').focus();
    $('dn').scrollIntoView({
      block: 'nearest'
    });
  };
  const step2 = () => {
    const it = Q.shift();
    if (!it) return end();
    const ev = {
      '#dx': () => {
        showMenu(0);
        if (screenMode == 'map') explore();
      }
    };
    if (it.q) {
      const [s, o, id, why] = it.q,
        op = o.split('|');
      overlay(
        head() +
          `<p>${it.t}</p><p class="de" lang="de">${s}</p><p>${id}</p><div class="opts three">${shuffle(op)
            .map(v => `<button data-v="${v}" lang="de">${v}</button>`)
            .join('')}</div><div id="dfb"></div>`,
        {
          ...ev,
          '[data-v]': b =>
            pickd(b, op[0], y =>
              after(it, y, `${s.replace('___', op[0])}<br>${why}`, s.replace('___', op[0]))
            )
        }
      );
      return;
    }
    const w = it.w,
      r = state.w[w.i],
      ex = `${wordHtml(w)} = ${w.id}${w.pl ? `<br>Plural: die ${w.pl}` : ''}`;
    if (r.s < 2 && !it.again) {
      const oth = shuffle(WORDS.filter(z => z.k == w.k && z.i != w.i && z.id != w.id))
        .sort((a, b) => !!state.w[b.i] - !!state.w[a.i])
        .slice(0, 3);
      overlay(
        head() +
          `<p>${t('whatIsInGerman')}</p><p class="word">${w.id}</p><div class="opts">${shuffle([w, ...oth])
            .map(z => `<button data-v="${z.full}" lang="de">${z.full}</button>`)
            .join('')}</div><div id="dfb"></div>`,
        {
          ...ev,
          '[data-v]': b => pickd(b, w.full, y => after(it, y, ex, w.full))
        }
      );
      return;
    }
    overlay(
      head() +
        `<p>${w.art ? t('typeWithDDD') : t('typeInGerman')}</p><p class="word">${w.id}</p><form class="row" id="df"><input id="dans" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer" style="border:2px solid var(--plum);border-radius:8px;background:#fff;min-height:50px;padding:6px 12px;flex:1 1 200px;font-size:19px"><button class="go">Check</button></form>${umlautKeys()}<p id="dm" class="fb" role="status"></p><div id="dfb"></div>`,
      ev
    );
    connectUmlauts($('dans'), $('mn'));
    $('dans').focus();
    $('df').onsubmit = e => {
      e.preventDefault();
      const a = $('dans').value.trim();
      if (!a || $('dans').disabled) return;
      const hasArt = /^(der|die|das)\s/i.test(a);
      if (w.art && !hasArt && lower(a) == lower(w.de)) {
        $('dm').textContent = t('addArticle');
        return;
      }
      $('dm').textContent = '';
      $('dans').disabled = true;
      const y = lower(a) == lower(w.full),
        bare = a.replace(/^(der|die|das)\s+/i, ''),
        cap = w.de
          .split(' ')
          .every((p, i) => !/^[A-ZÄÖÜ]/.test(p) || /^[A-ZÄÖÜ]/.test(bare.split(/\s+/)[i] || ''));
      after(
        it,
        y,
        ex +
          (y && !cap
            ? '<br><b>' + t('rememberCapital', { word: w.de }) + '</b>'
            : y && bare.toLowerCase() != w.de.toLowerCase()
              ? '<br>' + t('properSpelling', { word: w.de })
              : ''),
        w.full
      );
    };
  };
  const pickd = (b, ok, cb) => {
    if ($('dfb').firstChild) return;
    const y = b.dataset.v == ok;
    for (const x of $('mn').querySelectorAll('.opts button')) {
      x.disabled = true;
      if (x.dataset.v == ok) x.classList.add('r');
    }
    if (!y) b.classList.add('f');
    cb(y);
  };
  const end = () => {
    let m = '';
    if (real && !doneToday()) {
      state.dy = {
        d: day(),
        st: state.dy.d == day() - 1 ? state.dy.st + 1 : 1
      };
      const c = 15 + 2 * Math.min(5, state.dy.st - 1);
      state.gold += c;
      m = `${t('earnedCoins', { n: c })} ${state.dy.st > 1 ? t('daysInARow', { n: state.dy.st }) : t('comeBackTomorrow')}`;
      beep(520, 660, 880, 1040);
    }
    save();
    overlay(
      `<h2>Gut gemacht!</h2><p>${t('nOfMRightFirstTime', { n: right, m: total })} ${m}</p>${miss.length ? `<h3>${t('lookAtTheseAgain')}</h3><ul>${[...new Set(miss)].map(w => `<li><b lang="de">${wordHtml(w)}</b>${w.pl ? `, die ${w.pl}` : ''} = ${w.id}</li>`).join('')}</ul>` : ''}<p>${dueWords().length ? t('moreWordsDue', { n: dueWords().length }) : t('nothingElseDue')}</p><button class="go" id="dx">${t('backToGame')}</button>`,
      {
        '#dx': () => {
          showMenu(0);
          if (screenMode == 'map') explore();
        }
      }
    );
  };
  step2();
}
