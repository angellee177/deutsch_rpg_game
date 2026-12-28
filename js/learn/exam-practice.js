/* ---------- Exam practice: Lesen and Hören ---------- S.xr: task -> best number of right answers */
const EXAM_COINS = 10;
const EXAM_TASKS = [
  ...READING_TASKS.map((task, i) => ({ ...task, id: 'L' + i })),
  ...LISTENING_TASKS.map((task, i) => ({ ...task, id: 'H' + i }))
];
const isListening = task => task.id[0] == 'H';
function examPractice() {
  const list = letter =>
    EXAM_TASKS.filter(tk => tk.id[0] == letter)
      .map(tk => {
        const n = tk.questions.length,
          best = state.xr[tk.id];
        return `<button data-t="${tk.id}" class="${best == n ? 'pass' : ''}"><b>${tk.title}</b><br><small>${tk.level}. ${best === undefined ? t('notPractisedYet') : t('bestNofTotal', { n: best, total: n })}</small></button>`;
      })
      .join('');
  overlay(
    `<div class="hd"><h2>${t('examPractice')}</h2><button id="gx">${t('close')}</button></div><p>${t('examPracticeIntro')}</p><h3>${t('lesenReading')}</h3><div class="opts">${list('L')}</div><h3>${t('hoerenListening')}</h3><p>${t('hoerenHint')}</p><div class="opts">${list('H')}</div><p>${t('practiseSprechen')}</p>`,
    {
      '#gx': () => {
        showMenu(0);
        if (screenMode == 'map') explore();
      },
      '[data-t]': b => examTask(EXAM_TASKS.find(t => t.id == b.dataset.t))
    }
  );
}
function examTask(task) {
  const hear = isListening(task),
    n = task.questions.length;
  let i = 0,
    right = 0;
  const text = `<p class="examtext" lang="de">${task.text}</p>`,
    play = () => say(task.text, task.voice);
  const show = () => {
    const [question, answers, why] = task.questions[i];
    overlay(
      `<div class="hd"><b>${t('questionNofM', { title: task.title, n: i + 1, total: n })}</b><button id="gx">${t('stop_')}</button></div>${hear ? `<div class="row"><button class="go" id="pl">${t('playTheText')}</button></div>` : text}<p class="de" lang="de">${question}</p><div class="opts one">${shuffle(
        answers
      )
        .map(a => `<button data-v="${a}" lang="de">${a}</button>`)
        .join('')}</div><div id="gf"></div>`,
      {
        '#gx': () => {
          stopSpeaking();
          examPractice();
        },
        '#pl': play,
        '[data-v]': b => {
          if ($('gf').firstChild) return;
          const yes = b.dataset.v == answers[0];
          for (const x of $('mn').querySelectorAll('.opts button')) {
            x.disabled = true;
            if (x.dataset.v == answers[0]) x.classList.add('r');
          }
          if (yes) right++;
          else b.classList.add('f');
          beep(...(yes ? [660, 880] : [200, 140]));
          $('gf').innerHTML =
            `<p class="fb ${yes ? 'y' : 'n'}">${yes ? t('correct') : t('notQuite')}</p><p lang="de">${why}</p>${hear && i == n - 1 ? `<details><summary>${t('readTheText')}</summary>${text}</details>` : ''}<button class="go" id="gn">${t('continue_')}</button>`;
          $('gn').onclick = () => (++i < n ? show() : end());
          $('gn').focus();
          $('gn').scrollIntoView({ block: 'nearest' });
        }
      }
    );
  };
  const end = () => {
    stopSpeaking();
    const old = state.xr[task.id] ?? -1,
      first = right == n && old < n;
    state.xr[task.id] = Math.max(old, right);
    if (first) state.gold += EXAM_COINS;
    save();
    updateHud();
    overlay(
      `<h2>${right == n ? t('sehrGut') : t('weiterUeben')}</h2><p>${t('nOfTotalRight', { n: right, total: n })}${first ? t('youEarnedNCoins', { n: EXAM_COINS }) : ''}</p><div class="row"><button class="go" id="g1">${t('chooseAnotherText')}</button><button id="g2">${t('tryAgainBtn')}</button></div>`,
      { '#g1': examPractice, '#g2': () => examTask(task) }
    );
  };
  show();
}
