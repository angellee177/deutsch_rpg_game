/* ---------- Sound ---------- */
let audioContext,
  manVoice = null,
  womanVoice = null;
const MALE_VOICES = /Markus|Yannick|Viktor|Martin|Conrad|Stefan|Florian|Killian|\bmale/i,
  speechEngine = window.speechSynthesis,
  findGermanVoice = () => {
    try {
      const german = speechEngine.getVoices().filter(v => /^de/i.test(v.lang));
      manVoice = german.find(v => MALE_VOICES.test(v.name)) || german[0] || null;
      womanVoice = german.find(v => !MALE_VOICES.test(v.name)) || german[0] || null;
    } catch (e) {}
  };
if (speechEngine) {
  findGermanVoice();
  try {
    speechEngine.addEventListener('voiceschanged', findGermanVoice);
  } catch (e) {}
}
/* Phones need care: iPhones drop a sentence that starts in the same moment another one is stopped, and some voices never
   start. So a new sentence waits a moment after a stop, and is tried a second time with the standard voice.
   A press on Listen always plays, also when the sound is off, and says so if it cannot. */
const SPEECH_PAUSE = 80,
  SPEECH_PATIENCE = 1500;
let speechRound = 0,
  utterance = null, // kept here, because some browsers stop a sentence nobody refers to any more
  listenButton = null,
  lastListen = { text: '', time: 0 };
/* Newer iPhones: "playback" also plays in silent mode, but it blocks the microphone, so speaking needs the other mode */
const soundMode = recording => {
  try {
    navigator.audioSession.type = recording ? 'play-and-record' : 'playback';
  } catch (e) {}
};
soundMode(false);
document.addEventListener(
  'click',
  e => {
    const b = e.target.closest?.('button');
    listenButton = b && /^(Listen|Play again)$/.test(b.textContent.trim()) ? b : null;
    setTimeout(() => (listenButton = null));
  },
  true
);
const NO_SPEECH = 'This browser cannot read German aloud. Try the game in Safari or Chrome.',
  SPEECH_FAILED =
    'The German voice did not start. Press Listen again. If it stays silent, open the game in Safari or Chrome.',
  SPEECH_SILENT = 'No sound? Turn up the volume and switch off silent mode.';
/* ---------- Recorded sentences ----------
   Nearly everything the game says has a recording. They are packed into a few files in audio/, and VOICE_PACKS says where
   each one is. A recording is found by its text, so an edited sentence never plays an old recording: the device speaks it
   until tools/record_voice.py is run again. */
const voiceId = text => {
  let h = 0x811c9dc5;
  for (const c of text) h = Math.imul(h ^ c.codePointAt(0), 0x01000193) >>> 0;
  return h.toString(16).padStart(8, '0');
};
const RECORDINGS = new Map(), // id -> which pack, first byte, number of bytes
  packFiles = {}, // packs that are loaded or loading
  LOADING_PATIENCE = 12000;
for (const [pack, entries] of Object.entries(VOICE_PACKS)) {
  let start = 0;
  for (const entry of entries.split(' ')) {
    const [id, size] = entry.split(':');
    RECORDINGS.set(id, { pack, start, size: +size });
    start += +size;
  }
}
/* The narrator's recordings are named after the text, the others after voice and text */
const recordingId = (text, who = 'thorsten') => voiceId(who == 'thorsten' ? text : who + '|' + text),
  hasRecording = (text, who) => RECORDINGS.has(recordingId(text, who)),
  canHear = text => !!manVoice || hasRecording(text);
let voiceNote = 'nothing played yet', // for the test report
  playing = null; // what is playing now: { stop() }
/* Browsers only allow sound after a tap, so every tap makes sure that the sound is awake */
function wakeAudio() {
  const Context = window.AudioContext || window.webkitAudioContext;
  if (!Context) return null;
  try {
    audioContext = audioContext || new Context();
    if (audioContext.state != 'running') audioContext.resume()?.catch?.(() => {});
  } catch (e) {}
  return audioContext;
}
for (const event of ['touchend', 'click', 'keydown']) document.addEventListener(event, wakeAudio, true);
function loadPack(pack) {
  const load = async () => {
    const answer = await fetch(`audio/${pack}.mp3`);
    if (!answer.ok) throw new Error('file ' + answer.status);
    return answer.arrayBuffer();
  };
  packFiles[pack] = packFiles[pack] || load();
  packFiles[pack].catch(() => delete packFiles[pack]); // so the next sentence tries again
  return packFiles[pack];
}
const inTime = (promise, ms) =>
  Promise.race([promise, new Promise((_, no) => setTimeout(() => no(new Error('too slow')), ms))]);
