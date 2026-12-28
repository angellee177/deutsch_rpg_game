/* ---------- Achievement badges ----------
   Tracks milestones and shows badges in the Book.
   Each badge has: id, check function, icon, title key, description key.
   Unlocked badges are saved in state.ach (set of ids). */

const BADGES = [
  /* ---- Words ---- */
  {
    id: 'w10',
    icon: '📖',
    tk: 'badge.w10',
    dk: 'badge.w10d',
    check: () => Object.keys(state.w).length >= 10
  },
  {
    id: 'w50',
    icon: '📚',
    tk: 'badge.w50',
    dk: 'badge.w50d',
    check: () => Object.keys(state.w).length >= 50
  },
  {
    id: 'w100',
    icon: '🏆',
    tk: 'badge.w100',
    dk: 'badge.w100d',
    check: () => Object.keys(state.w).length >= 100
  },
  {
    id: 'w300',
    icon: '🌟',
    tk: 'badge.w300',
    dk: 'badge.w300d',
    check: () => Object.keys(state.w).length >= 300
  },
  {
    id: 'w1000',
    icon: '👑',
    tk: 'badge.w1000',
    dk: 'badge.w1000d',
    check: () => Object.keys(state.w).length >= 1000
  },

  /* ---- Bosses ---- */
  { id: 'boss1', icon: '⚔️', tk: 'badge.boss1', dk: 'badge.boss1d', check: () => state.b[0] === 1 },
  { id: 'bossA1', icon: '🛡️', tk: 'badge.bossA1', dk: 'badge.bossA1d', check: () => state.b[2] === 1 },
  { id: 'bossA2', icon: '🗡️', tk: 'badge.bossA2', dk: 'badge.bossA2d', check: () => state.b[4] === 1 },
  { id: 'bossB1', icon: '🔥', tk: 'badge.bossB1', dk: 'badge.bossB1d', check: () => state.b[6] === 1 },
  {
    id: 'bossAll',
    icon: '💎',
    tk: 'badge.bossAll',
    dk: 'badge.bossAlld',
    check: () => state.b.every(b => b === 1)
  },

  /* ---- Streaks ---- */
  {
    id: 'streak3',
    icon: '🔥',
    tk: 'badge.streak3',
    dk: 'badge.streak3d',
    check: () => (state.dy?.st || 0) >= 3
  },
  {
    id: 'streak7',
    icon: '💪',
    tk: 'badge.streak7',
    dk: 'badge.streak7d',
    check: () => (state.dy?.st || 0) >= 7
  },
  {
    id: 'streak30',
    icon: '⭐',
    tk: 'badge.streak30',
    dk: 'badge.streak30d',
    check: () => (state.dy?.st || 0) >= 30
  },

  /* ---- Battle ---- */
  {
    id: 'elite5',
    icon: '🐉',
    tk: 'badge.elite5',
    dk: 'badge.elite5d',
    check: () => (state.qd?.progress?.elites || 0) >= 5
  },
  {
    id: 'blitz3',
    icon: '⚡',
    tk: 'badge.blitz3',
    dk: 'badge.blitz3d',
    check: () => (state.qd?.progress?.blitz || 0) >= 3
  },
  {
    id: 'perfect10',
    icon: '🎯',
    tk: 'badge.perfect10',
    dk: 'badge.perfect10d',
    check: () => (state.pr?.good || 0) >= 10
  },

  /* ---- Grammar ---- */
  {
    id: 'gram5',
    icon: '📝',
    tk: 'badge.gram5',
    dk: 'badge.gram5d',
    check: () => Object.values(state.gt || {}).filter(g => g.b >= 4).length >= 5
  },
  {
    id: 'gram20',
    icon: '🎓',
    tk: 'badge.gram20',
    dk: 'badge.gram20d',
    check: () => Object.values(state.gt || {}).filter(g => g.b >= 4).length >= 20
  },

  /* ---- Kapitel ---- */
  {
    id: 'kap6',
    icon: '📗',
    tk: 'badge.kap6',
    dk: 'badge.kap6d',
    check: () => Object.values(state.ks || {}).filter(k => k.q >= 6 && k.s >= 4).length >= 6
  },
  {
    id: 'kap12',
    icon: '📕',
    tk: 'badge.kap12',
    dk: 'badge.kap12d',
    check: () => typeof allKapitelCovered === 'function' && allKapitelCovered()
  },

  /* ---- Level ---- */
  { id: 'lv5', icon: '🌱', tk: 'badge.lv5', dk: 'badge.lv5d', check: () => state.lv >= 5 },
  { id: 'lv10', icon: '🌳', tk: 'badge.lv10', dk: 'badge.lv10d', check: () => state.lv >= 10 },

  /* ---- Exploration ---- */
  {
    id: 'fish1',
    icon: '🐟',
    tk: 'badge.fish1',
    dk: 'badge.fish1d',
    check: () => Object.keys(state.fi || {}).length >= 1
  },
  {
    id: 'city3',
    icon: '🏙️',
    tk: 'badge.city3',
    dk: 'badge.city3d',
    check: () => Object.keys(state.ct || {}).length >= 3
  },
  {
    id: 'quest7',
    icon: '📋',
    tk: 'badge.quest7',
    dk: 'badge.quest7d',
    check: () => (state.qd?.streak || 0) >= 7
  }
];

/* Check all badges and unlock new ones */
function checkBadges() {
  if (!state.ach) state.ach = [];
  let newBadge = null;
  for (const b of BADGES) {
    if (state.ach.includes(b.id)) continue;
    try {
      if (b.check()) {
        state.ach.push(b.id);
        newBadge = b;
      }
    } catch (e) {}
  }
  if (newBadge) {
    save();
    toast(`${newBadge.icon} ${t(newBadge.tk)}!`);
  }
  return newBadge;
}

/* Render badges for the Book */
function badgesHtml() {
  const unlocked = state.ach || [];
  const earned = BADGES.filter(b => unlocked.includes(b.id));
  const locked = BADGES.filter(b => !unlocked.includes(b.id));

  return `<h3>${t('achievements')} (${earned.length}/${BADGES.length})</h3>
    <div class="badges">${earned
      .map(
        b =>
          `<div class="badge earned"><span class="badge-icon">${b.icon}</span><b>${t(b.tk)}</b><small>${t(b.dk)}</small></div>`
      )
      .join('')}${locked
      .map(
        b =>
          `<div class="badge locked"><span class="badge-icon">🔒</span><b>${t(b.tk)}</b><small>${t(b.dk)}</small></div>`
      )
      .join('')}</div>`;
}
