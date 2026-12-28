/* ---------- AI Tutor + Whisper STT via transformers.js ----------
   Two models, both loaded on demand, both run in-browser via WebGPU:
   1. licht-german-tutor (3B, 2.2 GB) — German grammar quizzes and speaking exam partner
   2. Xenova/whisper-small (244M, 184 MB) — speech-to-text for German dictation
   Falls back to static questions / browser SpeechRecognition if models can't load.
   Nothing leaves the device. */

const AI_MODEL = 'lamplitlabs/licht-german-tutor';
const AI_REVISION = 'v16';
const WHISPER_MODEL = 'Xenova/whisper-small';
let _aiPipeline = null;
let _aiLoading = false;
let _aiReady = false;
let _aiFailed = false;
let _whisperPipeline = null;
let _whisperLoading = false;
let _whisperReady = false;
let _whisperFailed = false;
let _transformers = null;

/* Check if the browser supports WebGPU */
const aiSupported = () => typeof navigator !== 'undefined' && !!navigator.gpu;

/* Load transformers.js library once (shared by all models) */
async function _loadTransformers() {
  if (_transformers) return _transformers;
  _transformers = await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3');
  return _transformers;
}

/* ============================================================
   WHISPER: speech-to-text for German dictation
   ============================================================ */

/* Load Whisper model on demand */
async function whisperLoad(onProgress) {
  if (_whisperReady) return true;
  if (_whisperFailed || _whisperLoading) return false;

  _whisperLoading = true;
  try {
    const { pipeline } = await _loadTransformers();
    if (onProgress) onProgress('Loading speech recognition (184 MB)...', 0);

    _whisperPipeline = await pipeline('automatic-speech-recognition', WHISPER_MODEL, {
      dtype: 'q8',
      device: aiSupported() ? 'webgpu' : 'wasm',
      progress_callback: p => {
        if (onProgress && p.status === 'progress') {
          const pct = Math.round((p.loaded / p.total) * 100) || 0;
          onProgress(`Downloading speech model... ${pct}%`, pct);
        }
      }
    });

    _whisperReady = true;
    _whisperLoading = false;
    return true;
  } catch (e) {
    console.warn('Whisper failed to load:', e.message);
    _whisperFailed = true;
    _whisperLoading = false;
    return false;
  }
}

/* Transcribe audio blob to German text */
async function whisperTranscribe(audioData) {
  if (!_whisperReady || !_whisperPipeline) return null;
  try {
    const result = await _whisperPipeline(audioData, {
      language: 'de',
      task: 'transcribe'
    });
    return result?.text?.trim() || null;
  } catch (e) {
    console.warn('Whisper transcription failed:', e.message);
    return null;
  }
}

/* Record from microphone, transcribe with Whisper, return text */
function whisperListen(target) {
  if (!navigator.mediaDevices?.getUserMedia) {
    target.problem('Microphone not available in this browser.');
    return;
  }

  let mediaRecorder = null;
  let audioChunks = [];
  let stream = null;

  target.state('starting');
  target.problem('');

  navigator.mediaDevices
    .getUserMedia({ audio: { channelCount: 1, sampleRate: 16000 } })
    .then(s => {
      stream = s;
      mediaRecorder = new MediaRecorder(s, { mimeType: 'audio/webm' });
      audioChunks = [];

      mediaRecorder.ondataavailable = e => {
        if (e.data.size > 0) audioChunks.push(e.data);
      };

      mediaRecorder.onstop = async () => {
        stream.getTracks().forEach(t => t.stop());
        target.state('finishing');
        target.partial('Transcribing...');

        const blob = new Blob(audioChunks, { type: 'audio/webm' });
        const arrayBuffer = await blob.arrayBuffer();
        const audioContext = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: 16000 });
        const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
        const float32 = audioBuffer.getChannelData(0);

        const text = await whisperTranscribe(float32);
        if (text) {
          target.final(text + ' ');
        } else {
          target.problem('Could not understand. Try again.');
        }
        target.partial('');
        target.state('idle');
        soundMode(false);
      };

      mediaRecorder.start();
      target.state('listening');

      /* Store recorder so stopWhisper can access it */
      window._whisperRecorder = mediaRecorder;
    })
    .catch(e => {
      target.state('idle');
      soundMode(false);
      if (e.name === 'NotAllowedError')
        target.problem('Microphone access denied. Please allow it and try again.');
      else target.problem('Could not start microphone: ' + e.message);
    });
}

function stopWhisper() {
  if (window._whisperRecorder && window._whisperRecorder.state === 'recording') {
    window._whisperRecorder.stop();
    window._whisperRecorder = null;
    return true;
  }
  return false;
}

const whisperActive = () => window._whisperRecorder?.state === 'recording';

/* ============================================================
   AI TUTOR: licht-german-tutor for quizzes + speaking exam
   ============================================================ */

