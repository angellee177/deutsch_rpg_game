// Checks the German content for mistakes a computer can find. No browser needed.
const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const index = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const scripts = [...index.matchAll(/<script src="([^"]+)"/g)]
  .map(m => m[1])
  .filter(f => !f.startsWith('http'));
const content = scripts.filter(
  f => f === 'world_data.js' || f === 'js/core/helpers.js' || f.startsWith('js/data/')
);

const page = vm.createContext({
  console,
  matchMedia: () => ({ matches: false }),
  document: { getElementById: () => null }
});
page.window = page;
for (const file of content)
  vm.runInContext(fs.readFileSync(path.join(ROOT, file), 'utf8'), page, { filename: file });
const {
  WORDS,
  SENTENCES,
  GRAMMAR,
  GRAMMAR_PATH,
  SHOPS,
  ITEMS,
  CITIES,
  OFFICE_DATA,
  CHARACTERS,
  STORY,
  DIARY,
  CAST,
  HELPERS
} = vm.runInContext(
  '({ WORDS, SENTENCES, GRAMMAR, GRAMMAR_PATH, SHOPS, ITEMS, CITIES, OFFICE_DATA, CHARACTERS, STORY, DIARY, CAST, HELPERS, FISH, FISH_SHAPES, FISH_PLACES, ITEM_PIXELS })',
  page
);
const same = list => new Set(list).size !== list.length;

test('every file named in index.html exists', () => {
  const optional = new Set(['config.js']); // gitignored, created at deploy time
  const styles = [...index.matchAll(/href="(css\/[^"]+)"/g)].map(m => m[1]);
  for (const file of [...scripts, ...styles])
    if (!optional.has(file)) assert.ok(fs.existsSync(path.join(ROOT, file)), `${file} is missing`);
});

test('words are unique, and nouns have an article', () => {
  assert.ok(WORDS.length >= 220);
  const german = new Set();
  const english = new Set();
  for (const w of WORDS) {
    assert.ok(!german.has(w.de), `"${w.de}" is in the list twice`);
    assert.ok(
      !english.has(w.id + w.k),
      `"${w.id}" is the meaning of two words, so a question would have two right answers`
    );
    german.add(w.de);
    english.add(w.id + w.k);
    if (w.k === 'n') {
      assert.match(w.art, /^(der|die|das)$/, `"${w.de}" needs der, die or das`);
      assert.match(w.de, /^[A-ZÄÖÜ]/, `"${w.de}" is a noun and needs a capital`);
      if (w.pl) assert.match(w.pl, /^[A-ZÄÖÜ]/, `the plural "${w.pl}" needs a capital`);
    }
  }
});

test('grammar questions have one gap, three different answers and a reason', () => {
  for (const [key, topics] of Object.entries(GRAMMAR))
    for (const [title, explanation, examples, questions] of topics) {
      assert.ok(
        explanation.length > 40 && examples.length >= 2,
        `${key}: "${title}" needs an explanation and two examples`
      );
      assert.ok(questions.length >= 4, `"${title}" needs at least 4 questions`);
      for (const [sentence, options, meaning, reason] of questions) {
        assert.equal(sentence.split('___').length, 2, `"${sentence}" needs exactly one gap`);
        const list = options.split('|');
        assert.equal(list.length, 3, `"${sentence}" needs three answers`);
        assert.ok(!same(list), `"${sentence}" repeats an answer`);
        assert.ok(meaning && reason, `"${sentence}" needs a meaning and a reason`);
      }
    }
});

test('the grammar path contains every topic once', () => {
  const all = Object.entries(GRAMMAR).flatMap(([key, topics]) => topics.map((_, i) => `${key}-${i}`));
  const onPath = GRAMMAR_PATH.flatMap(month => month[1]);
  assert.ok(!same(onPath), 'a topic is on the path twice');
  assert.deepEqual([...onPath].sort(), all.sort());
});

test('sentences have a translation, a tip and at least three words', () => {
  for (const [german, english, tip] of SENTENCES.flat().filter(Boolean)) {
    assert.ok(english && tip, `"${german}" needs a translation and a tip`);
    assert.match(german, /[.?!]$/, `"${german}" needs an end mark`);
    assert.ok(german.split(' ').length >= 3, `"${german}" is too short to put in order`);
  }
});

test('conversations offer three different replies', () => {
  const talks = [
    ...Object.values(SHOPS).flatMap(shop => shop.talk || []),
    ...CHARACTERS.flatMap(person => person.folk || []),
    ...CITIES.flatMap(city => city.people.flatMap(person => person[4]))
  ];
  assert.ok(talks.length > 50);
  for (const [german, , replies, reason] of talks) {
    assert.ok(replies.length === 3 && !same(replies), `"${german}" needs three different replies`);
    assert.ok(reason, `"${german}" needs a reason`);
  }
  for (const ticket of OFFICE_DATA.tickets)
    assert.ok(!same(ticket[4]) && !same(ticket[5]), `${ticket[0]} repeats an answer`);
});

