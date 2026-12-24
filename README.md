# Wortheld

A pixel art RPG for learning German from A1 to B2, with explanations in English.

## How to play

Play it online, or open `index.html` in a browser. There is nothing to install or build. The main menu appears first.

- **Move:** arrow keys, WASD, or click the map. On a touch screen, drag on the map to walk, tap a place, or use the arrow buttons. Portrait and landscape both work.
- **Learn:** walk up to villagers with an exclamation mark.
- **Fight:** walk up to a monster and choose an attack. See Battles below.
- **Start:** take the placement test (6 to 24 questions) or begin at A1. Beat each boss to move on, all the way to B2. The World map button takes you to areas you have reached and to six cities.

## Battles

| Attack | What you do | Damage |
|---|---|---|
| Quick | Choose the right answer | normal |
| Strong | Type the word, with its article | double |
| Special | Build a sentence. Ready after 3 right answers | triple |

A counter shows when the monster strikes. Answer in 10 seconds to block. A typed word with a missing article or capital letter does half damage. Time limits can be longer or off (Menu > Settings). Each kind of monster and each boss has its own rule, shown above the attacks. Numbers and rules are in `js/data/battle-rules.js`.

## Course chapters

24 chapters follow an A2 course (Netzwerk A2) and a B1+ course (Kontext B1+), so the game can be used next to them. Only the word lists and the order of topics come from there. All sentences, questions and texts were written for this game; the books and their recordings are copyrighted and must not be added to this repository.

- `js/data/chapter-words.js`: the words. One line per kind of word, `German/plural=English`.
- `js/data/chapter-tasks.js`: for each chapter a grammar rule, questions, sentences and conversations, plus verbs with prepositions.
- `js/data/writing-tasks.js`: writing tasks for the strong attack at levels A1 to B2, and a list of irregular verbs. `js/game/writing.js` picks them: right answers raise the player's writing level, wrong ones lower it, and recent tasks do not repeat.
- `js/data/exam-tasks.js`: short texts for Lesen and Hören.
- `js/learn/chapters.js` and `js/learn/exam-practice.js`: which chapter monsters use, the Course page and the exam practice.

After adding a word or sentence, run `tools/record_voice.py`.

## Voice

Every character has a voice, listed in `js/data/voices.js`. Thorsten reads the narrator's lines, words and grammar; women, men, older people, children and monsters use the speakers Eva K. and Karlsson at different heights.

- **Fixed sentences are recorded.** The recordings are packed into a few files in `audio/`. After changing a sentence or a voice, run `tools/record_voice.py`.
- **Answers from Claude are new every time**, so `voices/worker.js` makes their sound in the browser, with the same speaker as the recordings. It downloads the speaker once, when the first chat opens (18 MB for women, 29 MB for men).
- **If both fail**, the device's German voice reads the sentence. This also happens when you open `index.html` by double-clicking, because browsers do not load these files then.

Sources: Thorsten (CC0, github.com/thorstenMueller/Thorsten-Voice); Eva K. and Karlsson (M-AILABS speech dataset, caito.de/2019/01/03/the-m-ailabs-speech-dataset, see its licence before selling the game), all as Piper voices (MIT). `voices/` also contains ONNX Runtime Web 1.17.3 (MIT) and Piper's phonemizer, which includes eSpeak NG (GPL-3.0).

## Fishing

Stand next to a river, a lake or the sea, and a round button with a rod appears (or press F). Press it to cast. When the rod shakes, keep tapping until the ring is full. Phones that support it also vibrate; iPhones do not allow web pages to vibrate. There are 20 kinds in four waters (sea, river, lake, jungle), each common, unusual or rare. Fish and difficulty are in `js/data/fish.js`.

## Equipment, skills and houses

The bag has three pages: things, equipment and skills. The smith sells weapons, armour and charms; better ones appear after 2 to 6 bosses. Every level gives a skill point for one of three branches. Gear, skills and their bonuses are in `js/data/gear.js`.

Houses have three small tasks each: bakery (orders and prices), doctor (advice), post (floors and doors), library (reading), bank (numbers), police (descriptions), pharmacy (labels) and town hall (forms). Doing one kind without a mistake gives a skill point. Texts and the plan of which house stands where are in `js/data/houses.js`, the task makers in `js/places/houses.js`.

