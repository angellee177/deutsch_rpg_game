/* ---------- Office ---------- */
function enterOffice(msg) {
  const t = Math.min(8, state.top || 0),
    r = AREAS[t];
  Object.assign(AREAS[OFFICE], {
    hp: r.hp,
    d: r.d,
    xp: r.xp
  });
  enterArea(OFFICE, 3);
  state.y = 12;
  placeHero();
  for (const m of monsters) m.au = 6 + t + randomInt(3);
  explore(msg || 'Willkommen im Büro! Talk to your colleagues, then look at the ticket board.');
}
function board(msg) {
  const T = OFFICE_DATA.tickets;
  screenMode = 'talk';
  heldDirection = null;
  walkPath = [];
  updateHud();
  showPanel(
    `<p class="who">Das Ticket-Board</p><p>${msg || 'Choose a ticket, read the message and send the right reply.'}</p><div class="opts">${T.map((t, i) => `<button data-i="${i}" lang="de"><b>${t[0]}</b><br><small>${state.tk.includes(i) ? 'Erledigt (done)' : 'Offen (open)'}</small></button>`).join('')}</div><button id="ok">Close the board</button>`,
    {
      '#ok': () => explore(),
      '[data-i]': b => ticket(+b.dataset.i)
    }
  );
}
function ticket(i) {
  const t = OFFICE_DATA.tickets[i];
  quiz(t[0], t[1], t[3], 'Choose the answer:', t[4], t[2], t[1], a =>
    quiz(t[0], t[1], 'Now choose the best reply in German.', 'Your reply:', t[5], t[6], t[5][0], b => {
      const both = a && b,
        first = !state.tk.includes(i);
      if (!both) return board('The ticket stays open. Read the message again and try once more.');
      if (first) state.tk.push(i);
      const c = first ? 14 : 6;
      addCoins(c);
      beep(660, 880, 1040);
      const all = state.tk.length == OFFICE_DATA.tickets.length;
      let m = `Ticket closed. You earned ${c} coins. ${state.tk.length} of ${OFFICE_DATA.tickets.length} tickets are done.`;
      if (all && first) {
        addCoins(50);
        m += ' All tickets are closed: 50 extra coins!';
      }
      board(m);
    })
  );
}
function useOfficeThing(o) {
  if (o.of == 'y') return board();
  if (o.of == 'h') {
    state.hp = maxHp();
    beep(440, 550, 660);
    return explore('<b lang="de">Der Kaffee tut gut.</b> A coffee does you good. Your HP is full.');
  }
  if (o.of == 'o') return openMap();
  const d = [
    ['Auf dem Bildschirm steht: Alle Tests bestanden.', 'The screen says: all tests passed.'],
    [
      'Hier liegt eine Notiz: Bitte Backup nicht vergessen!',
      'There is a note here: please do not forget the backup!'
    ],
    ['Der Schreibtisch ist sehr ordentlich.', 'The desk is very tidy.'],
    ['Der Drucker hat kein Papier mehr.', 'The printer has run out of paper.']
  ][(o.x + o.y) % 4];
  say(d[0]);
  explore(`<b lang="de">${d[0]}</b> ${d[1]}`);
}
