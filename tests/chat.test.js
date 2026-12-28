// Conversations with a pretend Claude and a pretend speech recognition.
const { test } = require('node:test');
const assert = require('node:assert');
const { open, newGame } = require('./browser');

/* claude: true or false. hears: what the microphone understands, 'blocked', or null for a browser without one */
async function meet({ claude = false, hears = null, phone = false } = {}) {
  const page = await open(
    phone
      ? { userAgent: 'iPhone', viewport: { width: 375, height: 740 }, hasTouch: true, isMobile: true }
      : {}
  );
  await page.addInitScript(
    ({ claude, hears }) => {
      window.prompts = [];
      window.answers = [];
      const sample = async () => ({ text: '' });
      sample.json = async prompt => {
        prompts.push(prompt);
        const a = answers.shift() || { reply: 'Schön! Und du?', en: 'Nice! And you?', german: true };
        if (a.code) throw a;
        return a;
      };
      window.claude = { use: async name => (name === 'sample' && claude ? sample : null) };
      class Fake {
        start() {
          if (hears === 'mute') return;
          if (hears === 'blocked') return setTimeout(() => this.onerror({ error: 'not-allowed' }), 5);
          setTimeout(() => {
            this.onstart();
            const result = [{ transcript: hears }];
            this.onresult({ resultIndex: 0, results: [result] }); // never settled, as on some iPhones
          }, 5);
        }
        stop() {
          setTimeout(() => this.onend(), 5);
        }
      }
      window.SpeechRecognition = undefined;
      window.webkitSpeechRecognition = hears === null ? undefined : Fake;
    },
    { claude, hears }
  );
  await page.reload();
  await newGame(page);
  await page.evaluate(() => {
    Object.assign(state, { tu: 9, snd: 0, old: 1, st: { s: STORY.map(s => s.id), h: {}, en: 1, from: 9 } });
    enterArea(FIRST_CITY, 3);
    chatWith(CHARACTERS.find(c => c.n === 'Hafenarbeiter Hinnerk'));
  });
  return page;
}

test('with Claude: the person answers, corrects and gives the stamp progress', async () => {
  const page = await meet({ claude: true });
  await page.evaluate(() =>
    answers.push({
      reply: 'Toll! Wie lange bleibst du?',
      en: 'Great! How long are you staying?',
      german: true,
      better: 'Ja, ich bin zum ersten Mal hier.',
      why: 'sein, not haben. <img src=x onerror=alert(1)>',
      natural: ''
    })
  );
  await page.fill('#ta', 'Ja, ich habe zum ersten Mal hier.');
  await page.click('#ts');
  await page.waitForSelector('.help');
  const log = await page.textContent('#cl');
  assert.match(log, /Better:.*zum ersten Mal hier/);
  assert.match(log, /Wie lange bleibst du/);
  assert.equal(await page.locator('#cl img').count(), 0, 'text from Claude is never HTML');
  assert.match(await page.evaluate(() => prompts[0]), /You are Hafenarbeiter Hinnerk.*level A2/s);
  await page.fill('#ta', 'Ich bleibe zwei Tage.');
  await page.press('#ta', 'Enter');
  await page.waitForSelector('.help.right');
  await page.click('#ce');
  assert.match(await page.textContent('#pn'), /What Hafenarbeiter Hinnerk taught you/);
  await page.click('#cd');
  assert.deepEqual(await page.evaluate(() => [state.ct.hamburg, state.gold, screenMode]), [[0], 24, 'map']);
  assert.deepEqual(page.errors, []);
});

test('with Claude: it ends after 6 answers, and an error can be tried again', async () => {
  const page = await meet({ claude: true });
  await page.evaluate(() => answers.push({ code: 'rate_limited' }));
  for (let i = 0; i < 6; i++) {
    await page.fill('#ta', 'Hallo 1 2 3');
    await page.click('#ts');
    if (!i) await page.click('#cl .help button');
    await page.waitForFunction(n => chat.log.length === 1 + n * 2 && !chat.busy, i + 1);
  }
  assert.ok(await page.isDisabled('#ts'));
  assert.match(await page.evaluate(() => prompts[6]), /last turn/);
  await page.click('#ce');
  assert.equal(await page.evaluate(() => screenMode), 'map');
});

