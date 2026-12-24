/* ---------- Story ---------- Text only. The code that plays it is in js/game/story.js.
   A scene: {id, title, steps}. "in3" plays when you reach area 3, "out3" after its boss, "pre8" before the last fight.
   A step is one of:
     [who, German, English]
     {ask: [[German, English, reply as a step, effect], ...]}   effect: 'help' or 'coins'
     {page: number}                                             a page of the diary
     {helpers: 1}                                               the bosses you helped arrive
   The German follows the level of the area. Piep, the bird, speaks better as the player learns more. */
const CAST = {
  piep: { n: 'Piep' },
  stimme: { n: 'Stimme aus den Wolken', monster: 'emperor', shadow: 1 },
  kaiser: { n: 'Der Wortkaiser', monster: 'emperor' },
  anton: { n: 'Anton', look: { h: '#b9a58a', c: '#c9972e', d: '#8a6420' } },
  oma: { n: 'Oma Greta' },
  marta: { n: 'Ritterin Marta' },
  ida: { n: 'Prinzessin Ida' },
  jule: { n: 'Kapitänin Jule' },
  emre: { n: 'Nachbar Emre' },
  nele: { n: 'Verkäuferin Nele' },
  vroni: { n: 'Bergführerin Vroni' },
  stein: { n: 'Professorin Stein' },
  akin: { n: 'Forscherin Akin' },
  silbe: { n: 'Königin Silbe' },
  schleim: { n: 'König Schleim', monster: 'king' },
  eule: { n: 'Eulenkönigin', monster: 'owl' },
  drache: { n: 'Der Wortfresser', monster: 'dragon' },
  krake: { n: 'Der Krake', monster: 'kraken' },
  uhr: { n: 'Der Uhrwerkriese', monster: 'clock' },
  yeti: { n: 'Der Yeti', monster: 'yeti' },
  buch: { n: 'Das verfluchte Buch', monster: 'tome' },
  golem: { n: 'Der Lavagolem', monster: 'golem' }
};
const STORY = [
  {
    id: 'in0',
    title: 'Das stille Dorf',
    steps: [
      ['', 'Es ist Morgen. Das Dorf ist still.', 'It is morning. The village is silent.'],
      ['oma', 'Das ist mein … mein … Wie heißt das Wort?', 'That is my … my … What is the word?'],
      ['', 'Ein Vogel kommt. Er ist klein und gelb.', 'A bird comes. It is small and yellow.'],
      ['piep', 'Piep! … Hilfe!', 'Cheep! … Help!'],
      [
        'oma',
        'Der Wortfresser nimmt unsere Wörter. Bitte hilf uns!',
        'The Wortfresser is taking our words. Please help us!'
      ],
      {
        ask: [
          [
            'Ja, ich helfe euch!',
            'Yes, I will help you!',
            ['oma', 'Danke! Du bist gut.', 'Thank you! You are kind.']
          ],
          [
            'Ich? Ich mache viele Fehler!',
            'Me? I make lots of mistakes!',
            ['oma', 'Fehler sind gut. So lernen wir!', 'Mistakes are good. That is how we learn!']
          ]
        ]
      },
      ['piep', 'Freund!', 'Friend!'],
      ['', 'Der Vogel heißt Piep. Er kommt mit.', 'The bird is called Piep. He is coming with you.']
    ]
  },
  {
    id: 'out0',
    title: 'Ein König hat Hunger',
    steps: [
      ['schleim', 'Au! Ich bin nicht böse. Ich habe nur Hunger!', 'Ouch! I am not evil. I am just hungry!'],
      ['piep', 'Hunger … Brot?', 'Hungry … bread?'],
      {
        ask: [
          [
            'Hier ist Brot für dich.',
            'Here is some bread for you.',
            ['schleim', 'Danke! Du bist mein Freund.', 'Thank you! You are my friend.'],
            'help'
          ],
          [
            'Geh weg! Das ist unser Dorf.',
            'Go away! This is our village.',
            ['schleim', 'Gut … Ich gehe. Hier ist mein Geld.', 'Fine … I am going. Here is my money.'],
            'coins'
          ]
        ]
      },
      [
        '',
        'Hier liegt ein Blatt Papier. Es ist sehr alt.',
        'There is a sheet of paper here. It is very old.'
      ],
      { page: 1 },
      ['piep', 'Anton …', 'Anton …']
    ]
  },
  {
    id: 'in1',
    title: 'Kein Vogel singt',
    steps: [
      ['', 'Der Wald ist dunkel. Kein Vogel singt.', 'The forest is dark. No bird is singing.'],
      ['piep', 'Dunkel. Ich … Angst.', 'Dark. I … fear.'],
      {
        ask: [
          ['Ich bin hier.', 'I am here.', ['piep', 'Du bist hier. Gut!', 'You are here. Good!']],
          [
            'Ich habe auch Angst.',
            'I am scared too.',
            ['piep', 'Du auch? Dann … zusammen!', 'You too? Then … together!']
          ]
        ]
      }
    ]
  },
  {
    id: 'out1',
    title: 'Die müde Königin',
    steps: [
      ['eule', 'Ich bin so müde. Ich möchte nicht kämpfen.', 'I am so tired. I do not want to fight.'],
      [
        'eule',
        'Aber der Wortfresser ist stark. Er wohnt in der Burg.',
        'But the Wortfresser is strong. He lives in the castle.'
      ],
      ['', 'Unter dem Baum liegt noch ein Blatt.', 'There is another sheet under the tree.'],
      { page: 2 },
      ['piep', 'Das ist nicht schön. Er ist traurig.', 'That is not nice. He is sad.']
    ]
  },
  {
    id: 'in2',
    title: 'Vor der Burg',
    steps: [
      [
        'marta',
        'Der Wortfresser ist groß, und du bist allein.',
        'The Wortfresser is big, and you are alone.'
      ],
      ['piep', 'Nein! Ich bin klein, aber ich komme mit!', 'No! I am small, but I am coming too!'],
      ['', 'Das ist Pieps erster langer Satz.', 'That is Piep’s first long sentence.'],
      ['marta', 'Gut! Prinzessin Ida wartet auf euch.', 'Good! Princess Ida is waiting for you.']
    ]
  },
  {
    id: 'out2',
    title: 'Nur ein Diener',
    steps: [
      ['drache', 'Du bist stark. Aber ich bin nur ein Diener.', 'You are strong. But I am only a servant.'],
      ['ida', 'Ein Diener? Wer ist dein Chef?', 'A servant? Who is your boss?'],
      ['drache', 'Der Wortkaiser! Er wohnt in den Wolken.', 'The Wortkaiser! He lives in the clouds.'],
      ['piep', 'Nein … nicht er!', 'No … not him!'],
      ['ida', 'Kennst du ihn, Piep?', 'Do you know him, Piep?'],
      ['', 'Piep sagt nichts.', 'Piep says nothing.'],
      { page: 3 },
      [
        'ida',
        'Danke für deine Hilfe! Geh zum Hafen. Dort ist ein Schiff.',
        'Thank you for your help! Go to the harbour. There is a ship there. This is the start of A2.'
      ]
    ]
  },
  {
    id: 'in3',
    title: 'Eine Stimme aus den Wolken',
    steps: [
      [
        'stimme',
        'Ich habe von dir gehört. Geh nach Hause, oder ich nehme auch deine Wörter!',
        'I have heard about you. Go home, or I will take your words too!'
      ],
      [
        'jule',
        'Hast du das gehört? Seit gestern ist hier kein Schiff mehr gefahren.',
        'Did you hear that? No ship has sailed from here since yesterday.'
      ],
      [
        'piep',
        'Ich kenne diese Stimme. Aber ich möchte jetzt nicht darüber sprechen.',
        'I know that voice. But I do not want to talk about it now.'
      ],
      {
        ask: [
          [
            'Das ist in Ordnung.',
            'That is all right.',
            ['piep', 'Danke. Später erzähle ich dir alles.', 'Thank you. I will tell you everything later.']
          ],
          [
            'Du musst mir die Wahrheit sagen!',
            'You have to tell me the truth!',
            ['piep', 'Bald. Das verspreche ich dir.', 'Soon. I promise you that.']
          ]
        ]
      }
    ]
  },
  {
    id: 'out3',
    title: 'Das gestohlene Lied',
    steps: [
      [
        'krake',
        'Ich wollte niemandem wehtun. Der Kaiser hat mir mein Lied gestohlen.',
        'I did not want to hurt anyone. The emperor stole my song.'
      ],
      ['piep', 'Ohne sein Lied kann er nicht schlafen.', 'He cannot sleep without his song.'],
      {
        ask: [
          [
            'Wir suchen dein Lied zusammen.',
            'We will look for your song together.',
            [
              'krake',
              'Dann helfe ich dir auch. Du musst nur rufen!',
              'Then I will help you too. You only have to call!'
            ],
            'help'
          ],
          [
            'Dann lass zuerst die Schiffe fahren!',
            'Then let the ships sail first!',
            [
              'krake',
              'Na gut. Das Meer ist wieder frei. Nimm dieses Gold.',
              'All right. The sea is free again. Take this gold.'
            ],
            'coins'
          ]
        ]
      },
      { page: 4 },
      ['piep', 'Der Junge tut mir leid.', 'I feel sorry for the boy.']
    ]
  },
  {
    id: 'in4',
    title: 'Die Stadt schweigt',
    steps: [
      [
        'emre',
        'In dieser Stadt spricht niemand mehr. Alle arbeiten nur noch.',
        'Nobody talks in this city any more. Everyone just works.'
      ],
      [
        '',
        'An der Wand hängt ein Plakat: „Wer schweigt, macht keine Fehler.“',
        'There is a poster on the wall: “If you stay silent, you make no mistakes.”'
      ],
      ['piep', 'Das hat er früher auch immer gesagt.', 'He always used to say that too.'],
      {
        ask: [
          [
            'Wer hat das gesagt?',
            'Who said that?',
            [
              'piep',
              'Ein alter Freund. Er war nicht immer so.',
              'An old friend. He was not always like this.'
            ]
          ],
          [
            'Und was denkst du?',
            'And what do you think?',
            ['piep', 'Fehler sind besser als Schweigen.', 'Mistakes are better than silence.']
          ]
        ]
      }
    ]
  },
  {
    id: 'out4',
    title: 'Pieps Geheimnis',
    steps: [
      [
        'uhr',
        'Endlich Pause! Ich habe hundert Jahre lang gearbeitet.',
        'A break at last! I have been working for a hundred years.'
      ],
      [
        'nele',
        'Hör mal! Die Leute reden wieder miteinander!',
        'Listen! People are talking to each other again!'
      ],
      { page: 5 },
      ['piep', 'Der Vogel im Tagebuch … das war ich.', 'The bird in the diary … that was me.'],
      {
        ask: [
          [
            'Warum hast du nichts gesagt?',
            'Why did you not say anything?',
            [
              'piep',
              'Ich hatte Angst. Vielleicht magst du mich jetzt nicht mehr.',
              'I was afraid. Maybe you do not like me any more.'
            ]
          ],
          [
            'Und wer ist Anton heute?',
            'And who is Anton today?',
            ['piep', 'Du kennst ihn schon …', 'You already know him …']
          ]
        ]
      },
      [
        'piep',
        'Anton war mein bester Freund. Heute ist er der Wortkaiser.',
        'Anton was my best friend. Today he is the Wortkaiser.'
      ]
    ]
  },
  {
    id: 'in5',
    title: 'Schnee im Sommer',
    steps: [
      [
        'vroni',
        'Seitdem der Kaiser die Wörter stiehlt, liegt hier sogar im Sommer Schnee.',
        'Ever since the emperor started stealing words, there has been snow here even in summer.'
      ],
      [
        'stimme',
        'Piep? Bist du das? Du bist also weggeflogen, um meinen Feinden zu helfen!',
        'Piep? Is that you? So you flew away to help my enemies!'
      ],
      [
        'piep',
        'Ich bin weggeflogen, weil du mir meine Wörter genommen hast, Anton!',
        'I flew away because you took my words, Anton!'
      ],
      [
        '',
        'Die Stimme antwortet nicht. Es beginnt zu schneien.',
        'The voice does not answer. It starts to snow.'
      ],
      ['piep', 'Ich glaube, dass er sehr einsam ist.', 'I think he is very lonely.']
    ]
  },
  {
    id: 'out5',
    title: 'Jemand, der zuhört',
    steps: [
      [
        'yeti',
        'Ich bin nur wütend, weil niemand mit mir redet.',
        'I am only angry because nobody talks to me.'
      ],
      {
        ask: [
          [
            'Erzähl mir, was dich beschäftigt.',
            'Tell me what is on your mind.',
            [
              'yeti',
              'Wirklich? Das hat mich noch nie jemand gefragt. Wenn du mich brauchst, komme ich.',
              'Really? Nobody has ever asked me that. If you need me, I will come.'
            ],
            'help'
          ],
          [
            'Das ist kein Grund, andere anzugreifen.',
            'That is no reason to attack others.',
            [
              'yeti',
              'Du hast recht, es tut mir leid. Nimm das als Entschuldigung.',
              'You are right, I am sorry. Take this as an apology.'
            ],
            'coins'
          ]
        ]
      },
      { page: 6 },
      [
        'piep',
        'Er hat seiner Schwester nie gesagt, wie traurig er war.',
        'He never told his sister how sad he was.'
      ]
    ]
  },
  {
    id: 'in6',
    title: 'Ein Buch, das alles verändert hat',
    steps: [
      [
        'stein',
        'Das Buch, das du suchst, stand früher in unserer Bibliothek.',
        'The book you are looking for used to be in our library.'
      ],
      [
        'stein',
        'Ein junger Mann hat es ausgeliehen. Seitdem gehorcht es nur noch ihm.',
        'A young man borrowed it. Since then it has obeyed only him.'
      ],
      [
        'piep',
        'Wenn ich damals geblieben wäre, hätte ich ihn vielleicht aufgehalten.',
        'If I had stayed back then, maybe I would have stopped him.'
      ],
      {
        ask: [
          [
            'Es war nicht deine Schuld.',
            'It was not your fault.',
            [
              'piep',
              'Danke. Das wollte ich schon lange hören.',
              'Thank you. I have wanted to hear that for a long time.'
            ]
          ],
          [
            'Diesmal kannst du es besser machen.',
            'This time you can do better.',
            [
              'piep',
              'Du hast recht. Diesmal fliege ich nicht weg.',
              'You are right. This time I will not fly away.'
            ]
          ]
        ]
      }
    ]
  },
  {
    id: 'out6',
    title: 'Was das Buch nicht kann',
    steps: [
      [
        'buch',
        'Ich kann Wörter nehmen, aber ich kann sie nicht zurückgeben. Das kann nur der Kaiser selbst.',
        'I can take words, but I cannot give them back. Only the emperor himself can do that.'
      ],
      { page: 7 },
      [
        'stein',
        'Es reicht also nicht, ihn zu besiegen. Du musst ihn überzeugen.',
        'So it is not enough to defeat him. You have to convince him.'
      ],
      ['piep', 'Dafür brauchen wir die richtigen Worte.', 'For that we need the right words.']
    ]
  },
  {
    id: 'in7',
    title: 'Brennende Wörter',
    steps: [
      [
        'akin',
        'Der Vulkan bricht aus, weil in ihm unzählige gestohlene Wörter brennen.',
        'The volcano is erupting because countless stolen words are burning inside it.'
      ],
      [
        'stimme',
        'Kehrt um! Was verbrannt ist, kann niemanden mehr verletzen.',
        'Turn back! What has been burnt can no longer hurt anyone.'
      ],
      [
        'piep',
        'Worte können verletzen, das stimmt. Aber Schweigen verletzt genauso.',
        'Words can hurt, that is true. But silence hurts just as much.'
      ],
      {
        ask: [
          [
            'Ohne Worte gäbe es auch keinen Trost.',
            'Without words there would be no comfort either.',
            ['piep', 'Genau das hat er vergessen.', 'That is exactly what he has forgotten.']
          ],
          [
            'Manchmal ist Schweigen trotzdem richtig.',
            'Sometimes silence is still right.',
            [
              'piep',
              'Manchmal, ja. Aber man muss es selbst entscheiden dürfen.',
              'Sometimes, yes. But you must be allowed to decide that yourself.'
            ]
          ]
        ]
      }
    ]
  },
  {
    id: 'out7',
    title: 'Das letzte Feuer',
    steps: [
      [
        'golem',
        'Das Feuer ist erloschen. Die Wörter, die noch übrig sind, gehören wieder euch.',
        'The fire has gone out. The words that are left belong to you again.'
      ],
      { page: 8 },
      [
        'piep',
        'Er vermisst mich. Nach all den Jahren vermisst er mich.',
        'He misses me. After all these years, he misses me.'
      ],
      [
        'piep',
        'Lass uns nach oben gehen. Es ist Zeit, dass jemand mit ihm redet.',
        'Let us go up. It is time somebody talked to him.'
      ]
    ]
  },
  {
    id: 'in8',
    title: 'Die Schwester',
    steps: [
      [
        'silbe',
        'Der Wortkaiser ist mein Bruder. Hätte ich ihm damals zugehört, wäre all das nicht passiert.',
        'The Wortkaiser is my brother. If I had listened to him back then, none of this would have happened.'
      ],
      ['piep', 'Es ist noch nicht zu spät, Majestät.', 'It is not too late yet, Your Majesty.'],
      [
        'silbe',
        'Er hat sich im Thronsaal eingeschlossen und lässt niemanden mehr an sich heran.',
        'He has locked himself in the throne room and lets nobody near him any more.'
      ],
      {
        ask: [
          [
            'Dann werde ich ihm zuhören.',
            'Then I will listen to him.',
            [
              'silbe',
              'Vielleicht hat ihm genau das immer gefehlt.',
              'Perhaps that is exactly what he has always lacked.'
            ]
          ],
          [
            'Dann muss ich ihn aufhalten.',
            'Then I have to stop him.',
            [
              'silbe',
              'Tu, was nötig ist. Aber vergiss nicht, dass er einmal ein Kind war.',
              'Do what is necessary. But do not forget that he was once a child.'
            ]
          ]
        ]
      }
    ]
  },
  {
    id: 'pre8',
    title: 'Im Thronsaal',
    steps: [
      [
        'kaiser',
        'Du hast mein Tagebuch gelesen. Dann weißt du ja, wie lächerlich ich bin.',
        'You have read my diary. So you know how ridiculous I am.'
      ],
      [
        'piep',
        'Niemand hier findet dich lächerlich, Anton.',
        'Nobody here thinks you are ridiculous, Anton.'
      ],
      [
        'kaiser',
        'Schweig! Ohne Worte gibt es keinen Spott, keine Lügen und keine Scham.',
        'Be silent! Without words there is no mockery, there are no lies and there is no shame.'
      ],
      { helpers: 1 },
      [
        'piep',
        'Hörst du, Anton? Das sind die Stimmen, die du nehmen wolltest.',
        'Do you hear, Anton? Those are the voices you wanted to take.'
      ]
    ]
  },
  {
    id: 'out8',
    title: 'Das erste Wort',
    steps: [
      [
        '',
        'Die goldenen Schuppen fallen ab. Darunter steht ein Mann.',
        'The golden scales fall away. Beneath them stands a man.'
      ],
      [
        'anton',
        'Es ist vorbei. Jetzt werden alle über mich lachen.',
        'It is over. Now everyone will laugh at me.'
      ],
      ['piep', 'Ich habe nie über dich gelacht. Kein einziges Mal.', 'I never laughed at you. Not once.'],
      {
        ask: [
          [
            'Fehler gehören dazu. Fang noch einmal an.',
            'Mistakes are part of it. Start again.',
            ['anton', 'Und wenn ich wieder „der Buch“ sage?', 'And what if I say “der Buch” again?']
          ],
          [
            'Gib die Wörter zurück. Dann reden wir weiter.',
            'Give the words back. Then we will talk.',
            [
              'anton',
              'Nehmt sie. Und wenn ich wieder „der Buch“ sage?',
              'Take them. And what if I say “der Buch” again?'
            ]
          ]
        ]
      },
      [
        'silbe',
        'Dann sage ich „das Buch“, und wir reden einfach weiter.',
        'Then I will say “das Buch”, and we will simply carry on talking.'
      ],
      [
        '',
        'Überall im Land beginnen die Menschen wieder zu sprechen.',
        'All over the country, people are starting to speak again.'
      ],
      { page: 9 },
      [
        'piep',
        'Ich werde Anton oft besuchen. Aber reisen möchte ich weiterhin mit dir.',
        'I will visit Anton often. But I would like to keep travelling with you.'
      ],
      [
        'silbe',
        'Ohne dich wäre unsere Sprache verloren gewesen.',
        'Without you, our language would have been lost.'
      ],
      ['', 'Ende. Und jetzt? Jetzt sprichst du!', 'The end. And now? Now you speak!']
    ]
  }
];
/* The diary: page n lies behind boss n. {de, en, q: [question, right answer, two wrong answers]} */
const DIARY = [
  {
    de: 'Ich heiße Anton. Ich bin sechs Jahre alt. Heute lerne ich lesen und schreiben. Ich liebe Wörter!',
    en: 'My name is Anton. I am six years old. Today I am learning to read and write. I love words!',
    q: ['Was liebt Anton?', 'Wörter', 'Tiere', 'Brot']
  },
  {
    de: 'Ich spreche in der Schule. Ich sage „der Buch“. Das ist falsch. Alle Kinder lachen.',
    en: 'I speak at school. I say “der Buch”. That is wrong (it is das Buch). All the children laugh.',
    q: ['Was machen die Kinder?', 'Sie lachen.', 'Sie singen.', 'Sie schlafen.']
  },
  {
    de: 'Heute habe ich Geburtstag. Meine Schwester gibt mir einen Vogel. Er kann sprechen!',
    en: 'Today is my birthday. My sister gives me a bird. It can talk!',
    q: ['Was bekommt Anton?', 'einen Vogel', 'einen Hund', 'ein Buch']
  },
  {
    de: 'Ich bin jetzt zwölf. Gestern habe ich vor der ganzen Schule gesprochen. Ich habe einen Fehler gemacht, und alle haben wieder gelacht.',
    en: 'I am twelve now. Yesterday I spoke in front of the whole school. I made a mistake, and everyone laughed again.',
    q: [
      'Warum haben alle gelacht?',
      'Anton hat einen Fehler gemacht.',
      'Anton hat einen Witz erzählt.',
      'Anton hat laut gesungen.'
    ]
  },
  {
    de: 'Ich spreche nur noch mit meinem Vogel. Er lacht nie, wenn ich etwas falsch sage. Mit ihm habe ich keine Angst.',
    en: 'I only talk to my bird now. He never laughs when I say something wrong. With him I am not afraid.',
    q: [
      'Warum spricht Anton gern mit dem Vogel?',
      'Der Vogel lacht nicht über Fehler.',
      'Der Vogel kennt viele Witze.',
      'Der Vogel sagt nie etwas.'
    ]
  },
  {
    de: 'Meine Schwester soll Königin werden, weil sie so schön sprechen kann. Beim großen Fest durfte ich nicht einmal „Guten Tag“ sagen. Mein Vater hat gesagt, dass es so besser ist.',
    en: 'My sister is going to be queen because she can speak so beautifully. At the big celebration I was not even allowed to say “Guten Tag”. My father said that it was better that way.',
    q: [
      'Was ist beim Fest passiert?',
      'Anton durfte nicht sprechen.',
      'Anton wollte nicht kommen.',
      'Anton hat eine Rede gehalten.'
    ]
  },
  {
    de: 'In der Akademie habe ich ein altes Buch gefunden, mit dem man Wörter aus der Welt nehmen kann. Wenn niemand mehr spricht, wird auch niemand mehr ausgelacht.',
    en: 'At the academy I found an old book that can be used to take words out of the world. If nobody speaks any more, nobody will be laughed at any more.',
    q: [
      'Warum will Anton die Wörter nehmen?',
      'Damit niemand mehr ausgelacht wird.',
      'Damit er reich und berühmt wird.',
      'Damit alle Menschen mehr lesen.'
    ]
  },
  {
    de: 'Mein Vogel ist fortgeflogen, nachdem ich ihm seine Wörter genommen hatte. Seitdem ist es im Palast so still, dass ich meinen eigenen Atem höre. Genau das hatte ich doch gewollt.',
    en: 'My bird flew away after I had taken his words. Since then it has been so quiet in the palace that I can hear my own breath. That is exactly what I had wanted, after all.',
    q: [
      'Wie fühlt sich Anton wahrscheinlich?',
      'einsam, obwohl er sein Ziel erreicht hat',
      'stolz, weil er sein Ziel erreicht hat',
      'erleichtert, weil der Vogel fort ist'
    ]
  },
  {
    de: 'Heute habe ich drei Fehler gemacht, und niemand hat gelacht. Meine Schwester hat mich verbessert, als wäre es das Normalste der Welt. Morgen mache ich weiter.',
    en: 'Today I made three mistakes, and nobody laughed. My sister corrected me as if it were the most normal thing in the world. Tomorrow I will carry on.',
    q: [
      'Was hat sich für Anton verändert?',
      'Er traut sich, Fehler zu machen.',
      'Er macht überhaupt keine Fehler mehr.',
      'Er spricht nur noch mit seinem Vogel.'
    ]
  }
];
/* Bosses you can help. Each one you helped weakens the Wortkaiser. */
const HELPERS = {
  0: ['schleim', 'Halt! Mein Freund kämpft nicht allein!', 'Stop! My friend does not fight alone!'],
  3: [
    'krake',
    'Du hast mir mein Lied gestohlen. Jetzt singe ich es dir vor!',
    'You stole my song. Now I will sing it to you!'
  ],
  5: ['yeti', 'Ich habe dir einiges zu erzählen, Kaiser!', 'I have quite a few things to tell you, emperor!']
};
const NO_HELPERS = [
  '',
  'Außer Piep ist niemand da. Das muss reichen.',
  'Apart from Piep, nobody is here. That has to be enough.'
];
const HELPER_POWER = 0.1, // share of the Wortkaiser's HP each helper takes away
  STORY_COINS = 25,
  PAGE_COINS = 5;
