// Plays the story in a real browser.
const { test } = require('node:test');
const assert = require('node:assert');
const { open, newGame } = require('./browser');

// Clicks through a scene. choice: which answer to give (0 or 1)
const watch = (page, choice = 0) =>
  page.evaluate(choice => {
    let clicks = 0;
    while (scene && clicks++ < 60) {
      const answers = [...document.querySelectorAll('[data-o]:enabled')];
      const next = document.querySelector('#nx');
      if (next) next.click();
      else if (document.querySelector('.paper'))
        answers.find(b => DIARY.some(p => p.q[1] === b.dataset.o)).click();
      else answers[choice].click();
    }
    return clicks;
  }, choice);
const win = (page, area) =>
  page.evaluate(a => {
    state.tu = 9;
    WORDS.forEach((_, i) => (state.w[i] = { s: 1, p: 0 }));
    enterArea(a, 3);
    battle = null;
    fight(null, 1);
    battle.hp = 0;
    nextTurn();
  }, area);

test('a new game opens with the first scene, then the tutorial', async () => {
  const page = await open();
  await page.frameLocator('#main iframe').locator('#nw').click();
  await page.click('#nw');
  assert.match(await page.textContent('#pn'), /Das stille Dorf/);
  await page.click('#en');
  assert.equal(await page.isVisible('.tr'), false, 'the English can be hidden');
  assert.ok((await watch(page)) > 5);
  assert.deepEqual(await page.evaluate(() => [screenMode, state.st.s.join(), state.tu]), ['map', 'in0', 0]);
  assert.deepEqual(page.errors, []);
});

test('the whole story plays from the first boss to the ending', async () => {
  const page = await open();
  await newGame(page);
  for (let area = 0; area < 9; area++) {
    await page.evaluate(a => {
      state.tu = 9;
      enterArea(a, 3);
      explore();
    }, area);
    if (area) assert.ok(await watch(page), `arrival ${area}`);
    if (area === 8) {
      await page.evaluate(() => {
        CHARACTERS.forEach((_, i) => (state.npc[i] = 1));
        state.k[8] = 4;
        useThing({ boss: 1 });
      });
      assert.ok(await watch(page));
      const [hp, max] = await page.evaluate(() => [battle.hp, battle.max]);
      assert.equal(hp, Math.round(max * 0.7), 'three helpers weaken the Wortkaiser');
    }
    await win(page, area);
    assert.ok(await watch(page), `after boss ${area}`);
  }
  const end = await page.evaluate(() => [STORY.every(s => seenScene(s.id)), helpersCount(), screenMode]);
  assert.deepEqual(end, [true, 3, 'map']);
  await page.click('#bBook');
  await page.click('#bSt');
  assert.equal(await page.locator('.scenes [data-s]').count(), 19);
  assert.equal(await page.locator('details.paper').count(), 9);
  await page.locator('.scenes [data-s="out0"]').click();
  assert.ok(await page.evaluate(() => scene));
  await page.click('#sk');
  assert.deepEqual(page.errors, []);
});

test('choices are saved, pay once, and refusing gives coins', async () => {
  const page = await open();
  await newGame(page);
  const before = await page.evaluate(() => state.gold);
  await win(page, 0);
  const gold = await page.evaluate(() => state.gold);
  assert.ok(gold > before);
  await watch(page, 1);
  assert.equal(await page.evaluate(() => state.gold), gold + 25 + 5);
  await page.evaluate(() => playScene('out0', () => explore()));
  await watch(page, 0);
  assert.deepEqual(await page.evaluate(() => [state.gold, state.st.h[0]]), [gold + 30, 0]);
  await page.reload();
  await page.frameLocator('#main iframe').locator('#co').click();
  await page.waitForFunction(() => screenMode === 'map');
  assert.deepEqual(await page.evaluate(() => [state.st.h[0], state.st.s.join()]), [0, 'in0,out0']);
});

test('a player who is further on is offered the story so far', async () => {
  const page = await open();
  await newGame(page);
  await page.evaluate(() => {
    Object.assign(state, { tu: 9, top: 4, a: 4 });
    state.b.fill(1, 0, 4);
    state.st = { s: [], h: {}, en: 1, from: 0 };
    save();
  });
  await page.reload();
  await page.frameLocator('#main iframe').locator('#co').click();
  await page.waitForSelector('#s1');
  assert.match(await page.textContent('#pn'), /9 short scenes/);
  await page.click('#s1');
  for (let i = 0; i < 9; i++) await watch(page);
  assert.deepEqual(await page.evaluate(() => [screenMode, state.st.s.length, helpersCount()]), ['map', 9, 2]);
  assert.deepEqual(page.errors, []);
});
