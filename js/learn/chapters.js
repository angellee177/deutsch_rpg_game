/* ---------- Course chapters in the game ---------- S.kp: 0 = the area decides, or the number of the chosen chapter */
const wordsMet = c => c.words.filter(i => state.w[i]).length;
/* The chapter that monsters use now, or undefined */
function chapterNow() {
  if (state.kp) return CHAPTERS[state.kp - 1];
  const first = CHAPTERS_OF_AREA[questionArea()];
  if (first === undefined) return undefined;
  const four = CHAPTERS.slice(first, first + 4);
  // One after the other. When all words are known, mix the four
  return four.find(c => wordsMet(c) < c.words.length) || four[randomInt(4)];
}
/* The Course page in the word book */
let openChapter = 0;
function coursePage() {
  const box = $('bl').querySelector('#cp');
  box.innerHTML = `<p>24 chapters that go with an A2 and a B1+ course. Monsters teach you the new words, and their questions also use the grammar and sentences of the chapter. People in the cities talk about the topics, too.</p>
    <p><b>${state.kp ? `Monsters everywhere now use ${chapterName(CHAPTERS[state.kp - 1])}.` : 'The chapter depends on the area: the harbour starts with A2, the academy with B1.'}</b></p>
    ${state.kp ? '<button data-u="0">Let the area decide</button>' : ''}
    ${CHAPTERS.map((c, i) => {
      const n = i + 1,
        met = wordsMet(c);
      return `<h3>${chapterName(c)}</h3><div class="row"><span>${met} of ${c.words.length} words met</span><button data-o="${n}" aria-expanded="${openChapter == n}">${openChapter == n ? 'Hide words' : 'Show words'}</button>${state.kp == n ? '<b>Chosen</b>' : `<button data-u="${n}">Practise this chapter</button>`}</div>${
        openChapter == n
          ? `<div class="wl">${c.words
              .map(k => WORDS[k])
              .map(
                w =>
                  `<div><span><b lang="de">${wordHtml(w)}</b><br>${w.id}${w.pl ? `<small>plural: die ${w.pl}</small>` : ''}<small>${state.w[w.i] ? dueText(state.w[w.i].n) : 'not met yet'}</small></span><meter max="5" value="${state.w[w.i]?.s || 0}" aria-label="Memory ${state.w[w.i]?.s || 0} of 5"></meter><button data-w="${w.i}" aria-label="Listen to ${w.de}">Listen</button></div>`
              )
              .join('')}</div>`
          : ''
      }`;
    }).join('')}`;
  const on = (key, action) => {
    for (const b of box.querySelectorAll(`[data-${key}]`)) b.onclick = () => action(+b.dataset[key]);
  };
  on('w', i => say(WORDS[i].full));
  on('o', n => {
    openChapter = openChapter == n ? 0 : n;
    coursePage();
    box.querySelector(`[data-o="${n}"]`).focus();
  });
  on('u', n => {
    state.kp = n;
    save();
    coursePage();
    $('book').firstElementChild.scrollTop = 0;
    toast(n ? `Monsters now use ${chapterName(CHAPTERS[n - 1])}.` : 'The area decides again.');
  });
}
