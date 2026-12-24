/* ---------- Database layer: fetch content from Supabase, apply via mutation ----------
   Strategy: static JS files always load and define globals normally.
   db-apply.js (loaded after all data files) mutates the arrays/objects in place
   with fresh data from Supabase, cached in sessionStorage.

   Config: set WORTHELD_DB_URL and WORTHELD_DB_KEY below, or leave empty to use static files only. */

const WORTHELD_DB_URL = window.WORTHELD_DB_URL || '';
const WORTHELD_DB_KEY = window.WORTHELD_DB_KEY || '';
const DB_CACHE_KEY = 'wortheld_db';
const DB_CACHE_TTL = 3600000; // 1 hour
