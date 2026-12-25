/* ---------- AI Tutor: licht-german-tutor via transformers.js ----------
   Loads on demand when a player first clicks "Quiz me!" on an NPC.
   Generates contextual German grammar quizzes using the NPC's vocabulary.
   Falls back to static folk questions if the model can't load.
   Runs entirely in-browser via WebGPU — nothing leaves the device. */

const AI_MODEL = 'lamplitlabs/licht-german-tutor';
const AI_REVISION = 'v16';
let _aiPipeline = null;
let _aiLoading = false;
let _aiReady = false;
let _aiFailed = false;

/* Check if the browser supports WebGPU */
const aiSupported = () => typeof navigator !== 'undefined' && !!navigator.gpu;

/* Load transformers.js and the model on demand */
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
    /* Dynamically import transformers.js from CDN */
    const { pipeline } = await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3');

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
