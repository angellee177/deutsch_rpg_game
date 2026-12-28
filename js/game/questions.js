/* ---------- Battle questions ----------
   Each question shows itself with present() and ends with result(). battle.miss ends it as a wrong answer when time runs out. */
const heading = label =>
    battle.blocking
      ? `<p class="strike">${t('monsterAttacks', { n: battle.n })}</p><p>${label}</p>`
      : `<p>${label}</p>`,
  reviewTag = (on, text) => (on ? `<span class="tag">${text || t('reviewWord')}</span> ` : ''),
  ruleOf = key => battle.rule[key];
const useGlass = (e, reveal) => {
  if (!state.lup) return;
  state.lup--;
  reveal();
  e.textContent = t('glassCount', { n: state.lup });
  e.disabled = true;
  save();
};
/* Potion, magnifying glass and running away. Not available while blocking. */
const toolButtons = glass =>
  battle.blocking
    ? ''
    : `<div class="row tools"><button id="pt" ${state.pot ? '' : 'disabled'}>${t('potionCount', { n: state.pot })}</button>${glass ? `<button id="lp" ${state.lup ? '' : 'disabled'}>${t('glassCount', { n: state.lup })}</button>` : ''}${battle.boss ? '' : `<button id="fl">${t('runAway')}</button>`}</div>`;
const toolEvents = reveal => ({
  '#pt': e => {
    potion();
    e.textContent = t('potionCount', { n: state.pot });
    e.disabled = !state.pot;
  },
  '#fl': () => explore(t('gotAway')),
  '#lp': e => useGlass(e, reveal)
});
const answerButtons = () => [...panelBox.querySelectorAll('.opts button')];

/* Questions with answers to choose from.
   {label, big, options, ok, explain, word, speak, layout, optionClass, events, onAnswer} */
function askChoice(q) {
  battle.done = 0;
  battle.ok = q.ok;
  battle.w = q.word || null;
  const finish = (right, note) => {
    for (const b of answerButtons()) {
      b.disabled = true;
      if (b.dataset.v == q.ok) b.classList.add('r');
    }
    q.onAnswer?.(right);
    result({
      right,
      note,
      explain: q.explain,
      word: q.word,
      speak: q.speak,
      isNew: q.isNew,
      silent: q.silent
    });
  };
  const wrong = () => shuffle(answerButtons().filter(b => b.dataset.v != q.ok && !b.disabled));
  battle.miss = note => finish(false, note);
  showPanel(
    `${heading(q.label)}${q.big}<div class="opts ${q.layout || ''}">${q.options.map(o => `<button data-v="${o}" class="${q.optionClass ? o : ''}">${o}</button>`).join('')}</div><div id="fb"></div>${toolButtons(q.options.length == 4)}`,
    {
      ...toolEvents(() =>
        wrong()
          .slice(0, 2)
          .forEach(b => (b.disabled = true))
      ),
      ...q.events,
      '[data-v]': e => {
        if (battle.done) return;
        const right = e.dataset.v == q.ok;
        if (!right) e.classList.add('f');
        finish(right);
      }
    }
  );
  if (state.bf.o && q.options.length == 4) wrong()[0].disabled = true;
  startTimer();
}

/* Which learned word to ask: mistakes and weak words come more often */
function pickWord(allowed = () => true) {
  const all = Object.keys(state.w)
      .map(Number)
      .filter(i => allowed(WORDS[i], state.w[i])),
    fresh = all.filter(i => i != lastWordIndex),
    ks = fresh.length ? fresh : all,
    course = new Set(chapterNow()?.words),
    wt = ks.map(
      i =>
        1 +
        state.w[i].p * 5 +
        (5 - state.w[i].s) * 0.7 +
        (areaOfWord(i) == questionArea() || course.has(i) ? 4 : 0)
    );
  let r = Math.random() * wt.reduce((a, b) => a + b, 0);
  for (let i = 0; i < ks.length; i++) if ((r -= wt[i]) <= 0) return (lastWordIndex = ks[i]);
  return (lastWordIndex = ks[0]);
}
const knowsTopic = k => CHARACTERS.some((n, i) => n.gr == k && state.npc[i]);
/* The owl boss eats every second vowel */
const eatLetters = s => {
  let n = 0;
  return s.replace(/[aeiouäöü]/gi, v => (n++ % 2 ? v : '_'));
};

