/* ---------- Umlaut buttons ----------
   They follow the keyboard: Caps Lock or a held Shift turns them into capitals. Phones do not tell a page about their
   Caps Lock, so there it is read from the text: two capitals in a row mean it is on, a small letter means it is off.
   The arrow button makes just the next letter a capital. */
const UMLAUTS = ['ä', 'ö', 'ü', 'ß'];
const umlautKeys = () =>
  `<div class="row tools umlauts"><button type="button" data-shift aria-pressed="false" aria-label="Capital letter"><svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M10 2.500 17.500 10H13.500v7h-7v-7H2.500z"/></svg></button>${UMLAUTS.map(c => `<button type="button" data-c="${c}">${c}</button>`).join('')}</div>`;
function connectUmlauts(input, box) {
  const keys = [...box.querySelectorAll('[data-c]')],
    arrow = box.querySelector('[data-shift]');
  let keyboard = false, // Caps Lock or Shift on a real keyboard
    text = false, // Caps Lock on a phone, read from the text
    once = false; // the arrow button
  const isCapital = () => keyboard || text || once,
    capital = c => (c == 'ß' ? 'ẞ' : c.toUpperCase()),
    update = () => {
      for (const b of keys) b.textContent = isCapital() ? capital(b.dataset.c) : b.dataset.c;
      arrow.classList.toggle('go', isCapital());
      arrow.setAttribute('aria-pressed', isCapital());
    },
    readText = () => {
      const last = input.value.slice(0, input.selectionStart ?? undefined).match(/(\p{L}?)(\p{L})\s*$/u);
      if (!last) text = false;
      else if (/\p{Ll}/u.test(last[2])) text = false;
      else if (/\p{Lu}/u.test(last[1])) text = true;
      update();
    },
    readKey = e => {
      if (!e.getModifierState) return;
      const caps = e.getModifierState('CapsLock'),
        shift = e.getModifierState('Shift');
      keyboard = caps != shift; // Shift with Caps Lock types small letters
      update();
    };
  // On these two only: they disappear with the question, and their listeners with them
  for (const part of [input, arrow.parentNode])
    for (const event of ['keydown', 'keyup', 'pointerdown', 'mousemove'])
      part.addEventListener(event, readKey);
  input.addEventListener('input', () => {
    once = false;
    readText();
  });
  arrow.onclick = () => {
    if (text) text = once = false;
    else once = !once;
    update();
  };
  for (const b of [arrow, ...keys]) b.onpointerdown = e => e.preventDefault(); // keeps the phone keyboard open
  for (const b of keys)
    b.onclick = () => {
      if (input.disabled) return;
      const c = isCapital() ? capital(b.dataset.c) : b.dataset.c;
      input.focus();
      input.setRangeText(c, input.selectionStart, input.selectionEnd, 'end');
      once = false;
      readText();
    };
  update();
}