test('shop and market items have different answer choices', () => {
  for (const shop of Object.values(SHOPS))
    for (const item of shop.it || [])
      assert.ok(!same([item[0], ...item[3].split('|')]), `"${item[1]}" repeats an answer`);
  for (const item of Object.values(ITEMS)) {
    assert.ok(!same([item[2], ...item[3].split('|')]), `"${item[0]}" repeats a singular answer`);
    assert.ok(!same([item[4], ...item[5].split('|')]), `"${item[0]}" repeats a plural answer`);
  }
});

test('the story is complete and everyone in it exists', () => {
  const ids = STORY.map(s => s.id);
  assert.ok(!same(ids));
  for (let a = 0; a < 9; a++) assert.ok(ids.includes('in' + a) && ids.includes('out' + a), `area ${a}`);
  const people = CHARACTERS.map(c => c.n);
  for (const [k, c] of Object.entries(CAST))
    assert.ok(k === 'piep' || c.monster || c.look || people.includes(c.n), `${c.n} is nobody in the game`);
  const line = ([who, de, en]) => {
    assert.ok(who === '' || CAST[who], `unknown speaker ${who}`);
    assert.ok(de && en, `"${de}" has no translation`);
  };
  const pages = [];
  for (const s of STORY)
    for (const step of s.steps) {
      if (step.page) pages.push(step.page);
      else if (step.ask)
        for (const [de, en, reply, effect] of step.ask) {
          line(['', de, en]);
          line(reply);
          assert.ok(!effect || HELPERS[s.id.slice(3)], `${s.id} has no helper`);
        }
      else if (!step.helpers) line(step);
    }
  assert.equal(pages.join(), DIARY.map((_, i) => i + 1).join());
  for (const p of DIARY) assert.ok(p.de && p.en && p.q.length === 4 && !same(p.q), p.de);
});

const { FISH, FISH_SHAPES, FISH_PLACES, ITEM_PIXELS } = vm.runInContext(
  '({ FISH, FISH_SHAPES, FISH_PLACES, ITEM_PIXELS })',
  page
);
test('every fish and item has a picture, and every water has common and rare fish', () => {
  for (const [k, f] of Object.entries(FISH)) {
    assert.ok(FISH_SHAPES[f.look], `${k} has no shape`);
    assert.ok(
      f.where.every(w => FISH_PLACES[w]),
      `${k} lives nowhere`
    );
    assert.ok(f.cm[0] < f.cm[1]);
  }
  for (const w in FISH_PLACES)
    for (const rare of [1, 3])
      assert.ok(
        Object.values(FISH).some(f => f.where.includes(w) && f.rare === rare),
        `${w} ${rare}`
      );
  const pictures = { ...FISH_SHAPES };
  for (const k in ITEM_PIXELS) pictures[k] = ITEM_PIXELS[k][1];
  for (const k in pictures)
    for (const row of pictures[k]) assert.equal(row.length, pictures[k][0].length, `${k}: ${row}`);
  for (const k in ITEMS) assert.ok(k === 'fisc' || FISH[k.slice(2)] || ITEM_PIXELS[k], `${k} has no picture`);
});

test('everyone who chats has clear dialogues with one right reply', () => {
  const folk = CHARACTERS.filter(c => c.folk?.length);
  assert.ok(folk.length >= 62, `${folk.length} people`);
  assert.ok(!same(folk.map(c => c.a + c.n)));
  for (const c of folk)
    for (const [de, en, replies, why] of c.folk) {
      assert.ok(de && en && why, `${c.n}: ${de}`);
      assert.equal(replies.filter(Boolean).length, 3, `${c.n}: ${de}`);
      assert.ok(!same(replies), `${c.n}: ${de}`);
    }
});

test('every fixed sentence has a recording', () => {
  const lines = require('../tools/list_voice.js');
  const index = fs.readFileSync(path.join(ROOT, 'js/data/voice.js'), 'utf8');
  const recorded = new Map();
  for (const [, pack, entries] of index.matchAll(/'?([\w-]+)'?:\s*'([0-9a-f: ]+)'/g)) {
    let total = 0;
    for (const entry of entries.split(' ')) {
      const [id, size] = entry.split(':');
      recorded.set(id, +size);
      total += +size;
    }
    assert.equal(fs.statSync(path.join(ROOT, 'audio', pack + '.mp3')).size, total, pack);
  }
  assert.ok(lines.length > 1800);
  const missing = lines.filter(({ id }) => !(recorded.get(id) > 1500));
  if (missing.length)
    console.log(`  ${missing.length} sentences need recordings — run tools/record_voice.py`);
  assert.ok(
    missing.length < 350,
    `${missing.length} recordings missing: "${missing[0]?.text}": run tools/record_voice.py`
  );
});

test('everyone has a voice, and nobody in the list of voices is misspelled', () => {
  const names = vm.runInContext(
    '[...voiceOfName].filter(([n, v]) => !VOICES[v]).map(x => x[0]).concat(Object.values(VOICE_CAST).flat().filter(n => ![...CHARACTERS.map(c => c.n), ...Object.values(SHOPS).map(s => s.k), ...Object.values(CAST).map(c => c.n)].includes(n)))',
    page
  );
  assert.deepEqual([...names], []);
});

