/* ---------- Saving ----------
   In memory, S.w and S.npc use list positions. In a save they use fixed IDs (the German word, or area:name),
   so lists can change without breaking progress. OLD_W and OLD_N are the positions used by version 1 saves: never edit them.
   If a word or character is renamed, add 'old ID':'new ID' to RENAMED. */
const VERSION = '2026.12.25a',
  OLD_SAVE_KEY = 'wortheld1',
  SAVE_KEY = 'wortheld2',
  SYNC_KEY = 'wortheld2_sync',
  RENAMED = {};
const OLD_W =
    'guten Morgen|danke|bitte|Frau|Mann|Kind|Freund|Brot|Käse|Apfel|Wasser|Milch|essen|trinken|Haus|Tür|Tisch|Stuhl|klein|groß|Hund|Katze|Vogel|Pferd|Fisch|sehen|hören|Baum|Blume|Fluss|Berg|Sonne|Mond|Regen|rot|blau|grün|gehen|laufen|schlafen|Schlüssel|Buch|Brief|Fenster|öffnen|lesen|schreiben|heute|morgen|gestern|jetzt|Zeit|Nacht|Tag|wer|wo|warum|müde|glücklich|helfen|Bahnhof|Reise|Koffer|Gepäck|Fahrkarte|Schiff|Flughafen|abfahren|ankommen|umsteigen|mitnehmen|pünktlich|verspätet|Insel|bestellen|bezahlen|Rechnung|Gericht|scharf|satt|Arzt|Gesundheit|Schmerz|Fieber|gesund|krank|sich erholen|Wohnung|Miete|Nachbar|umziehen|aufräumen|einladen|Einladung|Geschäft|Kleidung|anprobieren|teuer|günstig|verkaufen|Umwelt|Landschaft|Abenteuer|Gefahr|schützen|vermeiden|gefährlich|Gefühl|Angst|Hoffnung|enttäuscht|neugierig|sich freuen|sich erinnern|Meinung|Grund|obwohl|deshalb|trotzdem|behaupten|Erfahrung|Ausbildung|Prüfung|Ziel|bestehen|sich bewerben|erreichen|Vertrag|Gehalt|Stelle|Vorschlag|entscheiden|kündigen|zuverlässig|Gesellschaft|Verhältnis|Unterschied|vergleichen|beschreiben|erklären|Forschung|Auswirkung|Ursache|Voraussetzung|nachhaltig|beeinflussen|verursachen|Herausforderung|Fortschritt|Verfahren|bewältigen|scheitern|ablehnen|erheblich|Wirtschaft|Wettbewerb|Nachfrage|steigern|verzichten|angemessen|Urteil|Gerechtigkeit|Verantwortung|berücksichtigen|widersprechen|überzeugen|umstritten|Wahrnehmung|Zusammenhang|Vorurteil|voraussetzen|infrage stellen|allerdings|hingegen|Zustimmung|Ausdruck|Bedürfnis|beitragen|eindeutig|einerseits'.split(
      '|'
    ),
  OLD_N =
    '0:Oma Greta|0:Bäcker Emil|0:Lena|1:Jäger Otto|1:Fee Linde|1:Wanderer Kai|2:Ritterin Marta|2:Uhrmacher Viktor|2:Prinzessin Ida|3:Kapitänin Jule|3:Matrose Finn|3:Köchin Rosa|3:t-3|4:Doktor Weber|4:Nachbar Emre|4:Verkäuferin Nele|4:t-4|5:Bergführerin Vroni|5:Einsiedler Bruno|5:Reporterin Mia|5:t-5|6:Professorin Stein|6:Kollege Jonas|6:Bibliothekar Theo|6:t-6|7:Forscherin Akin|7:Schmied Hagen|7:Händlerin Selma|7:t-7|8:Richterin Adler|8:Philosoph Elias|8:Königin Silbe|8:t-8|0:t-k0|1:t-k1|2:t-k2|5:t-s1|9:Touristin Sofia|9:Emma|9:Postbote Karl|9:Polizistin Berg|9:Kuh Berta'.split(
      '|'
    );
const characterId = n => (n.pid || n.a) + ':' + (n.gr !== undefined ? 't-' + n.gr : n.n),
  indexBy = (l, f) => new Map(l.map((x, i) => [f(x), i])),
  WORD_INDEX = indexBy(WORDS, w => w.de),
  CHARACTER_INDEX = indexBy(CHARACTERS, characterId),
  KNOWN_QUESTIONS = new Set(
    Object.values(GRAMMAR)
      .flat()
      .flatMap(t => t[3].map(q => q[0]))
  );
