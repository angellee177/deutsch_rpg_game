/* Turns a German sentence into sound, in the background. The page sends { id, voice, text }, or { voice } to get a voice
   ready. It answers { id, sound, rate }, { ready } or { id, error }. Used by js/core/live-voice.js. */
importScripts('onnx.js', 'phonemes.js');
ort.env.wasm.numThreads = 1;
ort.env.wasm.wasmPaths = './';
const RATE = 16000,
  PAUSE = 0.25; // seconds between two sentences
/* The number of each sound, as these voices learned them */
const SOUND_IDS = {
  _: 0,
  '^': 1,
  $: 2,
  ' ': 3,
  '!': 4,
  "'": 5,
  '(': 6,
  ')': 7,
  ',': 8,
  '-': 9,
  '.': 10,
  ':': 11,
  ';': 12,
  '?': 13,
  a: 14,
  b: 15,
  c: 16,
  d: 17,
  e: 18,
  f: 19,
  h: 20,
  i: 21,
  j: 22,
  k: 23,
  l: 24,
  m: 25,
  n: 26,
  o: 27,
  p: 28,
  q: 29,
  r: 30,
  s: 31,
  t: 32,
  u: 33,
  v: 34,
  w: 35,
  x: 36,
  y: 37,
  z: 38,
  æ: 39,
  ç: 40,
  ð: 41,
  ø: 42,
  ħ: 43,
  ŋ: 44,
  œ: 45,
  ǀ: 46,
  ǁ: 47,
  ǂ: 48,
  ǃ: 49,
  ɐ: 50,
  ɑ: 51,
  ɒ: 52,
  ɓ: 53,
  ɔ: 54,
  ɕ: 55,
  ɖ: 56,
  ɗ: 57,
  ɘ: 58,
  ə: 59,
  ɚ: 60,
  ɛ: 61,
  ɜ: 62,
  ɞ: 63,
  ɟ: 64,
  ɠ: 65,
  ɡ: 66,
  ɢ: 67,
  ɣ: 68,
  ɤ: 69,
  ɥ: 70,
  ɦ: 71,
  ɧ: 72,
  ɨ: 73,
  ɪ: 74,
  ɫ: 75,
  ɬ: 76,
  ɭ: 77,
  ɮ: 78,
  ɯ: 79,
  ɰ: 80,
  ɱ: 81,
  ɲ: 82,
  ɳ: 83,
  ɴ: 84,
  ɵ: 85,
  ɶ: 86,
  ɸ: 87,
  ɹ: 88,
  ɺ: 89,
  ɻ: 90,
  ɽ: 91,
  ɾ: 92,
  ʀ: 93,
  ʁ: 94,
  ʂ: 95,
  ʃ: 96,
  ʄ: 97,
  ʈ: 98,
  ʉ: 99,
  ʊ: 100,
  ʋ: 101,
  ʌ: 102,
  ʍ: 103,
  ʎ: 104,
  ʏ: 105,
  ʐ: 106,
  ʑ: 107,
  ʒ: 108,
  ʔ: 109,
  ʕ: 110,
  ʘ: 111,
  ʙ: 112,
  ʛ: 113,
  ʜ: 114,
  ʝ: 115,
  ʟ: 116,
  ʡ: 117,
  ʢ: 118,
  ʲ: 119,
  ˈ: 120,
  ˌ: 121,
  ː: 122,
  ˑ: 123,
  '˞': 124,
  β: 125,
  θ: 126,
  χ: 127,
  ᵻ: 128,
  ⱱ: 129
};
const voices = {};

async function download(url) {
  const answer = await fetch(url);
  if (!answer.ok) throw new Error(`${url}: ${answer.status}`);
  return new Uint8Array(await answer.arrayBuffer());
}
function getVoice(name) {
  voices[name] =
    voices[name] ||
    download(name + '.onnx').then(file =>
      ort.InferenceSession.create(file, { executionProviders: ['wasm'], graphOptimizationLevel: 'all' })
    );
  voices[name].catch(() => delete voices[name]);
  return voices[name];
}
/* A text becomes one list of sound numbers for each sentence */
async function phonemes(text) {
  const lists = [];
  const tool = await createPiperPhonemize({
    locateFile: file => file,
    print: line => {
      const sounds = JSON.parse(line).phonemes.join('').normalize('NFD');
      lists.push([1, 0, ...[...sounds].filter(s => s in SOUND_IDS).flatMap(s => [SOUND_IDS[s], 0]), 2]);
    },
    printErr: () => {}
  });
  const sentences = text.match(/[^.!?…]+[.!?…]*["“”»]*/g) || [text];
  tool.callMain([
    '-l',
    'de',
    '--input',
    JSON.stringify(sentences.map(s => ({ text: s.trim() })).filter(s => s.text)),
    '--espeak_data',
    '/espeak-ng-data'
  ]);
  return lists;
}
async function speak(name, text, speed) {
  const voice = await getVoice(name),
    parts = [];
  for (const ids of await phonemes(text)) {
    const { output } = await voice.run({
      input: new ort.Tensor('int64', BigInt64Array.from(ids, BigInt), [1, ids.length]),
      input_lengths: new ort.Tensor('int64', BigInt64Array.from([BigInt(ids.length)]), [1]),
      scales: new ort.Tensor('float32', [0.45, speed, 0.8], [3])
    });
    parts.push(output.data, new Float32Array(RATE * PAUSE));
  }
  const sound = new Float32Array(parts.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const p of parts) {
    sound.set(p, at);
    at += p.length;
  }
  return sound;
}
let last = Promise.resolve(); // one sentence after the other
onmessage = ({ data: { id, voice, text, speed } }) => {
  last = last.then(async () => {
    try {
      if (!text) {
        await getVoice(voice);
        await phonemes('Hallo.');
        return postMessage({ ready: voice });
      }
      const sound = await speak(voice, text, speed);
      postMessage({ id, sound, rate: RATE }, [sound.buffer]);
    } catch (e) {
      postMessage({ id, voice, error: String(e?.message || e) });
    }
  });
};
