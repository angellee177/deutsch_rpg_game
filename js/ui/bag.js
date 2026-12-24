/* ---------- The bag ---------- Shows everything the player owns, and the fish collection. state.fi: longest catch of each fish in cm */
const pictureOf = {};
function itemPicture(k) {
  if (pictureOf[k]) return pictureOf[k];
  let c;
  if (k.startsWith('f_')) c = fishPicture(k.slice(2));
  else if (k == 'fisc') c = fishPicture('barsch');
  else {
    const [[b, l, d], rows] = ITEM_PIXELS[k];
    c = makeSprite(rows, { ...PALETTE, b, l, d });
  }
  return (pictureOf[k] = c.toDataURL());
}
const itemCountAll = () => Object.keys(ITEMS).reduce((n, k) => n + itemCount(k), 0),
  germanName = k => ITEMS[k][6].split('. ')[0],
  colourArticle = s => s.replace(/^(der|die|das) /, (m, a) => `<span class="${a}">${a}</span> `),
  picture = (k, extra = '') => `<img src="${itemPicture(k)}" alt="" class="${extra}">`;
function openBag(message = '') {
  const left = Object.keys(ITEMS).filter(k => itemCount(k) > 0),
    pocket = k => POCKETS.findIndex(p => p[2](k)),
    caught = Object.keys(FISH).filter(k => state.fi[k]);
  overlay(
    `${heroTabs(0)}<p>Your bag holds ${itemCountAll()} things and ${state.gold} coins. Tap one to see more.</p>${message ? `<p class="fb y" role="status">${message}</p>` : ''}${POCKETS.map(
      ([de, en], i) => {
        const items = left.filter(k => pocket(k) == i);
        return `<h3><span lang="de">${de}</span> <small>${en}</small></h3>${
          items.length
            ? `<div class="slots">${items.map(k => `<button data-k="${k}">${picture(k)}<b>${itemCount(k)}</b><span lang="de">${colourArticle(germanName(k).split(',')[0])}</span><small>${ITEMS[k][0]}</small></button>`).join('')}</div>`
            : `<p>${['Nothing here.', 'No fish yet. Stand next to water and use the round button.', 'Nothing yet. Monsters and farm animals give you things to sell.'][i]}</p>`
        }`;
      }
    ).join(
      ''
    )}<h3><span lang="de">Mein Fischbuch</span> <small>${caught.length} of ${Object.keys(FISH).length} kinds caught</small></h3><div class="fishbook">${Object.keys(
      FISH
    )
      .map(k => {
        const f = FISH[k],
          has = state.fi[k];
        return `<div>${picture('f_' + k, has ? '' : 'unknown')}<span>${has ? `<b lang="de">${colourArticle(f.name[0] + ' ' + f.name[1])}</b><br>${f.en}, longest ${has} cm` : `<b>???</b><br>${RARITY[f.rare]}: ${f.where.map(w => FISH_PLACES[w]).join(', ')}`}</span></div>`;
      })
      .join('')}</div>`,
    { ...heroTabEvents, '[data-k]': b => openItem(b.dataset.k) }
  );
}
function closeBag() {
  showMenu(0);
  if (screenMode == 'map') explore();
}
/* Potions and food can be used from the bag. Returns [button text, sentence, HP], or null */
function useOf(k) {
  if (k == 'pot') return ['Trinken (drink)', 'Du trinkst einen Heiltrank.', 25];
  if (FOOD[k]) return [k == 'milc' ? 'Trinken (drink)' : 'Essen (eat)', FOOD[k][1], FOOD[k][0]];
  return null;
}
function openItem(k) {
  const use = useOf(k),
    full = state.hp >= maxHp(),
    note =
      k == 'lup'
        ? 'Use it in battle: it removes wrong answers or shows the first letters.'
        : k == 'fisc' || k.startsWith('f_')
          ? 'Sell it at the market, or grill it at the campfire in the jungle.'
          : use
            ? `Gives ${use[2]} HP. You have ${state.hp} of ${maxHp()}.`
            : 'Sell it at the market in Die Marktstadt.';
  overlay(
    `<div class="hd"><h2>Die Tasche</h2><button id="gb">Back</button></div><div class="item">${picture(k)}<div><p class="word" lang="de">${colourArticle(germanName(k).split(',')[0])}</p><p>Plural: <span lang="de">${(germanName(k).split(', ')[1] || '').trim()}</span></p><p>English: ${ITEMS[k][0]}. You have ${itemCount(k)}, worth ${ITEMS[k][1]} coins each.</p><p>${note}</p></div></div><div class="row">${use ? `<button class="go" id="gu" ${full ? 'disabled' : ''}>${full ? 'Your HP is full' : use[0]}</button>` : ''}<button id="gs">Listen</button></div>`,
    {
      '#gb': () => openBag(),
      '#gs': () => say(germanName(k)),
      '#gu': () => {
        takeItem(k, 1);
        state.hp = Math.min(maxHp(), state.hp + use[2]);
        beep(520, 660, 780);
        say(use[1]);
        if (screenMode == 'map') explore();
        else save();
        openBag(`<span lang="de">${use[1]}</span> +${use[2]} HP`);
      }
    }
  );
}
const canOpenBag = () => screenMode == 'map' && !tutorialOn();
$('bag').onclick = () => canOpenBag() && openBag();
addEventListener('keydown', e => {
  if (e.key.toLowerCase() == 'b' && !e.repeat && canOpenBag() && !isCovered()) openBag();
});
