/* ---------- Chapter Quest Storylines ----------
   Each of the 12 A-level chapters (A1–A12) has an intro and outro scene.
   The intro plays when the player starts the quest; the outro plays when the chapter is covered.
   Steps use the same format as STORY: [castKey, German, English] or {ask:[...]}
   The cast maps short keys to NPC display names. */
const QUEST_CAST = {
  /* Area 3 – Der Hafen (chapters A1–A4) */
  meike: { n: 'Köchin Meike' },
  lotta: { n: 'Kellnerin Lotta' },
  jannis: { n: 'Schüler Jannis' },
  lale: { n: 'Studentin Lale' },
  tarek: { n: 'Programmierer Tarek' },
  leon: { n: 'Musiker Leon' },
  swantje: { n: 'Musikerin Swantje' },
  schaeng: { n: 'Karnevalist Schäng' },
  /* Area 4 – Die Stadt (chapters A5–A8) */
  oemer: { n: 'Schaffner Ömer' },
  paula: { n: 'Stadtführerin Paula' },
  guel: { n: 'Taxifahrerin Gül' },
  toni: { n: 'Radfahrer Toni' },
  noor: { n: 'Austauschschülerin Noor' },
  chiara: { n: 'Dolmetscherin Chiara' },
  kira: { n: 'Surferin Kira' },
  annina: { n: 'Bergsteigerin Annina' },
  /* Area 5 – Das Gebirge (chapters A9–A12) */
  antje: { n: 'Rentnerin Antje' },
  alois: { n: 'Gärtner Alois' },
  valerie: { n: 'Opernsängerin Valerie' },
  wanda: { n: 'Künstlerin Wanda' },
  heinz: { n: 'Opa Heinz' },
  brigitte: { n: 'Zeitzeugin Brigitte' },
  seraina: { n: 'Bankerin Seraina' },
  zenzi: { n: 'Wirtin Zenzi' },
  /* Shared */
  piep: CAST.piep
};

