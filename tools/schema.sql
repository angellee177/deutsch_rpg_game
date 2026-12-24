-- Wortheld: Supabase schema for German learning content
-- Run this in the Supabase SQL Editor to create all tables.

-- ============================================================
-- WORDS: each row is one vocabulary item
-- ============================================================
CREATE TABLE words (
  i       INT PRIMARY KEY,
  art     TEXT NOT NULL DEFAULT '',
  de      TEXT NOT NULL,
  en      TEXT NOT NULL,
  pl      TEXT NOT NULL DEFAULT '',
  kind    CHAR(1) NOT NULL DEFAULT 'n',
  source  TEXT NOT NULL DEFAULT 'core'
);

-- ============================================================
-- SENTENCES: grouped by area index
-- ============================================================
CREATE TABLE sentences (
  area_idx  INT NOT NULL,
  position  INT NOT NULL,
  de        TEXT NOT NULL,
  en        TEXT NOT NULL,
  tip       TEXT NOT NULL DEFAULT '',
  PRIMARY KEY (area_idx, position)
);

-- ============================================================
-- GRAMMAR_TOPICS: keyed by group + index within group
-- ============================================================
CREATE TABLE grammar_topics (
  key        TEXT NOT NULL,
  topic_idx  INT NOT NULL,
  title      TEXT NOT NULL,
  explanation TEXT NOT NULL,
  examples   JSONB NOT NULL DEFAULT '[]',
  questions  JSONB NOT NULL DEFAULT '[]',
  PRIMARY KEY (key, topic_idx)
);

-- ============================================================
-- GRAMMAR_PATH: 6-month learning progression order
-- ============================================================
CREATE TABLE grammar_path (
  position    INT PRIMARY KEY,
  month_name  TEXT NOT NULL,
  topic_ids   JSONB NOT NULL DEFAULT '[]'
);

-- ============================================================
-- GRAMMAR_GATE: topics required per CEFR level to advance
-- ============================================================
CREATE TABLE grammar_gate (
  level      TEXT PRIMARY KEY,
  topic_ids  JSONB NOT NULL DEFAULT '[]'
);

-- ============================================================
-- READING_TASKS: exam-style reading comprehension
-- ============================================================
CREATE TABLE reading_tasks (
  id         SERIAL PRIMARY KEY,
  level      TEXT NOT NULL,
  title      TEXT NOT NULL,
  body       TEXT NOT NULL,
  questions  JSONB NOT NULL DEFAULT '[]'
);

-- ============================================================
-- LISTENING_TASKS: exam-style listening comprehension
-- ============================================================
CREATE TABLE listening_tasks (
  id         SERIAL PRIMARY KEY,
  level      TEXT NOT NULL,
  voice      TEXT NOT NULL DEFAULT 'man',
  title      TEXT NOT NULL,
  body       TEXT NOT NULL,
  questions  JSONB NOT NULL DEFAULT '[]'
);

-- ============================================================
-- WRITING_TASKS: typed answer practice
-- ============================================================
CREATE TABLE writing_tasks (
  id         SERIAL PRIMARY KEY,
  level      TEXT NOT NULL,
  kind       TEXT NOT NULL,
  task       TEXT NOT NULL,
  answer     TEXT NOT NULL,
  reason     TEXT NOT NULL DEFAULT ''
);

-- ============================================================
-- VERB_FORMS: conjugation lookup table
-- ============================================================
CREATE TABLE verb_forms (
  infinitive    TEXT PRIMARY KEY,
  en            TEXT NOT NULL,
  du_present    TEXT NOT NULL,
  er_preterite  TEXT NOT NULL,
  er_perfect    TEXT NOT NULL
);

-- ============================================================
-- CHAPTER_WORDS: raw chapter vocabulary (24 chapters)
-- ============================================================
CREATE TABLE chapter_words (
  chapter_id  TEXT PRIMARY KEY,
  title       TEXT NOT NULL,
  nouns       TEXT NOT NULL DEFAULT '',
  verbs       TEXT NOT NULL DEFAULT '',
  adjectives  TEXT NOT NULL DEFAULT '',
  other       TEXT NOT NULL DEFAULT ''
);