const isObject = x => x && typeof x == 'object' && !Array.isArray(x),
  toInt = (x, lo, hi, d) =>
    Number.isFinite(+x) && x !== null ? Math.max(lo, Math.min(hi, Math.floor(+x))) : d,
  hasOwn = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
function packSave(s) {
  const w = {
      ...s.xw
    },
    npc = {
      ...s.xn
    };
  for (const i in s.w) w[WORDS[i].de] = s.w[i];
  for (const i in s.npc) npc[characterId(CHARACTERS[i])] = 1;
  const o = {
    ...s,
    v: 2,
    at: placeId(s.a),
    w,
    npc
  };
  delete o.xw;
  delete o.xn;
  return o;
}
/* Reads any save version and keeps only known, safe values. Returns null if it is not a save. */
function unpackSave(d) {
  if (!isObject(d) || !(d.v === 1 || d.v === 2) || !isObject(d.w)) return null;
  const v1 = d.v == 1,
    f = fresh(),
    s = {
      ...f,
      xw: {},
      xn: {}
    };
  for (const k in d.w) {
    const id = v1 ? OLD_W[k] : k,
      r = d.w[k];
    if (!id || !isObject(r)) continue;
    let c = {
      s: toInt(r.s, 0, 5, 0),
      p: toInt(r.p, 0, 9, 0)
    };
    if (r.n !== undefined) {
      c.n = toInt(r.n, 0, 1e6, 0);
      c.v = toInt(r.v, 0, 5, 0);
    }
    const i = WORD_INDEX.get(hasOwn(RENAMED, id) ? RENAMED[id] : id);
    i === undefined ? (s.xw[String(id).slice(0, 60)] = c) : (s.w[i] = c);
  }
  for (const k in isObject(d.npc) ? d.npc : {}) {
    const id = v1 ? OLD_N[k] : k;
    if (!id || !d.npc[k]) continue;
    const i = CHARACTER_INDEX.get(hasOwn(RENAMED, id) ? RENAMED[id] : id);
    i === undefined ? (s.xn[String(id).slice(0, 60)] = 1) : (s.npc[i] = 1);
  }
  for (const k in isObject(d.g) ? d.g : {}) {
    let q = k;
    if (v1) {
      const m = k.split('-');
      q = GRAMMAR[m[0]]?.[m[1]]?.[3][m[2]]?.[0];
    }
    if (KNOWN_QUESTIONS.has(q)) s.g[q] = 1;
  }
  s.a = toInt(d.a, 0, AREAS.length - 1, 0);
  for (const c of CITIES)
    if (Array.isArray(d.ct?.[c.id]))
      s.ct[c.id] = [...new Set(d.ct[c.id].filter(k => Number.isInteger(k) && k >= 0 && k < c.people.length))];
  s.lv = toInt(d.lv, 1, 999, 1);
  s.xp = toInt(d.xp, 0, 1e6, 0);
  s.hp = toInt(d.hp, 0, 9999, 36);
  for (const k of ['pot', 'lup', 'gold']) s[k] = toInt(d[k], 0, 1e6, f[k]);
  s.deep = toInt(d.deep, 0, 9999, 0);
  if (typeof d.at == 'string') {
    const i = PLACE.indexOf(d.at),
      c = CITIES.findIndex(c => c.id == d.at);
    if (d.at == 'dschungel') s.a = JUNGLE;
    else if (d.at == 'buero' && OFFICE_DATA) s.a = OFFICE;
    else if (c >= 0) s.a = FIRST_CITY + c;
    else if (i >= 0) s.a = i;
  }
  s.x = toInt(d.x, 0, mapW(s.a) - 1, 2);
  s.y = toInt(d.y, 0, mapH(s.a) - 1, 7);
  if (isObject(d.jg)) {
    const q = d.jg;
    for (const k of ['br', 'ma', 'vi', 'dn']) s.jg[k] = q[k] ? 1 : 0;
    if (Array.isArray(q.pl)) s.jg.pl = [...new Set(q.pl.filter(k => k === 0 || k === 1 || k === 2))];
    if (Array.isArray(q.an)) s.jg.an = [...new Set(q.an.filter(k => hasOwn(BEASTS, k)))];
    if (/^[0-9a-f]{1,100}$/.test(q.fog)) s.jg.fog = q.fog;
    if (isObject(q.t) && hasOwn(JUNGLE_LANDMARKS, q.t.m))
      s.jg.t = {
        m: q.t.m,
        x: toInt(q.t.x, 1, JUNGLE_W - 2, 1),
        y: toInt(q.t.y, 1, JUNGLE_H - 2, 1)
      };
  }
  if (d.top !== undefined) s.top = toInt(d.top, 0, 8, 0);
  if (typeof LANG_NAMES !== 'undefined' && d.lang && LANG_NAMES[d.lang]) s.lang = d.lang;
  s.snd = d.snd === 0 ? 0 : 1;
  if ([5, 10, 15, 20].includes(d.dg)) s.dg = d.dg;
  if ([0, 1, 2].includes(d.tm)) s.tm = d.tm;
  s.wl = Number.isFinite(d.wl) ? toInt(d.wl, 0, 99, 0) : null;
  s.kp = toInt(d.kp, 0, CHAPTERS.length, 0);
  for (const t of EXAM_TASKS)
    if (hasOwn(d.xr || {}, t.id)) s.xr[t.id] = toInt(d.xr[t.id], 0, t.questions.length, 0);
  for (const k in FISH) if (d.fi?.[k] > 0) s.fi[k] = toInt(d.fi[k], 0, 999, 0);
  if (Array.isArray(d.og)) s.og = Object.keys(GEAR).filter(k => GEAR[k].price && d.og.includes(k));
  for (const slot in GEAR_SLOTS) {
    const k = d.eq?.[slot];
    if (hasOwn(GEAR, k) && GEAR[k].slot == slot && (!GEAR[k].price || s.og.includes(k))) s.eq[slot] = k;
  }
  for (const [id, , , , max] of allSkills) if (d.sk?.[id] > 0) s.sk[id] = toInt(d.sk[id], 0, max, 0);
  for (const k in HOUSE_TASKS) if (d.hs?.[k]) s.hs[k] = 1;
  if (isObject(d.st)) {
    if (Array.isArray(d.st.s)) s.st.s = STORY.map(o => o.id).filter(k => d.st.s.includes(k));
    for (const k in HELPERS) if (d.st.h?.[k] === 0 || d.st.h?.[k] === 1) s.st.h[k] = d.st.h[k];
    s.st.en = d.st.en === 0 ? 0 : 1;
    s.st.from = toInt(d.st.from, 0, 9, 0);
  }
  for (const k in isObject(d.gt) ? d.gt : {}) {
    const m = /^([a-z0-9]{1,8})-(\d)$/.exec(k),
      v = d.gt[k];
    if (m && hasOwn(GRAMMAR, m[1]) && GRAMMAR[m[1]][m[2]] && isObject(v))
      s.gt[k] = {
        b: toInt(v.b, 0, 20, 0),
        n: toInt(v.n, 0, 1e6, 0),
        v: toInt(v.v, 0, 5, 0)
      };
  }
  for (const k in isObject(d.ks) ? d.ks : {})
    if (/^K\d{1,2}$/.test(k) && isObject(d.ks[k]))
      s.ks[k] = {
        q: toInt(d.ks[k].q, 0, 1e5, 0),
        s: toInt(d.ks[k].s, 0, 1e5, 0),
        t: toInt(d.ks[k].t, 0, 1e5, 0)
      };
  if (isObject(d.qd)) {
    s.qd = {
      d: toInt(d.qd.d, 0, 1e6, 0),
      quests: Array.isArray(d.qd.quests) ? d.qd.quests.filter(q => typeof q === 'string').slice(0, 3) : [],
      progress: isObject(d.qd.progress) ? d.qd.progress : {},
      streak: toInt(d.qd.streak, 0, 9999, 0),
      done: !!d.qd.done
    };
  }
  if (isObject(d.dy))
    s.dy = {
      d: toInt(d.dy.d, 0, 1e6, 0),
      st: toInt(d.dy.st, 0, 9999, 0)
    };
  if (Array.isArray(d.tk))
    s.tk = [
      ...new Set(d.tk.filter(k => Number.isInteger(k) && k >= 0 && k < (OFFICE_DATA?.tickets.length || 0)))
    ];
  s.old = d.tu === undefined || d.old ? 1 : 0;
  s.tu = d.tu === undefined ? 9 : toInt(d.tu, 0, 9, 9);
  s.seen = Array.isArray(d.seen)
    ? ['markt', 'dschungel', 'city', 'speak', 'buero'].filter(k => d.seen.includes(k))
    : [];
  for (const k of ['k', 'b']) s[k] = f[k].map((_, i) => toInt(d[k]?.[i], 0, 1e5, 0));
  for (const k in isObject(d.ch) ? d.ch : {}) if (/^\d{1,2}-\d$/.test(k)) s.ch[k] = 1;
  const col = c => typeof c == 'string' && /^#[0-9a-f]{6}$/i.test(c);
  if (isObject(d.lk)) {
    for (const k of ['h', 'o']) if (col(d.lk[k])) s.lk[k] = d.lk[k];
    s.lk.c = col(d.lk.c) ? d.lk.c : 0;
    if (['short', 'long', 'curly'].includes(d.lk.s)) s.lk.s = d.lk.s;
  }
  if (Array.isArray(d.own)) s.own = [...new Set(d.own.filter(col))];
  for (const k in BOOST) if (d.bf?.[k] > 0) s.bf[k] = toInt(d.bf[k], 0, 9, 0);
  for (const k in ITEMS) if (d.inv?.[k] > 0) s.inv[k] = toInt(d.inv[k], 0, 1e5, 0);
  if (Array.isArray(d.an))
    for (const t in ANIMALS)
      s.an.push(
        ...[...new Set(d.an.filter(a => a?.t === t && ANIMALS[t][5].includes(a.n)).map(a => a.n))].map(n => ({
          t,
          n
        }))
      );
  for (const t in ANIMALS) if (d.pd?.[t] > 0) s.pd[t] = toInt(d.pd[t], 0, 1e5, 0);
  if (Array.isArray(d.sp))
    s.sp = d.sp
      .filter(isObject)
      .slice(-30)
      .map(x => ({
        d: String(x.d ?? '').slice(0, 20),
        p: String(x.p ?? '').slice(0, 50),
        sc: String(x.sc ?? '').slice(0, 4),
        a: Object.fromEntries(
          Object.entries(isObject(x.a) ? x.a : {})
            .slice(0, 12)
            .map(([k, n]) => [k.slice(0, 30), toInt(n, 0, 99, 0)])
        )
      }));
  return s;
}
const hashText = t => {
  let h = 5381;
  for (let i = 0; i < t.length; i++) h = ((h * 33) ^ t.charCodeAt(i)) >>> 0;
  return h.toString(36) + 'x' + t.length;
};
const storage = {
  get: k => {
    try {
      return localStorage.getItem(k);
    } catch (e) {
      return null;
    }
  },
  set: (k, v) => {
    try {
      localStorage.setItem(k, v);
      return 1;
    } catch (e) {
      return 0;
    }
  }
};
const parse = t => {
  try {
    return unpackSave(JSON.parse(t));
  } catch (e) {
    return null;
  }
};
let localJson = storage.get(SAVE_KEY),
  saveOK = 1,
  syncInfo = {};
