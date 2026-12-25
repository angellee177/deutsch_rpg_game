/* The strong attack: writing tasks at the player's level, without repeats. And levels that get harder */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { open, newGame } = require('./browser');

async function strong(options) {
  const page = await open(options);
  await newGame(page);
  await page.evaluate(() => {
    Object.assign(state, { tu: 9, old: 1, lv: 9, hp: 80, top: 5, snd: 0 });
    state.st = { s: STORY.map(s => s.id), h: {}, en: 1, from: 9 };
    for (let i = 0; i < 120; i++) state.w[i] = { s: 2, p: 0 };
    CHARACTERS.forEach((c, i) => c.a < 6 && !c.folk && (state.npc[i] = 1));
    enterArea(5, 3);
    explore();
    fight(Object.assign(monsters[0], { hp: 99999 }));
    battle.wait = 1e6;
  });
  return page;
}

test('every answer in the bank is accepted, and the task itself is not', async () => {
  const page = await open();
  const bad = await page.evaluate(() => {
    const bad = [];
    for (const [level, list] of Object.entries(WRITING_BANK))
      for (const t of list) {
        for (const a of t.answers) {
          const o = checkWritten(a, t.answers);
          if (!o.right || o.part) bad.push(`${level}: ${a}`);
        }
        const copied = checkWritten(t.task, t.answers);
        if (t.kind === 'fix' && copied.right && !copied.part) bad.push('no mistake in: ' + t.task);
      }
    return bad;
  });
  assert.deepEqual(bad, []);
  // Copying the sentence with the mistake is always wrong
  await newGame(page);
  const copied = await page.evaluate(() => {
    state.tu = 9;
    state.w[0] = { s: 2, p: 0 };
    fight({ s: 'slime', n: 'Test', hp: 99999, d: 0 });
    return Object.values(WRITING_BANK)
      .flat()
      .filter(t => t.kind === 'fix')
      .filter(t => {
        freshTask = () => t;
        askTask();
        $('ans').value = t.task;
        $('fm').requestSubmit();
        return panelBox.querySelector('.fb.y');
      })
      .map(t => t.task);
  });
  assert.deepEqual(copied, []);
  assert.deepEqual(page.errors, []);
});

test('answers: commas and full stops do not matter, small nouns are half right, wrong endings are wrong', async () => {
  const page = await open();
  const check = (a, list) => page.evaluate(([a, l]) => checkWritten(a, l), [a, list]);
  const want = ['Ich bleibe zu Hause, weil ich krank bin.'];
  assert.deepEqual(await check('ich bleibe zu Hause weil ich krank bin', want), {
    right: true,
    note: 'Do not forget the comma.'
  });
  assert.equal((await check('Ich bleibe zu hause, weil ich krank bin.', want)).part, 1);
  assert.equal((await check('Ich bleibe zu Hause, weil ich bin krank.', want)).right, false);
  assert.match((await check('meinen', ['meinem'])).note, /one letter/);
  assert.equal((await check('schoenem', ['schönem'])).right, true);
});

test('strong questions vary, do not repeat, and can all be answered', async () => {
  const page = await strong();
  const seen = await page.evaluate(() => {
    const kinds = {},
      tasks = [];
    state.snd = 1;
    say = () => {};
    for (let i = 0; i < 80; i++) {
      battle.hp = 99999;
      state.wl = 60; // stay at B1
      attack('strong');
      const label = panelBox.querySelector('p').textContent;
      kinds[label] = (kinds[label] || 0) + 1;
      const wordEl = panelBox.querySelector('.word');
      const word = wordEl ? wordEl.textContent : panelBox.querySelector('p.de')?.textContent || '';
      if (/^(A1|A2|B1|B2) /.test(label) && !label.includes('Listen') && word)
        tasks.push(label + word + battle.ok);
      $('ans').value = battle.ok;
      $('fm').requestSubmit();
      if (!panelBox.querySelector('.fb.y')) return 'not accepted: ' + label + word + ' / ' + battle.ok;
    }
    return [Object.keys(kinds).length, tasks.length, new Set(tasks).size];
  });
  assert.ok(Array.isArray(seen), seen);
  assert.ok(seen[0] >= 12, `${seen[0]} kinds of question`);
  assert.equal(seen[1], seen[2], 'no task twice');
  assert.deepEqual(page.errors, []);
});

test('when all tasks were used, the oldest come back first', async () => {
  const page = await open();
  const gaps = await page.evaluate(() => {
    const list = Array.from({ length: 30 }, (_, i) => 'task' + i),
      last = {},
      gaps = [];
    for (let i = 0; i < 300; i++) {
      const t = freshTask(list, x => x);
      if (t in last) gaps.push(i - last[t]);
      last[t] = i;
    }
    return Math.min(...gaps);
  });
  assert.ok(gaps >= 15, `came back after ${gaps} tasks`);
});

test('the level starts with the area, goes down after mistakes, and is saved', async () => {
  const page = await strong();
  const result = await page.evaluate(() => {
    const start = [writingLevel(), state.wl];
    for (let i = 0; i < 6; i++) {
      askTask();
      $('ans').value = 'xyz';
      $('fm').requestSubmit();
    }
    const low = writingLevel();
    for (let i = 0; i < 30; i++) moveWritingLevel(true);
    if (writingLevel() !== 3) return 'right answers do not lead to B2';
    const saved = unpackSave(JSON.parse(JSON.stringify(packSave(state))));
    return [...start, low, saved.wl === state.wl, unpackSave({ ...packSave(state), wl: 'x' }).wl];
  });
  assert.deepEqual(result, [2, 58, 1, true, null]);
  assert.deepEqual(page.errors, []);
});

test('every new level needs more XP than the last, and monsters keep up with strong players', async () => {
  const page = await strong();
  const [steps, weak, strongOnes] = await page.evaluate(() => {
    const need = [];
    for (state.lv = 1; state.lv <= 30; state.lv++) need.push(xpNeeded());
    const foe = lv => {
      state.lv = lv;
      fight({ s: 'slime', n: 'Test', hp: 100, d: 10, xp: 10 });
      return [battle.max, battle.d];
    };
    const base = HERO_LEVEL_FOR_AREA[5];
    return [need, foe(base), foe(base + 7)];
  });
  const growth = steps.slice(1).map((n, i) => n - steps[i]);
  assert.ok(
    growth.every((g, i) => g > 0 && (!i || g > growth[i - 1])),
    steps.join()
  );
  assert.deepEqual(weak, [100, 10]);
  assert.deepEqual(strongOnes, [140, 12]);
});

test('long tasks fit on a phone', async () => {
  const page = await strong({ viewport: { width: 360, height: 740 } });
  for (const kind of ['join', 'change', 'fix', 'ending', 'word']) {
    await page.evaluate(kind => {
      const list = Object.values(WRITING_BANK)
        .flat()
        .filter(t => t.kind === kind);
      freshTask = () => list.sort((a, b) => b.task.length - a.task.length)[0];
      askTask();
    }, kind);
    assert.ok(await page.evaluate(() => panelBox.scrollWidth <= panelBox.clientWidth), kind);
    if (kind === 'join') await page.screenshot({ path: '/tmp/w1.png' });
    if (kind === 'ending') await page.screenshot({ path: '/tmp/w2.png' });
  }
  assert.deepEqual(page.errors, []);
});