-- ============================================================
-- CHAPTER_TASKS: grammar rules, questions, sentences per chapter
-- ============================================================
CREATE TABLE chapter_tasks (
  chapter_id  TEXT PRIMARY KEY,
  rule        TEXT NOT NULL,
  questions   TEXT NOT NULL,
  build       TEXT NOT NULL,
  talk        TEXT NOT NULL
);

-- ============================================================
-- VERB_PREPOSITIONS: fixed verb+preposition combinations
-- ============================================================
CREATE TABLE verb_prepositions (
  id          SERIAL PRIMARY KEY,
  title       TEXT NOT NULL,
  questions   TEXT NOT NULL
);

-- ============================================================
-- NPC_DIALOGUES: city folk conversations
-- ============================================================
CREATE TABLE npc_dialogues (
  id          SERIAL PRIMARY KEY,
  place       TEXT NOT NULL,
  position    INT NOT NULL,
  name        TEXT NOT NULL,
  hair        TEXT NOT NULL DEFAULT '',
  clothes     TEXT NOT NULL DEFAULT '',
  hat         TEXT,
  dialogues   JSONB NOT NULL DEFAULT '[]'
);
CREATE INDEX idx_npc_place ON npc_dialogues(place);

-- ============================================================
-- STORY: narrative content (key-value store)
-- ============================================================
CREATE TABLE story (
  key   TEXT PRIMARY KEY,
  data  JSONB NOT NULL
);

-- ============================================================
-- KAPITEL: the 12 Netzwerk Neu A1 chapters
-- ============================================================
CREATE TABLE kapitel (
  id          TEXT PRIMARY KEY,
  cefr_level  TEXT NOT NULL DEFAULT 'A1',
  number      INT NOT NULL,
  title_de    TEXT NOT NULL,
  title_en    TEXT NOT NULL,
  wortschatz  TEXT[] NOT NULL DEFAULT '{}',
  grammatik   TEXT[] NOT NULL DEFAULT '{}',
  area        INT NOT NULL DEFAULT 0,
  sort_order  INT NOT NULL
);

-- ============================================================
-- KAPITEL_WORDS: Lernwortschatz per chapter
-- ============================================================
CREATE TABLE kapitel_words (
  id          SERIAL PRIMARY KEY,
  kapitel_id  TEXT NOT NULL REFERENCES kapitel(id),
  art         TEXT NOT NULL DEFAULT '',
  de          TEXT NOT NULL,
  en          TEXT NOT NULL,
  pl          TEXT NOT NULL DEFAULT '',
  kind        CHAR(1) NOT NULL DEFAULT 'n',
  difficulty  INT NOT NULL DEFAULT 1,
  example_de  TEXT NOT NULL DEFAULT '',
  example_en  TEXT NOT NULL DEFAULT ''
);
CREATE INDEX idx_kw_kapitel ON kapitel_words(kapitel_id);

-- ============================================================
-- KAPITEL_EXERCISES: Netzwerk-style exercises per chapter
-- ============================================================
CREATE TABLE kapitel_exercises (
  id              SERIAL PRIMARY KEY,
  kapitel_id      TEXT NOT NULL REFERENCES kapitel(id),
  exercise_type   TEXT NOT NULL,
  prompt_de       TEXT NOT NULL,
  prompt_en       TEXT NOT NULL DEFAULT '',
  correct_answer  TEXT NOT NULL,
  wrong_answers   JSONB NOT NULL DEFAULT '[]',
  hint            TEXT NOT NULL DEFAULT '',
  explanation     TEXT NOT NULL DEFAULT '',
  difficulty      INT NOT NULL DEFAULT 1,
  attack_type     TEXT NOT NULL DEFAULT 'quick'
);
CREATE INDEX idx_ke_kapitel ON kapitel_exercises(kapitel_id);
CREATE INDEX idx_ke_attack ON kapitel_exercises(attack_type);

-- ============================================================
-- KAPITEL_SENTENCES: sentences for Special attack (word ordering)
-- ============================================================
CREATE TABLE kapitel_sentences (
  id          SERIAL PRIMARY KEY,
  kapitel_id  TEXT NOT NULL REFERENCES kapitel(id),
  de          TEXT NOT NULL,
  en          TEXT NOT NULL,
  tip         TEXT NOT NULL DEFAULT '',
  difficulty  INT NOT NULL DEFAULT 1
);
CREATE INDEX idx_ks_kapitel ON kapitel_sentences(kapitel_id);