try {
  syncInfo = JSON.parse(storage.get(SYNC_KEY)) || {};
} catch (e) {}
/* Runs once at the start, when every file is ready. Falls back to the version 1 save. */
function loadSave() {
  saved = localJson ? parse(localJson) : null;
  if (localJson && !saved) storage.set('wortheld2_unread', localJson);
  if (!saved) {
    const o = storage.get(OLD_SAVE_KEY);
    saved = o ? parse(o) : null;
    localJson = saved ? JSON.stringify(packSave(saved)) : null;
  }
}
const save = () => {
  localJson = JSON.stringify(packSave(state));
  const ok = storage.set(SAVE_KEY, localJson);
  if (!ok && saveOK)
    setTimeout(() => toast('Your browser is not saving progress. Open the Menu and make a backup code.'));
  saveOK = ok;
  later();
};
/* Cloud save: only in the version on Claude, for signed-in players. Each write gets a new rev, so changes from another device are noticed. */
let cloudRef = null,
  cloud = 'checking',
  busy = 0,
  syncTimer = 0,
  pendingCloudSave = null;
const showSaveStatus = () => {
  if ($('main').firstChild) tellMenu();
  const t = !saveOK
    ? 'This browser is not saving. Use a backup code to keep your progress.'
    : pendingCloudSave
      ? 'Saved on this device. Cloud saving is paused until you choose which save to keep.'
      : {
          checking: 'Saved on this device. Looking for a cloud save...',
          off: 'Saved in this browser only. Use a backup code to move to another device.',
          ok: 'Saved on this device and in the cloud.',
          wait: 'Saved on this device. The cloud copy follows in a few seconds.',
          err: 'Saved on this device. The cloud could not be reached and will be tried again.',
          bad: 'Saved on this device. The cloud save could not be read, so it was left unchanged.'
        }[cloud];
  for (const i of ['cst', 'cs1']) if ($(i)) $(i).textContent = t;
};
const rememberSync = (rev, j) => {
  syncInfo = {
    rev,
    h: hashText(j)
  };
  storage.set(SYNC_KEY, JSON.stringify(syncInfo));
};
function later() {
  if (!cloudRef || pendingCloudSave || cloud == 'bad') return;
  cloud = 'wait';
  showSaveStatus();
  if (!syncTimer) syncTimer = setTimeout(syncCloud, 8000);
}
const withTimeout = p =>
  Promise.race([p, new Promise((_, n) => setTimeout(() => n(new Error('timeout')), 10000))]);
