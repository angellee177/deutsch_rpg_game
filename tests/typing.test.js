// Checks the umlaut buttons next to typed answers.
const { test } = require('node:test');
const assert = require('node:assert');
const { open, newGame } = require('./browser');

async function typing() {
  const page = await open();
  await newGame(page);
  await page.evaluate(() => {
    Object.assign(state, { tu: 9, snd: 0 });
    WORDS.forEach((_, i) => (state.w[i] = { s: 2, p: 0, n: 0 }));
    fight({ s: 'slime', n: 'Test', hp: 999, d: 1 });
    battle.last = 'strong';
    askWordTyped();
  });
  return page;
}
const keys = page => page.locator('.umlauts [data-c]').allTextContents();
const small = ['ä', 'ö', 'ü', 'ß'];
const big = ['Ä', 'Ö', 'Ü', 'ẞ'];
// Playwright cannot switch Caps Lock on, so this sends the key event a real keyboard would send
const capsLock = (page, on) =>
  page.evaluate(
    on =>
      document
        .querySelector('.umlauts')
        .parentNode.querySelector('input')
        .dispatchEvent(
          new KeyboardEvent('keydown', { key: 'CapsLock', bubbles: true, modifierCapsLock: on })
        ),
    on
  );

test('umlaut buttons follow Caps Lock and Shift on a keyboard', async () => {
  const page = await typing();
  assert.deepEqual(await keys(page), small);
  await capsLock(page, true);
  assert.deepEqual(await keys(page), big);
  await page.evaluate(() => document.querySelector('[data-c="ü"]').click());
  assert.equal(await page.inputValue('#ans'), 'Ü');
  await capsLock(page, false);
  assert.deepEqual(await keys(page), small);
  await page.keyboard.down('Shift');
  assert.deepEqual(await keys(page), big);
  await page.keyboard.up('Shift');
  assert.deepEqual(await keys(page), small);
  assert.deepEqual(page.errors, []);
});

test('on a phone the buttons read Caps Lock from the text', async () => {
  const page = await typing();
  const type = text =>
    page.evaluate(text => {
      const input = document.querySelector('#ans');
      input.value = text;
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }, text);
  await type('T');
  assert.deepEqual(await keys(page), small, 'one capital is just a noun');
  await type('MÄ');
  assert.deepEqual(await keys(page), big);
  await type('DIE ');
  assert.deepEqual(await keys(page), big, 'also after a space');
  await type('DIE Tü');
  assert.deepEqual(await keys(page), small);
  await type('die ');
  await page.click('[data-shift]');
  assert.deepEqual(await keys(page), big);
  await page.click('[data-c="ü"]');
  assert.equal(await page.inputValue('#ans'), 'die Ü');
  assert.deepEqual(await keys(page), small, 'the arrow is for one letter');
});

test('the letter goes where the cursor is, and capitals are accepted', async () => {
  const page = await typing();
  await page.fill('#ans', 'die Tr');
  await page.evaluate(() => document.querySelector('#ans').setSelectionRange(5, 5));
  await page.click('[data-c="ü"]');
  assert.equal(await page.inputValue('#ans'), 'die Tür');
  assert.equal(await page.evaluate(() => checkTyped('DIE TÜR', 'Tür', 'die').right), true);
  assert.equal(await page.evaluate(() => checkTyped('GROẞ', 'groß', '').right), true);
});

test('the daily review has the same buttons', async () => {
  const page = await typing();
  await page.evaluate(() => {
    explore();
    session([WORDS[9]], 0);
  });
  await capsLock(page, true);
  assert.deepEqual(await keys(page), big);
  await page.evaluate(() => document.querySelector('[data-c="ä"]').click());
  assert.equal(await page.inputValue('#dans'), 'Ä');
  assert.deepEqual(page.errors, []);
});
