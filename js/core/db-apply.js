/* ---------- db-apply.js: apply DB content and schedule background refresh ----------
   Loaded AFTER all js/data/ files but BEFORE state.js.
   On first visit: static files are used; a background fetch caches DB data for next visit.
   On next visit: cached data replaces the static arrays/objects via mutation. */

(function () {
  if (!WORTHELD_DB_URL) return; // no DB configured, use static files

  /* --- Try to apply cached data --- */
  try {
    const raw = sessionStorage.getItem(DB_CACHE_KEY);
    if (raw) {
      const cached = JSON.parse(raw);
      if (Date.now() - cached.ts < DB_CACHE_TTL) {
        applyDbData(cached.data);
        console.log('Wortheld: applied DB content from cache');
      }
    }
  } catch (e) {
    console.warn('Wortheld: cache read failed', e);
  }

  /* --- Schedule background fetch after game starts --- */
  setTimeout(backgroundFetch, 3000);

  /* ---------- Apply DB data by mutating existing globals in place ---------- */
  function applyDbData(data) {
    if (data.words) applyWords(data.words);
    if (data.sentences) applySentences(data.sentences);
    if (data.grammarTopics) applyGrammar(data.grammarTopics);
    if (data.grammarPath) applyGrammarPath(data.grammarPath);
    if (data.grammarGate) applyGrammarGate(data.grammarGate);
    if (data.readingTasks) applyReadingTasks(data.readingTasks);
    if (data.listeningTasks) applyListeningTasks(data.listeningTasks);
    if (data.writingTasks) applyWritingTasks(data.writingTasks);
    if (data.verbForms) applyVerbForms(data.verbForms);
    if (data.chapterWords) applyChapterWords(data.chapterWords);
    if (data.chapterTasks) applyChapterTasks(data.chapterTasks);
    if (data.verbPrepositions) applyVerbPrepositions(data.verbPrepositions);
    if (data.npcDialogues) applyNpcDialogues(data.npcDialogues);
    if (data.story) applyStory(data.story);
    if (data.grammarPool) applyGrammarPool(data.grammarPool);
    if (data.kapitel) applyKapitel(data.kapitel);
    if (data.kapitelWords) applyKapitelWords(data.kapitelWords);
    if (data.kapitelExercises) applyKapitelExercises(data.kapitelExercises);
    if (data.kapitelSentences) applyKapitelSentences(data.kapitelSentences);
    if (data.xpLevels) applyXpLevels(data.xpLevels);
  }

  function applyWords(rows) {
    // Clear and rebuild the WORDS array
    WORDS.length = 0;
    for (const r of rows) {
      WORDS.push({
        i: r.i,
        art: r.art,
        de: r.de,
        id: r.en,
        pl: r.pl,
        k: r.kind,
        full: (r.art ? r.art + ' ' : '') + r.de
      });
    }
  }

  function applySentences(rows) {
    SENTENCES.length = 0;
    for (const r of rows) {
      if (!SENTENCES[r.area_idx]) SENTENCES[r.area_idx] = [];
      SENTENCES[r.area_idx][r.position] = [r.de, r.en, r.tip];
    }
  }

  function applyGrammar(rows) {
    // Clear existing grammar topics (keep keys that come from chapters.js later)
    for (const k in GRAMMAR) delete GRAMMAR[k];
    for (const r of rows) {
      if (!GRAMMAR[r.key]) GRAMMAR[r.key] = [];
      GRAMMAR[r.key][r.topic_idx] = [r.title, r.explanation, r.examples, r.questions];
    }
  }

  function applyGrammarPath(rows) {
    GRAMMAR_PATH.length = 0;
    for (const r of rows) GRAMMAR_PATH.push([r.month_name, r.topic_ids]);
  }

  function applyGrammarGate(rows) {
    for (const k in GRAMMAR_GATE) delete GRAMMAR_GATE[k];
    for (const r of rows) GRAMMAR_GATE[r.level] = r.topic_ids;
  }

  function applyReadingTasks(rows) {
    READING_TASKS.length = 0;
    for (const r of rows)
      READING_TASKS.push({ level: r.level, title: r.title, text: r.body, questions: r.questions });
  }

  function applyListeningTasks(rows) {
    LISTENING_TASKS.length = 0;
    for (const r of rows)
      LISTENING_TASKS.push({
        level: r.level,
        voice: r.voice,
        title: r.title,
        text: r.body,
        questions: r.questions
      });
  }

  function applyWritingTasks(rows) {
    for (const k in WRITING_TASKS) delete WRITING_TASKS[k];
    const byLevel = {};
    for (const r of rows) {
      if (!byLevel[r.level]) byLevel[r.level] = [];
      byLevel[r.level].push(`${r.kind}|${r.task}|${r.answer}|${r.reason}`);
    }
    for (const [level, lines] of Object.entries(byLevel)) WRITING_TASKS[level] = lines.join('\n');
  }

  function applyVerbForms(rows) {
    if (!rows.length) return;
    // VERB_FORMS is a template literal string; rebuild it
    window.VERB_FORMS = rows
      .map(r => `${r.infinitive}|${r.en}|${r.du_present}|${r.er_preterite}|${r.er_perfect}`)
      .join('\n');
  }

  function applyChapterWords(rows) {
    if (typeof CHAPTER_WORDS === 'undefined') return;
    for (const k in CHAPTER_WORDS) delete CHAPTER_WORDS[k];
    for (const r of rows)
      CHAPTER_WORDS[r.chapter_id] = { title: r.title, n: r.nouns, v: r.verbs, a: r.adjectives, x: r.other };
  }

  function applyChapterTasks(rows) {
    if (typeof CHAPTER_TASKS === 'undefined') return;
    for (const k in CHAPTER_TASKS) delete CHAPTER_TASKS[k];
    for (const r of rows)
      CHAPTER_TASKS[r.chapter_id] = { rule: r.rule, q: r.questions, build: r.build, talk: r.talk };
  }

  function applyVerbPrepositions(rows) {
    if (typeof VERB_PREPOSITIONS === 'undefined') return;
    VERB_PREPOSITIONS.length = 0;
    for (const r of rows) VERB_PREPOSITIONS.push([r.title, r.questions]);
  }

  function applyNpcDialogues(rows) {
    if (typeof MORE_PEOPLE === 'undefined') return;
    for (const k in MORE_PEOPLE) delete MORE_PEOPLE[k];
    for (const r of rows) {
      if (!MORE_PEOPLE[r.place]) MORE_PEOPLE[r.place] = [];
      MORE_PEOPLE[r.place][r.position] = [r.name, r.hair, r.clothes, r.hat || 0, r.dialogues];
    }
  }

  function applyStory(rows) {
    const map = {};
    for (const r of rows) map[r.key] = r.data;
    if (map.cast && typeof CAST !== 'undefined') {
      for (const k in CAST) delete CAST[k];
      Object.assign(CAST, map.cast);
    }
    if (Array.isArray(map.story) && typeof STORY !== 'undefined') {
      STORY.length = 0;
      STORY.push(...map.story);
    }
    if (Array.isArray(map.diary) && typeof DIARY !== 'undefined') {
      DIARY.length = 0;
      DIARY.push(...map.diary);
    }
    if (map.helpers && typeof HELPERS !== 'undefined') {
      for (const k in HELPERS) delete HELPERS[k];
      Object.assign(HELPERS, map.helpers);
    }
  }

  /* ---------- Grammar pool: large exercise banks by category ---------- */
  function applyGrammarPool(rows) {
    window.GRAMMAR_POOL = {};
    for (const r of rows) {
      if (!window.GRAMMAR_POOL[r.category]) window.GRAMMAR_POOL[r.category] = [];
      window.GRAMMAR_POOL[r.category].push(r);
    }
  }

  /* ---------- Kapitel data (Netzwerk Neu A1) ---------- */
  function applyKapitel(rows) {
    window.KAPITEL_DATA = rows.sort((a, b) => a.sort_order - b.sort_order);
  }

  function applyKapitelWords(rows) {
    window.KAPITEL_WORDS_DB = {};
    for (const r of rows) {
      if (!window.KAPITEL_WORDS_DB[r.kapitel_id]) window.KAPITEL_WORDS_DB[r.kapitel_id] = [];
      window.KAPITEL_WORDS_DB[r.kapitel_id].push(r);
    }
  }

  function applyKapitelExercises(rows) {
    window.KAPITEL_EXERCISES = {};
    for (const r of rows) {
      if (!window.KAPITEL_EXERCISES[r.kapitel_id]) window.KAPITEL_EXERCISES[r.kapitel_id] = [];
      window.KAPITEL_EXERCISES[r.kapitel_id].push(r);
    }
  }

  function applyKapitelSentences(rows) {
    window.KAPITEL_SENTENCES = {};
    for (const r of rows) {
      if (!window.KAPITEL_SENTENCES[r.kapitel_id]) window.KAPITEL_SENTENCES[r.kapitel_id] = [];
      window.KAPITEL_SENTENCES[r.kapitel_id].push(r);
    }
  }

  function applyXpLevels(rows) {
    window.XP_LEVELS_DB = {};
    for (const r of rows) window.XP_LEVELS_DB[r.level] = r;
  }

  /* ---------- Background fetch from Supabase ---------- */
  function backgroundFetch() {
    if (!window.supabase) return;
    const client = window.supabase.createClient(WORTHELD_DB_URL, WORTHELD_DB_KEY);

    Promise.all([
      client.from('words').select('*').order('i'),
      client.from('sentences').select('*').order('area_idx,position'),
      client.from('grammar_topics').select('*'),
      client.from('grammar_path').select('*').order('position'),
      client.from('grammar_gate').select('*'),
      client.from('reading_tasks').select('*').order('id'),
      client.from('listening_tasks').select('*').order('id'),
      client.from('writing_tasks').select('*').order('id'),
      client.from('verb_forms').select('*'),
      client.from('chapter_words').select('*'),
      client.from('chapter_tasks').select('*'),
      client.from('verb_prepositions').select('*').order('id'),
      client.from('npc_dialogues').select('*').order('place,position'),
      client.from('story').select('*'),
      client.from('grammar_pool').select('*').order('category,id'),
      client.from('kapitel').select('*').order('sort_order'),
      client.from('kapitel_words').select('*').order('kapitel_id,id'),
      client.from('kapitel_exercises').select('*').order('kapitel_id,id'),
      client.from('kapitel_sentences').select('*').order('kapitel_id,id'),
      client.from('xp_levels').select('*').order('level')
    ])
      .then(results => {
        const failed = results.find(r => r.error);
        if (failed) throw failed.error;
        const data = {
          words: results[0].data,
          sentences: results[1].data,
          grammarTopics: results[2].data,
          grammarPath: results[3].data,
          grammarGate: results[4].data,
          readingTasks: results[5].data,
          listeningTasks: results[6].data,
          writingTasks: results[7].data,
          verbForms: results[8].data,
          chapterWords: results[9].data,
          chapterTasks: results[10].data,
          verbPrepositions: results[11].data,
          npcDialogues: results[12].data,
          story: results[13].data,
          grammarPool: results[14].data,
          kapitel: results[15].data,
          kapitelWords: results[16].data,
          kapitelExercises: results[17].data,
          kapitelSentences: results[18].data,
          xpLevels: results[19].data
        };
        try {
          sessionStorage.setItem(DB_CACHE_KEY, JSON.stringify({ ts: Date.now(), data }));
          console.log('Wortheld: DB cache updated for next visit');
        } catch (e) {
          console.warn('Wortheld: cache write failed', e);
        }
      })
      .catch(e => console.warn('Wortheld: background fetch failed', e));
  }
})();
