/* ---------- Mistake journal: tracks recent wrong answers with context ----------
   state.mj = [{de, en, right, given, tip, kind, day}, ...]
   Shows in the Book under a "Mistakes" tab. Max 30 entries.
   Before each boss, players can review their weak spots. */

const MJ_MAX = 30;

function recordMistake(info) {
  if (!state.mj) state.mj = [];
  state.mj.unshift({
    de: (info.de || '').slice(0, 120),
    en: (info.en || '').slice(0, 120),
    right: (info.right || '').slice(0, 60),
    given: (info.given || '').slice(0, 60),
    tip: (info.tip || '').slice(0, 200),
    kind: info.kind || 'grammar',
    d: day()
  });
  if (state.mj.length > MJ_MAX) state.mj.length = MJ_MAX;
}

function mistakeJournal() {
  const mj = state.mj || [];
  if (!mj.length) return `<h3>${t('mistakeJournal')}</h3><p>${t('noMistakesYet')}</p>`;

  const today = day();
  return (
    `<h3>${t('mistakeJournal')}</h3><p>${t('mistakeIntro')}</p>` +
    `<div class="mistakes">${mj
      .map(m => {
        const ago = today - m.d;
        const when = ago === 0 ? t('today_') : ago === 1 ? t('yesterday_') : t('nDaysAgo', { n: ago });
        return `<div class="mistake">
          <div class="mistake-q"><span class="tag">${m.kind}</span> <span class="de" lang="de">${m.de}</span></div>
          ${m.en ? `<div class="mistake-en">${m.en}</div>` : ''}
          <div class="mistake-a">
            <span class="mistake-wrong">${t('yourAnswer')}: ${m.given || '—'}</span>
            <span class="mistake-right">${t('correctAnswer')}: <b>${m.right}</b></span>
          </div>
          ${m.tip ? `<div class="mistake-tip">${m.tip}</div>` : ''}
          <small>${when}</small>
        </div>`;
      })
      .join('')}</div>`
  );
}