/* ---------- Kapitel exercises from DB ---------- */
const currentKapitel = () => {
  if (!window.KAPITEL_DATA) return null;
  const area = questionArea();
  const chaptersForArea = window.KAPITEL_DATA.filter(k => k.area === area);
  return chaptersForArea.length ? chaptersForArea[randomInt(chaptersForArea.length)] : null;
};
const trackKapitel = (id, field, right) => {
  const r = (state.ks[id] = state.ks[id] || { q: 0, s: 0, t: 0 });
  r.t++;
  if (right) r[field]++;
};
function askKapitelQuick() {
  const kap = currentKapitel();
  if (!kap || !window.KAPITEL_EXERCISES?.[kap.id]) return false;
  const exercises = window.KAPITEL_EXERCISES[kap.id].filter(e => e.attack_type === 'quick');
  if (!exercises.length) return false;
  const e = exercises[randomInt(exercises.length)];
  const options =
    e.wrong_answers.length >= 2
      ? shuffle([e.correct_answer, ...e.wrong_answers])
      : shuffle([e.correct_answer, ...e.wrong_answers.slice(0, 2)]);
  askChoice({
    label: `<span class="tag">${kap.title_de}</span> ${e.prompt_en || e.exercise_type}`,
    big: `<p class="de" lang="de">${e.prompt_de}</p>`,
    options,
    ok: e.correct_answer,
    explain: e.explanation || `${e.prompt_de.replace('___', e.correct_answer)}`,
    speak: e.prompt_de.replace('___', e.correct_answer),
    layout: options.length === 3 ? 'three' : '',
    onAnswer: right => trackKapitel(kap.id, 'q', right)
  });
  return true;
}
function askKapitelStrong() {
  const kap = currentKapitel();
  if (!kap || !window.KAPITEL_EXERCISES?.[kap.id]) return false;
  const exercises = window.KAPITEL_EXERCISES[kap.id].filter(e => e.attack_type === 'strong');
  if (!exercises.length) return false;
  const e = exercises[randomInt(exercises.length)],
    kid = kap.id;
  const isGap = e.prompt_de.includes('___');
  askTyped({
    label: `<span class="tag">${kap.title_de}</span> ${e.prompt_en || t('typeTheAnswer')}`,
    big: isGap ? e.prompt_de : e.prompt_de,
    answer: e.correct_answer,
    check: a => {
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
      const right = norm(a) === norm(e.correct_answer);
      trackKapitel(kid, 's', right);
      return { right };
    },
    hint: e.hint || e.correct_answer.slice(0, 2),
    explain: e.explanation || `${e.prompt_de.replace('___', e.correct_answer)}`,
    speak: e.prompt_de.replace('___', e.correct_answer)
  });
  return true;
}
/* ---------- Grammar pool exercises from DB ---------- */
function askGrammarPoolQuick() {
  if (!window.GRAMMAR_POOL) return false;
  const cats = Object.keys(window.GRAMMAR_POOL);
  if (!cats.length) return false;
  const cat = cats[randomInt(cats.length)];
  const exercises = window.GRAMMAR_POOL[cat].filter(e => e.attack_type === 'quick');
  if (!exercises.length) return false;
  const e = exercises[randomInt(exercises.length)];
  const options =
    e.wrong_answers.length >= 2
      ? shuffle([e.correct_answer, ...e.wrong_answers])
      : shuffle([e.correct_answer, ...e.wrong_answers.slice(0, 2)]);
  askChoice({
    label: `<span class="tag">${cat}</span> ${e.prompt_en || e.exercise_type}`,
    big: `<p class="de" lang="de">${e.prompt_de}</p>`,
    options,
    ok: e.correct_answer,
    explain: e.explanation || `${e.prompt_de.replace('___', e.correct_answer)}`,
    speak: e.prompt_de.replace('___', e.correct_answer),
    layout: options.length === 3 ? 'three' : ''
  });
  return true;
}
function askGrammarPoolStrong() {
  if (!window.GRAMMAR_POOL) return false;
  const cats = Object.keys(window.GRAMMAR_POOL);
  if (!cats.length) return false;
  const cat = cats[randomInt(cats.length)];
  const exercises = window.GRAMMAR_POOL[cat].filter(e => e.attack_type === 'strong');
  if (!exercises.length) return false;
  const e = exercises[randomInt(exercises.length)];
  askTyped({
    label: `<span class="tag">${cat}</span> ${e.prompt_en || t('typeTheAnswer')}`,
    big: e.prompt_de,
    answer: e.correct_answer,
    check: a => {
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
      return { right: norm(a) === norm(e.correct_answer) };
    },
    hint: e.hint || e.correct_answer.slice(0, 2),
    explain: e.explanation || `${e.prompt_de.replace('___', e.correct_answer)}`,
    speak: e.prompt_de.replace('___', e.correct_answer)
  });
  return true;
}
/* Quick hit: a word, a plural, a capital letter or a grammar question */
function askQuestion() {
  if (!ruleOf('grammar') && !ruleOf('articles') && askChapter()) return;
  // Always try Kapitel exercise first when DB data is available
  if (askKapitelQuick()) return;
  // Try grammar pool
  if (Math.random() < 0.3 && askGrammarPoolQuick()) return;
  // Always try generated exercise — ensures variety even with few learned words
  if (typeof generateQuick === 'function') {
    const gen = generateQuick(questionArea());
    if (gen) {
      askChoice(gen);
      if (gen.onShow) gen.onShow();
      return;
    }
  }
  const topics = knownTopics(),
    z = Math.random();
  if (ruleOf('grammar') && topics.length) return askGrammar(pickTopic(topics));
  if (ruleOf('articles') && z < 0.6 && askArticle()) return;
  if (knowsTopic('k0') && z < 0.1 && askPlural()) return;
  if (knowsTopic('k1') && z >= 0.1 && z < 0.19) return askFindMistake();
  if (topics.length && z >= 0.19 && z < 0.5) return askGrammar(pickTopic(topics));
  askWord();
}
/* Questions of the course chapter: a new word, its grammar or a short exam text */
const NEW_WORDS_PER_BATTLE = 4;
function askChapter() {
  const chapter = chapterNow();
  if (!chapter) return false;
  const z = Math.random();
  if (z < 0.35) return askNewWord(chapter);
  if (z < 0.47) {
    askGrammar(topic(chapter.topic));
    return true;
  }
  if (z < 0.55) return askExamText(chapter);
  return false;
}
/* The first meeting with a word. A wrong answer costs nothing, and the word goes into the word book */
function askNewWord(chapter) {
  const unknown = chapter.words.filter(i => !state.w[i]);
  battle.newWords = battle.newWords || 0;
  if (!unknown.length || battle.newWords >= NEW_WORDS_PER_BATTLE) return false;
  battle.newWords++;
  const w = WORDS[unknown[randomInt(unknown.length)]],
    others = shuffle(WORDS.filter(z => z.k == w.k && z.i != w.i && z.id != w.id));
  askChoice({
    label: `<span class="tag">${t('newWordTag')}</span> ${chapterName(chapter)}. ${t('wrongGuessFree')}`,
    big: `<div class="word" lang="de">${wordHtml(w)}</div>`,
    options: shuffle([w, ...others.slice(0, 3)]).map(z => z.id),
    ok: w.id,
    explain: `${wordHtml(w)} = ${w.id}${w.pl ? `<br>Plural: die ${w.pl}` : ''}`,
    word: w,
    isNew: true,
    onAnswer: () => (state.w[w.i] = { s: 0, p: 0, n: day() + 1, v: 0 })
  });
  say(w.full);
  return true;
}
function askExamText(chapter) {
  if (ruleOf('timed')) return false;
  const tasks = EXAM_TASKS.filter(
      t =>
        (t.level == 'A2' || chapter.level == 'B1') &&
        (!isListening(t) || (state.snd && hasRecording(t.text, t.voice)))
    ),
    task = tasks[randomInt(tasks.length)],
    [question, answers, why] = task.questions[randomInt(task.questions.length)],
    play = () => say(task.text, task.voice),
    text = `<p class="examtext" lang="de">${task.text}</p>`,
    hear = isListening(task);
  askChoice({
    label: hear ? t('listenThenAnswer') : t('readThenAnswer'),
    big: `${hear ? '<button id="sp">Play again</button>' : text}<p class="de" lang="de">${question}</p>`,
    options: shuffle(answers),
    ok: answers[0],
    explain: `<span lang="de">${why}</span>${hear ? text : ''}`,
    layout: 'one',
    silent: true,
    events: { '#sp': play },
    onAnswer: stopSpeaking
  });
  if (hear) play();
  return true;
}
const pickTopic = topics => {
  const here = topics.filter(
    o => o.k == String(questionArea()) || (questionArea() == OFFICE && o.k == 'work')
  );
  const list = here.length && Math.random() < 0.5 ? here : topics;
  return list[randomInt(list.length)];
};
function askWord() {
  const w = WORDS[pickWord()],
    r = state.w[w.i],
    kinds = ['de', 'de'];
  if (r.s > 0) kinds.push('id', 'id');
  if (w.art) kinds.push('art', 'art');
  if (canHear(w.full) && state.snd && r.s > 0) kinds.push('ear');
  const kind = kinds[randomInt(kinds.length)],
    base = { word: w, explain: `${wordHtml(w)} = ${w.id}` },
    tag = reviewTag(r.p);
  if (kind == 'art')
    return askChoice({
      ...base,
      label: `${tag}${t('chooseArticleFor', { word: w.id })}`,
      big: `<div class="word" lang="de"><span aria-label="article">___</span> ${w.de}</div>`,
      options: ['der', 'die', 'das'],
      ok: w.art,
      layout: 'three',
      optionClass: 1
    });
  const f = kind == 'id' ? 'full' : 'id',
    others = shuffle(WORDS.filter(z => z.k == w.k && z.i != w.i && z.id != w.id)),
    eaten = ruleOf('letters') && kind == 'de';
  others.sort((a, b) => !!state.w[b.i] - !!state.w[a.i]);
  const shown =
    kind == 'id'
      ? w.id
      : kind == 'ear'
        ? `<button id="sp">${t('playAgain')}</button>`
        : eaten
          ? wordHtml({ ...w, de: eatLetters(w.de) })
          : wordHtml(w);
  askChoice({
    ...base,
    label: tag + { id: t('whatIsInGerman'), ear: t('listenThenChoose'), de: t('whatDoesItMean') }[kind],
    big: `<div class="word" lang="${kind == 'id' ? 'en' : 'de'}">${shown}</div>`,
    options: shuffle([w, ...others.slice(0, 3)]).map(z => z[f]),
    ok: w[f],
    events: { '#sp': () => say(w.full) }
  });
  if (kind != 'id' && !eaten) say(w.full);
}
/* Plural of a learned noun, with wrong endings that look possible */
function askPlural() {
  const i = pickWord((w, r) => w.pl && r);
  if (i === undefined) return false;
  const w = WORDS[i],
    d = w.de,
    E = /e$/.test(d),
    um = /eu/.test(d)
      ? d
      : d.replace(/(au|a|o|u)(?=[^aouäöü]*$)/, m => ({ au: 'äu', a: 'ä', o: 'ö', u: 'ü' })[m]),
    c = [
      d,
      d + (E ? 'n' : 'en'),
      d + (E ? 'r' : 'e'),
      /s$/.test(d) ? d + 'er' : d + 's',
      um,
      um + (E ? 'n' : 'e'),
      um + (E ? 'r' : 'er')
    ].filter((x, i, a) => x != w.pl && a.indexOf(x) == i);
  askChoice({
    label: `${reviewTag(state.w[i].p)}${t('choosePluralOf', { word: d, meaning: w.id })}`,
    big: '<div class="word" lang="de">viele ___</div>',
    options: shuffle([
      w.pl,
      ...(c[0] == d ? [d, ...shuffle(c.slice(1)).slice(0, 2)] : shuffle(c).slice(0, 3))
    ]),
    ok: w.pl,
    explain: pluralText(w),
    word: w,
    speak: 'die ' + w.pl
  });
  return true;
}
const pluralText = w => `${wordHtml(w)}, <b>die ${w.pl}</b> = ${w.id}`;
/* Find the noun that lost its capital */
function askFindMistake() {
  const pool = SENTENCES.slice(0, questionArea() + 1)
      .flat()
      .map(q => ({ q, t: q[0].split(' ') }))
      .map(o => ({
        ...o,
        n: o.t.map((x, i) => (i && /^[A-ZÄÖÜ]/.test(x) && x != 'Sie' ? i : 0)).filter(Boolean)
      }))
      .filter(o => o.n.length),
    o = pool[randomInt(pool.length)],
    i = o.n[randomInt(o.n.length)],
    good = o.t[i].replace(/[.,?!]/g, ''),
    tokens = [...o.t];
  tokens[i] = tokens[i][0].toLowerCase() + tokens[i].slice(1);
  askChoice({
    label: t('findMistake'),
    big: `<p class="de">${o.q[1]}</p>`,
    options: tokens,
    ok: tokens[i],
    explain: `${o.q[0]}<br>${t('nounCapital', { word: good })}`,
    speak: o.q[0],
    layout: 'flow'
  });
}
let lastGrammarQuestion = '';
function askGrammar(a) {
  const all = (a.id ? [a.t] : GRAMMAR[a])
      .flatMap(t => t[3].map(q => ({ q, t: t[0], k: q[0] })))
      .filter(c => c.k != lastGrammarQuestion),
    re = all.filter(c => state.g[c.k]),
    c = re.length && Math.random() < 0.5 ? re[randomInt(re.length)] : all[randomInt(all.length)],
    [s, o, id, why] = c.q,
    op = o.split('|'),
    full = s.replace('___', op[0]);
  lastGrammarQuestion = c.k;
  askChoice({
    label: reviewTag(state.g[c.k], t('reviewQuestion')) + c.t,
    big: `<p class="de" lang="de">${s}</p><p>${id}</p>`,
    options: shuffle(op),
    ok: op[0],
    explain: `${full}<br>${why}`,
    speak: full,
    layout: 'three',
    onAnswer: right => (right ? delete state.g[c.k] : (state.g[c.k] = 1))
  });
}