## Conversations

Walk up to a person and speak or type your answer. In the version on Claude, the person is a native speaker who answers freely and corrects your grammar, for up to 6 turns. Elsewhere you pick one of three replies by tapping, saying or typing it.

Speaking uses Claude's dictation on a computer, else the browser's speech recognition (Chrome, Safari). Where neither is allowed, such as in the Claude phone app, use the microphone key of the phone keyboard with a German keyboard. The code is in `js/core/microphone.js` and `js/places/chat.js`.

## The bag

The round bag button (or B) shows potions, food, fish and things to sell, with their German names. Food and potions can be used there. The fish book keeps the longest catch of each kind. Pockets, food and pictures are in `js/data/bag.js`.

## Story

19 short scenes in German tell why the Wortkaiser steals words. The German follows the level of the area, and Piep, a small bird, travels with you and speaks better as you learn. Each boss guards a diary page with a reading question. You can help three bosses; those you helped weaken the Wortkaiser in the last fight. English can be hidden, scenes can be skipped, and everything can be watched again in the Book, under Story.

All text is in `js/data/story.js`. Scenes play by themselves when you reach an area (`in3`) and after its boss (`out3`).

## Daily review

The Daily button asks the words that are due, up to your daily goal of 5, 10, 15 or 20, plus up to 3 grammar questions. A known word comes back after 1, 3, 7, 14, 30 and then 60 days; a missed word comes back the next day. Nouns are typed with their article. Grammar topics follow the same intervals. The intervals are `REVIEW_DAYS` in `js/learn/daily-review.js`.

## Grammar school

31 topics on a 6-month path to B2, open from the start. Open it from Daily, from the Book, or from Herr Komma in the market town. The order is `GRAMMAR_PATH` in `js/data/grammar-topics.js`.

## Guided start

New players get a 4-step tutorial. A yellow arrow always shows the next goal. Places open one at a time: the market town after the tutorial, the jungle after the first boss, the six cities after the second, and the speaking exam hall and the office at A2. Saves from before this change keep everything open.

## What's inside

- 9 areas, each with a boss
- A market town west of the first village: bar, hairdresser, fashion shop, restaurant, farm, your own house, and townspeople to chat with. Everything is done in German, and the clothes and hair you buy show on your hero
- Six cities to visit by train: Hamburg, Köln, Berlin, München, Wien and Zürich, each with a landmark, a park, a market square, eight local people who stroll around, regional words, local food and a stamp to earn
- Der Dschungel, a large jungle that you uncover as you explore: search bushes, shake or climb trees, repair a bridge, follow German directions to dig for treasure, find 8 animals and solve a temple puzzle
- A cave with a new random map, random monsters and a random German level on every floor
- 8 drinks and 11 German dishes, each with its own price and effect
- Coins from every monster, chats and farm work, plus items to sell at the market stall
- Chickens, sheep and cows to buy, which produce eggs, wool and milk as you win battles
- 220 words with articles and plurals, including 40 office and IT words
- Das Büro, an office with work words, two extra grammar topics and 6 support tickets to read and answer in German
- 80 sentences to put in order
- 31 grammar and speaking topics with 172 questions, including dative endings, verb endings and viel/viele/vielen
- Plural training for the nouns you learn, and find-the-mistake questions for capital letters
- Typed nouns need their article and capital letter; ae, oe, ue and ss are accepted for ä, ö, ü and ß
- A B1 speaking exam hall in the Goethe style: 3 parts, original topics, preparation and speaking timers, useful phrases
- Words you miss come back more often

## Technical notes

- No framework. All graphics are drawn in code.
- Progress is saved in the browser's `localStorage` (key `wortheld2`). A backup code from the Menu moves it to another device. Cloud saving only works in the version hosted on Claude.
- Saves use fixed IDs: the German word, or `area:name` for characters. If you rename one, add the old and new ID to `RENAMED` in `js/core/saving.js`.
- Sentences without a recording use the device's German voice, if it has one.
- The virtual speaking partner, spoken input and feedback only work in the version hosted on Claude. Elsewhere the exam hall offers topics, timers, typed notes and a self-check list.
- Fonts load from Google Fonts. Offline, the game uses fallback fonts.

