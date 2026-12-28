/* ---------- Battle rules ---------- Numbers and special rules only. The code that uses them is in js/game/battle.js. */
const ATTACKS = {
  quick: {
    get name() {
      return t('atk.quick.name');
    },
    get how() {
      return t('atk.quick.how');
    },
    power: 1,
    seconds: 12
  },
  strong: {
    get name() {
      return t('atk.strong.name');
    },
    get how() {
      return t('atk.strong.how');
    },
    power: 2,
    seconds: 25
  },
  special: {
    get name() {
      return t('atk.special.name');
    },
    get how() {
      return t('atk.special.how');
    },
    power: 3,
    seconds: 45
  },
  blitz: {
    get name() {
      return t('atk.blitz.name');
    },
    get how() {
      return t('atk.blitz.how');
    },
    power: 5,
    seconds: 8
  }
};
const BLITZ_STREAK = 3, // streak needed to unlock blitz
  BLITZ_QUESTIONS = 3; // number of rapid-fire questions in a blitz
const CHARGE_NEEDED = 3, // right answers before the special attack is ready
  TURNS_UNTIL_ATTACK = 3, // the monster strikes after this many of your turns; normal monsters start one turn sooner
  BOSS_HEALTH = 1.5,
  BLOCK_SECONDS = 10,
  MISS_DAMAGE = 0.6, // share of the monster's strength you take after a wrong answer
  STRIKE_DAMAGE = 1.5; // and after a failed block
/* For every level above the area: more HP, strength and XP for the monster. The first levels are free */
const GROWTH = { free: 2, most: 10, hp: 0.08, strength: 0.04, xp: 0.05 };
/* XP for the next level: every level asks for more than the one before, and the steps get bigger */
const XP_STEPS = { base: 25, level: 15, square: 5 };
const TIME_LIMITS = [
  ['time.normal', 1],
  ['time.long', 2],
  ['time.off', 0]
];
/* Elite monsters spawn in cleared areas: harder questions from higher CEFR levels, better loot */
const ELITE = { hp: 2.0, strength: 1.5, xp: 2.5, au: 2, dropRate: 1.0 };
/* Kapitel progress scaling: monsters grow as the player covers more Kapitel in the area */
const KAPITEL_SCALING = { hp: 0.12, strength: 0.06, every: 1 };
/* What a rule can do:
   every: strikes after this many turns      fade: quick hits do half damage
   armour: half damage until you block       reopen: turns until the armour closes again
   poison, freeze: turns after a wrong answer heal: share of its HP it wins back after a wrong answer
   letters: hides letters in German words    grammar: quick hits are grammar questions
   split, rage: changes at half health       hold: the same attack cannot be used twice in a row
   timed: every question has a time limit    articles: nouns must be typed with the right article */
const MONSTER_RULES = {
  shroom: {
    get tip() {
      return t('tip.shroom');
    },
    poison: 2
  },
  bat: {
    get tip() {
      return t('tip.bat');
    },
    every: 2
  },
  ghost: {
    get tip() {
      return t('tip.ghost');
    },
    fade: 1
  },
  crab: {
    get tip() {
      return t('tip.crab');
    },
    armour: 1
  },
  book: {
    get tip() {
      return t('tip.book');
    },
    grammar: 1
  }
};
const BOSS_RULES = {
  king: {
    get tip() {
      return t('tip.king');
    },
    split: 1
  },
  owl: {
    get tip() {
      return t('tip.owl');
    },
    letters: 1
  },
  dragon: {
    get tip() {
      return t('tip.dragon');
    },
    heal: 0.1
  },
  kraken: {
    get tip() {
      return t('tip.kraken');
    },
    hold: 1
  },
  clock: {
    get tip() {
      return t('tip.clock');
    },
    timed: 1
  },
  yeti: {
    get tip() {
      return t('tip.yeti');
    },
    freeze: 2
  },
  tome: {
    get tip() {
      return t('tip.tome');
    },
    grammar: 1
  },
  golem: {
    get tip() {
      return t('tip.golem');
    },
    armour: 1,
    reopen: 2
  },
  emperor: {
    get tip() {
      return t('tip.emperor');
    },
    articles: 1,
    rage: 1
  }
};
