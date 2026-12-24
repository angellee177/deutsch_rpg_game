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