async function writeCloud() {
  const j = localJson,
    rev = Math.random().toString(36).slice(2) + Date.now().toString(36);
  await cloudRef.set({
    rev,
    json: j,
    at: Date.now(),
    lv: state.lv
  });
  rememberSync(rev, j);
  if (localJson == j) cloud = 'ok';
  else {
    cloud = 'wait';
    setTimeout(later);
  }
}
async function syncCloud() {
  clearTimeout(syncTimer);
  syncTimer = 0;
  if (!cloudRef || busy || pendingCloudSave) return;
  busy = 1;
  try {
    const sn = await withTimeout(cloudRef.get());
    if (sn.metadata?.fromCache) throw new Error('offline');
    const r = sn.exists ? sn.data() : null,
      dirty = localJson && hashText(localJson) != syncInfo.h;
    if (!r) {
      if (localJson) await writeCloud();
      else cloud = 'ok';
    } else if (r.rev === syncInfo.rev) {
      if (dirty) await writeCloud();
      else cloud = 'ok';
    } else {
      const j = String(r.json),
        n = parse(j);
      if (!n) cloud = 'bad';
      else if (localJson && hashText(localJson) == hashText(j)) {
        rememberSync(r.rev, j);
        cloud = 'ok';
      } else if (!localJson || (!dirty && screenMode == 'title')) {
        adopt(r.rev, j, n);
        cloud = 'ok';
        if (screenMode == 'title') title();
      } else {
        pendingCloudSave = {
          rev: r.rev,
          j,
          n,
          at: r.at
        };
        askWhichSave();
      }
    }
  } catch (e) {
    cloud = 'err';
  }
  busy = 0;
  showSaveStatus();
}
function adopt(rev, j, n) {
  saved = n;
  localJson = j;
  storage.set(SAVE_KEY, j);
  rememberSync(rev, j);
}
async function cloudStart() {
  const [d, u] = await Promise.all([useCapability('db'), useCapability('user')]);
  let id = null;
  try {
    id = d && u ? await u.id() : null;
  } catch (e) {}
  if (!id) {
    cloud = 'off';
    return showSaveStatus();
  }
  cloudRef = d.doc('data/users/' + id + '/save');
  syncCloud();
}
addEventListener('visibilitychange', () => {
  if (document.hidden && cloudRef && localJson && hashText(localJson) != syncInfo.h) syncCloud();
});
const describeSave = (s, t) =>
  `Level ${s.lv}, ${AREAS[Math.min(s.top ?? s.a, 8)].n}<br><small>${Object.keys(s.w).length} words learned, ${s.gold} coins${t ? '<br>' + t : ''}</small>`;
