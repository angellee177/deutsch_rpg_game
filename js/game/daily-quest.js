/* ---------- Daily quests: 3 quests per day, bonus rewards ----------
   Quests reset at midnight local time. Completing all 3 gives bonus coins + streak.
   Quest progress tracked in state.qd. */

const QUEST_POOL = [
  { id: 'kill3', textKey: 'defeat3', need: 3, track: 'kills' },
  { id: 'kill5', textKey: 'defeat5', need: 5, track: 'kills' },
  { id: 'strong3', textKey: 'winStrong3', need: 3, track: 'strong' },
  { id: 'quick5', textKey: 'winQuick5', need: 5, track: 'quick' },
  { id: 'streak3', textKey: 'getStreak3', need: 3, track: 'maxStreak' },
  { id: 'blitz1', textKey: 'useBlitz', need: 1, track: 'blitz' },
  { id: 'npc2', textKey: 'talkNpcs', need: 2, track: 'npcs' },
  { id: 'words5', textKey: 'learnWords', need: 5, track: 'newWords' },
  { id: 'perfect3', textKey: 'getStreak3', need: 3, track: 'maxStreak' },
  { id: 'special2', textKey: 'buildSentences', need: 2, track: 'special' },
  { id: 'elite1', textKey: 'defeatElite', need: 1, track: 'elites' },
  { id: 'coins30', textKey: 'earnCoins', need: 30, track: 'coinsEarned' }
];

/* Initialize or refresh daily quests */
function refreshDailyQuests() {
  if (!state.qd) state.qd = { d: 0, quests: [], progress: {}, streak: 0, done: false };
  const today = day();
  if (state.qd.d === today) return; // already set for today

  // Update streak
  if (state.qd.d === today - 1 && state.qd.done) {
    state.qd.streak++;
  } else if (state.qd.d < today - 1) {
    state.qd.streak = 0;
  }

  // Pick 3 random quests (no duplicates)
  const pool = shuffle([...QUEST_POOL]);
  state.qd.quests = pool.slice(0, 3).map(q => q.id);
  state.qd.progress = {};
  state.qd.done = false;
  state.qd.d = today;
  save();
}

/* Get today's quests with their progress */
function dailyQuests() {
  refreshDailyQuests();
  return state.qd.quests
    .map(id => {
      const q = QUEST_POOL.find(p => p.id === id);
      if (!q) return null;
      const progress = state.qd.progress[q.track] || 0;
      return {
        ...q,
        text: t(q.textKey),
        progress: Math.min(progress, q.need),
        complete: progress >= q.need
      };
    })
    .filter(Boolean);
}

/* Track a quest event */
function trackQuest(track, amount = 1) {
  if (!state.qd) refreshDailyQuests();
  if (state.qd.d !== day()) refreshDailyQuests();
  state.qd.progress[track] = (state.qd.progress[track] || 0) + amount;

  // Track max streak separately
  if (track === 'streak' && battle) {
    state.qd.progress.maxStreak = Math.max(state.qd.progress.maxStreak || 0, battle.st);
  }

  // Check if all quests are complete
  const quests = dailyQuests();
  if (!state.qd.done && quests.every(q => q.complete)) {
    state.qd.done = true;
    const bonus = 20 + 5 * Math.min(state.qd.streak, 7);
    state.gold += bonus;
    save();
    toast(t('allQuestsComplete', { bonus, streak: state.qd.streak + 1 }));
  }
}

/* Show daily quest status as HTML for the panel */
function questStatusHtml() {
  const quests = dailyQuests();
  const allDone = quests.every(q => q.complete);
  const streak = state.qd?.streak || 0;
  return `<div class="quests"><h3>${t('dailyQuests')} ${allDone ? '✓' : ''}</h3>${streak ? `<small>${t('streak', { n: streak })}</small>` : ''}${quests
    .map(
      q =>
        `<div class="quest ${q.complete ? 'done' : ''}"><span>${q.complete ? '✓' : '○'} ${q.text}</span><small>${q.progress}/${q.need}</small></div>`
    )
    .join('')}${allDone ? `<p class="fb y">${t('allQuestsDone')}</p>` : ''}</div>`;
}
