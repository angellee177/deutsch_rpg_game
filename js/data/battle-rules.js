/* ---------- Battle rules ---------- Numbers and special rules only. The code that uses them is in js/game/battle.js. */
const ATTACKS = {
  quick: { name: 'Quick', how: 'Choose the answer', power: 1, seconds: 12 },
  strong: { name: 'Strong', how: 'Write in German', power: 2, seconds: 25 },
  special: { name: 'Special', how: 'Build a sentence', power: 3, seconds: 45 },
  blitz: { name: 'Blitz', how: '3 rapid-fire questions', power: 5, seconds: 8 }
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
  ['normal', 1],
  ['long', 2],
  ['off', 0]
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
  shroom: { tip: 'Poison: a wrong answer costs you extra HP for 2 turns.', poison: 2 },
  bat: { tip: 'Fast: it attacks every 2 turns.', every: 2 },
  ghost: { tip: 'Hard to touch: quick hits do half damage. Strong hits work well.', fade: 1 },
  crab: { tip: 'Shell: it takes half damage until you block an attack. Specials go through.', armour: 1 },
  book: { tip: 'It loves rules: quick hits are grammar questions.', grammar: 1 }
};
const BOSS_RULES = {
  king: { tip: 'He splits in two at half health, and then attacks more often.', split: 1 },
  owl: { tip: 'She eats letters: some are missing in the German words.', letters: 1 },
  dragon: { tip: 'He eats your mistakes: every wrong answer heals him.', heal: 0.1 },
  kraken: { tip: 'It holds your last attack: change your attack every turn.', hold: 1 },
  clock: { tip: 'His clock is ticking: every question has a time limit.', timed: 1 },
  yeti: { tip: 'A wrong answer freezes your strong attacks for 2 turns.', freeze: 2 },
  tome: { tip: 'A grammar curse: quick hits and blocks are grammar questions.', grammar: 1 },
  golem: { tip: 'Rock armour: half damage. Block an attack to break it for 2 turns.', armour: 1, reopen: 2 },
  emperor: {
    tip: 'He steals articles: type them, or your hit does nothing. At half health he gets faster.',
    articles: 1,
    rage: 1
  }
};
