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

function generateQuick(area) {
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
      : `<p class="de" lang="de">${prompt}</p><p>${english}</p>`,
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
  return result;
}

function generateStrong(area) {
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
    big: isHear ? '<button type="button" id="sp">Play again</button>' : prompt,
    answer: correct,
    check: a => {
      const norm = s =>
        s
          .trim()
          .toLowerCase()
          .replace(/ä/g, 'ae')
          .replace(/ö/g, 'oe')
          .replace(/ü/g, 'ue')
          .replace(/ß/g, 'ss');
      return { right: norm(a) === norm(correct) };
    },
    hint: tmpl.hint ? tmpl.hint(item) : correct.slice(0, 2),
    explain: `${speak}<br>${english ? english + '<br>' : ''}${tmpl.tip(item)}`,
    speak
  };
  if (isHear) {
    result.events = { '#sp': () => say(speak) };
    result.long = true;
  }
  return result;
}

function generateSentence(area) {
  const tmpl = _pickTemplate(area, 'special');
  if (!tmpl) return null;
  const item = _genPick(tmpl.bank);
  return [item.de, item.en, item.tip];
}
