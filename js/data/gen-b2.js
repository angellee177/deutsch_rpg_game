/* ---------- B2 exercise templates ----------
   Registered into GEN.B2 for the exercise generator dispatcher.
   ~35+ templates covering 8 grammar topics + Goethe B2 Sprechen patterns.
   Uses formal/academic register where appropriate for B2 level. */

GEN.B2 = [
  // ─── 1. Partizip I & II als Adjektiv ──────────────────────────────────

  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Partizip I als Adjektiv',
    f: 'answer',
    tpl: 'Der ___ Zug fährt nach Berlin.',
    en: 'The departing train goes to Berlin.',
    bank: [{ answer: 'abfahrende' }, { answer: 'abfahrende' }],
    wrongs: () => ['abgefahrene', 'abfahren'],
    tip: () =>
      'Partizip I als Adjektiv: Stamm + -d + Adjektivendung. abfahren → abfahrend → der abfahrende Zug.'
  },
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Partizip I & II als Adjektiv',
    f: 'answer',
    tpl: '{art} ___ {nomen} {rest}.',
    en: '{en}',
    bank: [
      {
        art: 'Der',
        answer: 'wartende',
        nomen: 'Mann',
        rest: 'liest eine Zeitung',
        en: 'The waiting man is reading a newspaper.'
      },
      {
        art: 'Das',
        answer: 'gelesene',
        nomen: 'Buch',
        rest: 'liegt auf dem Tisch',
        en: 'The read book is on the table.'
      },
      {
        art: 'Die',
        answer: 'lachenden',
        nomen: 'Kinder',
        rest: 'spielen im Park',
        en: 'The laughing children are playing in the park.'
      },
      {
        art: 'Der',
        answer: 'geschriebene',
        nomen: 'Brief',
        rest: 'wurde abgeschickt',
        en: 'The written letter was sent.'
      },
      {
        art: 'Die',
        answer: 'schlafende',
        nomen: 'Katze',
        rest: 'liegt auf dem Sofa',
        en: 'The sleeping cat is on the sofa.'
      },
      {
        art: 'Das',
        answer: 'reparierte',
        nomen: 'Auto',
        rest: 'fährt wieder',
        en: 'The repaired car is running again.'
      },
      {
        art: 'Die',
        answer: 'kochende',
        nomen: 'Suppe',
        rest: 'riecht gut',
        en: 'The boiling soup smells good.'
      },
      {
        art: 'Das',
        answer: 'geöffnete',
        nomen: 'Fenster',
        rest: 'lässt Luft herein',
        en: 'The opened window lets air in.'
      }
    ],
    wrongs: correct => {
      const pool = [
        'wartende',
        'gelesene',
        'lachenden',
        'geschriebene',
        'schlafende',
        'reparierte',
        'kochende',
        'geöffnete'
      ];
      return shuffle(pool.filter(w => w !== correct)).slice(0, 2);
    },
    tip: item =>
      `Partizip I (aktiv, gleichzeitig): Stamm + -d + Endung. ` +
      `Partizip II (passiv, abgeschlossen): ge- + Stamm + -t/-en + Endung.`
  },
  {
    skill: 'grammatik',
    d: 'strong',
    p: 'Partizip I als Adjektiv',
    f: 'answer',
    tpl: 'Die ___ Musik störte die Nachbarn.',
    en: 'The loud music disturbed the neighbors.',
    bank: [{ answer: 'störende' }, { answer: 'störende' }],
    tip: () => 'Partizip I als Adjektiv: stören → störend → die störende Musik (fem. Nom.).'
  },
  {
    skill: 'horen',
    d: 'quick',
    p: 'Partizip als Adjektiv (Hören)',
    f: 'answer',
    hear: true,
    tpl: 'Der ___ Kuchen schmeckt wunderbar.',
    en: 'The freshly baked cake tastes wonderful.',
    bank: [{ answer: 'gebackene' }, { answer: 'gebackene' }],
    wrongs: () => ['backende', 'backen'],
    tip: () => 'Hör genau hin: der gebackene Kuchen. Partizip II als Adjektiv → abgeschlossene Handlung.'
  },

  // ─── 2. Subjektloses Passiv ───────────────────────────────────────────

  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Subjektloses Passiv',
    f: 'answer',
    tpl: 'In Deutschland ___ viel Bier getrunken.',
    en: 'In Germany, a lot of beer is drunk.',
    bank: [{ answer: 'wird' }, { answer: 'wird' }],
    wrongs: () => ['ist', 'hat'],
    tip: () =>
      'Subjektloses Passiv: kein echtes Subjekt → wird + Partizip II. Es wird getrunken / Hier wird getrunken.'
  },
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Subjektloses Passiv',
    f: 'answer',
    tpl: '___ wird hier nicht geraucht.',
    en: 'Smoking is not allowed here.',
    bank: [{ answer: 'Es' }, { answer: 'Es' }],
    wrongs: () => ['Man', 'Das'],
    tip: () =>
      'Am Satzanfang ohne Adverb: Es wird + Partizip II. Es ist ein Platzhalter, kein echtes Subjekt.'
  },
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Subjektloses Passiv',
    f: 'answer',
    tpl: '{ort} ___ {pp}.',
    en: '{en}',
    bank: [
      { ort: 'Hier', answer: 'wird', pp: 'nicht geparkt', en: 'No parking here.' },
      { ort: 'Abends', answer: 'wird', pp: 'getanzt', en: 'In the evening, there is dancing.' },
      {
        ort: 'Im Büro',
        answer: 'wird',
        pp: 'viel telefoniert',
        en: 'There is a lot of calling in the office.'
      },
      { ort: 'In der Bibliothek', answer: 'wird', pp: 'nicht gesprochen', en: 'No talking in the library.' },
      {
        ort: 'Auf der Party',
        answer: 'wird',
        pp: 'gelacht und gesungen',
        en: 'At the party, there is laughing and singing.'
      },
      {
        ort: 'Im Krankenhaus',
        answer: 'wird',
        pp: 'rund um die Uhr gearbeitet',
        en: 'In the hospital, work is done around the clock.'
      }
    ],
    wrongs: () => ['ist', 'hat'],
    tip: () => 'Subjektloses Passiv mit Ortsangabe: kein Es nötig. Hier wird nicht geparkt.'
  },
  {
    skill: 'grammatik',
    d: 'strong',
    p: 'Subjektloses Passiv',
    f: 'answer',
    tpl: 'Auf dem Fest ___ bis Mitternacht gefeiert.',
    en: 'At the festival, there is celebrating until midnight.',
    bank: [{ answer: 'wurde' }, { answer: 'wurde' }],
    tip: () => 'Subjektloses Passiv Präteritum: wurde + Partizip II. Kein echtes Subjekt.'
  },

  // ─── 3. Indirekte Rede / Konjunktiv I ─────────────────────────────────

  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Konjunktiv I (Indirekte Rede)',
    f: 'answer',
    tpl: 'Er sagt, er ___ krank.',
    en: 'He says he is sick.',
    bank: [{ answer: 'sei' }, { answer: 'sei' }],
    wrongs: () => ['ist', 'wäre'],
    tip: () => 'Konjunktiv I von sein: ich sei, er/sie sei. Indirekte Rede: Er sagt, er sei krank.'
  },
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Konjunktiv I (Indirekte Rede)',
    f: 'answer',
    tpl: '{subj} meint, {pron} ___ {rest}.',
    en: '{en}',
    bank: [
      { subj: 'Sie', pron: 'sie', answer: 'habe', rest: 'keine Zeit', en: 'She says she has no time.' },
      { subj: 'Er', pron: 'er', answer: 'könne', rest: 'nicht kommen', en: 'He says he cannot come.' },
      {
        subj: 'Die Lehrerin',
        pron: 'sie',
        answer: 'sei',
        rest: 'zufrieden',
        en: 'The teacher says she is satisfied.'
      },
      {
        subj: 'Der Arzt',
        pron: 'er',
        answer: 'müsse',
        rest: 'mehr schlafen',
        en: 'The doctor says he must sleep more.'
      },
      {
        subj: 'Die Chefin',
        pron: 'sie',
        answer: 'wolle',
        rest: 'das Projekt ändern',
        en: 'The boss says she wants to change the project.'
      },
      {
        subj: 'Der Minister',
        pron: 'er',
        answer: 'werde',
        rest: 'die Lage verbessern',
        en: 'The minister says he will improve the situation.'
      }
    ],
    wrongs: correct => {
      const pool = ['sei', 'habe', 'könne', 'müsse', 'wolle', 'werde', 'solle', 'dürfe'];
      return shuffle(pool.filter(w => w !== correct)).slice(0, 2);
    },
    tip: item =>
      `Konjunktiv I für indirekte Rede: ${item.pron} ${item.answer}. ` +
      `Konjunktiv I ≠ Indikativ → formelle Berichterstattung.`
  },
  {
    skill: 'grammatik',
    d: 'strong',
    p: 'Konjunktiv I (Indirekte Rede)',
    f: 'answer',
    tpl: 'Die Zeitung berichtet, die Wirtschaft ___ gewachsen.',
    en: 'The newspaper reports that the economy has grown.',
    bank: [{ answer: 'sei' }, { answer: 'sei' }],
    tip: () => 'Konjunktiv I Perfekt: sei + Partizip II. Die Wirtschaft sei gewachsen (indir. Rede).'
  },
  {
    skill: 'lesen',
    d: 'quick',
    p: 'Konjunktiv I (Lesen)',
    f: 'answer',
    tpl: 'Der Pressesprecher erklärte, man ___ an einer Lösung.',
    en: 'The spokesperson explained that they were working on a solution.',
    bank: [{ answer: 'arbeite' }, { answer: 'arbeite' }],
    wrongs: () => ['arbeitet', 'arbeitete'],
    tip: () => 'Konjunktiv I: man arbeite (nicht arbeitet). Formelle indirekte Rede in der Presse.'
  },

  // ─── 4. Modalsätze (anstatt...zu, ohne...zu, statt dass) ──────────────

  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Modalsätze',
    f: 'answer',
    tpl: 'Er ging, ___ sich zu verabschieden.',
    en: 'He left without saying goodbye.',
    bank: [{ answer: 'ohne' }, { answer: 'ohne' }],
    wrongs: () => ['anstatt', 'um'],
    tip: () => 'Ohne...zu + Infinitiv = without doing something. Er ging, ohne sich zu verabschieden.'
  },
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Modalsätze',
    f: 'answer',
    tpl: '___ {aktion1}, {aktion2}.',
    en: '{en}',
    bank: [
      {
        answer: 'Anstatt',
        aktion1: 'zu arbeiten',
        aktion2: 'spielt er Computer',
        en: 'Instead of working, he plays computer games.'
      },
      {
        answer: 'Anstatt',
        aktion1: 'zu lernen',
        aktion2: 'sieht sie fern',
        en: 'Instead of studying, she watches TV.'
      },
      {
        answer: 'Anstatt',
        aktion1: 'zu kochen',
        aktion2: 'bestellt er Pizza',
        en: 'Instead of cooking, he orders pizza.'
      },
      {
        answer: 'Ohne',
        aktion1: 'nachzudenken',
        aktion2: 'hat er zugesagt',
        en: 'Without thinking, he agreed.'
      },
      {
        answer: 'Ohne',
        aktion1: 'zu fragen',
        aktion2: 'nahm sie das Buch',
        en: 'Without asking, she took the book.'
      },
      {
        answer: 'Ohne',
        aktion1: 'es zu merken',
        aktion2: 'hatte er sich verlaufen',
        en: 'Without noticing, he had gotten lost.'
      }
    ],
    wrongs: correct => {
      if (correct === 'Anstatt') return ['Ohne', 'Um'];
      return ['Anstatt', 'Um'];
    },
    tip: item =>
      item.answer === 'Anstatt'
        ? 'Anstatt...zu + Infinitiv = instead of doing something.'
        : 'Ohne...zu + Infinitiv = without doing something.'
  },
  {
    skill: 'grammatik',
    d: 'strong',
    p: 'Modalsätze',
    f: 'answer',
    tpl: 'Sie verließ das Haus, ___ einen Schirm mitzunehmen.',
    en: 'She left the house without taking an umbrella.',
    bank: [{ answer: 'ohne' }, { answer: 'ohne' }],
    tip: () => 'Ohne...zu + Infinitiv: Sie verließ das Haus, ohne einen Schirm mitzunehmen.'
  },
  {
    skill: 'horen',
    d: 'quick',
    p: 'Modalsätze (Hören)',
    f: 'answer',
    hear: true,
    tpl: '___ zu lernen, ging er auf die Party.',
    en: 'Instead of studying, he went to the party.',
    bank: [{ answer: 'Anstatt' }, { answer: 'Anstatt' }],
    wrongs: () => ['Ohne', 'Um'],
    tip: () => 'Hör genau hin: Anstatt zu lernen, ging er auf die Party. Anstatt...zu = instead of.'
  },

  // ─── 5. Kausale Konnektoren (aufgrund, infolge, dank, wegen) ──────────

  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Kausale Konnektoren',
    f: 'answer',
    tpl: '___ des schlechten Wetters blieben wir zu Hause.',
    en: 'Due to the bad weather, we stayed at home.',
    bank: [{ answer: 'Aufgrund' }, { answer: 'Aufgrund' }],
    wrongs: () => ['Trotz', 'Dank'],
    tip: () => 'Aufgrund + Genitiv = due to (negativ/neutral). Aufgrund des schlechten Wetters...'
  },
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Kausale Konnektoren',
    f: 'answer',
    tpl: '___ {gen} {rest}.',
    en: '{en}',
    bank: [
      {
        answer: 'Dank',
        gen: 'seiner Hilfe',
        rest: 'habe ich die Prüfung bestanden',
        en: 'Thanks to his help, I passed the exam.'
      },
      {
        answer: 'Aufgrund',
        gen: 'des Staus',
        rest: 'kam er zu spät',
        en: 'Due to the traffic jam, he arrived late.'
      },
      {
        answer: 'Infolge',
        gen: 'des Unfalls',
        rest: 'wurde die Straße gesperrt',
        en: 'As a result of the accident, the road was closed.'
      },
      {
        answer: 'Wegen',
        gen: 'der Baustelle',
        rest: 'gibt es eine Umleitung',
        en: 'Because of the construction site, there is a detour.'
      },
      {
        answer: 'Dank',
        gen: 'der neuen Technologie',
        rest: 'geht alles schneller',
        en: 'Thanks to the new technology, everything goes faster.'
      },
      {
        answer: 'Infolge',
        gen: 'der Krise',
        rest: 'stieg die Arbeitslosigkeit',
        en: 'As a result of the crisis, unemployment rose.'
      }
    ],
    wrongs: correct => {
      const pool = ['Aufgrund', 'Dank', 'Infolge', 'Wegen', 'Trotz', 'Mangels'];
      return shuffle(pool.filter(w => w !== correct)).slice(0, 2);
    },
    tip: item => {
      const meanings = {
        Dank: 'Dank + Gen. = thanks to (positiv)',
        Aufgrund: 'Aufgrund + Gen. = due to (neutral/negativ)',
        Infolge: 'Infolge + Gen. = as a result of (formal)',
        Wegen: 'Wegen + Gen. = because of'
      };
      return meanings[item.answer] || `${item.answer} + Genitiv.`;
    }
  },
  {
    skill: 'grammatik',
    d: 'strong',
    p: 'Kausale Konnektoren',
    f: 'answer',
    tpl: '___ der guten Vorbereitung war die Präsentation erfolgreich.',
    en: 'Thanks to the good preparation, the presentation was successful.',
    bank: [{ answer: 'Dank' }, { answer: 'Dank' }],
    tip: () => 'Dank + Genitiv = thanks to (positives Ergebnis). Dank der guten Vorbereitung...'
  },
  {
    skill: 'schreiben',
    d: 'strong',
    p: 'Kausale Konnektoren (Schreiben)',
    f: 'answer',
    tpl: '___ des technischen Defekts musste der Flug gestrichen werden.',
    en: 'Due to the technical defect, the flight had to be cancelled.',
    bank: [{ answer: 'Aufgrund' }, { answer: 'Aufgrund' }],
    tip: () => 'Aufgrund + Genitiv = due to. Formaler Stil, typisch für Nachrichten und Berichte.'
  },

  // ─── 6. Konzessive Konnektoren (trotz, obgleich, dennoch) ─────────────

  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Konzessive Konnektoren',
    f: 'answer',
    tpl: '___ des Regens gehen wir spazieren.',
    en: 'Despite the rain, we are going for a walk.',
    bank: [{ answer: 'Trotz' }, { answer: 'Trotz' }],
    wrongs: () => ['Wegen', 'Dank'],
    tip: () => 'Trotz + Genitiv = despite. Trotz des Regens (Widerspruch: Regen, aber wir gehen).'
  },
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Konzessive Konnektoren',
    f: 'answer',
    tpl: '{satz1}. ___ {satz2}.',
    en: '{en}',
    bank: [
      {
        satz1: 'Es regnet',
        answer: 'Dennoch',
        satz2: 'gehen wir spazieren',
        en: 'It is raining. Nevertheless, we are going for a walk.'
      },
      {
        satz1: 'Er ist müde',
        answer: 'Trotzdem',
        satz2: 'arbeitet er weiter',
        en: 'He is tired. Nevertheless, he keeps working.'
      },
      {
        satz1: 'Das Hotel war teuer',
        answer: 'Allerdings',
        satz2: 'war der Service ausgezeichnet',
        en: 'The hotel was expensive. However, the service was excellent.'
      },
      {
        satz1: 'Sie hat wenig gelernt',
        answer: 'Dennoch',
        satz2: 'hat sie die Prüfung bestanden',
        en: 'She studied little. Nevertheless, she passed the exam.'
      },
      {
        satz1: 'Die Aufgabe ist schwer',
        answer: 'Nichtsdestotrotz',
        satz2: 'versuchen wir es',
        en: 'The task is difficult. Nonetheless, we are trying.'
      },
      {
        satz1: 'Er hat sich entschuldigt',
        answer: 'Trotzdem',
        satz2: 'ist sie noch sauer',
        en: 'He apologized. Nevertheless, she is still angry.'
      }
    ],
    wrongs: correct => {
      const pool = ['Dennoch', 'Trotzdem', 'Allerdings', 'Nichtsdestotrotz', 'Deshalb', 'Folglich'];
      return shuffle(pool.filter(w => w !== correct)).slice(0, 2);
    },
    tip: item =>
      `${item.answer} = Adverb für Widerspruch (Hauptsatz). Vergleiche: trotz + Gen. (Präposition).`
  },
  {
    skill: 'grammatik',
    d: 'strong',
    p: 'Konzessive Konnektoren',
    f: 'answer',
    tpl: '___ er krank war, ging er zur Arbeit.',
    en: 'Even though he was sick, he went to work.',
    bank: [{ answer: 'Obgleich' }, { answer: 'Obgleich' }],
    tip: () =>
      'Obgleich = obwohl (gehobener Stil). Nebensatzkonnektor: Verb am Ende. Obgleich er krank war, ...'
  },
  {
    skill: 'horen',
    d: 'quick',
    p: 'Konzessive Konnektoren (Hören)',
    f: 'answer',
    hear: true,
    tpl: '___ der hohen Kosten hat sich das Projekt gelohnt.',
    en: 'Despite the high costs, the project was worthwhile.',
    bank: [{ answer: 'Trotz' }, { answer: 'Trotz' }],
    wrongs: () => ['Wegen', 'Aufgrund'],
    tip: () => 'Hör genau hin: Trotz + Genitiv = despite. Trotz der hohen Kosten...'
  },

  // ─── 7. Doppelkonjunktionen ───────────────────────────────────────────

  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Doppelkonjunktionen',
    f: 'answer',
    tpl: 'Er spricht ___ Deutsch als auch Englisch.',
    en: 'He speaks both German and English.',
    bank: [{ answer: 'sowohl' }, { answer: 'sowohl' }],
    wrongs: () => ['weder', 'entweder'],
    tip: () => 'Sowohl ... als auch = both ... and. Er spricht sowohl Deutsch als auch Englisch.'
  },
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Doppelkonjunktionen',
    f: 'answer',
    tpl: '{teil1} ___ {teil2}.',
    en: '{en}',
    bank: [
      {
        teil1: 'Sie trinkt weder Kaffee',
        answer: 'noch',
        teil2: 'Tee',
        en: 'She drinks neither coffee nor tea.'
      },
      {
        teil1: 'Entweder kommst du mit',
        answer: 'oder',
        teil2: 'du bleibst hier',
        en: 'Either you come along, or you stay here.'
      },
      {
        teil1: 'Je mehr man übt',
        answer: 'desto',
        teil2: 'besser wird man',
        en: 'The more you practice, the better you get.'
      },
      {
        teil1: 'Nicht nur die Kinder',
        answer: 'sondern',
        teil2: 'auch die Erwachsenen hatten Spaß',
        en: 'Not only the children, but also the adults had fun.'
      },
      {
        teil1: 'Er ist zwar müde',
        answer: 'aber',
        teil2: 'er arbeitet trotzdem weiter',
        en: 'He is indeed tired, but he keeps working anyway.'
      },
      {
        teil1: 'Weder der Chef',
        answer: 'noch',
        teil2: 'die Mitarbeiter waren zufrieden',
        en: 'Neither the boss nor the employees were satisfied.'
      }
    ],
    wrongs: correct => {
      const pool = ['noch', 'oder', 'desto', 'sondern', 'aber', 'als auch', 'und'];
      return shuffle(pool.filter(w => w !== correct)).slice(0, 2);
    },
    tip: item => {
      const pairs = {
        noch: 'weder ... noch = neither ... nor',
        oder: 'entweder ... oder = either ... or',
        desto: 'je ... desto = the ... the (Komparativ)',
        sondern: 'nicht nur ... sondern auch = not only ... but also',
        aber: 'zwar ... aber = indeed ... but'
      };
      return pairs[item.answer] || `Doppelkonjunktion: ... ${item.answer} ...`;
    }
  },
  {
    skill: 'grammatik',
    d: 'strong',
    p: 'Doppelkonjunktionen',
    f: 'answer',
    tpl: 'Je länger man wartet, ___ schwieriger wird die Entscheidung.',
    en: 'The longer you wait, the more difficult the decision becomes.',
    bank: [{ answer: 'desto' }, { answer: 'desto' }],
    tip: () => 'Je + Komparativ, desto/umso + Komparativ. Je länger, desto schwieriger.'
  },
  {
    skill: 'lesen',
    d: 'quick',
    p: 'Doppelkonjunktionen (Lesen)',
    f: 'answer',
    tpl: 'Er hat ___ nur die Prüfung bestanden, sondern auch den ersten Platz belegt.',
    en: 'He not only passed the exam but also took first place.',
    bank: [{ answer: 'nicht' }, { answer: 'nicht' }],
    wrongs: () => ['weder', 'entweder'],
    tip: () => 'Nicht nur ... sondern auch = not only ... but also.'
  },

  // ─── 8. Nominalisierung erweitert ─────────────────────────────────────

  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Nominalisierung (erweitert)',
    f: 'answer',
    tpl: 'Die ___ des Projekts dauerte drei Monate.',
    en: 'The {en} of the project took three months.',
    bank: [
      { answer: 'Durchführung', en: 'execution' },
      { answer: 'Planung', en: 'planning' },
      { answer: 'Vorbereitung', en: 'preparation' },
      { answer: 'Umsetzung', en: 'implementation' },
      { answer: 'Auswertung', en: 'evaluation' },
      { answer: 'Fertigstellung', en: 'completion' }
    ],
    wrongs: correct => {
      const pool = ['Durchführung', 'Planung', 'Vorbereitung', 'Umsetzung', 'Auswertung', 'Fertigstellung'];
      return shuffle(pool.filter(w => w !== correct)).slice(0, 2);
    },
    tip: item =>
      `Nominalisierung: die ${item.answer} (feminin, -ung). Verb → Nomen: ` +
      `durchführen → Durchführung, planen → Planung.`
  },
  {
    skill: 'grammatik',
    d: 'quick',
    p: 'Nominalisierung (erweitert)',
    f: 'answer',
    tpl: 'Vielen Dank für Ihre ___.',
    en: 'Thank you very much for your {en}.',
    bank: [
      { answer: 'Unterstützung', en: 'support' },
      { answer: 'Zusammenarbeit', en: 'cooperation' },
      { answer: 'Geduld', en: 'patience' },
      { answer: 'Aufmerksamkeit', en: 'attention' },
      { answer: 'Rückmeldung', en: 'feedback' },
      { answer: 'Bemühungen', en: 'efforts' }
    ],
    wrongs: correct => {
      const pool = [
        'Unterstützung',
        'Zusammenarbeit',
        'Geduld',
        'Aufmerksamkeit',
        'Rückmeldung',
        'Bemühungen'
      ];
      return shuffle(pool.filter(w => w !== correct)).slice(0, 2);
    },
    tip: item => `Formelle Sprache: Vielen Dank für Ihre ${item.answer}. Typisch für B2-Briefe.`
  },
  {
    skill: 'grammatik',
    d: 'strong',
    p: 'Nominalisierung (erweitert)',
    f: 'answer',
    tpl: 'Die ___ der Ergebnisse wird nächste Woche präsentiert.',
    en: 'The presentation of results will be given next week.',
    bank: [{ answer: 'Darstellung' }, { answer: 'Darstellung' }],
    tip: () => 'Nominalisierung: darstellen → die Darstellung (fem., -ung). Die Darstellung der Ergebnisse...'
  },
  {
    skill: 'schreiben',
    d: 'strong',
    p: 'Nominalisierung (Schreiben)',
    f: 'answer',
    tpl: 'Die ___ des Problems erfordert eine gründliche Analyse.',
    en: 'Solving the problem requires a thorough analysis.',
    bank: [{ answer: 'Behebung' }, { answer: 'Behebung' }, { answer: 'Lösung' }, { answer: 'Lösung' }],
    tip: item =>
      `Nominalisierung: ${item.answer === 'Behebung' ? 'beheben → Behebung' : 'lösen → Lösung'} (fem., -ung).`
  },

  // ─── Goethe B2 Sprechen: Formale Präsentation ─────────────────────────

  {
    skill: 'sprechen',
    d: 'special',
    p: 'Formale Präsentation',
    f: 'de',
    tpl: '',
    en: '',
    bank: [
      {
        de: 'Ich möchte Ihnen heute das Thema Digitalisierung vorstellen.',
        en: 'Today I would like to present the topic of digitalization to you.',
        tip: 'Formale Einleitung: Ich möchte Ihnen + Thema + vorstellen.'
      },
      {
        de: 'Meiner Meinung nach überwiegen die Vorteile.',
        en: 'In my opinion, the advantages outweigh the disadvantages.',
        tip: 'Eigene Meinung (formal): Meiner Meinung nach + Hauptsatz.'
      },
      {
        de: 'Laut einer aktuellen Studie nutzen 80 Prozent der Jugendlichen soziale Medien.',
        en: 'According to a current study, 80 percent of young people use social media.',
        tip: 'Daten zitieren: Laut + Dativ (einer Studie) + Aussage.'
      },
      {
        de: 'In meinem Heimatland ist die Situation ähnlich, jedoch gibt es auch Unterschiede.',
        en: 'In my home country, the situation is similar, but there are also differences.',
        tip: 'Vergleich: In meinem Heimatland ... jedoch ...'
      },
      {
        de: 'Abschließend lässt sich sagen, dass dieses Thema viele Aspekte hat.',
        en: 'In conclusion, it can be said that this topic has many aspects.',
        tip: 'Formaler Schluss: Abschließend lässt sich sagen, dass ...'
      },
      {
        de: 'Ich bin gerne bereit, Ihre Fragen zu beantworten.',
        en: 'I am happy to answer your questions.',
        tip: 'Formaler Abschluss: Ich bin gerne bereit + zu + Infinitiv.'
      }
    ]
  },

  // ─── Goethe B2 Sprechen: Diskussion / Debatte ─────────────────────────

  {
    skill: 'sprechen',
    d: 'special',
    p: 'Diskussion / Debatte',
    f: 'de',
    tpl: '',
    en: '',
    bank: [
      {
        de: 'Ich stimme zu, dass Bildung der Schlüssel zum Erfolg ist.',
        en: 'I agree that education is the key to success.',
        tip: 'Zustimmung: Ich stimme zu, dass + Nebensatz.'
      },
      {
        de: 'Dem kann ich nicht zustimmen, denn die Realität sieht anders aus.',
        en: 'I cannot agree with that, because reality looks different.',
        tip: 'Widerspruch: Dem kann ich nicht zustimmen, denn ...'
      },
      {
        de: 'Da muss ich Ihnen widersprechen.',
        en: 'I have to disagree with you on that.',
        tip: 'Formaler Widerspruch: Da muss ich Ihnen widersprechen.'
      },
      {
        de: 'Das ist ein guter Punkt, aber man sollte auch bedenken, dass...',
        en: 'That is a good point, but one should also consider that...',
        tip: 'Teilweise Zustimmung: Das ist ein guter Punkt, aber ...'
      },
      {
        de: 'Ich möchte darauf hinweisen, dass es auch Nachteile gibt.',
        en: 'I would like to point out that there are also disadvantages.',
        tip: 'Einwand: Ich möchte darauf hinweisen, dass ...'
      },
      {
        de: 'Aus meiner Erfahrung kann ich bestätigen, dass das stimmt.',
        en: 'From my experience, I can confirm that this is true.',
        tip: 'Bestätigung: Aus meiner Erfahrung kann ich bestätigen, dass ...'
      }
    ]
  },

  // ─── Goethe B2 Sprechen: Argumentation ────────────────────────────────

  {
    skill: 'sprechen',
    d: 'special',
    p: 'Argumentation',
    f: 'de',
    tpl: '',
    en: '',
    bank: [
      {
        de: 'Einerseits bietet die Globalisierung viele Chancen, andererseits birgt sie auch Risiken.',
        en: 'On the one hand, globalization offers many opportunities; on the other hand, it also carries risks.',
        tip: 'Pro und Contra: Einerseits ... andererseits ...'
      },
      {
        de: 'Ein wesentlicher Vorteil ist, dass man flexibler arbeiten kann.',
        en: 'A significant advantage is that one can work more flexibly.',
        tip: 'Argument einleiten: Ein wesentlicher Vorteil ist, dass ...'
      },
      {
        de: 'Dagegen spricht, dass nicht alle Menschen gleichen Zugang haben.',
        en: 'On the other hand, not all people have equal access.',
        tip: 'Gegenargument: Dagegen spricht, dass ...'
      },
      {
        de: 'Zusammenfassend lässt sich feststellen, dass die Vorteile überwiegen.',
        en: 'In summary, it can be stated that the advantages outweigh the disadvantages.',
        tip: 'Zusammenfassung: Zusammenfassend lässt sich feststellen, dass ...'
      },
      {
        de: 'Darüber hinaus sollte man berücksichtigen, dass die Kosten steigen.',
        en: 'Furthermore, one should take into account that costs are rising.',
        tip: 'Zusätzliches Argument: Darüber hinaus sollte man berücksichtigen, dass ...'
      },
      {
        de: 'Alles in allem bin ich der Überzeugung, dass Veränderung notwendig ist.',
        en: 'All in all, I am convinced that change is necessary.',
        tip: 'Fazit: Alles in allem bin ich der Überzeugung, dass ...'
      }
    ]
  },

  // ─── Extra Hören templates ─────────────────────────────────────────────

  {
    skill: 'horen',
    d: 'quick',
    p: 'Konjunktiv I (Hören)',
    f: 'answer',
    hear: true,
    tpl: 'Der Sprecher sagt, die Lage ___ ernst.',
    en: 'The speaker says the situation is serious.',
    bank: [{ answer: 'sei' }, { answer: 'sei' }],
    wrongs: () => ['ist', 'wäre'],
    tip: () => 'Hör genau hin: Konjunktiv I → sei (nicht ist). Indirekte Rede in Nachrichten.'
  },
  {
    skill: 'horen',
    d: 'quick',
    p: 'Doppelkonjunktionen (Hören)',
    f: 'answer',
    hear: true,
    tpl: 'Sie spricht ___ Französisch als auch Spanisch.',
    en: 'She speaks both French and Spanish.',
    bank: [{ answer: 'sowohl' }, { answer: 'sowohl' }],
    wrongs: () => ['weder', 'entweder'],
    tip: () => 'Hör genau hin: sowohl ... als auch = both ... and.'
  },

  // ─── Extra Lesen / Schreiben templates ─────────────────────────────────

  {
    skill: 'lesen',
    d: 'quick',
    p: 'Partizip als Adjektiv (Lesen)',
    f: 'answer',
    tpl: 'Die in der Zeitung ___ Nachricht sorgte für Aufregung.',
    en: 'The news published in the newspaper caused excitement.',
    bank: [{ answer: 'veröffentlichte' }, { answer: 'veröffentlichte' }],
    wrongs: () => ['veröffentlichende', 'veröffentlichen'],
    tip: () =>
      'Partizip II als Adjektiv (erweitert): die veröffentlichte Nachricht (abgeschlossene Handlung).'
  },
  {
    skill: 'schreiben',
    d: 'strong',
    p: 'Konzessive Konnektoren (Schreiben)',
    f: 'answer',
    tpl: '___ der zahlreichen Beschwerden wurde nichts geändert.',
    en: 'Despite the numerous complaints, nothing was changed.',
    bank: [{ answer: 'Trotz' }, { answer: 'Trotz' }],
    tip: () => 'Trotz + Genitiv = despite. Formaler Schreibstil: Trotz der zahlreichen Beschwerden...'
  }
];
