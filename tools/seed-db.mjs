#!/usr/bin/env node
/**
 * Seed script: loads Wortheld's JS data files, extracts all content,
 * and inserts it into Supabase tables.
 *
 * Usage:
 *   SUPABASE_URL=https://xxx.supabase.co SUPABASE_KEY=eyJ... node tools/seed-db.mjs
 *
 * The SUPABASE_KEY must be a service_role key (not anon) to bypass RLS for writes.
 */
import { createClient } from '@supabase/supabase-js';
import { createContext, runInContext } from 'node:vm';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_KEY;
if (!SUPABASE_URL || !SUPABASE_KEY) {
  console.error('Set SUPABASE_URL and SUPABASE_KEY (service_role) environment variables.');
  process.exit(1);
}
const db = createClient(SUPABASE_URL, SUPABASE_KEY);

/* ---------- 1. Load all JS data files in index.html order ---------- */
function loadData() {
  const ctx = createContext({
    console,
    window: {},
    matchMedia: () => ({ matches: false }),
    document: { getElementById: () => null },
    performance: { now: () => 0 },
    addEventListener: () => {},
    setTimeout: () => {},
    Map, Set, Promise, Array, Object, Number, Math, JSON, String, RegExp, Error, TypeError
  });
  ctx.window = ctx;

  const dataFiles = [
    'world_data.js',
    'js/core/helpers.js',
    'js/data/content-a1.js',
    'js/data/content-a2-b2.js',
    'js/data/training.js',
    'js/data/speaking-phrases.js',
    'js/data/town.js',
    'js/data/items.js',
    'js/data/people.js',
    'js/data/gear.js',
    'js/data/houses.js',
    'js/data/cities.js',
    'js/data/jungle.js',
    'js/data/office.js',
    'js/data/grammar-topics.js',
    'js/data/maps.js',
    'js/data/chapter-words.js',
    'js/data/chapter-tasks.js',
    'js/data/chapters.js',
    'js/data/exam-tasks.js',
    'js/data/writing-tasks.js',
    'js/data/story.js',
    'js/data/voices.js',
    'js/data/fish.js',
    'js/data/bag.js'
  ];

  for (const file of dataFiles) {
    try {
      const code = readFileSync(join(ROOT, file), 'utf8');
      runInContext(code, ctx, { filename: file });
    } catch (e) {
      console.warn(`  Skipped ${file}: ${e.message}`);
    }
  }

  return runInContext(
    `({
      WORDS, SENTENCES, GRAMMAR, GRAMMAR_PATH, GRAMMAR_GATE, LEVEL_GATE_AREA,
      AREAS, CHARACTERS,
      READING_TASKS, LISTENING_TASKS,
      WRITING_KINDS, WRITING_TASKS, VERB_FORMS: typeof VERB_FORMS !== 'undefined' ? VERB_FORMS : null,
      CHAPTER_WORDS, CHAPTER_TASKS, VERB_PREPOSITIONS,
      MORE_PEOPLE: typeof MORE_PEOPLE !== 'undefined' ? MORE_PEOPLE : {},
      CAST: typeof CAST !== 'undefined' ? CAST : {},
      STORY: typeof STORY !== 'undefined' ? STORY : [],
      DIARY: typeof DIARY !== 'undefined' ? DIARY : [],
      HELPERS: typeof HELPERS !== 'undefined' ? HELPERS : {},
      NO_HELPERS: typeof NO_HELPERS !== 'undefined' ? NO_HELPERS : null,
      HELPER_POWER: typeof HELPER_POWER !== 'undefined' ? HELPER_POWER : 0.1,
      STORY_COINS: typeof STORY_COINS !== 'undefined' ? STORY_COINS : 0,
      PAGE_COINS: typeof PAGE_COINS !== 'undefined' ? PAGE_COINS : 0,
      CHAPTERS: typeof CHAPTERS !== 'undefined' ? CHAPTERS : []
    })`,
    ctx
  );
}