function askWhichSave() {
  if (
    !pendingCloudSave ||
    (screenMode != 'map' && screenMode != 'title') ||
    !$('exam').hidden ||
    !$('book').hidden
  )
    return;
  pendingCloudSave.seen = 1;
  const me = parse(localJson),
    t = new Date(+pendingCloudSave.at || 0);
  overlay(
    `<h2>Which progress do you want to keep?</h2><p>This device and the cloud have different saves, probably because you played on another device.</p><div class="opts"><button id="k1"><b>This device</b><br>${describeSave(me)}</button><button id="k2"><b>Cloud</b><br>${describeSave(
      pendingCloudSave.n,
      t.getTime()
        ? 'Saved ' +
            t.toLocaleString('en-AU', {
              dateStyle: 'medium',
              timeStyle: 'short'
            })
        : ''
    )}</button></div><p>The other one will be replaced. If you are not sure, close this, open the Menu and make a backup code first.</p><button id="k3">Decide later</button>`,
    {
      '#k1': () => {
        syncInfo = {
          rev: pendingCloudSave.rev,
          h: ''
        };
        pendingCloudSave = null;
        showMenu(0);
        syncCloud();
      },
      '#k2': () => {
        const p = pendingCloudSave,
          g = screenMode != 'title';
        pendingCloudSave = null;
        adopt(p.rev, p.j, p.n);
        cloud = 'ok';
        showMenu(0);
        g ? start(1) : title();
      },
      '#k3': () => showMenu(0)
    }
  );
}
/* Backup codes */
const b64 = u => {
    let s = '';
    for (const b of u) s += String.fromCharCode(b);
    return btoa(s);
  },
  ub64 = t => Uint8Array.from(atob(t), c => c.charCodeAt(0)),
  pipe = async (u, C, f) =>
    new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new C(f))).arrayBuffer());
