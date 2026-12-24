// Plays the game in a real browser. Run "npx playwright install chromium" once before the first test.
const { test } = require('node:test');
const assert = require('node:assert');
const { open, newGame } = require('./browser');

const clickRightAnswer = page =>
  page.evaluate(() => {
    let tries = 0;
    while (!document.querySelector('.opts:not(.flow) button') && tries++ < 99) askQuestion();
    [...document.querySelectorAll('.opts button')].find(b => b.dataset.v == battle.ok).click();
    document.querySelector('#ct').click();
  });

test('a new player can finish the tutorial', async () => {
  const page = await open();
  await newGame(page);
  assert.equal(await page.evaluate(() => state.tu), 0);
  await page.keyboard.down('ArrowRight');
  await page.waitForFunction(() => state.tu === 1);
  await page.keyboard.up('ArrowRight');

  await page.evaluate(() => talkTo(0));
  await page.click('[data-i="0"]');
  while (await page.$('#nx')) await page.click('#nx');
  assert.equal(await page.evaluate(() => state.tu), 2);

  await page.evaluate(() => {
    useThing({ m: monsters[0] });
    battle.hp = 1;
  });
  await clickRightAnswer(page);
  assert.equal(await page.evaluate(() => state.tu), 3);

  await page.click('#bBook');
  await page.click('#bClose');
  assert.equal(await page.evaluate(() => state.tu), 4);
  assert.ok(await page.isVisible('#bMap'), 'the world map opens after the tutorial');
  assert.deepEqual(page.errors, []);
});

test('progress is still there after a reload', async () => {
  const page = await open();
  await newGame(page);
  await page.evaluate(() => {
    state.gold = 77;
    state.w[20] = { s: 3, p: 0, n: 5, v: 1 };
    save();
  });
  await page.reload();
  await page.frameLocator('#main iframe').locator('#co').click();
  await page.waitForFunction(() => screenMode === 'map');
  assert.deepEqual(await page.evaluate(() => [state.gold, state.w[20].s, WORDS[20].de]), [77, 3, 'Hund']);
  assert.deepEqual(page.errors, []);
});

test('a save from the first version still works', async () => {
  const page = await open();
  await page.evaluate(() => {
    const old = {
      v: 1,
      a: 4,
      x: 5,
      y: 7,
      hp: 50,
      lv: 9,
      w: { 20: { s: 4, p: 1 } },
      npc: { 0: 1 },
      k: [4, 4, 4, 4],
      b: [1, 1, 1, 1]
    };
    localStorage.clear();
    localStorage.setItem('wortheld1', JSON.stringify(old));
  });
  await page.reload();
  await page.frameLocator('#main iframe').locator('#co').click();
  await page.click('#s2'); // Later: the story so far
  await page.waitForFunction(() => screenMode === 'map');
  assert.deepEqual(await page.evaluate(() => [state.lv, state.w[20].s, areaOpen(4), unlocked('wien')]), [
    9,
    4,
    true,
    true
  ]);
  assert.deepEqual(page.errors, []);
});

test('every goal, person and door can be reached', async () => {
  const page = await open();
  await newGame(page);
  const blocked = await page.evaluate(() => {
    const list = [];
    const areas = [...Array(9).keys(), TOWN, ...CITIES.map((_, i) => FIRST_CITY + i), OFFICE];
    for (const area of areas) {
      enterArea(area, 3);
      monsters.length = 0;
      for (const person of CHARACTERS.filter(c => c.a === area))
        if (!findPath(person.x, person.y).length) list.push(`${AREAS[area].n}: ${person.n}`);
      for (const shop of MAPS[area].sh || [])
        if (!findPath(shop[1] + 1, shop[2] + 2).length) list.push(`${AREAS[area].n}: ${shop[0]}`);
    }
    return list;
  });
  assert.deepEqual(blocked, []);
});

test('all nine bosses can be beaten in order', async () => {
  const page = await open();
  await newGame(page);
  await page.evaluate(() => {
    state.tu = 9;
    for (let i = 0; i < WORDS.length; i++) state.w[i] = { s: 1, p: 0 };
  });
  for (let area = 0; area < 9; area++) {
    await page.evaluate(a => {
      enterArea(a, 3);
      explore();
      fight(null, 1);
      battle.hp = 1;
      screenMode = 'fight';
      askQuestion();
    }, area);
    await clickRightAnswer(page);
    assert.equal(await page.evaluate(a => state.b[a], area), 1, `boss ${area + 1}`);
  }
  assert.deepEqual(page.errors, []);
});

test('the world map page opens and travels', async () => {
  const page = await open();
  await newGame(page);
  await page.evaluate(() => {
    state.old = 1;
    explore();
  });
  await page.click('#bMap');
  const map = page.frameLocator('#world iframe');
  await map.locator('[data-id=dschungel]').click();
  await map.locator('#go').click();
  await page.waitForFunction(() => state.a === JUNGLE);
  assert.deepEqual(page.errors, []);
});

test('nothing is wider than a phone screen', async () => {
  const page = await open({ viewport: { width: 375, height: 740 }, hasTouch: true, isMobile: true });
  await newGame(page);
  assert.ok((await page.evaluate(() => document.documentElement.scrollWidth)) <= 375);
  assert.ok(
    (await page.evaluate(() => document.querySelector('#stage').clientHeight)) > 400,
    'the map fills most of the screen'
  );
});

test('bosses, chests, monsters and exits can be reached in every area', async () => {
  const page = await open();
  await newGame(page);
  const blocked = await page.evaluate(() => {
    const list = [];
    for (let area = 0; area < 9; area++) {
      state.b[area] = 0;
      enterArea(area, 2);
      const spots = [[bossX(area), 7], ...MAPS[area].c, ...MAPS[area].m];
      for (const [x, y] of spots) if (!findPath(x, y).length) list.push(`${AREAS[area].n} ${x},${y}`);
      state.b[area] = 1;
      if (area < 8 && !findPath(mapW(area) - 1, 7).length) list.push(`${AREAS[area].n} exit`);
    }
    return list;
  });
  assert.deepEqual(blocked, []);
});

test('the big city: meet everyone, and walk on to the mountains', async () => {
  const page = await open();
  await newGame(page);
  const result = await page.evaluate(() => {
    Object.assign(state, { tu: 9, snd: 0, old: 1, st: { s: STORY.map(s => s.id), h: {}, en: 1, from: 9 } });
    const met = [];
    enterArea(FIRST_CITY, 3);
    for (const person of CHARACTERS.filter(c => c.a === FIRST_CITY)) {
      chatWith(person);
      const right = person.folk.find(q => document.querySelector('.de').textContent === q[0])[2][0];
      [...document.querySelectorAll('.opts button')].find(b => b.textContent === right).click();
      document.querySelector('#ct').click();
      met.push(document.querySelector('#pn').textContent);
    }
    state.b[4] = 1;
    enterArea(4, mapW(4) - 2);
    explore();
    stepHero('right');
    player.t = 1;
    stepHero('right');
    return [met[2].includes('stamp'), met[7].includes('Everyone in Hamburg'), state.a, lessonsTotal(4)];
  });
  assert.deepEqual(result, [true, true, 5, 4]);
  await page.evaluate(() => save());
  await page.reload();
  await page.frameLocator('#main iframe').locator('#co').click();
  await page.waitForFunction(() => screenMode === 'map');
  assert.equal(await page.evaluate(() => state.ct.hamburg.length), 8);
  assert.deepEqual(page.errors, []);
});