function stopSpeaking() {
  speechRound++;
  playing?.stop();
  playing = null;
  speechEngine?.cancel();
}
/* First way: the same sound system as the beeps */
async function playWithContext(bytes, over) {
  const context = wakeAudio();
  if (!context) throw new Error('no audio context');
  // Older iPhones only know the version with callbacks
  const sound = await new Promise((yes, no) => context.decodeAudioData(bytes.slice(0), yes, no)?.catch?.(no));
  if (context.state != 'running') await inTime(context.resume(), 700);
  return () => {
    const source = context.createBufferSource();
    source.buffer = sound;
    source.onended = over;
    source.connect(context.destination);
    source.start();
    return { stop: () => source.stop() };
  };
}
/* Second way: a normal audio player */
async function playWithElement(bytes, over) {
  const url = URL.createObjectURL(new Blob([bytes], { type: 'audio/mpeg' })),
    player = new Audio(url),
    end = () => {
      URL.revokeObjectURL(url);
      over();
    };
  player.onended = end;
  await player.play();
  return () => ({
    stop() {
      player.pause();
      end();
    }
  });
}
async function recordedBytes(text, who) {
  const { pack, start, size } = RECORDINGS.get(recordingId(text, who));
  return (await inTime(loadPack(pack), LOADING_PATIENCE)).slice(start, start + size);
}
/* getBytes makes or loads the sound; source is its name in the test report */
async function playSound(getBytes, source, text, who, button) {
  stopSpeaking();
  const round = speechRound,
    over = () => button?.classList.remove('playing'),
    problems = [];
  try {
    const bytes = await getBytes(text, who);
    for (const way of [playWithContext, playWithElement]) {
      if (round != speechRound) return;
      try {
        const begin = await way(bytes, over);
        if (round != speechRound) return begin().stop();
        playing = begin();
        button?.classList.add('playing');
        voiceNote = `${who}, ${source} (${way == playWithContext ? 1 : 2})`;
        return;
      } catch (e) {
        problems.push(e?.name == 'Error' ? e.message : e?.name || String(e));
      }
    }
  } catch (e) {
    problems.push(e?.message || String(e));
  }
  if (round != speechRound) return;
  voiceNote = `device voice for ${who}, because: ` + problems.join(', ');
  // Without a tap the browser forbids sound. Then stay silent: Listen always works
  if (problems.includes('NotAllowedError') && !button) return;
  deviceVoice(text, who, button);
}
/* who: a voice from js/data/voices.js. First choice is a recording, then the same voice live, then the device. */
function say(text, who = 'thorsten') {
  const button = listenButton;
  if (!button && !state.snd) return;
  if (hasRecording(text, who)) return void playSound(recordedBytes, 'recorded', text, who, button);
  if (canSpeakLive(who)) return void playSound(liveSentence, 'live', text, who, button);
  voiceNote = `device voice for ${who}, no recording of: ` + text.slice(0, 60);
  deviceVoice(text, who, button);
}
/* The device often has only one German voice, so a man may need a deeper one */
function deviceVoice(text, who, button) {
  const { model, pitch: height } = VOICES[who],
    woman = model == 'eva',
    voice = woman ? womanVoice : manVoice,
    pitch = height * (!woman && voice && !MALE_VOICES.test(voice.name) ? 0.7 : 1);
  playing?.stop();
  playing = null;
  if (!speechEngine) return void (button && toast(NO_SPEECH));
  const round = ++speechRound;
  if (button) {
    // The same button twice in a row: probably nothing was heard
    if (lastListen.text == text && Date.now() - lastListen.time < 8000) toast(SPEECH_SILENT);
    lastListen = { text, time: Date.now() };
  }
  const mark = on => button?.classList.toggle('playing', on),
    attempt = (first, afterStop) => {
      let started = false,
        over = false;
      const failed = () => {
        if (over || started || round != speechRound) return;
        over = true;
        if (first) return attempt(false, true);
        mark(false);
        if (button) toast(SPEECH_FAILED);
      };
      const speak = () => {
        if (round != speechRound) return;
        try {
          const u = (utterance = new SpeechSynthesisUtterance(text));
          u.lang = 'de-DE';
          u.rate = 0.85;
          u.pitch = pitch;
          if (first && voice) u.voice = voice;
          u.onstart = () => {
            started = true;
            mark(true);
          };
          u.onend = () => mark(false);
          u.onerror = () => {
            mark(false);
            failed();
          };
          speechEngine.speak(u);
          speechEngine.resume();
        } catch (e) {
          failed();
        }
        setTimeout(failed, SPEECH_PATIENCE);
      };
      if (!afterStop && !speechEngine.speaking && !speechEngine.pending) return speak();
      speechEngine.cancel();
      setTimeout(speak, SPEECH_PAUSE);
    };
  attempt(true, false);
}
const beep = (...f) => {
  if (!state.snd) return;
  try {
    if (!wakeAudio()) return;
    f.forEach((q, i) => {
      const o = audioContext.createOscillator(),
        g = audioContext.createGain(),
        t = audioContext.currentTime + i * 0.09;
      o.type = 'square';
      o.frequency.value = q;
      g.gain.setValueAtTime(0.045, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
      o.connect(g).connect(audioContext.destination);
      o.start(t);
      o.stop(t + 0.13);
    });
  } catch (e) {}
};