-- ============================================================
-- GRAMMAR_POOL: large exercise pools by grammar category
-- ============================================================
CREATE TABLE grammar_pool (
  id              SERIAL PRIMARY KEY,
  category        TEXT NOT NULL,
  exercise_type   TEXT NOT NULL,
  prompt_de       TEXT NOT NULL,
  prompt_en       TEXT NOT NULL DEFAULT '',
  correct_answer  TEXT NOT NULL,
  wrong_answers   JSONB NOT NULL DEFAULT '[]',
  hint            TEXT NOT NULL DEFAULT '',
  explanation     TEXT NOT NULL DEFAULT '',
  difficulty      INT NOT NULL DEFAULT 1,
  attack_type     TEXT NOT NULL DEFAULT 'quick'
);
CREATE INDEX idx_gp_category ON grammar_pool(category);
CREATE INDEX idx_gp_attack ON grammar_pool(attack_type);

-- ============================================================
-- XP_LEVELS: progressive XP requirements per level
-- ============================================================
CREATE TABLE xp_levels (
  level        INT PRIMARY KEY,
  xp_required  INT NOT NULL,
  hp_bonus     INT NOT NULL DEFAULT 0
);

-- ============================================================
-- Enable anonymous read access (no RLS)
-- ============================================================
ALTER TABLE words ENABLE ROW LEVEL SECURITY;
ALTER TABLE sentences ENABLE ROW LEVEL SECURITY;
ALTER TABLE grammar_topics ENABLE ROW LEVEL SECURITY;
ALTER TABLE grammar_path ENABLE ROW LEVEL SECURITY;
ALTER TABLE grammar_gate ENABLE ROW LEVEL SECURITY;
ALTER TABLE reading_tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE listening_tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE writing_tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE verb_forms ENABLE ROW LEVEL SECURITY;
ALTER TABLE chapter_words ENABLE ROW LEVEL SECURITY;
ALTER TABLE chapter_tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE verb_prepositions ENABLE ROW LEVEL SECURITY;
ALTER TABLE npc_dialogues ENABLE ROW LEVEL SECURITY;
ALTER TABLE story ENABLE ROW LEVEL SECURITY;

ALTER TABLE grammar_pool ENABLE ROW LEVEL SECURITY;
ALTER TABLE kapitel ENABLE ROW LEVEL SECURITY;
ALTER TABLE kapitel_words ENABLE ROW LEVEL SECURITY;
ALTER TABLE kapitel_exercises ENABLE ROW LEVEL SECURITY;
ALTER TABLE kapitel_sentences ENABLE ROW LEVEL SECURITY;
ALTER TABLE xp_levels ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read" ON grammar_pool FOR SELECT USING (true);
CREATE POLICY "Public read" ON kapitel FOR SELECT USING (true);
CREATE POLICY "Public read" ON kapitel_words FOR SELECT USING (true);
CREATE POLICY "Public read" ON kapitel_exercises FOR SELECT USING (true);
CREATE POLICY "Public read" ON kapitel_sentences FOR SELECT USING (true);
CREATE POLICY "Public read" ON xp_levels FOR SELECT USING (true);
CREATE POLICY "Public read" ON words FOR SELECT USING (true);
CREATE POLICY "Public read" ON sentences FOR SELECT USING (true);
CREATE POLICY "Public read" ON grammar_topics FOR SELECT USING (true);
CREATE POLICY "Public read" ON grammar_path FOR SELECT USING (true);
CREATE POLICY "Public read" ON grammar_gate FOR SELECT USING (true);
CREATE POLICY "Public read" ON reading_tasks FOR SELECT USING (true);
CREATE POLICY "Public read" ON listening_tasks FOR SELECT USING (true);
CREATE POLICY "Public read" ON writing_tasks FOR SELECT USING (true);
CREATE POLICY "Public read" ON verb_forms FOR SELECT USING (true);
CREATE POLICY "Public read" ON chapter_words FOR SELECT USING (true);
CREATE POLICY "Public read" ON chapter_tasks FOR SELECT USING (true);
CREATE POLICY "Public read" ON verb_prepositions FOR SELECT USING (true);
CREATE POLICY "Public read" ON npc_dialogues FOR SELECT USING (true);
CREATE POLICY "Public read" ON story FOR SELECT USING (true);