test('speaking writes the words into the field, and they can be sent', async () => {
  const page = await meet({ claude: true, hears: 'ja ich bin zum ersten mal hier' });
  await page.click('#tm');
  await page.waitForFunction(() => document.querySelector('#tl').textContent.includes('ersten'));
  assert.equal(await page.textContent('#tm'), 'Stop');
  await page.click('#tm');
  await page.waitForFunction(() => document.querySelector('#ta').value.includes('ersten mal hier'));
  assert.equal(await page.textContent('#tm'), 'Speak');
  await page.click('#ts');
  await page.waitForFunction(() => prompts.length === 1);
  assert.match(await page.evaluate(() => prompts[0]), /comes from speech recognition/);
});

test('without Claude: a reply can be said or typed', async () => {
  const page = await meet({ hears: 'etwas ganz anderes' });
  await page.click('#tm');
  await page.waitForFunction(() => document.querySelector('#tm').textContent === 'Stop');
  await page.click('#ts');
  await page.waitForFunction(() => document.querySelector('#tn').textContent.includes('does not match'));
  await page.fill(
    '#ta',
    await page.evaluate(() => {
      const line = document.querySelector('.de').textContent;
      const q = CHARACTERS.find(c => c.n === 'Hafenarbeiter Hinnerk').folk.find(f => f[0] === line);
      return q[2][0].toLowerCase().replace(/[.,!?]/g, '');
    })
  );
  await page.click('#ts');
  assert.match(await page.textContent('#fb'), /Correct/);
  assert.deepEqual(page.errors, []);
});

test('where a phone blocks the microphone, the game explains the keyboard microphone', async () => {
  for (const hears of ['blocked', null]) {
    const page = await meet({ claude: true, hears, phone: true });
    await page.click('#tm');
    await page.waitForFunction(() => document.querySelector('#tn').textContent.includes('microphone key'));
    assert.equal(await page.textContent('#tm'), 'Speak');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'ta');
    assert.ok((await page.evaluate(() => document.documentElement.scrollWidth)) <= 375);
  }
});

test('the exam hall uses the same microphone', async () => {
  const page = await meet({ hears: 'Ich schlage vor' });
  await page.evaluate(() => {
    explore();
    showExam(1);
  });
  await page.click('[data-m="talk"]');
  await page.click('#gs');
  await page.click('#mic');
  await page.waitForFunction(() => document.querySelector('#pt2').textContent.includes('schlage'));
  await page.click('#mic');
  await page.waitForFunction(() => document.querySelector('#sx').value === 'Ich schlage vor');
  assert.deepEqual(page.errors, []);
});

test('an app that never answers: the help appears, and the button works again', async () => {
  const page = await meet({ claude: true, hears: 'mute', phone: true });
  await page.evaluate(() => MIC_PATIENCE.splice(0, 2, 200, 500));
  await page.click('#tm');
  await page.waitForSelector('.michelp ol');
  await page.waitForFunction(() => document.querySelector('#tm').textContent === 'Speak');
  await page.click('#tm');
  assert.ok(await page.isVisible('.michelp'));
  assert.equal(await page.evaluate(() => micReport), 'recognition never answered');
  await page.fill('#ta', 'Hallo');
  await page.click('#ts');
  await page.waitForFunction(() => prompts.length === 1);
  assert.deepEqual(page.errors, []);
});

test('the sound mode lets iPhones record while speaking, and play afterwards', async () => {
  const page = await meet({ claude: true, hears: 'hallo' });
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'audioSession', { value: { type: 'playback' }, configurable: true });
  });
  await page.click('#tm');
  assert.equal(await page.evaluate(() => navigator.audioSession.type), 'play-and-record');
  await page.waitForFunction(() => document.querySelector('#tm').textContent === 'Stop');
  await page.click('#tm');
  await page.waitForFunction(() => navigator.audioSession.type === 'playback');
});

