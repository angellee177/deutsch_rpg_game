/* ---------- Office ---------- */
function enterOffice(msg) {
  const lvl = Math.min(8, state.top || 0),
    r = AREAS[lvl];
  Object.assign(AREAS[OFFICE], {
    hp: r.hp,
    d: r.d,
    xp: r.xp
  });
  enterArea(OFFICE, 3);
  state.y = 12;
  placeHero();
  for (const m of monsters) m.au = 6 + lvl + randomInt(3);
  explore(msg || t('welcomeOffice'));
}
function board(msg) {
  const T = OFFICE_DATA.tickets;
  screenMode = 'talk';
  heldDirection = null;
  walkPath = [];
  updateHud();
  showPanel(
    `<p class="who">${t('ticketBoard')}</p><p>${msg || t('chooseTicketMsg')}</p><div class="opts">${T.map((tk, i) => `<button data-i="${i}" lang="de"><b>${tk[0]}</b><br><small>${state.tk.includes(i) ? t('erledigtDone') : t('offenOpen')}</small></button>`).join('')}</div><button id="ok">${t('closeBoard')}</button>`,
    {
      '#ok': () => explore(),
      '[data-i]': b => ticket(+b.dataset.i)
    }
  );
}
function ticket(i) {
  const tk = OFFICE_DATA.tickets[i];
  quiz(tk[0], tk[1], tk[3], t('chooseTheAnswer'), tk[4], tk[2], tk[1], a =>
    quiz(tk[0], tk[1], t('chooseReplyGerman'), t('yourReply'), tk[5], tk[6], tk[5][0], b => {
      const both = a && b,
        first = !state.tk.includes(i);
      if (!both) return board(t('ticketStaysOpen'));
      if (first) state.tk.push(i);
      const c = first ? 14 : 6;
      addCoins(c);
      beep(660, 880, 1040);
      const all = state.tk.length == OFFICE_DATA.tickets.length;
      let m = t('ticketClosedCoins', { c, done: state.tk.length, total: OFFICE_DATA.tickets.length });
      if (all && first) {
        addCoins(50);
        m += t('allTicketsBonus');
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
    return explore(t('coffeeFull'));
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
