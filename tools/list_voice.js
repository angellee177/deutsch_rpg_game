// Collects every fixed German sentence the game reads aloud: [{id, text, voice, pack}]. Used by record_voice.py.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
const scripts = [...read('index.html').matchAll(/script src="([^"]+)"/g)].map(m => m[1]);

// The content files, plus the few helpers from the game that build sentences
const box = {
  document: { getElementById: () => null, createElement: () => ({}) },
  console,
  matchMedia: () => ({})
};
box.window = box;
vm.createContext(box);
const part = (file, from, to) => read(file).split(from)[1].split(to)[0];
vm.runInContext(
  scripts
    .filter(f => f === 'world_data.js' || /^js\/(core\/helpers|data\/)/.test(f))
    .map(read)
    .join('\n') +
    '\nconst EXAM_PLANS =' +
    part('js/learn/speaking-exam.js', 'const EXAM_PLANS =', '\n];') +
    '\n]' +
    ';const ONES =' +
    part('js/places/houses.js', 'const ONES =', 'const pick =') +
    ';const introduction =' +
    part('js/places/houses.js', 'const introduction =', 'const HOUSE_TASKS') +
    ';const sayEuros =' +
    part('js/places/houses.js', 'sayEuros =', '/* 24 and 42') +
    ';const directionsTo =' +
    part('js/places/jungle.js', 'const directionsTo =', 'const secret =') +
    '\nconst voiceId =' +
    part('js/core/sound.js', 'const voiceId =', '\n};') +
    '\n};',
  box
);
const found = new Map();
box.add = (pack, ...texts) => {
  box.by('thorsten', pack, texts);
};
// The same for a sentence said by someone with another voice
box.by = (voice, pack, ...texts) => {
  for (const text of texts.flat(4))
    if (typeof text === 'string' && text.trim() && !found.has(voice + '|' + text))
      found.set(voice + '|' + text, { text, voice, pack });
};
vm.runInContext(
  `{
  const full = q => q[0].replace('___', q[1].split('|')[0]);
  // The course chapters come first, so that the older files in audio/ stay the same
  for (const w of WORDS.slice(220)) add('course', w.full, w.pl && 'die ' + w.pl);
  for (const c of CHAPTERS) add('course', GRAMMAR[c.id.toLowerCase()].map(t => [t[2], t[3].map(full)]), c.sentences.map(s => s[0]));
  add('course', GRAMMAR.vp.map(t => t[3].map(full)));
  for (const t of Object.values(CHAPTER_TASKS))
    for (const l of t.talk.split('\\n').map(x => x.trim().split('|'))) by(voiceOf(l[0]), 'course', l[1]), add('course', l[3]);
  for (const line of Object.values(WRITING_TASKS).join('\\n').split('\\n')) {
    const [, task, answers] = line.trim().split('|'), first = answers.split(' / ')[0];
    add('writing', task.includes('___') ? task.replace(/ \\([^()]*\\)$/, '').replace('___', first) : first);
  }
  for (const line of VERB_FORMS.split('\\n')) {
    const [, , du, past, perfect] = line.trim().split('|');
    add('writing', 'du ' + du, 'er ' + past, 'er ' + perfect);
  }
  for (const t of LISTENING_TASKS) by(t.voice, 'course', t.text);
  const cast = who => voiceOf(CAST[who]?.n);
  const line = ([who, de]) => by(cast(who), 'story', de);
  line(NO_HELPERS); Object.values(HELPERS).forEach(line); add('story', DIARY.map(p => p.de));
  for (const s of STORY) for (const step of s.steps) step.ask ? step.ask.forEach(a => line(a[2])) : Array.isArray(step) && line(step);
  add('words', WORDS.map(w => w.full), WORDS.map(w => w.pl && 'die ' + w.pl));
  for (const n of CHARACTERS) {
    by(voiceOf(n.n), 'lessons', n.t?.[0], n.b?.[0]);
    for (const q of n.folk || []) by(voiceOf(n.n), 'people', q[0]), add('people', q[2][0]);
  }
  for (const c of CITIES) for (const p of c.people) for (const q of p[4]) by(voiceOf(p[0]), 'people', q[0]), add('people', q[2][0]);
  for (const list of Object.values(CHAT_OPENERS_TEXT)) for (const n of CHARACTERS) if (!n.folk && !n.jr && !n.sch) by(voiceOf(n.n), 'people', list);
  for (const n of CHARACTERS) if (!n.folk && !n.jr && !n.sch) by(voiceOf(n.n), 'people', 'Schön, dich wiederzusehen! Wie geht es dir heute?');
  for (const t of Object.values(GRAMMAR).flat()) add('grammar', t[2], t[3].map(full));
  add('grammar', SENTENCES.flat().map(s => s[0]));
  for (const [id, s] of Object.entries(SHOPS)) {
    by(voiceOf(s.k), 'shops', s.ask, s.hello?.[0], (s.talk || []).map(q => q[0])); add('shops', (s.talk || []).map(q => q[2][0]));
    if (s.v) add('shops', (s.it || []).map(i => s.v.replace('___', i[0])));
  }
  add('shops', FARM_TASKS.map(q => q[0].replace('___', q[2].split('|')[0])), ANIMAL_QUESTIONS.map(q => q[0].replace('___', q[2].split('|')[0])));
  for (const A of Object.values(ANIMALS)) add('shops', SHOPS.farm.v.replace('___', A[0]));
  for (const i of Object.values(ITEMS)) add('shops', 'Ich verkaufe ' + i[2] + '.', i[6].split('. ')[0], [2, 3, 4, 5].map(n => 'Ich verkaufe ' + NUMBERS[n] + ' ' + i[4] + '.'));
  for (const f of Object.values(FISH)) add('shops', 'Du hast ' + oneFish(f) + ' gefangen!');
  for (const f of Object.values(FOOD)) add('shops', f[1]);
  for (const i of SHOPS.mode.it) add('shops', 'Ich trage ' + i[0] + '.');
  add('shops', 'Ich trage das blaue Hemd.');
  let spot = 0;
  for (const m of 'luc') for (const dx of [2, 3, 4, 5, 6, 7]) for (const dy of [2, 3, 4, 5, 6]) for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]])
    if (!(spot++ % 5)) add('places', directionsTo({ m, x: JUNGLE_LANDMARKS[m][0] + a * dx, y: JUNGLE_LANDMARKS[m][1] + b * dy })[0]);
  for (const p of EXAM_PLANS) by(voiceOf('Jonas'), 'places', 'Hallo! Wir sollen zusammen etwas planen: „' + p.t + '“. Hast du schon eine Idee?');
  for (const g of Object.values(GEAR)) {
    const x = { der: 'den', die: 'die', das: 'das' }[g.name[0]] + ' ' + g.name[1];
    add('shops', 'Ich nehme ' + x + '.', 'Ich lege ' + x + ' weg.');
  }
  for (const b of Object.values(SKILLS)) add('shops', b.list.map(s => s[2]));
  by(voiceOf(SHOPS.sell.k), 'shops', 'Was möchten Sie verkaufen?');
  by(voiceOf(SHOPS.farm.k), 'shops', 'Welches Tier möchtest du?');
  by(voiceOf(SHOPS.schmied.k), 'shops', 'Was möchtest du kaufen?');
  const house = (id, de) => by(houseVoice(id, de), 'houses', de);
  READINGS.forEach(r => house('biblio', r[0])); PATIENTS.forEach(p => house('arzt', p[0]));
  for (const c of BAKERY_PRICES) house('baecker', 'Das macht zusammen ' + sayEuros(c) + '.');
  for (const a of BAKERY) for (const b of BAKERY) if (a != b) for (let n = 2; n < 6; n++)
    house('baecker', 'Guten Tag! Ich hätte gern ' + germanNumber(n) + ' ' + a[1] + ' und ' + b[0] + ', bitte.');
  for (const [n, [de]] of BANK_JOBS) house('bank', de.replace('#', germanNumber(n)));
  for (const who of FAMILIES) for (const f of FLOORS) for (const s of SIDES)
    house('post', 'Das Paket ist für ' + who + '. ' + (who.startsWith('Herr') ? 'Er' : 'Sie') + ' wohnt ' + f[0] + ' ' + s[0] + '.');
  for (const h of HAIR_COLOURS) for (const j of JACKETS) for (const hat of [' und einen Hut', ', aber keinen Hut'])
    house('polizei', 'Die Person hat ' + h[0] + ' Haare und trägt eine ' + j[0] + ' Jacke' + hat + '.');
  for (const t of TIMES) for (const d of DOSES) for (const m of MEALS) house('apotheke', 'Nehmen Sie ' + t[0] + ' ' + d[0] + ' ' + m[0] + '.');
  for (const c of CITIZENS) house('rathaus', introduction(c.first, c.last, c.born, c.home, c.job, c.date));
  for (const l of OFFICE_DATA.lessons) by(voiceOf(l.n), 'places', l.hi[0], l.bye[0]);
  for (const t of OFFICE_DATA.tickets) add('places', t[5][0], t.filter(x => typeof x == 'string' && x.length > 40 && /[äöüß]|\\b(der|die|das|nicht|ist|uns)\\b/.test(x)));
  for (const b of Object.values(BEASTS)) add('places', [b].flat(2).filter(x => /^(Ich|Früher) /.test(x)));
  for (const c of CITIES) add('places', [c.fact, c.see].flat().filter(x => /\\b(der|die|das|ist|ein|eine)\\b/.test(x)));
  for (const a of AREAS) a.boss && by(voiceOf(a.boss.n), 'lessons', a.boss.say?.[0], 'Du bist noch zu schwach!');
  for (const c of CITIES) for (const f of c.food || []) add('shops', 'Ich hätte gern ' + f[0] + '.');
}`.replace('CHAT_OPENERS_TEXT', '(' + part('js/places/chat.js', 'const CHAT_OPENERS =', ';\n') + ')'),
  box
);
// German sentences written directly in the code, such as greetings and what animals and colleagues say
const german =
  /[äöüß]|\b(ich|du|der|die|das|ist|und|nicht|hier|ein|eine|wir|dir|gute|guten|was|wie|auf|zu)\b/i;