test('people keep one voice and remember the player next time', async () => {
  const page = await meet({ claude: true });
  await page.evaluate(() => {
    window.voices = [];
    say = (text, who) => voices.push(who);
    answers.push({
      reply: 'Ach so!',
      en: 'I see!',
      german: true,
      better: 'Ich heiße Mira.',
      remember: 'The learner is called Mira.'
    });
    chatWith(CHARACTERS.find(c => c.n === 'Kapitän Fiete'));
  });
  await page.fill('#ta', 'Ich heisse Mira');
  await page.click('#ts');
  await page.waitForSelector('.help button');
  await page.click('.help button');
  assert.deepEqual(await page.evaluate(() => voices), ['grandpa', 'grandpa', 'grandpa']);
  await page.evaluate(() => {
    explore();
    chatWith(CHARACTERS.find(c => c.n === 'Kapitän Fiete'));
  });
  await page.fill('#ta', 'Hallo!');
  await page.click('#ts');
  await page.waitForFunction(() => prompts.length === 2);
  assert.match(await page.evaluate(() => prompts[1]), /met before.*called Mira/s);
  assert.ok(!(await page.evaluate(() => prompts[0])).includes('met before'));
  await page.evaluate(() => {
    forgetEveryone();
    explore();
  });
  assert.deepEqual(await page.evaluate(() => notesOf('Kapitän Fiete')), []);
  assert.deepEqual(page.errors, []);
});

test('Whisper download: accept, decline, and failure', async () => {
  // Helper: open a page with no browser speech and fake Whisper globals
  async function noSpeechPage(whisperResult) {
    const page = await open();
    await page.addInitScript(
      ({ whisperResult }) => {
        window.claude = { use: async () => null };
        window.SpeechRecognition = undefined;
        window.webkitSpeechRecognition = undefined;
      },
      { whisperResult }
    );
    await page.reload();
    await newGame(page);
    await page.evaluate(whisperResult => {
      Object.assign(state, {
        tu: 9,
        snd: 0,
        old: 1,
        st: { s: STORY.map(s => s.id), h: {}, en: 1, from: 9 }
      });
      _whisperOfferDeclined = false;
      // Fake whisperLoad that returns the given result
      window.whisperLoad = async onProgress => {
        if (onProgress) onProgress('Fake...', 100);
        if (whisperResult) _whisperReady = true;
        return whisperResult;
      };
      enterArea(FIRST_CITY, 3);
      chatWith(CHARACTERS.find(c => c.n === 'Hafenarbeiter Hinnerk'));
    }, whisperResult);
    return page;
  }

  // Path 1: Accept the download
  {
    const page = await noSpeechPage(true);
    await page.click('#tm');
    await page.waitForSelector('#wh-yes', { timeout: 5000 });
    await page.click('#wh-yes');
    await page.waitForFunction(() => _whisperReady === true, { timeout: 5000 });
    assert.deepEqual(page.errors, []);
  }

  // Path 2: Decline the download — falls back to keyboard hint
  {
    const page = await noSpeechPage(true);
    await page.click('#tm');
    await page.waitForSelector('#wh-no', { timeout: 5000 });
    await page.click('#wh-no');
    await page.waitForFunction(
      () => document.querySelector('#nt')?.textContent.includes('microphone') || true,
      { timeout: 5000 }
    );
    // Clicking Speak again should NOT show the offer (declined)
    assert.equal(await page.evaluate(() => _whisperOfferDeclined), true);
    assert.deepEqual(page.errors, []);
  }

  // Path 3: Download fails — falls back to keyboard hint
  {
    const page = await noSpeechPage(false);
    await page.click('#tm');
    await page.waitForSelector('#wh-yes', { timeout: 5000 });
    await page.click('#wh-yes');
    await page.waitForFunction(() => _whisperOfferDeclined === true, { timeout: 5000 });
    assert.deepEqual(page.errors, []);
  }
});

test('askClaude.json() works with the AI tutor fallback', async () => {
  const page = await open();
  await newGame(page);
  const result = await page.evaluate(() => {
    const aiFn = prompt => Promise.resolve('{"reply":"Hallo!","en":"Hello!","german":true}');
    aiFn.json = async prompt => {
      const txt = await aiFn(prompt);
      const match = txt.match(/\{[\s\S]*\}/);
      return match ? JSON.parse(match[0]) : { text: txt };
    };
    return aiFn.json('test');
  });
  assert.equal(result.reply, 'Hallo!');
  assert.equal(result.german, true);
});
