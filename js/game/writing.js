/* ---------- The strong attack: writing tasks at the player's level ----------
   S.wl: writing level from 0 to 99; every 25 points are one step (A1, A2, B1, B2). Right answers raise it, wrong ones lower it. */
const WRITING_LEVELS = ['A1', 'A2', 'B1', 'B2'],
  POINTS_PER_LEVEL = 25,
  POINTS_RIGHT = 4,
  POINTS_WRONG = 3,
  REMEMBERED_TASKS = 150,
  RECENT_KEY = 'wortheld-written';
const WRITING_BANK = Object.fromEntries(
  Object.entries(WRITING_TASKS).map(([level, text]) => [
    level,
    text.split('\n').map(line => {
      const [kind, task, answers, why] = line.trim().split('|');
      return { kind, task, answers: answers.split(' / '), why };
    })
  ])
);
const VERBS = VERB_FORMS.split('\n').map(line => {
  const [infinitive, english, du, past, perfect] = line.trim().split('|');
  return { infinitive, english, du, past, perfect };
});
/* The first value comes from the chosen chapter or from how far the player has travelled */
function writingPoints() {
  if (state.wl === null) {
    const level = state.kp ? CHAPTERS[state.kp - 1].level : LEVEL_OF_AREA[state.top || 0];
    state.wl = WRITING_LEVELS.indexOf(level) * POINTS_PER_LEVEL + 8;
  }
  return state.wl;
}
const writingLevel = () => Math.floor(writingPoints() / POINTS_PER_LEVEL);
function moveWritingLevel(right) {
  const before = writingLevel();
  state.wl = Math.max(0, Math.min(99, state.wl + (right ? POINTS_RIGHT : -POINTS_WRONG)));
  const now = writingLevel();
  if (now > before) toast(`Your writing is now ${WRITING_LEVELS[now]}. The tasks get harder.`);
}
/* Mostly the player's level, sometimes one easier or one harder */
function taskLevel() {
  const z = Math.random(),
    n = writingLevel() + (z < 0.15 ? -1 : z > 0.87 ? 1 : 0);
  return WRITING_LEVELS[Math.max(0, Math.min(3, n))];
}
/* The tasks of the last battles do not come back soon */
let recentTasks = null;
function freshTask(list, keyOf) {
  if (!recentTasks) {
    try {
      recentTasks = JSON.parse(storage.get(RECENT_KEY));
    } catch (e) {}
    if (!Array.isArray(recentTasks)) recentTasks = [];
  }
  const unused = list.filter(t => !recentTasks.includes(keyOf(t))),
    // Everything was used: take one of those that came longest ago
    oldest = [...list].sort((a, b) => recentTasks.indexOf(keyOf(a)) - recentTasks.indexOf(keyOf(b))),
    task = unused.length ? unused[randomInt(unused.length)] : oldest[randomInt(Math.ceil(list.length / 3))],
    key = keyOf(task);
  recentTasks = [...recentTasks.filter(k => k != key), key].slice(-REMEMBERED_TASKS);
  storage.set(RECENT_KEY, JSON.stringify(recentTasks));
  return task;
}
const plain = s =>
  normalise(s)
    .replace(/[.,;:!?…„“”"‚‘’'–-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
/* Punctuation does not count, small letters in nouns make the hit weaker */
function checkWritten(answer, answers) {
  const given = tidy(answer),
    want = answers.find(a => plain(a) == plain(given));
  if (!want) {
    const near = Math.min(...answers.map(a => letterDistance(plain(a), plain(given))));
    return { right: false, note: near == 1 ? 'Very close: only one letter is different.' : '' };
  }
  const words = plainWords(given),
    small = plainWords(want).find((w, i) => i && /^[A-ZÄÖÜ]/.test(w) && !/^[A-ZÄÖÜ]/.test(words[i]));
  if (small) return { right: true, part: 1, note: `Right, but write „${small}“ with a capital letter.` };
  const commas = s => (s.match(/,/g) || []).length;
  return { right: true, note: commas(given) < commas(want) ? 'Do not forget the comma.' : '' };
}
const plainWords = s =>
  s
    .replace(/[.,;:!?…„“”"‚‘’'–-]/g, ' ')
    .trim()
    .split(/\s+/);

/* One of five kinds of question. Beginners in the tutorial only type words */
function askStrong() {
  if (state.tu < 4) return askWordTyped();
  // Always try Kapitel exercise first when DB data is available
  if (typeof askKapitelStrong === 'function' && askKapitelStrong()) return;
  // Try grammar pool ~30% of the time
  if (Math.random() < 0.3 && typeof askGrammarPoolStrong === 'function' && askGrammarPoolStrong()) return;
  // Try generated strong exercise (mixed skills per CEFR level) ~35% of the time
  if (Math.random() < 0.35 && typeof generateStrong === 'function') {
    const gen = generateStrong(questionArea());
    if (gen) {
      askTyped(gen);
      if (gen.events?.['#sp']) say(gen.speak);
      return;
    }
  }
  const z = Math.random(),
    words = ruleOf('articles') ? 0.7 : 0.25;
  if (z < words) return askWordTyped();
  const y = (z - words) / (1 - words);
  if (y < 0.55) return askTask();
  if (y < 0.72) return askVerb();
  if (y < 0.88 && askGapTyped()) return;
  if (y >= 0.88 && askDictation()) return;
  askTask();
}
function askWriting(level, q) {
  askTyped({
    ...q,
    label: `<span class="tag">${level}</span> ${q.label}`,
    check: a => {
      let o = checkWritten(a, q.answers);
      // When the mistake is a small letter, copying the sentence is not an answer
      if (o.part && q.strict) o = { right: false, note: o.note };
      moveWritingLevel(o.right);
      return o;
    },
    answer: q.answers[0],
    explain: `<b lang="de">${q.solution || q.answers.join('<br>')}</b><br>${q.why}`,
    onMiss: () => moveWritingLevel(false)
  });
}
function askTask() {
  const level = taskLevel(),
    t = freshTask(WRITING_BANK[level], t => t.task),
    gap = t.task.includes('___'),
    // The German sentence large, the instruction in brackets below it
    [, german, order] = t.task.match(/^(.*?)(?: (\([^()]*\)))?$/),
    solution = gap ? german.replace('___', t.answers[0]) : '';
  askWriting(level, {
    label: WRITING_KINDS[t.kind],
    big: `<span lang="de">${german}</span>${order ? ` <small>${order}</small>` : ''}`,
    answers: t.answers,
    solution,
    why: t.why,
    speak: solution || t.answers[0],
    hint: t.answers[0].slice(0, gap ? 1 : 5),
    strict: t.kind == 'fix',
    long: /^(join|change|fix)$/.test(t.kind)
  });
}
function askVerb() {
  const level = taskLevel(),
    form = { A1: 'du', A2: 'perfect', B1: 'past', B2: Math.random() < 0.5 ? 'past' : 'perfect' }[level],
    // The list starts with the most common verbs
    list = { A1: VERBS.slice(0, 20), A2: VERBS.slice(0, 34), B1: VERBS.slice(10), B2: VERBS.slice(28) }[
      level
    ],
    v = freshTask(list, v => form + v.infinitive),
    who = form == 'du' ? 'du' : 'er',
    full = `${who} ${v[form]}`;
  askWriting(level, {
    label: {
      du: 'Write the present form for du',
      past: 'Write the Präteritum for er',
      perfect: 'Write the Perfekt for er, with hat or ist'
    }[form],
    big: `<span lang="de">${who} ___</span> <small>(${v.infinitive}: ${v.english})</small>`,
    answers: [v[form], full],
    solution: full,
    why: `${v.infinitive}, du ${v.du}, er ${v.past}, er ${v.perfect}`,
    speak: full,
    hint: v[form].slice(0, 2)
  });
}
/* A gap from the grammar the player has learned, without answers to choose from. The first letter is given */
function askGapTyped() {
  const chapter = chapterNow(),
    topics = knownTopics();
  if (chapter && Math.random() < 0.6) topics.splice(0, topics.length, topic(chapter.topic));
  const gaps = topics.flatMap(o => o.t[3]).filter(q => /^\S{2,}$/.test(q[1].split('|')[0]));
  if (gaps.length < 4) return false;
  const [sentence, options, english, why] = freshTask(gaps, q => q[0]),
    right = options.split('|')[0],
    solution = sentence.replace('___', right);
  askWriting(WRITING_LEVELS[writingLevel()], {
    label: 'Complete the word. The first letter is given',
    big: `<span lang="de">${sentence.replace('___', right[0] + '___')}</span> <small>${english}</small>`,
    answers: [right, right.slice(1)],
    solution,
    why,
    speak: solution,
    hint: right.slice(0, 2)
  });
  return true;
}
const DICTATION_WORDS = [6, 8, 10, 13]; // the longest sentence at each level
function askDictation() {
  if (!state.snd) return false;
  const n = writingLevel(),
    level = WRITING_LEVELS[n],
    list = [
      ...SENTENCES.flatMap((s, a) => (LEVEL_OF_AREA[a] == level ? s : [])),
      ...CHAPTERS.filter(c => c.level == level).flatMap(c => c.sentences)
    ].filter(s => s[0].split(' ').length <= DICTATION_WORDS[n] && hasRecording(s[0]));
  if (list.length < 3) return false;
  const [german, english] = freshTask(list, s => 'ear ' + s[0]);
  askWriting(level, {
    label: 'Listen and write the sentence',
    big: '<button type="button" id="sp">Play again</button>',
    answers: [german],
    why: english,
    speak: german,
    hint: german.split(' ')[0],
    long: true,
    events: { '#sp': () => say(german) }
  });
  say(german);
  return true;
}