## How the code is organised

Plain HTML, CSS and JavaScript. `index.html` contains only the page structure and loads the rest in order.

| Folder or file | What belongs there |
|---|---|
| `js/data/` | Content only: words, grammar, shops, items, maps. Change this to add German |
| `js/art/` | Pixel sprites, backgrounds and everything drawn on the canvas |
| `js/core/` | Helpers, the game state, saving and sound |
| `js/ui/` | The status bar and the text panel |
| `js/learn/` | Daily review, grammar school, placement test, speaking exam |
| `js/game/` | Tutorial, story, battles, walking, input and start |
| `js/places/` | Town, jungle, office and travel |
| `css/` | One file per part of the screen |
| `world_data.js` | Cities, jungle animals, office lessons and tickets, shared with the map page |
| `main_menu.html`, `world_map.html` | Separate pages shown inside the game |
| `tests/` | Automatic checks |

### Rules that keep it clean

1. **One job per file.** Content, drawing, rules and screens stay apart.
2. **Content is data.** New words or dishes never need new game code.
3. **Order matters.** A file may use the ones above it in `index.html`. Code that runs while loading must not call a later file.
4. **All progress lives in `state`.** Each field is listed below. New fields also need a line in `unpackSave` in `js/core/saving.js`, which checks every value it reads.
5. **Never break a save.** Words are saved by their German text and people by area and name. Do not edit `OLD_W` or `OLD_N`.
6. **Test before you push.**

### Fields of `state`

| Field | Meaning |
|---|---|
| `a`, `x`, `y`, `top` | Area, position, furthest area reached |
| `hp`, `lv`, `xp`, `gold` | Health, level, experience, coins |
| `w` | Learned words: `s` strength, `p` mistakes to repeat, `n` day due, `v` review step |
| `npc`, `k`, `b` | Lessons done, monsters beaten and bosses beaten per area |
| `g`, `gt` | Grammar questions to repeat, grammar topic results |
| `pot`, `lup`, `inv`, `own`, `lk` | Potions, magnifying glasses, items, clothes owned, current look |
| `bf`, `an`, `pd` | Active boosts, farm animals, farm production |
| `jg`, `ct`, `tk` | Jungle progress, city stamps, closed tickets |
| `dy`, `dg`, `sp` | Daily streak, daily goal, speaking exam results |
| `st` | Story: `s` scenes seen, `h` bosses helped, `en` English shown, `from` first area whose scenes start by themselves |
| `fi` | Longest catch of each fish in cm |
| `eq`, `og`, `sk`, `hs` | Worn gear, owned gear, skill ranks, houses done without a mistake |
| `tm` | Battle time limits: 0 normal, 1 long, 2 off |
| `tu`, `old`, `seen` | Tutorial step, save from before unlocking, places announced |

## Automatic tests

```bash
npm install
npx playwright install chromium
npm test
```

`npm run test:content` checks only the German content and needs no browser. `npm start` serves the game at http://localhost:8080. GitHub runs all tests on every push (see the Actions tab).

## Adding people

Add a person at the end of a list in `js/data/people.js`: name, colours and one line per dialogue. For a new place on the map also add a spot in `CITY_SPOTS` (`js/data/cities.js`) or `FOLK_SPOTS` (`js/data/maps.js`). A map is 26 x 15 tiles, or `w` x `h` if it says so.

## Adding a city

Copy one city in `world_data.js`, give it a new `id`, position and dialogues, and add it at the end of the list so saved games stay correct. Then add a drawing with the same `id` to `LANDMARK` in `js/data/cities.js`.

## Testing

Found a problem? Open **Menu > Testing the game?**, describe what happened and send the report. It contains the game version, screen size, browser and recent errors, but no personal progress.

## Note

This project is not connected to the Goethe-Institut. Speaking results are practice estimates, not exam scores.

## Hosting on GitHub Pages

Open **Settings > Pages**, choose **Deploy from a branch**, then branch `main` and folder `/ (root)`.
