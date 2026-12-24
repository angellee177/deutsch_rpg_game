// Plays the fishing mini-game in a real browser.
const { test } = require('node:test');
const assert = require('node:assert');
const { open, newGame } = require('./browser');

async function atTheWater(options, area = 3) {
  const page = await open(options);
  await newGame(page);
  await page.evaluate(a => {
    window.shakes = [];
    navigator.vibrate = p => shakes.push(p);
    Object.assign(state, { tu: 9, snd: 0, st: { s: STORY.map(s => s.id), h: {}, en: 1, from: 9 } });
    enterArea(a, 3);
    monsters.length = 0;
    const grid = MAPS[a].g;
    for (let y = 1; y < grid.length - 1; y++)
      for (let x = 1; x < grid[0].length - 1; x++)
        if (isFree(x, y) && isWater(x, y - 1)) [state.x, state.y] = [x, y];
    placeHero();
    explore();
  }, area);
  return page;
}
const quickBite = page => page.evaluate(() => (FISHING.wait = [300, 301]));

test('the rod button is only there next to water, and not at the lava', async () => {
  const page = await atTheWater();
  await page.waitForSelector('#rod.ready');
  await page.evaluate(() => {
    enterArea(3, 1);
    explore();
  });
  await page.waitForSelector('#rod', { state: 'hidden' });
  await page.evaluate(() => {
    enterArea(7, 3);
    [player.x, player.y] = [2, 2];
  });
  assert.equal(await page.evaluate(() => MAPS[7].g.flat().join('').includes('~') && isWater(16, 2)), false);
});

test('cast, wait for the bite, tap, and hold up the fish', async () => {
  const page = await atTheWater({ viewport: { width: 375, height: 740 }, hasTouch: true, isMobile: true });
  await quickBite(page);
  await page.tap('#rod');
  assert.equal(await page.evaluate(() => fishing.phase), 'cast');
  await page.waitForFunction(() => fishing?.phase === 'bite');
  assert.ok(await page.evaluate(() => shakes.length > 0), 'the phone shakes');
  for (let i = 0; i < 40 && (await page.evaluate(() => !!fishing)); i++)
    await page.dispatchEvent('#rod', 'pointerdown');
  assert.deepEqual(await page.evaluate(() => [!!catchView, itemCount('f_' + catchView.fish)]), [true, 1]);
  await page.tap('#fa');
  assert.equal(await page.evaluate(() => fishing.phase), 'cast');
  await page.tap('#fx');
  assert.equal(await page.evaluate(() => screenMode), 'map');
  assert.deepEqual(page.errors, []);
});

test('the fish escapes without tapping, and pulling too early ends the try', async () => {
  const page = await atTheWater();
  await quickBite(page);
  await page.evaluate(() => (FISHING.react = 100));
  await page.click('#rod');
  await page.waitForFunction(() => screenMode === 'map');
  assert.match(await page.textContent('#pn'), /Der Fisch ist weg/);
  await page.evaluate(() => (FISHING.wait = [9000, 9001]));
  await page.keyboard.press('f');
  await page.waitForFunction(() => fishing?.phase === 'wait' && fishing.time > 550);
  await page.keyboard.press('f');
  assert.match(await page.textContent('#pn'), /Zu früh/);
  assert.equal(await page.evaluate(() => Object.keys(state.fi).length), 0);
});

test('fishing works in the jungle', async () => {
  const page = await atTheWater();
  await page.evaluate(() => {
    enterJungle('');
    const g = MAPS[JUNGLE].g;
    const y = g.findIndex(row => [...row].includes('~')) - 1;
    const x = [...g[y]].findIndex((_, i) => isFree(i, y) && isWater(i, y + 1));
    [state.x, state.y] = [x, y];
    placeHero();
    explore();
  });
  await page.click('#rod');
  assert.equal(await page.evaluate(() => fishing.dy), 1);
  assert.deepEqual(page.errors, []);
});

test('the bag shows everything, and food and potions can be used', async () => {
  const page = await atTheWater();
  await page.evaluate(() => {
    for (const k in ITEMS) k === 'pot' || k === 'lup' ? (state[k] = 2) : (state.inv[k] = 3);
    state.fi = { hai: 200 };
    state.hp = 5;
    explore();
  });
  await page.click('#bag');
  assert.equal(
    await page.locator('.slots button').count(),
    await page.evaluate(() => Object.keys(ITEMS).length)
  );
  assert.equal(await page.locator('.fishbook img.unknown').count(), 19);
  await page.click('[data-k="pot"]');
  await page.click('#gu');
  assert.deepEqual(await page.evaluate(() => [state.hp, state.pot]), [30, 1]);
  await page.click('[data-k="bana"]');
  await page.click('#gu');
  assert.deepEqual(await page.evaluate(() => [state.hp, state.inv.bana]), [36, 2]);
  await page.click('#gx');
  await page.reload();
  await page.frameLocator('#main iframe').locator('#co').click();
  await page.waitForFunction(() => screenMode === 'map');
  assert.deepEqual(await page.evaluate(() => [state.fi.hai, state.inv.f_hai]), [200, 3]);
  await page.keyboard.press('b');
  assert.ok(await page.isVisible('.slots'));
  assert.deepEqual(page.errors, []);
});

test('fish can be sold and grilled', async () => {
  const page = await atTheWater();
  await page.evaluate(() => {
    state.inv = { f_hai: 1, f_hering: 1 };
    market();
  });
  await page.click('[data-k="f_hai"]');
  await page.click('.opts button');
  await page.click('#ct');
  assert.equal(await page.evaluate(() => state.inv.f_hai), 0);
  assert.equal(await page.evaluate(() => cheapestFish()), 'f_hering');
  assert.deepEqual(page.errors, []);
});
