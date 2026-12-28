// Checks the battle rules in a real browser.
const { test } = require('node:test');
const assert = require('node:assert');
const { open, newGame } = require('./browser');

// Starts a fight against a sprite ("slime") or the boss of an area (0 to 8), with every word and lesson known.
async function fightWith(foe, change = {}) {
  const page = await open();
  await newGame(page);
  await page.evaluate(
    ([foe, change]) => {
      GROWTH.most = 0; // exact numbers here; writing.test.js checks that monsters grow
      Object.assign(state, { tu: 9, lv: 10, snd: 0, ...change });
      state.hp = maxHp();
      WORDS.forEach((_, i) => (state.w[i] = { s: 2, p: 0 }));
      CHARACTERS.forEach((_, i) => (state.npc[i] = 1));
      if (typeof foe === 'number') {
        enterArea(foe, 3);
        fight(null, 1);
        document.querySelector('[data-i]').click();
      } else {
        enterArea(0, 3);
        fight({ s: foe, n: 'Test', hp: 9999, d: 10 });
      }
      // Answers the question on the screen and continues
      window.answer = right => {
        const all = [...document.querySelectorAll('.opts button')];
        if (all.length) all.find(b => (b.dataset.v == battle.ok) == right && !b.disabled).click();
        else if (document.querySelector('#fm')) {
          document.querySelector('#ans').value = right ? battle.ok : 'xyz';
          document.querySelector('#fm button').click();
        } else {
          const words = battle.ok.slice(0, -1).split(' ');
          for (const w of right ? words : words.reverse())
            [...document.querySelectorAll('#bk button')].find(b => b.textContent == w).click();
          document.querySelector('#ck').click();
        }
        document.querySelector('#ct').click();
      };
    },
    [foe, change]
  );
  return page;
}
const enabled = page =>
  page.evaluate(() => [...document.querySelectorAll('.act:enabled')].map(b => b.dataset.a));

test('strong hits do double damage, specials triple, and specials need a charge', async () => {
  const page = await fightWith('slime');
  assert.deepEqual(await enabled(page), ['quick', 'strong']);
  const damage = await page.evaluate(() => Object.keys(ATTACKS).map(k => attackDamage(k)));
  assert.deepEqual(damage, [28, 56, 84, 140]);
  await page.evaluate(() => {
    for (let i = 0; i < 2; i++) {
      attack('quick');
      answer(true);
    }
    answer(true); // block
  });
  assert.deepEqual(await enabled(page), ['quick', 'strong', 'special', 'blitz']);
  await page.evaluate(() => {
    attack('special');
    answer(true);
  });
  assert.equal(await page.evaluate(() => battle.charge), 0);
  assert.deepEqual(page.errors, []);
});

test('the monster strikes every 3 turns, and a right answer blocks it', async () => {
  const page = await fightWith('slime');
  const [blocked, hurt] = await page.evaluate(() => {
    battle.wait = 3;
    const strike = right => {
      for (let i = 0; i < 3; i++) {
        attack('quick');
        answer(true);
      }
      const before = state.hp;
      if (!battle.blocking) throw Error('no strike');
      answer(right);
      return before - state.hp;
    };
    return [strike(true), strike(false)];
  });
  assert.equal(blocked, 0);
  assert.equal(hurt, 15);
});

test('time runs out, waits while the menu is open, and can be turned off', async () => {
  const page = await fightWith('slime');
  await page.evaluate(() => {
    battle.wait = 0;
    TIME_LIMITS[0][1] = 0.12;
    askBlock();
    showMenu(1);
  });
  await page.waitForTimeout(1600);
  assert.equal(await page.evaluate(() => battle.done), 0, 'the clock waits');
  await page.evaluate(() => showMenu(0));
  await page.waitForFunction(() => battle.done === 1);
  assert.match(await page.textContent('#fb'), /Time is up/);
  await page.evaluate(() => {
    state.tm = 2;
    askBlock();
  });
  assert.equal(await page.$('.timer'), null);
});

test('typed answers: article, capital letter and umlauts', async () => {
  const page = await fightWith('slime');
  const check = (...a) => page.evaluate(a => checkTyped(...a), a);
  assert.deepEqual(await check('die Tür', 'Tür', 'die'), { right: true, note: '' });
  assert.equal((await check('die Tuer', 'Tür', 'die')).right, true);
  assert.equal((await check('Tür', 'Tür', 'die')).part, 1);
  assert.equal((await check('der Tür', 'Tür', 'die')).part, 1);
  assert.equal((await check('die tür', 'Tür', 'die')).part, 1);
  assert.equal((await check('die Tor', 'Tür', 'die')).right, false);
});