const english = /\b(the|you|your|is|are|and|of|to|with|for|not|it)\b/i;
for (const file of scripts.filter(f => /^js\/(places|game|ui)\/|jungle|office/.test(f)))
  for (const [, a, b] of read(file).matchAll(
    /'((?:[^'\\\n]|\\.){6,160}[.!?])'|"((?:[^"\\\n]|\\.){6,160}[.!?])"/g
  )) {
    const text = (a || b).replace(/\\(.)/g, '$1');
    if (german.test(text) && !english.test(text) && !/[<>${}|_=]/.test(text)) box.add('places', text);
  }
// What the ranger in the jungle says
for (const [, text] of read('js/places/jungle.js')
  .split('function ranger()')[1]
  .split("talk('Rangerin Luisa'")[0]
  .matchAll(/'([^'\n]{12,}[.!?])'/g))
  if (!english.test(text)) box.by(vm.runInContext("voiceOf('Rangerin Luisa')", box), 'places', text);
const voiceId = vm.runInContext('voiceId', box);
const explains = /\b(takes|becomes|dative|accusative|does not|There was)\b/;
module.exports = [...found.values()]
  .filter(({ text, pack }) => pack !== 'places' || (!english.test(text) && !explains.test(text)))
  .map(line => ({
    id: voiceId(line.voice === 'thorsten' ? line.text : line.voice + '|' + line.text),
    ...line
  }));
module.exports.voices = vm.runInContext('VOICES', box);
if (require.main === module) console.log(JSON.stringify(module.exports));