async function toCode(j) {
  const u = new TextEncoder().encode(j);
  try {
    return 'WH2Z.' + b64(await pipe(u, CompressionStream, 'deflate-raw')) + '.' + hashText(j);
  } catch (e) {
    return 'WH2P.' + b64(u) + '.' + hashText(j);
  }
}
async function fromCode(t) {
  const m = /WH2([ZP])\.([A-Za-z0-9+/=]+)\.([a-z0-9]+)/.exec(String(t).replace(/\s+/g, ''));
  if (!m || m[2].length > 4e5) return null;
  try {
    let u = ub64(m[2]);
    if (m[1] == 'Z') u = await pipe(u, DecompressionStream, 'deflate-raw');
    const j = new TextDecoder().decode(u);
    return hashText(j) == m[3] ? parse(j) : null;
  } catch (e) {
    return null;
  }
}
/* Menu */
const recentErrors = [];
addEventListener('error', e => recentErrors.push(String(e.message).slice(0, 160)));
addEventListener('unhandledrejection', e =>
  recentErrors.push(String(e.reason?.message || e.reason?.code || e.reason).slice(0, 160))
);
let toastTimer = 0;
const toast = t => {
  $('toast').textContent = t;
  $('toast').hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => ($('toast').hidden = true), 7000);
};
function overlay(h, ev) {
  heldDirection = null;
  walkPath = [];
  const m = $('mn');
  m.innerHTML = h;
  keepEndings(m);
  for (const k in ev) for (const e of m.querySelectorAll(k)) e.onclick = () => ev[k](e);
  $('menu').hidden = false;
  $('menu').scrollTop = 0;
  m.querySelector('button')?.focus();
}
const copyText = async (id, b) => {
  const e = $(id);
  try {
    await navigator.clipboard.writeText(e.value);
    b.textContent = 'Copied';
  } catch (x) {
    e.focus();
    e.select();
    b.textContent = 'Selected: now copy it';
  }
};
const padsOn = () => {
    const p = storage.get('wortheld_pad');
    return p === null ? matchMedia('(any-pointer:coarse)').matches : p == '1';
  },
  setPads = () => {
    document.body.classList.toggle('pads', padsOn());
  };
