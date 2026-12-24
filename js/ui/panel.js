/* ---------- Panel ---------- */
/* Keeps endings such as "-st" on one line: a line may not break after the hyphen */
const keepEndings = box => {
  for (const p of box.querySelectorAll('p'))
    for (const node of p.childNodes)
      if (node.nodeType == 3 && node.data.includes('-'))
        node.data = node.data.replace(/(^|[\s(])-(?=[a-zäöü])/g, '$1-\u2060');
};
const panelBox = $('pn'),
  showPanel = (h, ev = {}) => {
    panelBox.innerHTML = h;
    keepEndings(panelBox);
    for (const k in ev) for (const e of panelBox.querySelectorAll(k)) e.onclick = () => ev[k](e);
    $('panel').scrollTop = 0;
  };
const updateHud = () => {
  $('hud').hidden = screenMode == 'title';
  $('aname').textContent = AREAS[state.a].n;
  $('lvl').textContent = state.a == CAVE ? LEVEL_OF_AREA[cave.ra] : LEVEL_OF_AREA[state.a];
  $('gd').textContent = 'Coins ' + state.gold;
  $('bMap').disabled = $('bSpk').disabled = screenMode != 'map';
  $('bMap').hidden = !unlocked('markt');
  $('bSpk').hidden = !unlocked('speak');
  {
    const k = state.tu > 3 && Object.keys(state.w).length > 3,
      n = k ? Math.min(dgoal(), dueWords().length) : 0,
      b = $('bDay');
    b.hidden = !k;
    b.disabled = screenMode != 'map';
    b.textContent = doneToday() ? 'Daily done' : n ? `Daily (${n})` : 'Daily';
    b.classList.toggle('call', k && n > 0 && !doneToday());
  }
  $('bMap').textContent = innerWidth < 600 ? 'Map' : 'World map';
  $('hpt').textContent = `HP ${state.hp}/${maxHp()}`;
  $('hpb').style.width = (state.hp / maxHp()) * 100 + '%';
  $('lvt').textContent = (innerWidth < 600 ? 'Lv ' : 'Level ') + state.lv;
  $('lvt').parentNode.title = `${state.xp} of ${xpNeeded()} XP`;
  $('xpb').style.width = (state.xp / xpNeeded()) * 100 + '%';
};
const wordHtml = w => (w.art ? `<span class="${w.art}">${w.art}</span> ${w.de}` : w.de);
const quest = () => {
  const a = state.a;
  if (a == TOWN) return 'Visit the shops, chat with people, or explore the cave.';
  if (a == JUNGLE) return jquest();
  if (a == OFFICE)
    return `Learn from colleagues: ${lessonsDone(OFFICE)}/${lessonsTotal(OFFICE)}. Tickets closed: ${state.tk.length}/${OFFICE_DATA.tickets.length}.`;
  if (a >= FIRST_CITY)
    return `Meet the people of ${CITIES[a - FIRST_CITY].n}. ${cityLeft(CITIES[a - FIRST_CITY])}`;
  if (a == CAVE) return `Floor ${cave.fl}: find the stairs down.`;
  if (state.b[a])
    return a == 8
      ? 'All the words are back. You are free to practise anywhere.'
      : 'Boss defeated! The road east is open.';
  if (bossReady(a)) {
    const gate = grammarGateCheck(a);
    if (!gate.ready)
      return `Grammar: ${gate.passed}/${gate.total} topics passed. Open the grammar school to practise.`;
    return `Fight ${AREAS[a].boss.n} on the road east.`;
  }
  return `Learn from villagers: ${lessonsDone(a)}/${lessonsTotal(a)}. Defeat monsters: ${Math.min(4, state.k[a])}/4.`;
};
const arrow = r =>
  `<svg viewBox="0 0 20 20" style="transform:rotate(${r}deg)"><path d="M10 3 18 16H2z" fill="#2c1338"/></svg>`;
const boostText = () =>
  Object.keys(BOOST)
    .filter(k => state.bf[k] > 0)
    .map(k => BOOST[k] + (k == 'v' ? '' : ` (${state.bf[k]} left)`))
    .join('; ');
