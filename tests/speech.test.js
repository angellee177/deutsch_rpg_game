// Checks the Listen buttons with a pretend speech engine that behaves like different phones.
const { test } = require('node:test');
const assert = require('node:assert');
const { open, newGame } = require('./browser');

/* kind: 'good', 'drops' (loses a sentence that starts right after a stop, like iPhones),
   'badvoice' (only the standard voice works), 'dead' (never starts) or 'none' */
async function withSpeech(kind, recordings = true) {
  const page = await open();
  await page.addInitScript(kind => {
    window.fakeSpeech = [];
    let stopped = -1e9;
    const engine = {
      speaking: false,
      pending: false,
      getVoices: () => [{ lang: 'de-DE', name: 'Test' }],
      addEventListener() {},
      resume() {},
      cancel() {
        if (this.speaking) stopped = performance.now();
        this.speaking = false;
      },
      speak(u) {
        if (kind === 'dead' || (kind === 'badvoice' && u.voice)) return;
        if (kind === 'drops' && performance.now() - stopped < 40) return;
        this.speaking = true;
        fakeSpeech.push(u.text);
        setTimeout(() => u.onstart?.(), 5);
      }
    };
    window.SpeechSynthesisUtterance = function (text) {
      this.text = text;
    };
    Object.defineProperty(window, 'speechSynthesis', { value: kind === 'none' ? undefined : engine });
  }, kind);
  await page.reload();
  await newGame(page);
  await page.evaluate(() => {
    const trainer = CHARACTERS.findIndex(c => c.n === 'Trainerin Klara' && c.a === 0);
    grammar(trainer, 0);
  });
  await page.waitForTimeout(50);
  await page.evaluate(recordings => {
    stopSpeaking();
    fakeSpeech.length = 0;
    if (!recordings) RECORDINGS.clear();
  }, recordings);
  return page;
}
const heard = page => page.evaluate(() => fakeSpeech);
const press = page => page.click('[data-s="1"]');

for (const kind of ['good', 'drops', 'badvoice'])
  test(`Listen speaks on a phone of the type "${kind}"`, async () => {
    const page = await withSpeech(kind, false);
    await press(page);
    await page.waitForFunction(() => fakeSpeech.length > 0, null, { timeout: 4000 });
    assert.deepEqual(await heard(page), ['Er trinkt Wasser.']);
    await page.waitForSelector('button.playing');
    assert.deepEqual(page.errors, []);
  });

test('Listen also works when the sound is off, but nothing plays by itself', async () => {
  const page = await withSpeech('good', false);
  await page.evaluate(() => {
    state.snd = 0;
    say('Hallo');
  });
  await press(page);
  await page.waitForFunction(() => fakeSpeech.length > 0);
  assert.deepEqual(await heard(page), ['Er trinkt Wasser.']);
});

test('the game explains when no voice is available', async () => {
  for (const [kind, text] of [
    ['none', /cannot read German aloud/],
    ['dead', /did not start/]
  ]) {
    const page = await withSpeech(kind, false);
    await press(page);
    await page.waitForSelector('#toast:not([hidden])', { timeout: 6000 });
    assert.match(await page.textContent('#toast'), text);
  }
});

test('endings such as -st do not break across two lines', async () => {
  const page = await withSpeech('good');
  assert.ok(
    await page.evaluate(() => document.querySelector('#pn').textContent.includes('du takes -\u2060st'))
  );
});

/* The test browser cannot play MP3, so the two ways of playing are replaced */
test('recorded sentences play the right part of the file, others use the device voice', async () => {
  const page = await withSpeech('good');
  const errorFree = () => assert.deepEqual(page.errors, []);
  const sizes = await page.evaluate(async () => {
    window.played = [];
    playWithContext = async bytes => () => {
      played.push([...new Uint8Array(bytes.slice(0, 2)), bytes.byteLength]);
      return { stop: () => played.push('stop') };
    };
    playScene('in0', () => explore());
    const { size } = RECORDINGS.get(recordingId(STORY[0].steps.find(Array.isArray)[1]));
    return size;
  });
  await page.waitForFunction(() => played.length === 1);
  const [first, second, size] = await page.evaluate(() => played[0]);
  assert.ok(first === 255 && second >= 224, 'a recording starts with an MP3 frame');
  assert.equal(size, sizes);
  await page.click('#sp');
  await page.waitForFunction(() => played.length === 3); // stop, then play again
  await page.waitForSelector('button.playing');
  assert.match(await page.evaluate(() => voiceNote), /^thorsten, recorded/);
  assert.deepEqual(await heard(page), []);
  await page.evaluate(() => say('Diesen Satz gibt es nicht.'));
  await page.waitForFunction(() => fakeSpeech.length === 1);
  errorFree();
});

test('if one way of playing fails, the next one is tried', async () => {
  const page = await withSpeech('good');
  await page.evaluate(() => {
    window.used = [];
    playWithContext = async () => {
      throw new DOMException('no', 'EncodingError');
    };
    playWithElement = async () => () => (used.push('element'), { stop() {} });
  });
  await press(page);
  await page.waitForFunction(() => used.length === 1);
  await page.evaluate(() => {
    playWithElement = async () => {
      throw new DOMException('no', 'NotSupportedError');
    };
  });
  await press(page);
  await page.waitForFunction(() => fakeSpeech.length === 1);
  assert.match(
    await page.evaluate(() => voiceNote),
    /device voice for thorsten, because: EncodingError, NotSupportedError/
  );
  assert.deepEqual(page.errors, []);
});

test('only the newest sentence plays, also when a file loads slowly', async () => {
  const page = await withSpeech('good');
  await page.evaluate(() => {
    window.played = [];
    playWithContext = async bytes => {
      await sleepFor(50);
      return () => (played.push(bytes.byteLength), { stop() {} });
    };
    window.sleepFor = ms => new Promise(r => setTimeout(r, ms));
    say(WORDS[0].full);
    say(WORDS[1].full);
  });
  await page.waitForTimeout(800);
  assert.deepEqual(await page.evaluate(() => played), [
    await page.evaluate(() => RECORDINGS.get(voiceId(WORDS[1].full)).size)
  ]);
});

test('a new sentence is spoken live in the voice of the character', async () => {
  const page = await withSpeech('good');
  await page.evaluate(() => {
    window.played = [];
    playWithContext = async bytes => () => {
      played.push([bytes.byteLength, new DataView(bytes).getUint32(24, true)]);
      return { stop() {} };
    };
    say('Morgen fahre ich mit meinem Bruder nach Bremen.', 'boy');
  });
  await page.waitForFunction(() => played.length === 1, null, { timeout: 60000 });
  const [[bytes, rate]] = await page.evaluate(() => played);
  assert.equal(rate, Math.round(16000 * 1.12));
  const seconds = (bytes - 44) / 2 / rate;
  assert.ok(seconds > 1.5 && seconds < 7, `${seconds} seconds`);
  assert.match(await page.evaluate(() => voiceNote), /^boy, live/);
  assert.deepEqual(await heard(page), []);
  assert.deepEqual(page.errors, []);
});

test('if the live voice cannot load, the device speaks', async () => {
  const page = await withSpeech('good');
  await page.route('**/voices/**', route => route.abort());
  await page.evaluate(() => say('Diesen Satz gibt es nicht.', 'woman'));
  await page.waitForFunction(() => fakeSpeech.length === 1);
  assert.match(await page.evaluate(() => voiceNote), /device voice for woman, because/);
  assert.deepEqual(page.errors, []);
});