/* ---------- 2. Helpers ---------- */
async function truncateAll() {
  // Each table has a different PK column; delete all rows using a filter that matches everything
  const deletes = {
    words: 'i', sentences: 'area_idx', grammar_topics: 'key',
    grammar_path: 'position', grammar_gate: 'level',
    reading_tasks: 'id', listening_tasks: 'id', writing_tasks: 'id',
    verb_forms: 'infinitive', chapter_words: 'chapter_id', chapter_tasks: 'chapter_id',
    verb_prepositions: 'id', npc_dialogues: 'id', story: 'key'
  };
  for (const [table, col] of Object.entries(deletes)) {
    // gte on text columns matches everything; for int columns neq works
    try {
      await db.from(table).delete().neq(col, '___impossible___');
    } catch (e) {
      // If text filter fails on int column, try int filter
      try { await db.from(table).delete().gte(col, -999999); } catch {}
    }
  }
}

async function insert(table, rows) {
  if (!rows.length) return;
  // Supabase has a 1000-row limit per insert
  for (let i = 0; i < rows.length; i += 500) {
    const batch = rows.slice(i, i + 500);
    const { error } = await db.from(table).insert(batch);
    if (error) {
      console.error(`  ERROR inserting into ${table}:`, error.message);
      console.error('  First row:', JSON.stringify(batch[0]).slice(0, 200));
      throw error;
    }
  }
  console.log(`  ${table}: ${rows.length} rows`);
}

/* ---------- 3. Determine word source ---------- */
function wordSource(i, chaptersLen) {
  if (i < 60) return 'core';
  if (i < 180) return 'a2-b2';
  if (i < 220) return 'office';
  return 'chapter';
}

