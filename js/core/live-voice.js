/* ---------- New sentences in a character's voice ----------
   Dynamic answers are different every time, so nobody can record them. voices/worker.js makes the sound in the browser
   with the same speaker as the recordings: a character always sounds the same. The first time it downloads the speaker
   (18 MB for women, 29 MB for men); after that a sentence takes a second or less. */
const liveVoice = {
  worker: null,
  broken: '',
  ready: {},
  waiting: new Map(),
  made: new Map(),
  next: 1,
  loaded: 0
};
const LIVE_PATIENCE = 90000,
  LIVE_MEMORY = 24, // sentences kept for the Listen button
  LIVE_SIZE = { eva: 17.9, karlsson: 28.7 }; // MB, with everything a voice needs
/* thorsten has recordings only (no ONNX in voices/), so live synthesis uses karlsson instead */
const LIVE_PROXY = { thorsten: 'karlsson' };
const liveModel = model => LIVE_PROXY[model] || model;
const canSpeakLive = who => {
  if (liveVoice.broken || location.protocol === 'file:') return false;
  const orig = VOICES[who].model;
  /* Proxied voices only speak live when the target model is already cached */
  if (LIVE_PROXY[orig]) return !!liveVoice.ready[liveModel(orig)];
  return true;
};

function liveWorker() {
  if (liveVoice.worker) return liveVoice.worker;
  const worker = (liveVoice.worker = new Worker('voices/worker.js'));
  worker.onmessage = ({ data }) => {
    if (data.ready) liveVoice.ready[data.ready] = true;
    const wait = liveVoice.waiting.get(data.id);
    liveVoice.waiting.delete(data.id);
    if (data.error) {
      wait?.no(new Error(data.error));
      if (!wait) giveUpLive(data.error);
    } else wait?.yes(data);
    showVoiceStatus();
  };
  worker.onerror = e => giveUpLive(e.message || 'worker');
  return worker;
}
function giveUpLive(reason) {
  liveVoice.broken = reason;
  for (const { no } of liveVoice.waiting.values()) no(new Error(reason));
  liveVoice.waiting.clear();
  liveVoice.worker?.terminate();
  showVoiceStatus();
}
/* Called when a chat opens, so the voice is there for the first answer */
function prepareVoice(who) {
  const model = liveModel(VOICES[who].model);
  if (!canSpeakLive(who) || liveVoice.ready[model]) return;
  try {
    liveWorker().postMessage({ voice: model });
  } catch (e) {
    giveUpLive(e.message);
  }
  showVoiceStatus(model);
}
function showVoiceStatus(model) {
  const line = $('vs');
  if (!line) return;
  model = model || line.dataset.model;
  line.dataset.model = model || '';
  line.hidden = !model || !!liveVoice.ready[model];
  line.textContent = liveVoice.broken
    ? 'This voice could not load here, so your device reads the answers.'
    : `Getting this voice ready (${Math.round(LIVE_SIZE[model] || 0)} MB, only the first time)…`;
}
/* The bytes of a sound file with this sentence */
async function liveSentence(text, who) {
  const key = who + '|' + text,
    { pitch } = VOICES[who],
    model = liveModel(VOICES[who].model);
  if (!liveVoice.made.has(key)) {
    const id = liveVoice.next++,
      answer = new Promise((yes, no) => liveVoice.waiting.set(id, { yes, no }));
    // Higher voices are played faster, so they have to speak more slowly here
    liveWorker().postMessage({
      id,
      voice: model,
      text: text.replace(/[„“”»«*]/g, ''),
      speed: SPEAKING_SPEED * pitch
    });
    const { sound, rate } = await inTime(answer, LIVE_PATIENCE);
    liveVoice.made.set(key, toWav(sound, rate * pitch));
    if (liveVoice.made.size > LIVE_MEMORY) liveVoice.made.delete(liveVoice.made.keys().next().value);
  }
  return liveVoice.made.get(key);
}
const SPEAKING_SPEED = 1.12, // as in tools/record_voice.py
  LOUDNESS = 0.13;
function toWav(sound, rate) {
  let power = 0,
    n = 0,
    peak = 0.01;
  for (const s of sound) {
    const a = Math.abs(s);
    if (a > peak) peak = a;
    if (a > 0.01) {
      power += s * s;
      n++;
    }
  }
  const gain = Math.min(LOUDNESS / Math.sqrt(power / (n || 1) || 1), 0.9 / peak),
    file = new DataView(new ArrayBuffer(44 + sound.length * 2)),
    word = (at, s) => [...s].forEach((c, i) => file.setUint8(at + i, c.charCodeAt(0)));
  rate = Math.round(rate);
  word(0, 'RIFF');
  file.setUint32(4, 36 + sound.length * 2, true);
  word(8, 'WAVEfmt ');
  file.setUint32(16, 16, true);
  file.setUint16(20, 1, true);
  file.setUint16(22, 1, true);
  file.setUint32(24, rate, true);
  file.setUint32(28, rate * 2, true);
  file.setUint16(32, 2, true);
  file.setUint16(34, 16, true);
  word(36, 'data');
  file.setUint32(40, sound.length * 2, true);
  sound.forEach((s, i) => file.setInt16(44 + i * 2, s * gain * 32767, true));
  return file.buffer;
}