/* Load AI tutor model on demand */
async function aiLoad(onProgress) {
  if (_aiReady) return true;
  if (_aiFailed) return false;
  if (_aiLoading) return false;
  if (!aiSupported()) {
    _aiFailed = true;
    return false;
  }

  _aiLoading = true;
  try {
    const { pipeline } = await _loadTransformers();

    if (onProgress) onProgress('Loading AI tutor (2.2 GB on first use)...', 0);

    _aiPipeline = await pipeline('text-generation', AI_MODEL, {
      dtype: 'q4',
      device: 'webgpu',
      revision: AI_REVISION,
      progress_callback: p => {
        if (onProgress && p.status === 'progress') {
          const pct = Math.round((p.loaded / p.total) * 100) || 0;
          onProgress(`Downloading AI tutor... ${pct}%`, pct);
        }
      }
    });

    _aiReady = true;
    _aiLoading = false;
    return true;
  } catch (e) {
    console.warn('AI tutor failed to load:', e.message);
    _aiFailed = true;
    _aiLoading = false;
    return false;
  }
}

/* Generate a quiz question for an NPC using their vocabulary */
async function aiGenerateQuiz(npc) {
  if (!_aiReady || !_aiPipeline) return null;

  const words = npc.w
    ? WORDS.slice(npc.w[0], npc.w[1])
        .map(w => w.full + ' = ' + w.id)
        .join(', ')
    : '';
  const level = LEVEL_OF_AREA?.[npc.a] || 'A1';

  const messages = [
    {
      role: 'system',
      content:
        'Du bist ein Deutsch-Tutor in einem Spiel. Erstelle eine Multiple-Choice-Frage auf dem Niveau ' +
        level +
        '. Benutze diese Wörter: ' +
        words +
        '. Antworte NUR im folgenden JSON-Format, ohne Erklärung davor oder danach:\n' +
        '{"de":"Deutsche Frage mit ___","en":"English translation","right":"richtige Antwort","w1":"falsch 1","w2":"falsch 2","tip":"Grammatik-Erklärung auf Englisch"}'
    },
    {
      role: 'user',
      content: 'Erstelle eine Grammatik-Frage mit den gegebenen Wörtern.'
    }
  ];

  try {
    const out = await _aiPipeline(messages, {
      max_new_tokens: 200,
      do_sample: false,
      temperature: 0.7
    });

    const text = out[0].generated_text.at(-1).content;
    /* Extract JSON from the response */
    const match = text.match(/\{[\s\S]*?\}/);
    if (!match) return null;

    const q = JSON.parse(match[0]);
    if (!q.de || !q.right || !q.w1 || !q.w2) return null;

    /* Return in the folk quiz format: [german, english, [right, wrong1, wrong2], explanation] */
    return [q.de, q.en || '', [q.right, q.w1, q.w2], q.tip || ''];
  } catch (e) {
    console.warn('AI quiz generation failed:', e.message);
    return null;
  }
}

/* Try AI quiz, fall back to static folk */
async function aiQuizOrFolk(npc) {
  if (_aiReady) {
    const q = await aiGenerateQuiz(npc);
    if (q) return q;
  }
  /* Fallback to static folk questions */
  if (!npc.folk || !npc.folk.length) return null;
  const fresh = npc.folk.filter(f => npc.folk.length < 2 || f !== npc._lastAiQ);
  const q = fresh[randomInt(fresh.length)];
  npc._lastAiQ = q;
  return q;
}

/* AI replacement for Claude's askClaude() — used by speaking exam */
async function aiSample(prompt, options = {}) {
  if (!_aiReady) {
    const ok = await aiLoad();
    if (!ok) throw { code: 'unavailable', message: 'AI model could not load' };
  }

  const messages = [
    { role: 'system', content: prompt.split('\n\n')[0] || prompt },
    { role: 'user', content: prompt.split('\n\n').slice(1).join('\n\n') || prompt }
  ];

  const out = await _aiPipeline(messages, {
    max_new_tokens: 300,
    do_sample: false
  });

  const text = out[0].generated_text.at(-1).content;
  if (options.onText) options.onText({ text });
  return text;
}

/* ---------- AI-generated battle exercises ----------
   When the model is loaded, generate exercises instead of using static templates.
   Returns the same format as generateQuick/generateStrong so the battle system works unchanged.
   Falls back to null so the caller uses static templates. */

const _AI_SKILLS = ['Grammatik', 'Lesen', 'Schreiben'];