const CHAPTER_QUESTS = {
  /* ───────────────────── Area 3: Der Hafen ───────────────────── */
  A1: {
    title: 'Die hungrige Küche',
    area: 3,
    intro: [
      [
        '',
        'Am Hafen riecht es nach Salz und Fisch – aber heute kocht niemand.',
        'The harbour smells of salt and fish – but today nobody is cooking.'
      ],
      [
        'meike',
        'Ich stehe in meiner Küche, aber ich weiß nicht mehr, wie meine Zutaten heißen!',
        'I am standing in my kitchen, but I no longer know the names of my ingredients!'
      ],
      [
        'meike',
        'Pfanne, Topf, Zitrone … Alles weg! Der Wortkaiser hat mir die Wörter gestohlen.',
        'Frying pan, pot, lemon … All gone! The Wortkaiser stole my words.'
      ],
      [
        'piep',
        'Wir können die Wörter zurückholen! Aber du musst sie neu lernen.',
        'We can get the words back! But you have to learn them again.'
      ],
      {
        ask: [
          [
            'Ich helfe dir, Meike!',
            'I will help you, Meike!',
            ['meike', 'Wunderbar! Dann fangen wir an!', 'Wonderful! Then let us begin!']
          ],
          [
            'Das klingt schwierig …',
            'That sounds difficult …',
            ['meike', 'Zusammen schaffen wir das! Komm!', 'Together we can do it! Come on!']
          ]
        ]
      },
      [
        'lotta',
        'Im Restaurant warten die Gäste. Bitte beeil dich!',
        'The guests are waiting in the restaurant. Please hurry!'
      ]
    ],
    outro: [
      [
        'meike',
        'Ich kann wieder kochen! Pfanne, Topf, Zitrone – ich kenne alle Wörter!',
        'I can cook again! Frying pan, pot, lemon – I know all the words!'
      ],
      ['lotta', 'Die Gäste sind so glücklich! Vielen Dank!', 'The guests are so happy! Thank you so much!'],
      [
        'piep',
        'Mmh, es riecht lecker! Darf ich auch probieren?',
        'Mmh, it smells delicious! May I try some too?'
      ],
      [
        'meike',
        'Natürlich! Setzt euch hin, ich koche für euch alle!',
        'Of course! Sit down, I will cook for all of you!'
      ]
    ]
  },

  A2: {
    title: 'Die leere Schule',
    area: 3,
    intro: [
      [
        '',
        'Am Hafen steht eine Schule. Aber die Türen sind zu, und kein Kind lacht.',
        'There is a school by the harbour. But the doors are closed, and no child is laughing.'
      ],
      [
        'jannis',
        'Unsere Schule ist leer! Niemand weiß mehr, was „Hausaufgabe" oder „Zeugnis" bedeutet.',
        'Our school is empty! Nobody remembers what "homework" or "report card" means.'
      ],
      [
        'jannis',
        'Ohne die Wörter können wir nicht lernen. Kannst du uns helfen?',
        'Without the words we cannot learn. Can you help us?'
      ],
      [
        'piep',
        'Dürfen, können, müssen – die Modalverben fehlen auch!',
        'May, can, must – the modal verbs are missing too!'
      ],
      {
        ask: [
          [
            'Ich bringe die Wörter zurück!',
            'I will bring the words back!',
            [
              'jannis',
              'Super! Dann kann ich endlich wieder lernen!',
              'Great! Then I can finally learn again!'
            ]
          ],
          [
            'Schule ohne Hausaufgaben? Klingt gut!',
            'School without homework? Sounds good!',
            ['jannis', 'Nein! Ich mag meine Schule! Bitte hilf mir!', 'No! I like my school! Please help me!']
          ]
        ]
      }
    ],
    outro: [
      [
        'jannis',
        'Die Schule ist wieder offen! Ich habe heute eine gute Note bekommen!',
        'The school is open again! I got a good mark today!'
      ],
      [
        'lale',
        'Und ich konnte endlich meine Prüfung schreiben. Danke!',
        'And I could finally take my exam. Thank you!'
      ],
      [
        'piep',
        'Lernen ist wichtig. Und Fehler machen auch!',
        'Learning is important. And making mistakes too!'
      ]
    ]
  },

  A3: {
    title: 'Der stumme Bildschirm',
    area: 3,
    intro: [
      [
        '',
        'In einer Werkstatt am Hafen stehen Computer. Alle Bildschirme sind schwarz.',
        'In a workshop by the harbour there are computers. All screens are black.'
      ],
      [
        'tarek',
        'Nichts funktioniert mehr! Bildschirm, Drucker, Tastatur – ich kenne die Wörter nicht mehr!',
        'Nothing works any more! Screen, printer, keyboard – I no longer know the words!'
      ],
      [
        'leon',
        'Und im Kino läuft kein Film. Die Zuschauer warten, aber niemand kann etwas sagen.',
        'And no film is showing at the cinema. The audience is waiting, but nobody can say anything.'
      ],
      [
        'piep',
        'Vergleiche fehlen auch! Größer, besser, am schönsten … alles weg.',
        'Comparisons are missing too! Bigger, better, most beautiful … all gone.'
      ],
      {
        ask: [
          [
            'Ich finde die Wörter für euch!',
            'I will find the words for you!',
            ['tarek', 'Dann kann ich endlich wieder programmieren!', 'Then I can finally program again!']
          ],
          [
            'Ohne Bildschirme ist es auch schön …',
            'Life is nice without screens too …',
            ['leon', 'Aber ohne Musik? Niemals! Hilf uns!', 'But without music? Never! Help us!']
          ]
        ]
      }
    ],
    outro: [
      [
        'tarek',
        'Die Bildschirme leuchten wieder! Mein Programm funktioniert!',
        'The screens are glowing again! My program works!'
      ],
      [
        'leon',
        'Und die Filme laufen! Der neue Film ist besser als der alte!',
        'And the films are running! The new film is better than the old one!'
      ],
      [
        'piep',
        'Besser als … so groß wie … Vergleiche sind toll!',
        'Better than … as big as … Comparisons are great!'
      ]
    ]
  },

  A4: {
    title: 'Das vergessene Fest',
    area: 3,
    intro: [
      [
        '',
        'Am Marktplatz hängen bunte Girlanden, aber niemand feiert.',
        'Colourful garlands hang on the market square, but nobody is celebrating.'
      ],
      [
        'schaeng',
        'Heute ist Karneval! Aber ich weiß nicht mehr, was „Hochzeit" oder „Freundschaft" bedeutet!',
        'Today is carnival! But I no longer know what "wedding" or "friendship" means!'
      ],
      [
        'schaeng',
        'Ohne Gefühle gibt es kein Fest. Der Wortkaiser nimmt uns die Freude!',
        'Without feelings there is no festival. The Wortkaiser is taking away our joy!'
      ],
      [
        'piep',
        'Wenn wir die Wörter zurückholen, können alle wieder feiern!',
        'If we get the words back, everyone can celebrate again!'
      ],
      {
        ask: [
          [
            'Dann fangen wir an! Kölle Alaaf!',
            'Then let us start! Kölle Alaaf!',
            ['schaeng', 'Kölle Alaaf! Du bist ein echter Freund!', 'Kölle Alaaf! You are a true friend!']
          ],
          [
            'Ich feiere nicht gern …',
            'I do not like celebrating …',
            [
              'schaeng',
              'Wenn du die Wörter lernst, ändert sich das! Versprochen!',
              'If you learn the words, that will change! I promise!'
            ]
          ]
        ]
      }
    ],
    outro: [
      [
        'schaeng',
        'Das Fest kann beginnen! Musik, Blumen, Liebe – alle Wörter sind zurück!',
        'The festival can begin! Music, flowers, love – all the words are back!'
      ],
      [
        'swantje',
        'Ich singe wieder! Die Melodie klingt wunderschön!',
        'I am singing again! The melody sounds beautiful!'
      ],
      [
        'piep',
        'Wenn alle feiern, ist niemand allein. Das ist schön!',
        'When everyone celebrates, nobody is alone. That is beautiful!'
      ]
    ]
  },

  /* ───────────────────── Area 4: Die Stadt ───────────────────── */
  A5: {
    title: 'Der verlorene Fahrplan',
    area: 4,
    intro: [
      [
        '',
        'Am Bahnhof der Stadt stehen viele Menschen. Aber kein Zug fährt.',
        'Many people are standing at the city station. But no train is running.'
      ],
      [
        'oemer',
        'Der Fahrplan ist leer! Abfahrt, Gleis, Bahnsteig – alle Wörter fehlen!',
        'The timetable is empty! Departure, platform, track – all the words are missing!'
      ],
      [
        'paula',
        'Und niemand weiß mehr, was er beruflich macht. Anwalt? Friseur? Alles vergessen!',
        'And nobody knows what their job is any more. Lawyer? Hairdresser? Everything forgotten!'
      ],
      [
        'piep',
        'Ein neuer Job braucht neue Wörter. Werden wir Wortfinder!',
        'A new job needs new words. Let us become word finders!'
      ],
      {
        ask: [
          [
            'Ich finde alle Wörter!',
            'I will find all the words!',
            [
              'oemer',
              'Dann fahren die Züge bald wieder! Danke!',
              'Then the trains will run again soon! Thank you!'
            ]
          ],
          [
            'Wie viele Wörter sind es denn?',
            'How many words are there?',
            [
              'paula',
              'Genug für eine ganze Reise! Los geht\u2019s!',
              'Enough for a whole journey! Let us go!'
            ]
          ]
        ]
      }
    ],
    outro: [
      [
        'oemer',
        'Der nächste Zug fährt in zehn Minuten ab Gleis drei!',
        'The next train departs in ten minutes from platform three!'
      ],
      [
        'paula',
        'Und ich bin wieder Stadtführerin! Willkommen in unserer Stadt!',
        'And I am a city guide again! Welcome to our city!'
      ],
      [
        'piep',
        'Ich möchte auch einen Beruf! Ich werde … Piep. Das ist mein Beruf!',
        'I want a job too! I will be … Piep. That is my job!'
      ]
    ]
  },

  A6: {
    title: 'Die stille Kreuzung',
    area: 4,
    intro: [
      [
        '',
        'An der Kreuzung in der Stadt herrscht Chaos. Die Ampeln sind aus.',
        'There is chaos at the city crossing. The traffic lights are off.'
      ],
      [
        'guel',
        'Ich bin Taxifahrerin, aber ich weiß nicht mehr, wo links und rechts ist!',
        'I am a taxi driver, but I no longer know where left and right is!'
      ],
      [
        'guel',
        'Ampel, Kreuzung, Tankstelle – der Wortkaiser hat alles genommen!',
        'Traffic light, crossing, petrol station – the Wortkaiser took everything!'
      ],
      [
        'piep',
        'Können Sie mir sagen, wo …? So fragen wir nach dem Weg!',
        'Can you tell me where …? That is how we ask for directions!'
      ],
      {
        ask: [
          [
            'Ich zeige euch den Weg!',
            'I will show you the way!',
            ['guel', 'Gut, denn ich bin total verloren!', 'Good, because I am totally lost!']
          ],
          [
            'Ohne Auto ist es ruhiger …',
            'It is quieter without a car …',
            [
              'toni',
              'Stimmt! Aber auch der Radweg braucht Schilder!',
              'True! But the cycle path also needs signs!'
            ]
          ]
        ]
      }
    ],
    outro: [
      [
        'guel',
        'Die Ampeln funktionieren wieder! Rot, gelb, grün – ich kenne die Wörter!',
        'The traffic lights work again! Red, yellow, green – I know the words!'
      ],
      [
        'toni',
        'Und ich kann den Touristen den Weg erklären! Gehen Sie an der Ampel vorbei!',
        'And I can explain the way to tourists! Go past the traffic light!'
      ],
      [
        'piep',
        'Links, rechts, geradeaus – jetzt weiß ich, wo ich bin!',
        'Left, right, straight ahead – now I know where I am!'
      ]
    ]
  },

  A7: {
    title: 'Der leere Stundenplan',
    area: 4,
    intro: [
      [
        '',
        'In der Universität der Stadt ist es still. Niemand präsentiert mehr.',
        'The university in the city is quiet. Nobody presents any more.'
      ],
      [
        'noor',
        'Ich bin Austauschschülerin und verstehe nichts mehr! Prüfung, Stoff, Disziplin – alles fremd!',
        'I am an exchange student and I understand nothing any more! Exam, material, discipline – all foreign!'
      ],
      [
        'chiara',
        'Und ich kann nicht mehr dolmetschen. Die Wörter für Lernen und Kommunikation fehlen!',
        'And I can no longer interpret. The words for learning and communication are missing!'
      ],
      [
        'piep',
        'Du solltest nicht aufgeben! Mit Übung kommen die Wörter zurück!',
        'You should not give up! With practice the words will come back!'
      ],
      {
        ask: [
          [
            'Ich übe mit euch!',
            'I will practise with you!',
            ['noor', 'Danke! Du solltest Lehrer werden!', 'Thank you! You should become a teacher!']
          ],
          [
            'Wie kann ich am besten helfen?',
            'How can I best help?',
            ['chiara', 'Lern die Wörter, und wir lernen mit!', 'Learn the words, and we will learn along!']
          ]
        ]
      }
    ],
    outro: [
      [
        'noor',
        'Ich habe meine Präsentation gehalten! Es war aufregend!',
        'I gave my presentation! It was exciting!'
      ],
      [
        'chiara',
        'Und ich kann wieder zwischen zwei Sprachen wechseln. Wunderbar!',
        'And I can switch between two languages again. Wonderful!'
      ],
      [
        'piep',
        'Du solltest stolz auf dich sein! Das war richtig gut!',
        'You should be proud of yourself! That was really good!'
      ]
    ]
  },

  A8: {
    title: 'Der einsame Sportplatz',
    area: 4,
    intro: [
      [
        '',
        'Der Sportplatz am Stadtrand ist leer. Die Tore sind zu, die Bälle liegen still.',
        'The sports field on the edge of town is empty. The goals are shut, the balls lie still.'
      ],
      [
        'kira',
        'Ich will surfen, aber ich kenne das Wort für Helm nicht mehr!',
        'I want to surf, but I no longer know the word for helmet!'
      ],
      [
        'annina',
        'Und ich kann nicht klettern, weil ich die Namen für die Ausrüstung vergessen habe!',
        'And I cannot climb because I have forgotten the names for the equipment!'
      ],
      [
        'piep',
        'Deshalb üben wir jetzt! Trotzdem gibt es keinen Grund aufzugeben!',
        'That is why we practise now! Despite everything there is no reason to give up!'
      ],
      {
        ask: [
          [
            'Sport frei! Los geht\u2019s!',
            'Sport away! Let us go!',
            ['kira', 'Ja! Ich freue mich auf das Training!', 'Yes! I am looking forward to training!']
          ],
          [
            'Ich bin nicht sehr sportlich …',
            'I am not very sporty …',
            [
              'annina',
              'Das macht nichts! Jeder fängt klein an!',
              'That does not matter! Everyone starts small!'
            ]
          ]
        ]
      }
    ],
    outro: [
      [
        'kira',
        'Ich surfe wieder! Helm, Sportschuh, Kondition – alle Wörter sind da!',
        'I am surfing again! Helmet, trainers, fitness – all the words are here!'
      ],
      [
        'annina',
        'Trotzdem war es kalt auf dem Berg. Aber es hat Spaß gemacht!',
        'It was still cold on the mountain. But it was fun!'
      ],
      [
        'piep',
        'Deshalb bin ich jetzt müde. Aber ein guter müde!',
        'That is why I am tired now. But a good tired!'
      ]
    ]
  },

  /* ───────────────────── Area 5: Das Gebirge ───────────────────── */
  A9: {
    title: 'Das namenlose Haus',
    area: 5,
    intro: [
      [
        '',
        'Hoch in den Bergen steht ein Dorf. Aber keiner kennt sein eigenes Haus.',
        'High in the mountains there is a village. But nobody knows their own house.'
      ],
      [
        'antje',
        'Ich wohne hier seit fünfzig Jahren, aber wie heißt mein Dach? Und mein Keller?',
        'I have lived here for fifty years, but what is my roof called? And my cellar?'
      ],
      [
        'alois',
        'Und die Tiere! Meine Kuh steht auf dem Hof, aber ich kann sie nicht benennen!',
        'And the animals! My cow is standing in the yard, but I cannot name it!'
      ],
      [
        'piep',
        'Könnten Sie mir bitte helfen? So fragt man höflich!',
        'Could you please help me? That is how you ask politely!'
      ],
      {
        ask: [
          [
            'Könnten Sie mir die Wörter zeigen?',
            'Could you show me the words?',
            ['antje', 'Sehr höflich! Natürlich zeige ich sie dir!', 'Very polite! Of course I will show you!']
          ],
          [
            'Ich finde die Wörter für euer Dorf!',
            'I will find the words for your village!',
            ['alois', 'Das wäre wunderbar! Danke!', 'That would be wonderful! Thank you!']
          ]
        ]
      }
    ],
    outro: [
      [
        'antje',
        'Mein Dach, mein Keller, meine Treppen – ich kenne wieder alles!',
        'My roof, my cellar, my stairs – I know everything again!'
      ],
      [
        'alois',
        'Und meine Kuh heißt Bella! Wie konnte ich das vergessen?',
        'And my cow is called Bella! How could I forget that?'
      ],
      [
        'piep',
        'Als ich klein war, hatte ich auch ein Haus. Aber das ist eine andere Geschichte.',
        'When I was small, I had a house too. But that is another story.'
      ]
    ]
  },

  A10: {
    title: 'Die stumme Ausstellung',
    area: 5,
    intro: [
      [
        '',
        'In einer Berghütte hängen Bilder an der Wand. Aber niemand kann sie beschreiben.',
        'In a mountain hut pictures hang on the wall. But nobody can describe them.'
      ],
      [
        'valerie',
        'Ich bin Sängerin, aber ich weiß nicht mehr, was für Musik ich singe!',
        'I am a singer, but I no longer know what kind of music I sing!'
      ],
      [
        'wanda',
        'Und ich kann mein Bild nicht erklären! Der Mann, der … die Frau, die … Alles weg!',
        'And I cannot explain my painting! The man who … the woman who … All gone!'
      ],
      [
        'piep',
        'Was für ein Problem! Aber jemand, der lernt, kann alles schaffen!',
        'What a problem! But someone who learns can achieve anything!'
      ],
      {
        ask: [
          [
            'Was für Wörter braucht ihr?',
            'What kind of words do you need?',
            [
              'wanda',
              'Wörter, die Dinge beschreiben! Und Fragen wie „Was für ein …?"',
              'Words that describe things! And questions like "What kind of …?"'
            ]
          ],
          [
            'Ich beschreibe euch die ganze Welt!',
            'I will describe the whole world to you!',
            [
              'valerie',
              'Das ist das Schönste, was ich heute gehört habe!',
              'That is the most beautiful thing I have heard today!'
            ]
          ]
        ]
      }
    ],
    outro: [
      [
        'valerie',
        'Das ist die Musik, die ich am liebsten singe! Danke!',
        'This is the music I like singing most! Thank you!'
      ],
      [
        'wanda',
        'Jetzt kenne ich jemanden, der wirklich helfen kann!',
        'Now I know someone who can really help!'
      ],
      ['piep', 'Alles, was wir brauchen, sind die richtigen Wörter!', 'All we need are the right words!']
    ]
  },

  A11: {
    title: 'Der verlorene Wunsch',
    area: 5,
    intro: [
      [
        '',
        'Auf einem Berggipfel sitzt ein alter Mann und schaut in die Ferne.',
        'On a mountain top an old man sits and gazes into the distance.'
      ],
      [
        'heinz',
        'Ich hatte einen Wunsch. Aber ich kann ihn nicht mehr sagen!',
        'I had a wish. But I can no longer say it!'
      ],
      [
        'heinz',
        'Ich hätte gern, ich wäre gern, ich würde gern … Alles vergessen!',
        'I would like to have, I would like to be, I would like to … All forgotten!'
      ],
      [
        'brigitte',
        'Wir können nicht mehr träumen! Worüber sollen wir sprechen, wenn wir nicht wünschen können?',
        'We can no longer dream! What should we talk about if we cannot wish?'
      ],
      [
        'piep',
        'Ich wäre am liebsten bei meinem alten Freund. Das ist mein Wunsch.',
        'I would most like to be with my old friend. That is my wish.'
      ],
      {
        ask: [
          [
            'Ich bringe eure Wünsche zurück!',
            'I will bring your wishes back!',
            [
              'heinz',
              'Wenn das möglich wäre, wäre ich so glücklich!',
              'If that were possible, I would be so happy!'
            ]
          ],
          [
            'Was würdest du dir wünschen?',
            'What would you wish for?',
            [
              'brigitte',
              'Dass jeder wieder träumen kann. Hilfst du uns?',
              'That everyone can dream again. Will you help us?'
            ]
          ]
        ]
      }
    ],
    outro: [
      [
        'heinz',
        'Ich weiß wieder, was ich mir wünsche: mehr Zeit mit meiner Familie!',
        'I know again what I wish for: more time with my family!'
      ],
      [
        'brigitte',
        'Worauf freust du dich am meisten? Ich freue mich auf morgen!',
        'What are you looking forward to most? I look forward to tomorrow!'
      ],
      [
        'piep',
        'Ich hätte gern eine Brezel. Aber ich wäre auch glücklich ohne!',
        'I would like a pretzel. But I would be happy without one too!'
      ]
    ]
  },

  A12: {
    title: 'Das letzte Kapitel',
    area: 5,
    intro: [
      [
        '',
        'Am höchsten Punkt der Berge steht eine alte Bibliothek.',
        'At the highest point of the mountains there is an old library.'
      ],
      [
        'seraina',
        'Hier lagen einmal alle Bücher der Welt. Aber der Sinn fehlt!',
        'Once all the books of the world were here. But the meaning is missing!'
      ],
      [
        'seraina',
        'Ohne „um … zu" und „damit" weiß niemand mehr, warum er etwas tut!',
        'Without "um … zu" and "damit" nobody knows why they do something any more!'
      ],
      [
        'zenzi',
        'Ich koche, aber ich weiß nicht, warum. Ich arbeite, aber wofür?',
        'I cook, but I do not know why. I work, but what for?'
      ],
      [
        'piep',
        'Wir lernen Deutsch, um die Welt zu verstehen! Das ist unser Ziel!',
        'We learn German in order to understand the world! That is our goal!'
      ],
      {
        ask: [
          [
            'Ich lerne, um euch zu helfen!',
            'I learn in order to help you!',
            [
              'seraina',
              'Das ist der schönste Grund, den ich kenne!',
              'That is the most beautiful reason I know!'
            ]
          ],
          [
            'Damit wir alle wieder sprechen können!',
            'So that we can all speak again!',
            ['zenzi', 'Genau! Damit fangen wir an!', 'Exactly! Let us start with that!']
          ]
        ]
      }
    ],
    outro: [
      [
        'seraina',
        'Die Bibliothek ist wieder voll! Jedes Buch hat seinen Sinn zurück!',
        'The library is full again! Every book has its meaning back!'
      ],
      [
        'zenzi',
        'Ich koche, damit meine Gäste glücklich sind! So einfach ist das!',
        'I cook so that my guests are happy! It is as simple as that!'
      ],
      [
        'piep',
        'Wollen wir uns nicht einfach duzen? Wir sind doch Freunde!',
        'Shall we not simply say du to each other? We are friends after all!'
      ],
      [
        '',
        'Alle zwölf Kapitel sind geschafft. Die Worte kehren zurück ins Land.',
        'All twelve chapters are done. The words return to the land.'
      ]
    ]
  }
};

