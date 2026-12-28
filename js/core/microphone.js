/* ---------- Microphone: turns spoken German into text ----------
   Three ways, best first: Claude's dictation (computer), the browser's own speech recognition (many phone browsers),
   and the microphone key of the phone keyboard, which works in every text field but has to be explained.
   A target is {final(text), partial(text), state(name), problem(text)}. state: idle, starting, listening or finishing. */
let dictation = null,
  recogniser = null,
  recogniserBlocked = false,
  micTarget = null,
  micReport = 'not used', // for the test report
  _whisperOfferDeclined = false;
const PHONE = /iPhone|iPad/i.test(navigator.userAgent)
    ? 'iphone'
    : /Android/i.test(navigator.userAgent)
      ? 'android'
      : '',
  KEYBOARD_HINT = PHONE
    ? 'This app does not let the game use the microphone. Speak with the microphone key of your keyboard instead:'
    : 'Speech input is not available in this browser. Type your answer, or open the game in Chrome.',
  KEYBOARD_STEPS = {
    iphone: [
      'Tap the text field, so your keyboard opens.',
      'Hold the globe key and choose <b>Deutsch</b>.',
      'Tap the microphone key and speak German.'
    ],
    android: [
      'Tap the text field, so your keyboard opens.',
      'Hold the space bar and choose <b>Deutsch</b>.',
      'Tap the microphone key and speak German.'
    ]
  },
  KEYBOARD_SETUP = {
    iphone:
      'No German keyboard yet? Settings > General > Keyboard > Keyboards > Add New Keyboard > German. The Speak button can work if you open the game in Safari.',
    android:
      'No German keyboard yet? Open the settings of your keyboard > Languages > Add keyboard > German. The Speak button can work if you open the game in Chrome.'
  },
  MIC_PATIENCE = [5000, 20000], // show the help after this long without an answer, and give up after that
  MIC_TEXT = {
    not_granted: 'The microphone is switched off for this page. You can type instead.',
    rate_limited: 'Speech input is busy. Try again in a moment.',
    dismissed: 'Press Speak again to allow the microphone, or type.',
    silence: 'I did not hear anything. Press Speak and try again.',
    other: 'The microphone did not start. Try again, or type.'
  };
useCapability('dictation').then(d => {
  if (!d) return;
  dictation = d;
  d.onFinal(({ text }) => micTarget?.final(text));
  d.onPartial(({ text }) => micTarget?.partial(text));
  d.onState(({ state: name, reason }) => {
    if (name == 'listening') micReport = 'dictation started';
    if (name == 'idle') {
      soundMode(false);
      micTarget?.partial('');
      if (reason == 'unavailable') micTarget?.problem(KEYBOARD_HINT);
    }
    micTarget?.state(['idle', 'starting', 'listening'].includes(name) ? name : 'finishing');
  });
});
const micActive = () =>
  !!dictation?.active() || !!recogniser || (typeof whisperActive === 'function' && whisperActive());