async function aiGenerateQuick(area) {
  if (!_aiReady || !_aiPipeline) return null;
  const level = (typeof LEVEL_OF_AREA !== 'undefined' && LEVEL_OF_AREA[Math.min(area, 8)]) || 'A1';
  const skill = _AI_SKILLS[randomInt(_AI_SKILLS.length)];
  try {
    const out = await _aiPipeline(
      [
        {
          role: 'system',
          content:
            `Du bist ein Deutsch-Tutor. Erstelle eine Multiple-Choice-Frage (${skill}) auf Niveau ${level}. ` +
            'Antworte NUR als JSON:\n' +
            '{"de":"Satz mit ___","en":"English","right":"richtig","w1":"falsch","w2":"falsch","tip":"Erklärung auf Englisch","skill":"' +
            skill +
            '"}'
        },
        { role: 'user', content: `${skill}-Frage, Niveau ${level}.` }
      ],
      { max_new_tokens: 200, do_sample: false, temperature: 0.7 }
    );
    const match = out[0].generated_text.at(-1).content.match(/\{[\s\S]*?\}/);
    if (!match) return null;
    const q = JSON.parse(match[0]);
    if (!q.de || !q.right || !q.w1 || !q.w2) return null;
    const speak = q.de.replace('___', q.right);
    return {
      label: `<span class="tag">${level} · ${q.skill || skill}</span> AI`,
      big: `<p class="word de" lang="de">${q.de}</p><p>${q.en || ''}</p>`,
      options: shuffle([q.right, q.w1, q.w2]),
      ok: q.right,
      explain: `${speak}<br>${q.tip || ''}`,
      speak,
      layout: 'three'
    };
  } catch (e) {
    console.warn('AI quick exercise failed:', e.message);
    return null;
  }
}

async function aiGenerateStrong(area) {
  if (!_aiReady || !_aiPipeline) return null;
  const level = (typeof LEVEL_OF_AREA !== 'undefined' && LEVEL_OF_AREA[Math.min(area, 8)]) || 'A1';
  try {
    const out = await _aiPipeline(
      [
        {
          role: 'system',
          content:
            `Du bist ein Deutsch-Tutor. Erstelle eine Lückentext-Frage auf Niveau ${level}, ` +
            'bei der der Spieler das fehlende Wort eintippen muss. Antworte NUR als JSON:\n' +
            '{"de":"Satz mit ___","en":"English translation","answer":"richtige Antwort","hint":"erste 2 Buchstaben","tip":"Erklärung auf Englisch"}'
        },
        { role: 'user', content: `Lückentext-Frage, Niveau ${level}.` }
      ],
      { max_new_tokens: 200, do_sample: false, temperature: 0.7 }
    );
    const match = out[0].generated_text.at(-1).content.match(/\{[\s\S]*?\}/);
    if (!match) return null;
    const q = JSON.parse(match[0]);
    if (!q.de || !q.answer) return null;
    const speak = q.de.replace('___', q.answer);
    const norm = s =>
      s
        .trim()
        .toLowerCase()
        .replace(/[.,;:!?]/g, '')
        .replace(/ä/g, 'ae')
        .replace(/ö/g, 'oe')
        .replace(/ü/g, 'ue')
        .replace(/ß/g, 'ss')
        .replace(/\s+/g, ' ')
        .trim();
    return {
      label: `<span class="tag">${level} · Grammatik</span> AI`,
      big: `<span class="word">${q.de}</span>`,
      answer: q.answer,
      check: a => ({ right: norm(a) === norm(q.answer) }),
      hint: q.hint || q.answer.slice(0, 2),
      explain: `${speak}<br>${q.en ? q.en + '<br>' : ''}${q.tip || ''}`,
      speak
    };
  } catch (e) {
    console.warn('AI strong exercise failed:', e.message);
    return null;
  }
}

/* Show loading UI while model downloads, then start quiz */
function aiChatWith(npc) {
  if (_aiReady) {
    /* Model already loaded — generate and show quiz */
    screenMode = 'talk';
    heldDirection = null;
    walkPath = [];
    updateHud();
    showPanel(`<p class="who">${npc.n}</p><p>Thinking...</p>`, {});
    aiQuizOrFolk(npc).then(q => {
      if (q) chatQuiz(npc, q);
      else if (npc.folk) chatWith(npc);
      else explore('No questions available.');
    });
    return;
  }

  if (_aiFailed || !aiSupported()) {
    /* Can't load AI — use static folk directly */
    chatWith(npc);
    return;
  }

  /* Show loading screen */
  screenMode = 'talk';
  heldDirection = null;
  walkPath = [];
  updateHud();
  showPanel(
    `<p class="who">${npc.n}</p><p id="ai-status">Preparing AI tutor...</p><div class="bar" style="width:100%;background:var(--soft)"><i id="ai-bar" style="width:0%;background:var(--ok)"></i></div><p><small>2.2 GB download on first use. Cached for next time.</small></p><div class="row"><button id="ai-skip">Use basic quiz instead</button></div>`,
    {
      '#ai-skip': () => chatWith(npc)
    }
  );

  aiLoad((msg, pct) => {
    const status = document.getElementById('ai-status');
    const bar = document.getElementById('ai-bar');
    if (status) status.textContent = msg;
    if (bar) bar.style.width = pct + '%';
  }).then(ok => {
    if (ok) {
      /* Model loaded — now generate quiz */
      aiQuizOrFolk(npc).then(q => {
        if (q) chatQuiz(npc, q);
        else chatWith(npc);
      });
    } else {
      /* Failed — fall back to static */
      chatWith(npc);
    }
  });
}