test('monster rules', async () => {
  let page = await fightWith('ghost');
  assert.deepEqual(await page.evaluate(() => ['quick', 'strong'].map(k => attackDamage(k))), [14, 56]);
  page = await fightWith('crab');
  assert.deepEqual(
    await page.evaluate(() => {
      const before = attackDamage('strong');
      battle.wait = 0;
      askBlock();
      answer(true);
      return [before, attackDamage('strong'), attackDamage('special')];
    }),
    [28, 56, 84]
  );
  page = await fightWith('shroom');
  assert.equal(
    await page.evaluate(() => {
      const before = state.hp;
      attack('quick');
      answer(false);
      return before - state.hp;
    }),
    8,
    '6 for the mistake and 2 for the poison'
  );
  page = await fightWith('bat');
  assert.equal(await page.evaluate(() => battle.every), 2);
});

test('boss rules', async () => {
  const boss = async (area, play) => (await fightWith(area)).evaluate(play);
  assert.deepEqual(
    await boss(0, () => {
      battle.hp = battle.max / 2 + 1;
      attack('quick');
      answer(true);
      return [battle.changed, battle.every];
    }),
    [1, 2],
    'König Schleim splits'
  );
  assert.ok(
    await boss(1, () => {
      for (let i = 0; i < 200; i++) {
        askWord();
        if (/What does/.test(document.querySelector('#pn p').textContent))
          return document.querySelector('.word').textContent.includes('_');
      }
    }),
    'the owl hides letters'
  );
  assert.ok(
    await boss(2, () => {
      battle.hp = 100;
      attack('quick');
      answer(false);
      return battle.hp > 100;
    }),
    'the Wortfresser heals'
  );
  assert.deepEqual(
    await boss(3, () => {
      attack('quick');
      answer(true);
      return [...document.querySelectorAll('.act:enabled')].map(b => b.dataset.a);
    }),
    ['strong'],
    'the Krake holds the last attack'
  );
  assert.ok(
    await boss(4, () => {
      attack('quick');
      return !!document.querySelector('.timer');
    }),
    'the clock giant has time limits'
  );
  assert.deepEqual(
    await boss(5, () => {
      attack('quick');
      answer(false);
      return [battle.frozen, ...[...document.querySelectorAll('.act:enabled')].map(b => b.dataset.a)];
    }),
    [2, 'quick'],
    'the Yeti freezes'
  );
  assert.ok(
    await boss(6, () => {
      for (let i = 0; i < 30; i++) {
        askQuestion();
        if (battle.w) return false;
      }
      return true;
    }),
    'the cursed book asks grammar'
  );
  assert.deepEqual(
    await boss(7, () => {
      const list = [armoured()];
      battle.wait = 0;
      askBlock();
      answer(true);
      for (let i = 0; i < 3; i++) {
        list.push(armoured());
        attack('quick');
        answer(true);
      }
      return list;
    }),
    [true, false, false, true],
    'the golem armour closes again after 2 turns'
  );
  assert.equal(
    await boss(8, () => {
      const hp = battle.hp;
      battle.last = 'strong';
      do askWordTyped();
      while (!battle.w.art || /plural/.test(document.querySelector('#pn').textContent));
      battle.ok = battle.w.de;
      answer(true);
      return hp - battle.hp;
    }),
    0,
    'the Wortkaiser needs the article'
  );
});

test('every boss can be beaten by a player who gets most answers right', async () => {
  for (let area = 0; area < 9; area++) {
    const page = await fightWith(area);
    const won = await page.evaluate(
      ([a]) => {
        state.lv = HERO_LEVEL_FOR_AREA[a] + 1;
        let wins = 0;
        for (let round = 0; round < 10; round++) {
          state.hp = maxHp();
          state.b[a] = 0;
          state.lv = HERO_LEVEL_FOR_AREA[a] + 1;
          fight(null, 1);
          document.querySelector('[data-i]').click();
          for (let i = 0; i < 300 && battle; i++) {
            if (!battle.blocking) {
              if (state.pot && state.hp < maxHp() * 0.3) potion();
              const ready = [...document.querySelectorAll('.act:enabled')].filter(
                b => b.dataset.a !== 'blitz'
              );
              attack(ready[ready.length - 1].dataset.a);
            }
            answer(i % 6 != 5);
          }
          wins += state.b[a];
        }
        return wins;
      },
      [area]
    );
    assert.ok(won >= 5, `boss ${area + 1}: ${won} of 10`);
    assert.deepEqual(page.errors, []);
  }
});