/* Call this straight from a click: browsers only open the microphone then */
function startMic(target) {
  micTarget = target;
  stopSpeaking();
  soundMode(true);
  target.problem('');
  /* Priority 1: Claude dictation (when running inside Claude) */
  if (dictation)
    return void dictation.start({ language: 'de' }).catch(e => {
      if (e?.code == 'stopped') return;
      micReport = 'dictation: ' + (e?.code || e);
      target.state('idle');
      target.problem(e?.code == 'unavailable' ? KEYBOARD_HINT : MIC_TEXT[e?.code] || MIC_TEXT.other);
    });
  /* Priority 2: Whisper (free, in-browser, high accuracy) */
  if (typeof _whisperReady !== 'undefined' && _whisperReady) {
    micReport = 'whisper';
    return whisperListen(target);
  }
  /* Priority 2b: Offer to download Whisper if not loaded yet */
  if (
    typeof whisperLoad === 'function' &&
    typeof _whisperReady !== 'undefined' &&
    !_whisperReady &&
    typeof _whisperFailed !== 'undefined' &&
    !_whisperFailed &&
    !_whisperOfferDeclined
  ) {
    soundMode(false);
    target.state('idle');
    target.problem('');
    const note = document.querySelector('#nt') || document.querySelector('.fb');
    if (note) {
      note.innerHTML = `<p>${t('whisperOffer')}</p><div class="row"><button id="wh-yes" class="go">${t('whisperDownload')}</button><button id="wh-no">${t('whisperSkip')}</button></div><div id="wh-bar" hidden><div class="bar" style="width:100%;background:var(--soft)"><i id="wh-prog" style="width:0%;background:var(--ok)"></i></div><small id="wh-status"></small></div>`;
      const yes = note.querySelector('#wh-yes');
      const no = note.querySelector('#wh-no');
      if (yes)
        yes.onclick = () => {
          yes.disabled = true;
          no.hidden = true;
          const bar = note.querySelector('#wh-bar');
          if (bar) bar.hidden = false;
          whisperLoad((msg, pct) => {
            const prog = document.querySelector('#wh-prog');
            const stat = document.querySelector('#wh-status');
            if (prog) prog.style.width = pct + '%';
            if (stat) stat.textContent = msg;
          }).then(ok => {
            if (ok) {
              note.innerHTML = '';
              startMic(target);
            } else {
              note.innerHTML = `<p>${t('whisperFailed')}</p>`;
              _whisperOfferDeclined = true;
              setTimeout(() => startMic(target), 1500);
            }
          });
        };
      if (no)
        no.onclick = () => {
          _whisperOfferDeclined = true;
          note.innerHTML = '';
          startMic(target);
        };
    }
    return;
  }
  /* Priority 3: Browser SpeechRecognition */
  const Recogniser = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recogniser || recogniserBlocked) {
    if (!Recogniser) micReport = 'no speech recognition in this browser';
    soundMode(false);
    return target.problem(KEYBOARD_HINT);
  }
  let guess = '', // words the browser has not settled yet
    heard = false,
    started = false;
  const r = new Recogniser(),
    end = () => {
      if (recogniser != r) return;
      recogniser = null;
      soundMode(false);
      if (guess) target.final(guess); // some phones never settle the last words
      target.partial('');
      target.state('idle');
      r.finished?.();
    };
  r.lang = 'de-DE';
  r.interimResults = true;
  const answered = () => {
    if (!started && recogniser == r) target.problem('');
    started = true;
  };
  r.onstart = () => {
    answered();
    micReport = 'recognition started';
    target.state('listening');
  };
  r.onresult = e => {
    answered();
    heard = true;
    guess = '';
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const words = e.results[i][0].transcript;
      if (e.results[i].isFinal) target.final(words + ' ');
      else guess += words;
    }
    target.partial(guess);
  };
  r.onerror = e => {
    micReport = 'recognition: ' + e.error;
    if (/not-allowed|service-not-allowed|language-not-supported/.test(e.error)) {
      recogniserBlocked = true;
      target.problem(KEYBOARD_HINT);
    } else if (e.error == 'no-speech' && !heard) target.problem(MIC_TEXT.silence);
    else if (e.error != 'aborted') target.problem(MIC_TEXT.other);
    end();
  };
  r.onend = end;
  recogniser = r;
  target.state('starting');
  // Some apps offer recognition but never answer. Permission questions also take a moment, so help first and give up later.
  const silent = () => !started && recogniser == r;
  setTimeout(() => silent() && target.problem(KEYBOARD_HINT), MIC_PATIENCE[0]);
  setTimeout(() => {
    if (!silent()) return;
    micReport = 'recognition never answered';
    recogniserBlocked = true;
    end();
  }, MIC_PATIENCE[1]);
  try {
    r.start();
  } catch (e) {
    micReport = 'recognition: ' + e;
    target.problem(MIC_TEXT.other);
    end();
  }
}
/* Resolves when the last words have arrived */
function stopMic() {
  if (dictation?.active()) return dictation.stop().catch(() => {});
  if (typeof stopWhisper === 'function' && stopWhisper()) return Promise.resolve();
  if (!recogniser) return Promise.resolve();
  const r = recogniser;
  return new Promise(done => {
    r.finished = done;
    r.stop();
    setTimeout(() => {
      if (recogniser == r) r.onend();
      done();
    }, 1500);
  });
}
/* A target that writes into a text field. button: Speak/Stop, live: the words while speaking, note: problems */
const micInto = (field, button, live, note) => ({
  final: text => {
    if (!field.isConnected) return;
    field.value = (field.value.trimEnd() + ' ' + text.trim()).trimStart();
    field.spoken = true;
    field.scrollTop = field.scrollHeight;
  },
  partial: text => (live.textContent = text),
  state: name => {
    button.textContent = { idle: 'Speak', starting: 'Starting…', listening: 'Stop' }[name] || 'Finishing…';
    button.classList.toggle('on', name == 'listening');
  },
  problem: text => {
    note.textContent = text;
    note.classList.toggle('michelp', text == KEYBOARD_HINT);
    if (text != KEYBOARD_HINT) return;
    if (PHONE)
      note.insertAdjacentHTML(
        'beforeend',
        `<ol>${KEYBOARD_STEPS[PHONE].map(s => `<li>${s}</li>`).join('')}</ol><small>${KEYBOARD_SETUP[PHONE]}</small>`
      );
    field.focus();
    note.scrollIntoView({ block: 'nearest' });
  }
});
const toggleMic = target => (micActive() ? stopMic() : startMic(target));
