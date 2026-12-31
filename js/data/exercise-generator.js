/* ---------- Runtime exercise generator — dispatcher ----------
   Picks the right CEFR level based on the battle area, then generates
   exercises from templates registered in GEN.A1, GEN.A2, GEN.B1, GEN.B2.
   Skills (grammatik, lesen, hören, schreiben, sprechen) are mixed across
   attack types (quick, strong, special). Templates with hear:true trigger TTS. */

const GEN = {};

/* ---------- Shared helpers (used by gen-a1.js … gen-b2.js) ---------- */
const _fill = (tpl, item, subj) => {
  let s = tpl;
  for (const k in item) s = s.split('{' + k + '}').join(item[k]);
  if (subj) s = s.split('{subj}').join(subj);
  return s;
};
const _genPick = arr => arr[randomInt(arr.length)];
const _subj = ['Er', 'Sie', 'Mein Bruder', 'Meine Mutter', 'Das Kind', 'Wir'];
const _subjIch = ['Ich', 'Er', 'Sie', 'Wir', 'Du'];

/* Skill labels for display */
const _skillLabel = {
  grammatik: 'Grammatik',
  lesen: 'Lesen',
  horen: 'Hören',
  schreiben: 'Schreiben',
  sprechen: 'Sprechen'
};

/* ---------- Dedup: avoid repeating the same exercise within a session ---------- */
const _genRecent = new Set();
const _genDedup = key => {
  if (_genRecent.has(key)) return false;
  _genRecent.add(key);
  if (_genRecent.size > 120) _genRecent.delete(_genRecent.values().next().value);
  return true;
};

/* ---------- Generators ---------- */

function _genLevel(area) {
  const a = Math.min(typeof area === 'number' ? area : 0, 8);
  return (typeof LEVEL_OF_AREA !== 'undefined' && LEVEL_OF_AREA[a]) || 'A1';
}

function _pickTemplate(area, difficulty) {
  const level = _genLevel(area);
  const templates = (GEN[level] || []).filter(t => t.d === difficulty);
  if (!templates.length) return null;
  return _genPick(templates);
}

/* ---------- AI look-ahead: pre-generate exercises in the background ---------- */
const _aiCache = { quick: [], strong: [] };
function _aiRefill(area) {
  if (typeof _aiReady === 'undefined' || !_aiReady) return;
  if (_aiCache.quick.length < 2 && typeof aiGenerateQuick === 'function')
    aiGenerateQuick(area)
      .then(q => q && _aiCache.quick.push(q))
      .catch(() => {});
  if (_aiCache.strong.length < 2 && typeof aiGenerateStrong === 'function')
    aiGenerateStrong(area)
      .then(q => q && _aiCache.strong.push(q))
      .catch(() => {});
}

function generateQuick(area) {
  _aiRefill(area);
  if (_aiCache.quick.length) return _aiCache.quick.shift();
  for (let _try = 0; _try < 5; _try++) {
    const tmpl = _pickTemplate(area, 'quick');
    if (!tmpl) return null;
    const item = _genPick(tmpl.bank);
    const subj = tmpl.subj ? _genPick(tmpl.subj) : item.subj || '';
    const correct = item[tmpl.f];
    const wrongs = tmpl.wrongs(correct, item);
    const prompt = _fill(tmpl.tpl, item, subj);
    const english = _fill(tmpl.en, item, subj);
    const speak = prompt.replace('___', correct);
    const level = _genLevel(area);
    const skill = tmpl.skill || 'grammatik';
    const isHear = tmpl.hear && state.snd;

    const result = {
      label: `<span class="tag">${level} · ${_skillLabel[skill] || skill}</span> ${tmpl.p}`,
      big: isHear
        ? `<button id="sp">Play again</button><p>${english}</p>`
        : `<p class="word de" lang="de">${prompt}</p><p>${english}</p>`,
      options: shuffle([correct, ...wrongs]),
      ok: correct,
      explain: `${speak}<br>${tmpl.tip(item)}`,
      speak,
      layout: wrongs.length + 1 === 3 ? 'three' : '',
      silent: isHear
    };
    if (isHear) {
      result.events = { '#sp': () => say(speak) };
      result.onShow = () => say(speak);
    }
    if (_genDedup('q:' + prompt + correct)) return result;
  }
  return null;
}

function generateStrong(area) {
  _aiRefill(area);
  if (_aiCache.strong.length) return _aiCache.strong.shift();
  for (let _try = 0; _try < 5; _try++) {
    const tmpl = _pickTemplate(area, 'strong');
    if (!tmpl) return null;
    const item = _genPick(tmpl.bank);
    const subj = tmpl.subj ? _genPick(tmpl.subj) : '';
    const correct = item[tmpl.f];
    const prompt = _fill(tmpl.tpl, item, subj);
    const english = _fill(tmpl.en || '', item, subj);
    const speak = prompt.replace('___', correct);
    const level = _genLevel(area);
    const skill = tmpl.skill || 'grammatik';
    const isHear = tmpl.hear && state.snd;

    const result = {
      label: `<span class="tag">${level} · ${_skillLabel[skill] || skill}</span> ${tmpl.p}`,
      big: isHear
        ? '<button type="button" id="sp">Play again</button>'
        : `<span class="word">${prompt}</span>`,
      answer: correct,
      check: a => {
        const norm = s =>
          s
            .trim()
            .toLowerCase()
            .replace(/[.,;:!?]/g, '')
            .replace(/ä/g, 'ae')
            .replace(/ö/g, 'oe')
            .replace(/ü/g, 'ue')
            .replace(/ß/g, 'ss')
            .replace(/\s+/g, ' ')
            .trim();
        const na = norm(a);
        const accepted = [correct, ...(item.alt || []), speak];
        return { right: accepted.some(c => norm(c) === na) };
      },
      hint: tmpl.hint ? tmpl.hint(item) : correct.slice(0, 2),
      explain: `${speak}<br>${english ? english + '<br>' : ''}${tmpl.tip(item)}`,
      speak
    };
    if (isHear) {
      result.events = { '#sp': () => say(speak) };
      result.long = true;
    }
    if (_genDedup('s:' + prompt + correct)) return result;
  }
  return null;
}

function generateSentence(area) {
  const tmpl = _pickTemplate(area, 'special');
  if (!tmpl) return null;
  const item = _genPick(tmpl.bank);
  return [item.de, item.en, item.tip];
}
