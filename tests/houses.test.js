// Houses, equipment and skills in a real browser.
const { test } = require('node:test');
const assert = require('node:assert');
const { open, newGame } = require('./browser');

async function start(change = {}) {
  const page = await open();
  await newGame(page);
  await page.evaluate(change => {
    Object.assign(state, { tu: 9, snd: 0, old: 1, gold: 5000, lv: 10, ...change });
    state.st = { s: STORY.map(s => s.id), h: {}, en: 1, from: 9 };
    state.hp = maxHp();
    WORDS.forEach((_, i) => (state.w[i] = { s: 2, p: 0 }));
    enterArea(TOWN, 3);
    explore();
  }, change);
  return page;
}

test('every house makes clear tasks with exactly one right answer', async () => {
  const page = await start();
  const problems = await page.evaluate(() => {
    const list = [];
    for (const id in HOUSE_TASKS)
      for (let i = 0; i < 400; i++) {
        const q = HOUSE_TASKS[id](),
          say = m => list.push(`${id}: ${m} ${q.de}`);
        if (!q.de || !q.why || !q.label || /undefined|NaN/.test(JSON.stringify(q))) say('incomplete');
        if (q.typed) {
          if (!/^\d{2,3}$/.test(q.typed)) say('bad number');
          continue;
        }
        if (q.options.filter(o => o[1]).length != 1) say('not one right answer');
        if (new Set(q.options.map(o => o[0])).size != q.options.length) say('two answers are the same');
      }
    return [...new Set(list)].slice(0, 10);
  });
  assert.deepEqual(problems, []);
});

test('German numbers', async () => {
  const page = await start();
  const n = await page.evaluate(() => [1, 11, 16, 17, 21, 30, 77, 100, 101, 116, 231, 999].map(germanNumber));
  assert.deepEqual(n, [
    'eins',
    'elf',
    'sechzehn',
    'siebzehn',
    'einundzwanzig',
    'dreißig',
    'siebenundsiebzig',
    'einhundert',
    'einhunderteins',
    'einhundertsechzehn',
    'zweihunderteinunddreißig',
    'neunhundertneunundneunzig'
  ]);
  assert.deepEqual(await page.evaluate(() => [sayEuros(421), sayEuros(160), sayEuros(1300)]), [
    'vier Euro einundzwanzig',
    'ein Euro sechzig',
    'dreizehn Euro'
  ]);
});

test('walk into each house, do the tasks, and earn coins and a skill point', async () => {
  const page = await start();
  for (const id of await page.evaluate(() => Object.keys(HOUSE_TASKS))) {
    const before = await page.evaluate(id => {
      const place = MAPS.findIndex(m => m.sh?.some(h => h[0] === id)),
        door = MAPS[place].sh.find(h => h[0] === id);
      enterArea(place, 3);
      explore();
      useThing(thingAt(door[1] + 1, door[2] + 2));
      return [state.gold, skillPoints()];
    }, id);
    await page.click('#hj');
    for (let i = 0; i < 3; i++) {
      await page.evaluate(() => {
        const de = document.querySelector('#pn .de').textContent,
          input = document.querySelector('#ha');
        if (input) {
          for (let n = 21; n < 1000; n++) if (de.includes(` ${germanNumber(n)} Euro`)) input.value = n;
          return document.querySelector('#hf button').click();
        }
      });
      if (await page.locator('[data-n]').count()) {
        await page.locator('[data-n]').first().click();
        assert.equal(await page.locator('.opts .r').count(), 1);
      }
      await page.click('#ct');
    }
    assert.match(await page.textContent('#pn'), /of 3 right/, id);
    const after = await page.evaluate(() => state.gold);
    assert.ok(after >= before[0]);
    await page.click('#by');
  }
  assert.ok(await page.evaluate(() => state.hs.bank), 'three right amounts in the bank');
  await page.evaluate(() => {
    houseDone('post', 3);
    houseDone('post', 3);
  });
  assert.equal(await page.evaluate(() => skillPoints() - (state.lv - 1) - Object.keys(state.hs).length), 0);
  assert.deepEqual(page.errors, []);
});

