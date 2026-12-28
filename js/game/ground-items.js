/* ---------- Ground items: collectibles that spawn on the map ----------
   Coins, herbs, and lost words appear on walkable tiles.
   They respawn every time the player enters an area.
   Lost words teach a random vocabulary word when picked up. */

let groundItems = [];

/* Spawn items on empty tiles when entering an area */
function spawnGroundItems(a) {
  groundItems = [];
  if (a >= 9 || a === CAVE || a === JUNGLE || a === OFFICE) return;
  const map = MAPS[a];
  if (!map?.g) return;
  const count = 3 + randomInt(4); // 3-6 items per area
  const types = [
    { kind: 'coin', weight: 5, label: 'Coins', emoji: '💰' },
    { kind: 'herb', weight: 3, label: 'Herb', emoji: '🌿' },
    { kind: 'word', weight: 2, label: 'Lost word', emoji: '📜' }
  ];
  const totalWeight = types.reduce((s, t) => s + t.weight, 0);
  for (let i = 0; i < count; i++) {
    // Find a random free tile
    for (let tries = 0; tries < 50; tries++) {
      const x = 2 + randomInt(mapW(a) - 4);
      const y = 2 + randomInt(mapH(a) - 4);
      const tile = map.g[y]?.[x];
      if (!tile || SOLID.includes(tile)) continue;
      if (groundItems.some(g => g.x === x && g.y === y)) continue;
      if (thingAt(x, y)) continue;
      // Pick type by weight
      let r = Math.random() * totalWeight;
      let type = types[0];
      for (const t of types) {
        r -= t.weight;
        if (r <= 0) {
          type = t;
          break;
        }
      }
      groundItems.push({ x, y, ...type, picked: false });
      break;
    }
  }
}

/* Check if there's a ground item at position */
function groundItemAt(x, y) {
  return groundItems.find(g => g.x === x && g.y === y && !g.picked);
}

/* Pick up a ground item */
function pickupGroundItem(x, y) {
  const item = groundItemAt(x, y);
  if (!item) return null;
  item.picked = true;
  if (item.kind === 'coin') {
    const coins = 2 + randomInt(4);
    state.gold += coins;
    beep(440, 550);
    return `Found ${coins} coins!`;
  }
  if (item.kind === 'herb') {
    state.pot++;
    beep(440, 660);
    return 'Found a healing herb! +1 potion.';
  }
  if (item.kind === 'word') {
    // Teach a random word the player hasn't learned yet
    const unknown = WORDS.filter((w, i) => !state.w[i] && w.de && i < 120);
    if (unknown.length) {
      const w = unknown[randomInt(unknown.length)];
      state.w[w.i] = { s: 0, p: 0, n: day() + 1, v: 0 };
      say(w.full);
      beep(520, 660, 780);
      return `Found a lost word: ${w.full} = ${w.id}. Added to your word book!`;
    }
    // All words known — give coins instead
    state.gold += 5;
    beep(440, 550);
    return 'Found 5 coins!';
  }
  return null;
}
