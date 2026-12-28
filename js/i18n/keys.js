/* ---------- i18n keys + translation engine ----------
   English is the source of truth. Other languages in js/i18n/<lang>.js.
   t('key') returns the string in state.lang, falling back to English.
   t('key', {n: 5}) replaces {n} with 5. */

const LANG_NAMES = {
  en: 'English',
  tr: 'Türkçe',
  ar: 'العربية',
  uk: 'Українська',
  es: 'Español',
  id: 'Bahasa Indonesia'
};
const LANG_DIR = { ar: 'rtl' };

const _LANGS = {};
function _registerLang(code, strings) {
  _LANGS[code] = strings;
}

function t(key, params) {
  const lang = state?.lang || 'en';
  const s = _LANGS[lang]?.[key] || _LANGS.en?.[key] || key;
  if (!params) return s;
  let r = s;
  for (const k in params) r = r.split('{' + k + '}').join(params[k]);
  return r;
}