/* Typed answers: ue/oe/ae/ss are accepted, nouns need their capital */
const ARTICLE = /^(der|die|das)\s+/i,
  tidy = s => s.trim().replace(/\s+/g, ' '),
  normalise = s =>
    s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
/* Returns {right, part, note}. part: the word is right but the article or capital is not, so the hit is weaker */
function checkTyped(answer, want, article) {
  const given = answer.match(ARTICLE)?.[1].toLowerCase(),
    a = answer.replace(ARTICLE, ''),
    full = (article ? article + ' ' : '') + want;
  if (normalise(a) != normalise(want)) return { right: false };
  const capital = /^[A-ZÄÖÜ]/;
  if (want.split(' ').some((p, i) => capital.test(p) && !capital.test(a.split(' ')[i])))
    return {
      right: true,
      part: 1,
      note: t('wordRightButCapital', { full })
    };
  if (article && given != article)
    return ruleOf('articles')
      ? { right: false, note: t('wordRightArticleMissingBoss', { full }) }
      : {
          right: true,
          part: 1,
          note: given ? t('wordRightButArticleWrong', { full }) : t('wordRightButArticleMissing', { full })
        };
  return {
    right: true,
    note: a.toLowerCase() != want.toLowerCase() ? t('properSpelling', { word: want }) : ''
  };
}
/* {label, big, check, hint, explain, word, speak, long, events, onMiss}. long: a whole sentence, so a bigger field and more time */
function askTyped(q) {
  battle.done = 0;
  battle.ok = q.answer;
  battle.w = q.word || null;
  const finish = o => {
    for (const e of panelBox.querySelectorAll('form *, [data-c]')) e.disabled = true;
    result({ explain: q.explain, word: q.word, speak: q.speak, ...o });
  };
  battle.long = !!q.long;
  battle.miss = note => {
    q.onMiss?.();
    finish({ right: false, note });
  };
  const field =
    'id="ans" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Answer"';
  showPanel(
    `${heading(q.label)}<p class="word${q.long || q.big.length > 60 ? ' sentence' : ''}">${q.big}</p><form class="row" id="fm">${q.long ? `<textarea ${field} rows="2" lang="de"></textarea>` : `<input ${field}>`}<button class="go">${t('attack')}</button></form>${q.hint ? umlautKeys() : ''}<div id="fb"></div>${toolButtons(q.hint)}`,
    {
      ...toolEvents(() => {
        $('ans').placeholder = t('startsWith', { hint: q.hint });
        $('ans').focus();
      }),
      ...q.events
    }
  );
  if (q.hint) connectUmlauts($('ans'), panelBox);
  $('ans').focus();
  $('ans').onkeydown = e => {
    if (!q.long || e.key != 'Enter' || e.isComposing) return;
    e.preventDefault();
    $('fm').requestSubmit();
  };
  $('fm').onsubmit = e => {
    e.preventDefault();
    const a = tidy($('ans').value);
    if (!battle.done && a) finish(q.check(a));
  };
  startTimer();
}
/* Type a word you have already answered once, or its plural. The other strong questions are in writing.js */
const readyToType = (w, r) => r.s > 0;
function askWordTyped() {
  const w = WORDS[pickWord(readyToType)],
    r = state.w[w.i],
    tag = reviewTag(r.p);
  if (w.pl && knowsTopic('k0') && Math.random() < 0.25)
    return askTyped({
      label: tag + t('typePlural'),
      big: `viele ___ <small>(${w.de})</small>`,
      answer: w.pl,
      check: a => checkTyped(a, w.pl),
      hint: w.pl.slice(0, 2),
      explain: pluralText(w),
      word: w,
      speak: 'die ' + w.pl
    });
  askTyped({
    label: tag + (w.art ? t('typeWithDDD') : t('typeInGerman')),
    big: w.id,
    answer: w.full,
    check: a => checkTyped(a, w.de, w.art),
    hint: w.de.slice(0, 2),
    explain: `${wordHtml(w)} = ${w.id}`,
    word: w
  });
}
/* The Wortkaiser stole the articles */
function askArticle() {
  const i = pickWord(w => w.art);
  if (i === undefined) return false;
  const w = WORDS[i];
  askTyped({
    label: `${reviewTag(state.w[i].p)}${t('typeStolenArticle', { word: w.id })}`,
    big: `___ ${w.de}`,
    answer: w.art,
    check: a => ({ right: a.toLowerCase() == w.art }),
    explain: `${wordHtml(w)} = ${w.id}`,
    word: w
  });
  return true;
}
/* Special: sentences come from the newest area whose lessons are finished */
function sentenceArea() {
  let a = questionArea();
  if (lessonsDone(a) == lessonsTotal(a)) return a;
  for (a = a == OFFICE ? Math.min(state.top || 0, 8) : a - 1; a >= 0; a--)
    if (lessonsDone(a) == lessonsTotal(a)) return a;
  return -1;
}
function askSentence() {
  battle.done = 0;
  battle.w = null;
  // Try generated sentence (K7-K12) ~30% of the time, then Kapitel, then static
  const genSent =
    Math.random() < 0.3 && typeof generateSentence === 'function' ? generateSentence(questionArea()) : null;
  const kap = currentKapitel();
  const kapSents = kap && window.KAPITEL_SENTENCES?.[kap.id];
  const chapter = chapterNow(),
    list = genSent
      ? [genSent]
      : kapSents
        ? kapSents.map(s => [s.de, s.en, s.tip])
        : chapter && Math.random() < 0.5
          ? chapter.sentences
          : SENTENCES[Math.max(0, sentenceArea())],
    [de, id, tip] = list[randomInt(list.length)],
    end = de.slice(-1),
    tk = de.slice(0, -1).split(' '),
    got = [];
  let mix = shuffle(tk);
  if (mix.join() == tk.join()) mix.reverse();
  battle.ok = de;
  const finish = (right, note) => {
    for (const b of panelBox.querySelectorAll('#ln button,#bk button,#ck')) b.disabled = true;
    result({ right, note, explain: `${de}<br>${tip}`, speak: de });
  };
  battle.miss = note => finish(false, note);
  showPanel(
    `${heading(t('buildSentence'))}<p class="de">${id}</p><div class="row line" id="ln"></div><div class="row" id="bk"></div><div class="row" style="margin-top:10px"><button class="go" id="ck" disabled>${t('attack')}</button></div><div id="fb"></div>${toolButtons()}`,
    {
      ...toolEvents(),
      '#ck': () => !battle.done && finish(got.map(i => mix[i]).join(' ') == tk.join(' '))
    }
  );
  const draw = () => {
    $('ln').innerHTML =
      got.map(i => `<button data-g="${i}">${mix[i]}</button>`).join('') +
      (got.length == mix.length ? `<b>${end}</b>` : '');
    $('bk').innerHTML = mix
      .map((w, i) => (got.includes(i) ? '' : `<button data-b="${i}">${w}</button>`))
      .join('');
    $('ck').disabled = got.length < mix.length;
    const move = (attribute, action) => {
      for (const b of panelBox.querySelectorAll(`[data-${attribute}]`))
        b.onclick = () => {
          if (battle.done) return;
          action(+b.dataset[attribute]);
          draw();
        };
    };
    move('g', i => got.splice(got.indexOf(i), 1));
    move('b', i => got.push(i));
  };
  draw();
  startTimer();
}
