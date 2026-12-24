/* ---------- Exam practice: Lesen and Hören ---------- S.xr: task -> best number of right answers */
const EXAM_COINS = 10;
const EXAM_TASKS = [
  ...READING_TASKS.map((t, i) => ({ ...t, id: 'L' + i })),
  ...LISTENING_TASKS.map((t, i) => ({ ...t, id: 'H' + i }))
];
const isListening = task => task.id[0] == 'H';
function examPractice() {
  const list = letter =>
    EXAM_TASKS.filter(t => t.id[0] == letter)
      .map(t => {
        const n = t.questions.length,
          best = state.xr[t.id];
        return `<button data-t="${t.id}" class="${best == n ? 'pass' : ''}"><b>${t.title}</b><br><small>${t.level}. ${best === undefined ? 'Not practised yet' : `Best: ${best} of ${n}`}</small></button>`;
      })
      .join('');
  overlay(
    `<div class="hd"><h2>Exam practice</h2><button id="gx">Close</button></div><p>Short texts with the same kinds of tasks as in the B1 exam: true or false, choose an answer, find the right advert, for or against. Monsters use these texts, too.</p><h3>Lesen (reading)</h3><div class="opts">${list('L')}</div><h3>Hören (listening)</h3><p>In the exam you hear most texts only once or twice. Try it that way first.</p><div class="opts">${list('H')}</div><p>To practise Sprechen, press Speak at the top of the game.</p>`,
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
      `<div class="hd"><b>${task.title}, question ${i + 1} of ${n}</b><button id="gx">Stop</button></div>${hear ? '<div class="row"><button class="go" id="pl">Play the text</button></div>' : text}<p class="de" lang="de">${question}</p><div class="opts one">${shuffle(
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
            `<p class="fb ${yes ? 'y' : 'n'}">${yes ? 'Correct!' : 'Not quite.'}</p><p lang="de">${why}</p>${hear && i == n - 1 ? `<details><summary>Read the text</summary>${text}</details>` : ''}<button class="go" id="gn">Continue</button>`;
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
      `<h2>${right == n ? 'Sehr gut!' : 'Weiter üben!'}</h2><p>${right} of ${n} right.${first ? ` You earned ${EXAM_COINS} coins!` : ''}</p><div class="row"><button class="go" id="g1">Choose another text</button><button id="g2">Try again</button></div>`,
      { '#g1': examPractice, '#g2': () => examTask(task) }
    );
  };
  show();
}