function showMenu(o) {
  if (!o) {
    $('menu').hidden = true;
    return;
  }
  const G = screenMode != 'title',
    L = () => {
      $('m1').textContent =
        (typeof t === 'function' ? t('sound') : 'Sound') +
        ': ' +
        (state.snd ? (typeof t === 'function' ? t('on') : 'on') : typeof t === 'function' ? t('off') : 'off');
      $('m4').textContent =
        (typeof t === 'function' ? t('battleTimeLimits') : 'Battle time limits') +
        ': ' +
        (typeof t === 'function' ? t(TIME_LIMITS[state.tm][0]) : TIME_LIMITS[state.tm][0]);
      $('m2').textContent =
        (typeof t === 'function' ? t('arrowButtons') : 'Arrow buttons') +
        ': ' +
        (padsOn() ? (typeof t === 'function' ? t('on') : 'on') : typeof t === 'function' ? t('off') : 'off');
      if ($('m5'))
        $('m5').textContent =
          (typeof t === 'function' ? t('language') : 'Language') +
          ': ' +
          (typeof LANG_NAMES !== 'undefined' ? LANG_NAMES[state.lang || 'en'] : 'English');
    };
  overlay(
    `<div class="hd"><h2>Menu</h2><button class="go" id="mx">Close</button></div><h3>Your progress</h3><p id="cst" role="status"></p>${pendingCloudSave ? '<button id="mc">Choose which save to keep</button>' : ''}
${localJson ? '<h3>Backup code</h3><p>Copy this code to move your progress to another device or browser, or to keep it safe.</p><div class="row"><button id="mb">Make a backup code</button></div><div id="bc" hidden><textarea id="bcode" rows="4" readonly aria-label="Backup code"></textarea><button id="bcp">Copy the code</button></div>' : ''}
<h3>Restore progress</h3><p>Paste a backup code here.${localJson ? ' It replaces the progress on this device.' : ''}</p><textarea id="rcode" rows="3" aria-label="Paste a backup code" autocomplete="off" spellcheck="false"></textarea><p id="rmsg" class="fb n" role="status"></p><button id="mr">Restore</button>
<h3>${typeof t === 'function' ? t('settings') : 'Settings'}</h3><div class="row"><button id="m1"></button><button id="m5"></button><button id="m2"></button><button id="m4"></button>${screenMode == 'map' ? '<button id="m3">Take the placement test</button>' : ''}</div>
<h3>Testing the game?</h3><p>Describe the problem, then send this report to the person who shared the game with you.</p><textarea id="rep" rows="7" aria-label="Test report"></textarea><button id="mt">Copy the report</button>
${G ? '<h3>Leave the game</h3><button id="mq">Save and go to the main menu</button><h3>Start over</h3><p>All progress on this device will be erased, and in the cloud too if you use it.</p><button id="me">Erase progress</button>' : ''}`,
    {
      '#mx': () => showMenu(0),
      '#mq': toMain,
      '#mc': askWhichSave,
      '#mb': async () => {
        $('bcode').value = await toCode(localJson);
        $('bc').hidden = false;
      },
      '#bcp': b => copyText('bcode', b),
      '#mr': async b => {
        const n = await fromCode($('rcode').value);
        if (!n) {
          $('rmsg').textContent =
            'This code is not complete or not valid. Copy the whole code and try again.';
          return;
        }
        if (localJson && !b.dataset.y) {
          b.dataset.y = 1;
          b.textContent = 'Replace my progress?';
          $('rmsg').textContent = `The code contains level ${n.lv} with ${Object.keys(n.w).length} words.`;
          return;
        }
        saved = n;
        showMenu(0);
        start(1);
        toast('Progress restored.');
      },
      '#m1': () => {
        state.snd = state.snd ? 0 : 1;
        if (!state.snd) stopSpeaking();
        if (G) save();
        L();
      },
      '#m4': () => {
        state.tm = (state.tm + 1) % TIME_LIMITS.length;
        if (G) save();
        L();
      },
      '#m3': () => {
        showMenu(0);
        placementTest(1);
      },
      '#m5': () => {
        if (typeof LANG_NAMES !== 'undefined') {
          const langs = Object.keys(LANG_NAMES);
          const i = langs.indexOf(state.lang || 'en');
          state.lang = langs[(i + 1) % langs.length];
          document.documentElement.dir = LANG_DIR?.[state.lang] || 'ltr';
          if (G) save();
          L();
        }
      },
      '#m2': () => {
        storage.set('wortheld_pad', padsOn() ? '0' : '1');
        setPads();
        if (screenMode == 'map') explore();
        L();
      },
      '#mt': b => copyText('rep', b),
      '#me': b => {
        if (!b.dataset.y) {
          b.dataset.y = 1;
          b.textContent = 'Are you sure? Press again';
          return;
        }
        state = fresh();
        saved = null;
        save();
        showMenu(0);
        intro();
      }
    }
  );
  L();
  showSaveStatus();
  $('rep').value =
    `What happened:\nWhat did you expect:\n\nVersion ${VERSION}\nPlace: ${screenMode == 'title' ? 'title screen' : AREAS[state.a].n}, level ${state.lv}\nScreen: ${innerWidth} x ${innerHeight}\nBrowser: ${navigator.userAgent}\nVoice: ${voiceNote}\nSpeaking: ${micReport}\nErrors: ${recentErrors.slice(-3).join(' | ') || 'none'}`;
}
