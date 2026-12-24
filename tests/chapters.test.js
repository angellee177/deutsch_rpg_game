/* Course chapters: new words in battles, the Course page, and the exam practice */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { open, newGame } = require('./browser');

async function harbour() {
  const page = await open();
  await newGame(page);
  await page.evaluate(() => {
    Object.assign(state, { tu: 9, old: 1, lv: 20, hp: 150, snd: 0 });
    state.st = { s: STORY.map(s => s.id), h: {}, en: 1, from: 9 };
    for (let i = 0; i < 80; i++) state.w[i] = { s: 2, p: 0 };
    CHARACTERS.forEach((c, i) => c.a < 4 && !c.folk && (state.npc[i] = 1));
    enterArea(3, 3);
    explore();
    fight(Object.assign(monsters[0], { hp: 9999 }));
  });
  return page;
}

test('every chapter has words, grammar, sentences and people', async () => {
  const page = await open();
  const bad = await page.evaluate(() =>
    CHAPTERS.filter(
      c =>
        c.words.length < 20 ||
        c.words.some(i => !WORDS[i]) ||
        !topic(c.topic) ||
        topic(c.topic).t[3].length < 6 ||
        c.sentences.length < 2
    ).map(c => c.id)
  );
  assert.deepEqual(bad, []);
  assert.equal(await page.evaluate(() => CHAPTERS.length), 24);
  assert.ok((await page.evaluate(() => WORDS.length)) > 1250);
  assert.deepEqual(page.errors, []);
});

test('a new word: a wrong guess costs nothing, and the word is learned', async () => {
  const page = await harbour();
  const before = await page.evaluate(() => {
    chooseAttack();
    battle.last = 'quick';
    battle.wait = 9;
    askNewWord(CHAPTERS[0]);
    return [state.hp, Object.keys(state.w).length];
  });
  await page.evaluate(() => {
    const wrong = [...panelBox.querySelectorAll('[data-v]')].find(b => b.dataset.v !== battle.ok);
    wrong.click();
  });
  assert.match(await page.textContent('#fb'), /Now you know it/);
  assert.deepEqual(await page.evaluate(() => [state.hp, Object.keys(state.w).length]), [
    before[0],
    before[1] + 1
  ]);
  assert.deepEqual(page.errors, []);
});

test('monsters ask words, grammar and texts of the chosen chapter, and nothing breaks', async () => {
  const page = await harbour();
  const seen = await page.evaluate(() => {
    const labels = {};
    state.kp = 13;
    state.snd = 1;
    say = () => {};
    for (let i = 0; i < 400; i++) {
      battle.hp = 9999;
      battle.newWords = 0;
      battle.wait = 9;
      battle.last = i % 8 ? 'quick' : 'special';
      i % 8 ? askQuestion() : askSentence();
      const label = panelBox.querySelector('p').textContent;
      const kind = /New word/.test(label)
        ? 'new'
        : /^(Read|Listen), then answer/.test(label)
          ? 'exam'
          : label.includes(topic('b1-0').t[0])
            ? 'grammar'
            : CHAPTERS[12].sentences.some(s => panelBox.textContent.includes(s[1]))
              ? 'sentence'
              : 'other';
      labels[kind] = (labels[kind] || 0) + 1;
      if (i % 8) {
        const right = [...panelBox.querySelectorAll('[data-v]')].find(b => b.dataset.v === battle.ok);
        if (!right) return 'no right answer: ' + label;
        right.click();
        if (!panelBox.querySelector('.fb.y')) return 'not accepted: ' + label;
      }
    }
    return labels;
  });
  for (const kind of ['new', 'exam', 'grammar', 'sentence', 'other'])
    assert.ok(seen[kind] > 0, `${kind}: ${JSON.stringify(seen)}`);
  assert.equal(await page.evaluate(() => wordsMet(CHAPTERS[12]) === CHAPTERS[12].words.length), true);
  assert.deepEqual(page.errors, []);
});

test('the Course page: choose a chapter, see its words, and keep the choice', async () => {
  const page = await open({ viewport: { width: 360, height: 700 } });
  await newGame(page);
  await page.evaluate(() => {
    state.tu = 9;
    book(1);
  });
  await page.click('[data-k="Course"]');
  await page.click('[data-o="2"]');
  assert.match(await page.textContent('#cp .wl'), /der Unterricht/);
  await page.click('[data-u="2"]');
  assert.match(await page.textContent('#cp'), /Monsters everywhere now use A2, chapter 2/);
  assert.ok(await page.evaluate(() => $('book').scrollWidth <= innerWidth), 'fits on a phone');
  assert.equal(await page.evaluate(() => unpackSave(JSON.parse(JSON.stringify(packSave(state)))).kp), 2);
  assert.equal(
    await page.evaluate(() => unpackSave({ ...packSave(state), kp: 99, xr: { L0: 50, no: 1 } }).kp),
    24
  );
  assert.deepEqual(page.errors, []);
});

test('exam practice: every text can be solved, and pays once', async () => {
  const page = await open();
  await newGame(page);
  const result = await page.evaluate(() => {
    say = () => {};
    explore();
    const gold = state.gold;
    for (let round = 0; round < 2; round++)
      for (const task of EXAM_TASKS) {
        examTask(task);
        for (const [, answers] of task.questions) {
          const right = [...$('mn').querySelectorAll('[data-v]')].find(b => b.dataset.v === answers[0]);
          right.click();
          $('gn').click();
        }
      }
    return [state.gold - gold, Object.keys(state.xr).length, EXAM_TASKS.length];
  });
  assert.deepEqual(result, [result[2] * 10, result[2], result[2]]);
  assert.ok(result[2] >= 16);
  assert.deepEqual(page.errors, []);
});