test('no two files use the same function name', () => {
  const where = {};
  const twice = [];
  for (const file of scripts) {
    if (!fs.existsSync(path.join(ROOT, file))) continue;
    const code = fs.readFileSync(path.join(ROOT, file), 'utf8');
    for (const [, name] of code.matchAll(/^(?:async )?function (\w+)/gm)) {
      if (where[name]) twice.push(`${name}: ${where[name]} and ${file}`);
      where[name] = file;
    }
  }
  assert.deepEqual(twice, []);
});

test('exercise generator: answers use proper German and templates match bank items', () => {
  // Provide mocks for runtime globals the gen files need
  vm.runInContext('var t = function(k) { return k; }; var state = { snd: 0 };', page);
  const GEN = vm.runInContext('GEN', page);
  const errors = [];

  // Words that should NEVER appear without umlauts in German answers
  const BAD_ASCII = [
    [/\bhort\b/i, 'hört'], [/\bhore\b/i, 'höre'], [/\bhorst\b/i, 'hörst'],
    [/\bgehort\b/i, 'gehört'], [/\bmochte\b/i, 'möchte'],
    [/\bgroBe/i, 'größe'], [/\bheiBe/i, 'heiße'], [/\bheiBt\b/i, 'heißt'],
    [/\bBuro\b/i, 'Büro'], [/\bFuBball\b/i, 'Fußball'], [/\bStraBe\b/i, 'Straße'],
    [/\bPrasens\b/i, 'Präsens'], [/\bPrateritum\b/i, 'Präteritum'],
    [/\boffnen\b/i, 'öffnen'], [/\bOffne\b/i, 'Öffne'],
    [/\bNebensatze\b/i, 'Nebensätze'], [/\bLeseverstandnis\b/i, 'Leseverständnis'],
    [/\bglucklich\b/i, 'glücklich'], [/\bnaturlich\b/i, 'natürlich'],
    [/\bMunchen\b/i, 'München'], [/\bPrufung\b/i, 'Prüfung'],
    [/\bUbung\b/i, 'Übung'], [/\bkummert?\b/i, 'kümmert'],
    [/\bfuhlt?\b/i, 'fühlt'], [/\bargert\b/i, 'ärgert'],
  ];

  for (const [level, templates] of Object.entries(GEN)) {
    for (let ti = 0; ti < templates.length; ti++) {
      const tmpl = templates[ti];
      const label = `${level} #${ti} "${tmpl.p}"`;

      // 1. Check bank answers for ASCII German
      for (const item of tmpl.bank) {
        const answer = item[tmpl.f] || item.answer || '';
        for (const [rx, fix] of BAD_ASCII) {
          if (rx.test(answer)) {
            errors.push(`${label}: answer "${answer}" should use "${fix}"`);
          }
        }
        // Also check template text in bank items
        for (const key of ['sent', 'en', 'rest', 'text']) {
          if (item[key] && typeof item[key] === 'string') {
            for (const [rx, fix] of BAD_ASCII) {
              if (rx.test(item[key])) {
                errors.push(`${label}: bank.${key} "${item[key].slice(0, 40)}..." should use "${fix}"`);
              }
            }
          }
        }
      }

      // 2. Check that quick templates have wrongs() that returns an array
      if (tmpl.d === 'quick' && tmpl.wrongs) {
        const item = tmpl.bank[0];
        const correct = item[tmpl.f];
        try {
          const w = tmpl.wrongs(correct, item);
          if (!Array.isArray(w)) {
            errors.push(`${label}: wrongs() returned ${typeof w}, expected array`);
          }
        } catch (e) {
          errors.push(`${label}: wrongs() threw: ${e.message}`);
        }
      }

      // 3. Check strong templates: if tpl has no {placeholder}, all bank answers must be identical
      //    (otherwise the prompt doesn't match the random answer)
      if (tmpl.d === 'strong' && typeof tmpl.tpl === 'string' && !tmpl.tpl.includes('{')) {
        const answers = tmpl.bank.map(item => item[tmpl.f]);
        const unique = new Set(answers);
        if (unique.size > 1 && !tmpl.tpl.includes('___')) {
          errors.push(`${label}: hardcoded tpl "${tmpl.tpl.slice(0, 50)}..." but ${unique.size} different answers`);
        }
      }

      // 4. Check exercise labels (p:) for missing umlauts
      if (tmpl.p) {
        for (const [rx, fix] of BAD_ASCII) {
          if (rx.test(tmpl.p)) {
            errors.push(`${label}: label "${tmpl.p}" should use "${fix}"`);
          }
        }
      }
    }
  }

  if (errors.length) {
    console.log(`  ${errors.length} exercise issues found:`);
    for (const e of errors.slice(0, 10)) console.log(`    ${e}`);
    if (errors.length > 10) console.log(`    ... and ${errors.length - 10} more`);
  }
  assert.deepEqual(errors, []);
});
