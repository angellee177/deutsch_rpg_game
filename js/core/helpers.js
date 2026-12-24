const $ = i => document.getElementById(i),
  randomInt = n => Math.floor(Math.random() * n),
  still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const shuffle = a => {
  a = [...a];
  for (let i = a.length; i > 1;) {
    const j = randomInt(i--);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