/* ---------- 4. Seed each table ---------- */
async function seed() {
  console.log('Loading JS data files...');
  const D = loadData();
  console.log(`  Loaded: ${D.WORDS.length} words, ${Object.keys(D.GRAMMAR).length} grammar keys`);

  console.log('Clearing existing data...');
  await truncateAll();

  console.log('Seeding...');

  // --- WORDS ---
  await insert(
    'words',
    D.WORDS.map(w => ({
      i: w.i,
      art: w.art || '',
      de: w.de,
      en: w.id,
      pl: w.pl || '',
      kind: w.k || 'n',
      source: wordSource(w.i)
    }))
  );

  // --- SENTENCES ---
  const sentenceRows = [];
  for (let a = 0; a < D.SENTENCES.length; a++) {
    if (!D.SENTENCES[a]) continue;
    for (let p = 0; p < D.SENTENCES[a].length; p++) {
      const s = D.SENTENCES[a][p];
      if (!s) continue;
      sentenceRows.push({ area_idx: a, position: p, de: s[0], en: s[1], tip: s[2] || '' });
    }
  }
  await insert('sentences', sentenceRows);

  // --- GRAMMAR_TOPICS ---
  const grammarRows = [];
  for (const [key, topics] of Object.entries(D.GRAMMAR)) {
    for (let idx = 0; idx < topics.length; idx++) {
      const t = topics[idx];
      grammarRows.push({
        key,
        topic_idx: idx,
        title: t[0],
        explanation: t[1],
        examples: t[2],
        questions: t[3]
      });
    }
  }
  await insert('grammar_topics', grammarRows);

  // --- GRAMMAR_PATH ---
  const pathRows = D.GRAMMAR_PATH.map((p, i) => ({
    position: i,
    month_name: p[0],
    topic_ids: p[1]
  }));
  await insert('grammar_path', pathRows);

  // --- GRAMMAR_GATE ---
  if (D.GRAMMAR_GATE) {
    const gateRows = Object.entries(D.GRAMMAR_GATE).map(([level, ids]) => ({
      level,
      topic_ids: ids
    }));
    await insert('grammar_gate', gateRows);
  }

  // --- READING_TASKS ---
  await insert(
    'reading_tasks',
    D.READING_TASKS.map(t => ({
      level: t.level,
      title: t.title,
      body: t.text,
      questions: t.questions
    }))
  );

  // --- LISTENING_TASKS ---
  await insert(
    'listening_tasks',
    D.LISTENING_TASKS.map(t => ({
      level: t.level,
      voice: t.voice || 'man',
      title: t.title,
      body: t.text,
      questions: t.questions
    }))
  );

  // --- WRITING_TASKS ---
  const writingRows = [];
  for (const [level, raw] of Object.entries(D.WRITING_TASKS)) {
    for (const line of raw.split('\n')) {
      const parts = line.split('|');
      if (parts.length >= 4) {
        writingRows.push({
          level,
          kind: parts[0].trim(),
          task: parts[1].trim(),
          answer: parts[2].trim(),
          reason: parts[3].trim()
        });
      }
    }
  }
  await insert('writing_tasks', writingRows);

  // --- VERB_FORMS ---
  if (D.VERB_FORMS) {
    const verbRows = [];
    const raw = typeof D.VERB_FORMS === 'string' ? D.VERB_FORMS : '';
    if (raw) {
      for (const line of raw.split('\n')) {
        const parts = line.split('|');
        if (parts.length >= 5) {
          verbRows.push({
            infinitive: parts[0].trim(),
            en: parts[1].trim(),
            du_present: parts[2].trim(),
            er_preterite: parts[3].trim(),
            er_perfect: parts[4].trim()
          });
        }
      }
    }
    if (verbRows.length) await insert('verb_forms', verbRows);
    else console.log('  verb_forms: 0 rows (VERB_FORMS not a string)');
  }

  // --- CHAPTER_WORDS ---
  if (D.CHAPTER_WORDS) {
    const cwRows = Object.entries(D.CHAPTER_WORDS).map(([id, c]) => ({
      chapter_id: id,
      title: c.title,
      nouns: c.n || '',
      verbs: c.v || '',
      adjectives: c.a || '',
      other: c.x || ''
    }));
    await insert('chapter_words', cwRows);
  }

  // --- CHAPTER_TASKS ---
  if (D.CHAPTER_TASKS) {
    const ctRows = Object.entries(D.CHAPTER_TASKS).map(([id, c]) => ({
      chapter_id: id,
      rule: c.rule,
      questions: c.q,
      build: c.build,
      talk: c.talk
    }));
    await insert('chapter_tasks', ctRows);
  }

  // --- VERB_PREPOSITIONS ---
  if (D.VERB_PREPOSITIONS) {
    const vpRows = D.VERB_PREPOSITIONS.map(([title, q]) => ({
      title,
      questions: q
    }));
    await insert('verb_prepositions', vpRows);
  }

  // --- NPC_DIALOGUES ---
  if (D.MORE_PEOPLE && Object.keys(D.MORE_PEOPLE).length) {
    const npcRows = [];
    for (const [place, people] of Object.entries(D.MORE_PEOPLE)) {
      for (let pos = 0; pos < people.length; pos++) {
        const p = people[pos];
        // Format: [name, hair, clothes, hat_or_0, [dialogues]]
        const dialogues = (p[4] || []).map(d => {
          if (typeof d === 'string') {
            const parts = d.split('|');
            return [parts[0], parts[1], [parts[2], parts[3], parts[4]], parts[5] || ''];
          }
          return d;
        });
        npcRows.push({
          place,
          position: pos,
          name: p[0],
          hair: p[1] || '',
          clothes: p[2] || '',
          hat: p[3] || null,
          dialogues
        });
      }
    }
    await insert('npc_dialogues', npcRows);
  }

  // --- STORY ---
  const storyRows = [
    { key: 'cast', data: D.CAST },
    { key: 'story', data: D.STORY },
    { key: 'diary', data: D.DIARY },
    { key: 'helpers', data: D.HELPERS || {} },
    { key: 'constants', data: { HELPER_POWER: D.HELPER_POWER, STORY_COINS: D.STORY_COINS, PAGE_COINS: D.PAGE_COINS } }
  ];
  if (D.NO_HELPERS) storyRows.push({ key: 'no_helpers', data: D.NO_HELPERS });
  await insert('story', storyRows);

  console.log('\nDone! All content seeded.');
}

seed().catch(e => {
  console.error('Seed failed:', e);
  process.exit(1);
});