test('buy equipment with correct German, wear it, and keep it after reloading', async () => {
  const page = await start({ gold: 1000 });
  await page.evaluate(() => {
    enterShop('schmied');
    smithy();
  });
  assert.ok(await page.isDisabled('[data-g="licht"]'), 'the best sword needs 6 bosses');
  await page.click('[data-g="bogen"]');
  await page.click('.opts [data-v="den Bogen"]');
  await page.click('#ct');
  assert.deepEqual(await page.evaluate(() => [state.gold, state.eq.w]), [1000 - 68, 'bogen']);
  await page.click('[data-g="ring"]');
  await page.click('.opts [data-v="der Ring"]');
  await page.click('#ct');
  assert.equal(await page.evaluate(() => state.gold), 932 - 90);
  await page.click('#by');
  await page.click('#bag');
  await page.click('[data-tab="1"]');
  assert.equal(await page.locator('[data-g][aria-pressed="true"]').count(), 3);
  await page.click('[data-g="holz"]');
  assert.equal(await page.evaluate(() => state.eq.w), 'holz');
  await page.click('[data-g="bogen"]');
  await page.click('#gx');
  await page.reload();
  await page.frameLocator('#main iframe').locator('#co').click();
  await page.waitForFunction(() => screenMode === 'map');
  assert.deepEqual(await page.evaluate(() => [state.eq, state.og]), [
    { w: 'bogen', r: 'hemd', t: 'ring' },
    ['bogen', 'ring']
  ]);
  const cheat = await page.evaluate(() => {
    const s = unpackSave({
      v: 2,
      w: {},
      eq: { w: 'licht', r: 'ring', t: 'nope' },
      og: ['x'],
      sk: { k1: 99, zz: 3 },
      hs: { q: 1 }
    });
    return [s.eq, s.og, s.sk, s.hs];
  });
  assert.deepEqual(cheat, [{ w: 'holz', r: 'hemd', t: '' }, [], { k1: 3 }, {}]);
  assert.deepEqual(page.errors, []);
});

test('skills cost points, open step by step, and can be taken back', async () => {
  const page = await start({ lv: 7 });
  await page.click('#bag');
  await page.click('[data-tab="2"]');
  assert.match(await page.textContent('#mn'), /6 points to spend/);
  assert.ok(await page.isDisabled('[data-k="s2"]'));
  for (const id of ['s1', 's1', 's2', 's2', 's2', 's3']) await page.click(`[data-k="${id}"]`);
  assert.deepEqual(
    await page.evaluate(() => [skillPoints(), bonus('hp'), bonus('time'), bonus('counter')]),
    [0, 16, 6, 1]
  );
  assert.ok(await page.isDisabled('[data-k="k1"]'));
  await page.click('#sr');
  assert.equal(await page.evaluate(() => skillPoints()), 6);
  assert.deepEqual(page.errors, []);
});

test('equipment and skills change the battle', async () => {
  const page = await start();
  const r = await page.evaluate(() => {
    const out = {},
      foe = () => {
        state.hp = maxHp();
        fight({ s: 'slime', n: 'Test', hp: 9999, d: 100 });
      },
      wear = eq => (state.eq = { w: 'holz', r: 'hemd', t: '', ...eq }),
      answer = right => {
        [...document.querySelectorAll('.opts button')].find(b => (b.dataset.v == battle.ok) == right).click();
        document.querySelector('#ct')?.click();
      };
    foe();
    wear({ w: 'axt' });
    out.axe = Object.keys(ATTACKS).map(k => attackDamage(k));
    wear({ w: 'drachen' });
    out.dragon = attackDamage('quick');
    wear({ r: 'kette' });
    let hp = state.hp;
    attack('quick');
    askWord();
    answer(false);
    out.mail = hp - state.hp;
    wear({ t: 'feder' });
    out.charge = chargeNeeded();
    wear({ r: 'schild' });
    foe();
    battle.d = 20;
    battle.wait = 0;
    askBlock();
    hp = state.hp;
    answer(false);
    out.shield = hp - state.hp;
    wear();
    state.sk = { s3: 1, w3: 1 };
    foe();
    battle.wait = 0;
    askBlock();
    answer(true);
    out.counter = 9999 - battle.hp;
    hp = state.hp;
    askWord();
    answer(false);
    out.mercy = hp - state.hp;
    askWord();
    answer(false);
    out.second = hp - state.hp;
    // A counter can win the battle
    battle.hp = 1;
    battle.wait = 0;
    askBlock();
    answer(true);
    out.won = battle === null;
    return out;
  });
  assert.deepEqual(r, {
    axe: [28, 73, 84, 140],
    dragon: 35,
    mail: 48,
    charge: 2,
    shield: 23,
    counter: 28,
    mercy: 0,
    second: 60,
    won: true
  });
  assert.deepEqual(page.errors, []);
});

test('the four people at the police look different', async () => {
  const page = await start();
  const same = await page.evaluate(() => {
    let n = 0;
    for (let i = 0; i < 100; i++) {
      const src = HOUSE_TASKS.polizei().options.map(o => o[0].match(/src="([^"]+)"/)[1]);
      if (new Set(src).size !== 4) n++;
    }
    return n;
  });
  assert.equal(same, 0);
});

test('the library shows English under the question and every answer', async () => {
  const page = await start();
  const complete = await page.evaluate(
    () =>
      READINGS.length === READINGS_ENGLISH.length &&
      READINGS_ENGLISH.every(e => e.length === 4 && e.every(Boolean))
  );
  assert.ok(complete);
  await page.evaluate(() => {
    enterShop('biblio');
    houseRound('biblio', 0, 0, []);
  });
  assert.equal(await page.locator('.ask small').count(), 1);
  assert.equal(await page.locator('.opts button small').count(), 3);
});