/* ---------- Quest steps & mid-quest story scenes ----------
   steps: 3 bilingual objectives shown in the quest log [German, English]
   mid: story scenes that trigger when the player meets a word-count threshold */
{
  const M = {
    A1: {
      steps: [
        ['Sprich mit Köchin Meike', 'Talk to Köchin Meike'],
        ['Hilf Meike, die Zutaten zu finden', 'Help Meike find the ingredients'],
        ['Koche für die Gäste', 'Serve the guests']
      ],
      mid: [
        {
          at: 0.5,
          steps: [
            [
              'meike',
              'Ich habe etwas Mehl gefunden! Und \u2026 wie heißt das? Es ist gelb und sauer \u2026',
              'I found some flour! And \u2026 what is it called? It is yellow and sour \u2026'
            ],
            ['piep', 'Eine Zitrone! Das Wort kommt zurück!', 'A lemon! The word is coming back!'],
            [
              'lotta',
              'Die Hälfte der Wörter ist da! Die Gäste werden ungeduldig, aber es geht voran!',
              'Half the words are here! The guests are getting impatient, but we are making progress!'
            ],
            [
              'meike',
              'Bitte mach weiter! Bald kann ich wieder richtig kochen!',
              'Please keep going! Soon I can cook properly again!'
            ]
          ]
        }
      ]
    },
    A2: {
      steps: [
        ['Sprich mit Schüler Jannis', 'Talk to Schüler Jannis'],
        ['Finde das alte Schulbuch', 'Find the old textbook'],
        ['Öffne die Schule wieder', 'Reopen the school']
      ],
      mid: [
        {
          at: 0.5,
          steps: [
            [
              'jannis',
              'Ich habe ein altes Schulbuch gefunden! Manche Seiten kann ich wieder lesen!',
              'I found an old textbook! I can read some pages again!'
            ],
            [
              'lale',
              'Und ich erinnere mich an das Wort \u201ePrüfung\u201c! Jetzt muss ich nur noch lernen \u2026',
              'And I remember the word "exam"! Now I just have to study \u2026'
            ],
            [
              'piep',
              'Dürfen wir eine Pause machen? Nein? Na gut, weiter!',
              'May we have a break? No? All right, carry on!'
            ],
            [
              'jannis',
              'Jede neue Vokabel bringt uns der Schule näher. Danke, dass du weitermachst!',
              'Every new word brings us closer to the school. Thank you for carrying on!'
            ]
          ]
        }
      ]
    },
    A3: {
      steps: [
        ['Sprich mit Programmierer Tarek', 'Talk to Programmierer Tarek'],
        ['Repariere den ersten Bildschirm', 'Fix the first screen'],
        ['Bringe alle Bildschirme zum Leuchten', 'Make all screens glow']
      ],
      mid: [
        {
          at: 0.5,
          steps: [
            [
              'tarek',
              'Ein Bildschirm funktioniert wieder! Er zeigt die Hälfte eines Filmtitels!',
              'One screen works again! It shows half a movie title!'
            ],
            [
              'leon',
              'Und meine Gitarre macht wieder Töne! Aber ich kenne die Noten noch nicht.',
              'And my guitar makes sounds again! But I do not know the notes yet.'
            ],
            [
              'piep',
              'Was ist besser: Filme oder Musik? Ich finde Piepen am besten!',
              'What is better: films or music? I think cheeping is best!'
            ],
            [
              'tarek',
              'Du bist auf halbem Weg! Bald leuchten alle Bildschirme wieder!',
              'You are halfway there! Soon all screens will glow again!'
            ]
          ]
        }
      ]
    },
    A4: {
      steps: [
        ['Sprich mit Karnevalist Schäng', 'Talk to Karnevalist Schäng'],
        ['Erinnere die Stadt an das Fest', 'Remind the town of the festival'],
        ['Feiere mit allen zusammen', 'Celebrate together']
      ],
      mid: [
        {
          at: 0.5,
          steps: [
            [
              'schaeng',
              'Ich hänge Girlanden auf! Aber \u2026 was feiern wir eigentlich?',
              'I am hanging up garlands! But \u2026 what are we actually celebrating?'
            ],
            [
              'swantje',
              'Ich summe eine Melodie. Die Worte fehlen, aber die Musik fühle ich!',
              'I am humming a melody. The words are missing, but I can feel the music!'
            ],
            [
              'piep',
              'Ich weiß es! Wir feiern, dass die Hälfte der Wörter zurück ist!',
              'I know! We celebrate that half the words are back!'
            ],
            [
              'schaeng',
              'Wenn alle Wörter da sind, gibt es das größte Fest! Mach weiter!',
              'When all words are here, there will be the biggest party! Keep going!'
            ]
          ]
        }
      ]
    },
    A5: {
      steps: [
        ['Sprich mit Schaffner Ömer', 'Talk to Schaffner Ömer'],
        ['Finde den Fahrplan', 'Find the timetable'],
        ['Bringe die Züge zum Fahren', 'Get the trains running']
      ],
      mid: [
        {
          at: 0.5,
          steps: [
            [
              'oemer',
              'Ich habe einen zerknitterten Fahrplan gefunden! Manche Ziele kann ich lesen!',
              'I found a crumpled timetable! I can read some destinations!'
            ],
            [
              'paula',
              'Und ich weiß wieder, was ich bin: Stadtführerin! Das Wort ist zurück!',
              'And I know again what I am: a city guide! The word is back!'
            ],
            [
              'piep',
              'Ich will Zugfahrer werden! Oder Piepser. Das ist auch ein Beruf!',
              'I want to be a train driver! Or a cheeper. That is also a job!'
            ],
            [
              'oemer',
              'Die Hälfte der Wörter ist da. Bald fahren die Züge wieder!',
              'Half the words are here. Soon the trains will run again!'
            ]
          ]
        }
      ]
    },
    A6: {
      steps: [
        ['Sprich mit Taxifahrerin Gül', 'Talk to Taxifahrerin Gül'],
        ['Lies die Straßenschilder', 'Read the street signs'],
        ['Mache die Ampeln an', 'Turn the traffic lights on']
      ],
      mid: [
        {
          at: 0.5,
          steps: [
            [
              'guel',
              'Mein Taxi läuft wieder! Aber ich kann nur die Hälfte der Straßenschilder lesen.',
              'My taxi is running again! But I can only read half the street signs.'
            ],
            [
              'toni',
              'Ich sehe \u201eKreuzung\u201c auf einem Schild! Es kommen langsam alle zurück!',
              'I see "crossing" on a sign! They are slowly all coming back!'
            ],
            [
              'piep',
              'Links? Rechts? Geradeaus? Ich fliege einfach über alles drüber!',
              'Left? Right? Straight ahead? I just fly over everything!'
            ],
            [
              'guel',
              'Weiter so! Bald brauchen wir keinen fliegenden Wegweiser mehr!',
              'Keep it up! Soon we will not need a flying signpost any more!'
            ]
          ]
        }
      ]
    },
    A7: {
      steps: [
        ['Sprich mit Austauschschülerin Noor', 'Talk to Austauschschülerin Noor'],
        ['Hilf mit der Präsentation', 'Help with the presentation'],
        ['Halte die Vorlesung', 'Give the lecture']
      ],
      mid: [
        {
          at: 0.5,
          steps: [
            [
              'noor',
              'Ich habe angefangen, meine Präsentation zu schreiben! Aber mir fehlen noch Wörter.',
              'I have started writing my presentation! But I am still missing words.'
            ],
            [
              'chiara',
              'Ich konnte einen Satz übersetzen! Es wird besser!',
              'I managed to translate one sentence! It is getting better!'
            ],
            [
              'piep',
              'Du solltest nicht aufgeben! Das sage ich auch mir selbst jeden Tag.',
              'You should not give up! I tell myself that every day too.'
            ],
            [
              'noor',
              'Die Hälfte ist geschafft! Bitte hilf uns mit dem Rest!',
              'Halfway done! Please help us with the rest!'
            ]
          ]
        }
      ]
    },
    A8: {
      steps: [
        ['Sprich mit Surferin Kira', 'Talk to Surferin Kira'],
        ['Finde die Sportausrüstung', 'Find the sports equipment'],
        ['Öffne den Sportplatz', 'Open the sports field']
      ],
      mid: [
        {
          at: 0.5,
          steps: [
            [
              'kira',
              'Ich habe mein Surfbrett gefunden! Aber wie heißt \u201eWelle\u201c nochmal?',
              'I found my surfboard! But what is "wave" called again?'
            ],
            [
              'annina',
              'Ich kann schon \u201eHelm\u201c und \u201eSeil\u201c sagen! Trotzdem fehlt noch viel.',
              'I can already say "helmet" and "rope"! But there is still a lot missing.'
            ],
            [
              'piep',
              'Deshalb machen wir weiter! Ich bin klein, aber stark! Na ja, ein bisschen stark.',
              'That is why we keep going! I am small but strong! Well, a little strong.'
            ],
            [
              'kira',
              'Trotzdem: du bist der beste Trainer! Weiter so!',
              'Even so: you are the best trainer! Keep going!'
            ]
          ]
        }
      ]
    },
    A9: {
      steps: [
        ['Sprich mit Rentnerin Antje', 'Talk to Rentnerin Antje'],
        ['Benenne die Zimmer', 'Name the rooms'],
        ['Gib dem Dorf seine Namen zurück', 'Give the village its names back']
      ],
      mid: [
        {
          at: 0.5,
          steps: [
            [
              'antje',
              'Ich habe \u201eKüche\u201c gesagt! Das Wort ist zurück! Aber wie heißt der Garten?',
              'I said "kitchen"! The word is back! But what is the garden called?'
            ],
            [
              'alois',
              'Meine Kuh ist glücklich! Sie merkt, dass jemand die Wörter sucht.',
              'My cow is happy! She can tell that someone is looking for the words.'
            ],
            [
              'piep',
              'Könnten Sie mir bitte sagen, wo der Keller ist? Ich übe höfliche Fragen!',
              'Could you please tell me where the cellar is? I am practising polite questions!'
            ],
            [
              'antje',
              'Sehr gut! Wenn du so weitermachst, kennen wir bald wieder jedes Zimmer!',
              'Very good! If you keep this up, we will soon know every room again!'
            ]
          ]
        }
      ]
    },
    A10: {
      steps: [
        ['Sprich mit Opernsängerin Valerie', 'Talk to Opernsängerin Valerie'],
        ['Beschreibe die Kunstwerke', 'Describe the artworks'],
        ['Eröffne die Ausstellung', 'Open the exhibition']
      ],
      mid: [
        {
          at: 0.5,
          steps: [
            [
              'valerie',
              'Ich habe \u201eOper\u201c gesagt! Die Musik kommt in mein Herz zurück!',
              'I said "opera"! The music is coming back to my heart!'
            ],
            [
              'wanda',
              'Ich male wieder! Aber der Mann, der \u2026 die Frau, die \u2026 Ich brauche Relativsätze!',
              'I am painting again! But the man who \u2026 the woman who \u2026 I need relative clauses!'
            ],
            [
              'piep',
              'Was für ein schönes Bild! Es zeigt einen Vogel! Das bin ich, oder?',
              'What a beautiful painting! It shows a bird! That is me, right?'
            ],
            [
              'valerie',
              'Du machst die Welt schöner! Bitte finde den Rest der Wörter!',
              'You are making the world more beautiful! Please find the rest of the words!'
            ]
          ]
        }
      ]
    },
    A11: {
      steps: [
        ['Sprich mit Opa Heinz', 'Talk to Opa Heinz'],
        ['Hilf Heinz, seinen Wunsch zu erinnern', 'Help Heinz remember his wish'],
        ['Bringe die Wünsche zurück', 'Bring the wishes back']
      ],
      mid: [
        {
          at: 0.5,
          steps: [
            [
              'heinz',
              'Ich hätte gern \u2026 nein, es ist wieder weg. Aber fast!',
              'I would like to have \u2026 no, it is gone again. But almost!'
            ],
            [
              'brigitte',
              'Worüber man träumt, das lebt. Wenn die Wörter zurückkommen, können wir wieder wünschen.',
              'What you dream about lives. When the words return, we can wish again.'
            ],
            [
              'piep',
              'Ich wäre am liebsten immer bei dir. Das ist mein kleiner Wunsch.',
              'I would most like to be with you always. That is my little wish.'
            ],
            [
              'heinz',
              'Dein Wunsch kommt bestimmt in Erfüllung. Hilf uns noch ein bisschen!',
              'Your wish will definitely come true. Help us a little more!'
            ]
          ]
        }
      ]
    },
    A12: {
      steps: [
        ['Sprich mit Bankerin Seraina', 'Talk to Bankerin Seraina'],
        ['Fülle die leeren Seiten', 'Fill the empty pages'],
        ['Gib den Büchern ihren Sinn zurück', 'Give the books their meaning back']
      ],
      mid: [
        {
          at: 0.5,
          steps: [
            [
              'seraina',
              'Ich habe ein Buch geöffnet. Einige Seiten haben wieder Wörter!',
              'I opened a book. Some pages have words again!'
            ],
            [
              'zenzi',
              'Und ich weiß jetzt: ich koche, damit die Leute zusammenkommen!',
              'And I know now: I cook so that people come together!'
            ],
            [
              'piep',
              'Wir lernen Deutsch, um Freunde zu finden. Das ist der schönste Grund!',
              'We learn German in order to find friends. That is the most beautiful reason!'
            ],
            [
              'seraina',
              'Die Hälfte der Bücher lebt wieder. Mach weiter, damit alle wieder lesen können!',
              'Half the books are alive again. Keep going so that everyone can read again!'
            ]
          ]
        }
      ]
    }
  };
  for (const [id, d] of Object.entries(M)) if (CHAPTER_QUESTS[id]) Object.assign(CHAPTER_QUESTS[id], d);
}
