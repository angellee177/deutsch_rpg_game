/* ---------- Grammar school ---------- S.gt: topic id -> {b: best score, n: day it is due, v: step in GAP} */
const topic = id => {
    const i = id.lastIndexOf('-'),
      k = id.slice(0, i),
      t = GRAMMAR[k]?.[+id.slice(i + 1)];
    return t
      ? {
          id,
          k,
          t
        }
      : null;
  },
  allTopics = () =>
    Object.keys(GRAMMAR).flatMap(k =>
      GRAMMAR[k].map((t, i) => ({
        id: k + '-' + i,
        k,
        t
      }))
    );
const knownTopics = () => {
  const ks = new Set(CHARACTERS.filter((n, i) => n.gr !== undefined && state.npc[i]).map(n => String(n.gr)));
  return allTopics().filter(o => ks.has(o.k) || state.gt[o.id]);
};
function gmark(id, y) {
  const r = (state.gt[id] = state.gt[id] || {
      b: 0,
      n: 0,
      v: 0
    }),
    t = day();
  if (y) {
    if (r.n <= t) {
      r.v = r.n ? Math.min(REVIEW_DAYS.length - 1, r.v + 1) : 0;
      r.n = t + REVIEW_DAYS[r.v];
    }
  } else {
    r.v = 0;
    r.n = t + 1;
  }
}
/* Show a panel when the boss fight is blocked by grammar mastery */
function grammarGateBlock(a) {
  const gate = grammarGateCheck(a);
  const level = LEVEL_GATE_AREA[a];
  const boss = AREAS[a].boss;
  const list = gate.missing
    .map(id => {
      const o = topic(id);
      if (!o) return '';
      const r = state.gt[id];
      const score = r?.b || 0;
      const total = o.t[3].length;
      return `<button data-t="${id}" class="${score >= total * 0.8 ? 'pass' : ''}"><b>${o.t[0]}</b><br><small>${score ? score + ' of ' + total + ' right' : 'Not practised yet'}</small></button>`;
    })
    .filter(Boolean)
    .join('');
  screenMode = 'talk';
  heldDirection = null;
  walkPath = [];
  updateHud();
  showPanel(
    `<p class="who">${boss.n}</p><p>${boss.say[0]}</p><p>${boss.say[1]}</p><p class="fb n">Before you can fight this boss, you must master the ${level} grammar. Pass each topic with 80% or more in the grammar school.</p><p><b>${gate.passed} of ${gate.total} topics passed</b></p><div class="bar" style="width:100%;background:var(--soft)"><i style="width:${(gate.passed / gate.total) * 100}%;background:var(--ok)"></i></div><h3>Topics still to pass</h3><div class="opts">${list}</div><div class="row" style="margin-top:12px"><button class="go" id="gg">Open grammar school</button><button id="gb">Step back</button></div>`,
    {
      '[data-t]': b => gtopic(b.dataset.t),
      '#gg': school,
      '#gb': () => explore()
    }
  );
}
function kapitelGateBlock(a) {
  const gate = kapitelGateCheck(a);
  const boss = AREAS[a].boss;
  const list = gate.missing
    .map(k => {
      const r = state.ks[k.id] || { q: 0, s: 0, t: 0 };
      return `<button disabled><b>${k.title_de}</b><br><small>Quick: ${r.q}/${KAPITEL_THRESHOLD.q} · Strong: ${r.s}/${KAPITEL_THRESHOLD.s}</small></button>`;
    })
    .join('');
  screenMode = 'talk';
  heldDirection = null;
  walkPath = [];
  updateHud();
  showPanel(
    `<p class="who">${boss.n}</p><p>${boss.say[0]}</p><p>${boss.say[1]}</p><p class="fb n">Before you can fight this boss, you must cover all 12 Netzwerk Neu A1 Kapitel. Fight monsters to practise — every correct answer counts.</p><p><b>${gate.passed} of ${gate.total} Kapitel covered</b></p><div class="bar" style="width:100%;background:var(--soft)"><i style="width:${(gate.passed / gate.total) * 100}%;background:var(--ok)"></i></div><h3>Kapitel still to cover</h3><div class="opts">${list}</div><div class="row" style="margin-top:12px"><button class="go" id="gb">Step back</button></div>`,
    { '#gb': () => explore() }
  );
}
function school() {
  const st = id => {
      const o = topic(id),
        r = state.gt[id];
      return !r || !r.b
        ? 'Not practised yet'
        : `Best: ${r.b} of ${o.t[3].length}. ${dueText(r.n)[0].toUpperCase() + dueText(r.n).slice(1)}`;
    },
    ids = GRAMMAR_PATH.flatMap(p => p[1]).filter(topic),
    ok = ids.filter(id => state.gt[id]?.b >= topic(id).t[3].length * 0.8).length;
  overlay(
    `<div class="hd"><h2>Grammar school</h2><button id="gx">Close</button></div><p>A 6-month path from the basics to B2. Pick any topic, read it, then practise. Topics you practise also appear in battles and in your daily review.</p><p><b>${ok} of ${ids.length} topics passed</b> (80% right or more)</p><div class="bar" style="width:100%;background:var(--soft)"><i style="width:${(ok / ids.length) * 100}%;background:var(--ok)"></i></div>${GRAMMAR_PATH.map(
      p =>
        `<h3>${p[0]}</h3><div class="opts">${p[1]
          .filter(topic)
          .map(
            id =>
              `<button data-t="${id}" class="${state.gt[id]?.b >= topic(id).t[3].length * 0.8 ? 'pass' : ''}"><b>${topic(id).t[0]}</b><br><small>${st(id)}</small></button>`
          )
          .join('')}</div>`
    ).join('')}`,
    {
      '#gx': () => {
        showMenu(0);
        if (screenMode == 'map') explore();
      },
      '[data-t]': b => gtopic(b.dataset.t)
    }
  );
}
function gtopic(id) {
  const o = topic(id),
    t = o.t;
  overlay(
    `<div class="hd"><h2>${t[0]}</h2><button id="gx">Back</button></div><p style="font-size:18px">${t[1]}</p>${t[2].map((s, k) => `<p class="de" lang="de">${s} <button data-s="${k}" style="font-size:14px;min-height:38px">Listen</button></p>`).join('')}<button class="go" id="gp" style="font-size:19px;min-height:52px;margin-top:8px">Practise: ${t[3].length} questions</button>`,
    {
      '#gx': school,
      '[data-s]': b => say(t[2][b.dataset.s]),
      '#gp': () => gquiz(id)
    }
  );
}
function gquiz(id) {
  const o = topic(id),
    Q = shuffle(o.t[3]),
    n = Q.length;
  let i = 0,
    right = 0;
  const show = () => {
    if (i == n) return end();
    const [s, op, en, why] = Q[i],
      ok = op.split('|')[0],
      full = s.replace('___', ok);
    overlay(
      `<div class="hd"><b>${i + 1} of ${n}</b><button id="gx">Stop</button></div><div class="bar" style="width:100%;background:var(--soft);margin:6px 0 16px"><i style="width:${(i / n) * 100}%;background:var(--ok)"></i></div><p class="word" style="font-size:clamp(22px,5vw,30px)" lang="de">${s}</p><p>${en}</p><div class="opts three">${shuffle(
        op.split('|')
      )
        .map(v => `<button data-v="${v}" lang="de">${v}</button>`)
        .join('')}</div><div id="gf"></div>`,
      {
        '#gx': () => gtopic(id),
        '[data-v]': b => {
          if ($('gf').firstChild) return;
          const y = b.dataset.v == ok;
          for (const x of $('mn').querySelectorAll('.opts button')) {
            x.disabled = true;
            if (x.dataset.v == ok) x.classList.add('r');
          }
          if (!y) b.classList.add('f');
          if (y) {
            right++;
            delete state.g[s];
          } else state.g[s] = 1;
          beep(...(y ? [660, 880] : [200, 140]));
          say(full);
          $('gf').innerHTML =
            `<p class="fb ${y ? 'y' : 'n'}">${y ? 'Correct!' : 'Not quite.'}</p><p><b lang="de">${full}</b><br>${why}</p><button class="go" id="gn">Continue</button>`;
          $('gn').onclick = () => {
            i++;
            show();
          };
          $('gn').focus();
          $('gn').scrollIntoView({
            block: 'nearest'
          });
        }
      }
    );
  };
  const end = () => {
    const old = state.gt[id]?.b || 0,
      pass = right >= n * 0.8;
    gmark(id, pass);
    state.gt[id].b = Math.max(old, right);
    let m = '';
    if (pass && old < n * 0.8) {
      state.gold += 12;
      m = ' You passed this topic and earned 12 coins!';
      beep(520, 660, 880, 1040);
    }
    save();
    overlay(
      `<h2>${pass ? 'Sehr gut!' : 'Weiter üben!'}</h2><p>${right} of ${n} right.${m}</p><p>${pass ? `This topic comes back in your daily review ${dueText(state.gt[id].n).replace('review ', '')}.` : 'Read the explanation once more, then try again. This topic comes back tomorrow.'}</p><div class="row"><button class="go" id="g1">${pass ? 'Choose another topic' : 'Read it again'}</button><button id="g2">${pass ? 'Practise again' : 'All topics'}</button></div>`,
      {
        '#g1': () => (pass ? school() : gtopic(id)),
        '#g2': () => (pass ? gquiz(id) : school())
      }
    );
  };
  show();
}
