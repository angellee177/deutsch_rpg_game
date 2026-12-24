/* ---------- Course chapters ----------
   Puts the words and tasks of the 24 chapters into the game: WORDS, GRAMMAR, the grammar school and people's conversations. */
const CHAPTERS = [];
{
  const wordAt = new Map(WORDS.map(w => [w.de, w.i])),
    lines = text => text.split('\n').map(l => l.trim().split('|')),
    KINDS = { n: 'n', v: 'v', a: 'a', x: 'x' };
  for (const [id, chapter] of Object.entries(CHAPTER_WORDS)) {
    const words = new Set(),
      { rule, q, build, talk } = CHAPTER_TASKS[id];
    for (const kind in KINDS)
      for (const entry of chapter[kind].split(';')) {
        const [german, english] = entry.trim().split('='),
          [full, plural = ''] = german.split('/'),
          [, article = '', de] = full.match(kind == 'n' ? /^(?:(der|die|das) )?(.+)$/ : /^()(.+)$/);
        if (!wordAt.has(de)) {
          wordAt.set(de, WORDS.length);
          WORDS.push(makeWord([article, de, english, plural, kind], WORDS.length));
        }
        words.add(wordAt.get(de));
      }
    const level = id[0] == 'A' ? 'A2' : 'B1',
      number = +id.slice(1),
      key = id.toLowerCase(),
      [title, explanation, ...examples] = rule.split('|');
    GRAMMAR[key] = [
      [title, explanation, examples, lines(q).map(([s, a, b, c, en, why]) => [s, `${a}|${b}|${c}`, en, why])]
    ];
    for (const [name, de, en, right, w1, w2, why] of lines(talk)) {
      const person = CHARACTERS.find(c => c.folk && c.n == name);
      if (!person) throw new Error('Nobody is called ' + name);
      person.folk.push([de, en, [right, w1, w2], why]);
    }
    CHAPTERS.push({
      id,
      level,
      number,
      title: chapter.title,
      words: [...words],
      topic: key + '-0',
      sentences: lines(build)
    });
  }
  /* Two wrong prepositions that never fit the same sentences */
  const OTHERS = {
    auf: 'an|um',
    an: 'auf|für',
    in: 'an|auf',
    über: 'auf|an',
    für: 'auf|an',
    um: 'an|auf',
    gegen: 'auf|an',
    mit: 'auf|an',
    von: 'aus|nach',
    zu: 'bei|aus',
    nach: 'von|auf',
    bei: 'zu|für',
    vor: 'von|über',
    aus: 'von|mit'
  };
  GRAMMAR.vp = VERB_PREPOSITIONS.map(([title, q]) => {
    const list = lines(q).map(([s, p, kase, en]) => [
      s,
      `${p}|${OTHERS[p]}`,
      en,
      `Here the verb needs ${p} ${kase}. Learn both together.`
    ]);
    return [
      title,
      'Many German verbs have one fixed preposition, and it is often not the one you expect from English. The preposition also decides the case. Learn the verb, the preposition and the case as one piece.',
      list.slice(0, 2).map(([s, options]) => s.replace('___', options.split('|')[0])),
      list
    ];
  });
  const topics = level => CHAPTERS.filter(c => c.level == level).map(c => c.topic);
  GRAMMAR_PATH.push(
    ['Course chapters A2', topics('A2')],
    ['Course chapters B1', topics('B1')],
    ['Verbs with prepositions', GRAMMAR.vp.map((_, i) => 'vp-' + i)]
  );
}
/* Which four chapters the monsters of an area use, if the player has not chosen one */
const CHAPTERS_OF_AREA = { 3: 0, 4: 4, 5: 8, 6: 12, 7: 16, 8: 20 };
const chapterName = c => `${c.level}, chapter ${c.number}: ${c.title}`;
