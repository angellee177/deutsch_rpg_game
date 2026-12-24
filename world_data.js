/* Places shared by index.html (the game) and world_map.html (the map).
   To add a city: copy one entry in `cities`, give it a new id, and add a landmark drawing with the same id to LANDMARK in js/data/cities.js.
   Each person has dialogues: [German, English, [correct reply, wrong, wrong], reason].
   Kiosk items: [accusative, English, price, wrong forms, nominative, HP restored, boost, description]. */
window.WORLD = {
  journey: [
    { id: 'dorf', n: 'Das Dorf', en: 'The village', lv: 'A1', x: 150, y: 250 },
    { id: 'wald', n: 'Der Wald', en: 'The forest', lv: 'A1', x: 205, y: 158 },
    { id: 'burg', n: 'Die Burg', en: 'The castle', lv: 'A1', x: 312, y: 108 },
    { id: 'hafen', n: 'Der Hafen', en: 'The harbour', lv: 'A2', x: 446, y: 142 },
    { id: 'stadt', n: 'Die Stadt', en: 'The city', lv: 'A2', x: 392, y: 236 },
    { id: 'gebirge', n: 'Das Gebirge', en: 'The mountains', lv: 'B1', x: 276, y: 296 },
    { id: 'akademie', n: 'Die Akademie', en: 'The academy', lv: 'B1', x: 196, y: 388 },
    { id: 'vulkan', n: 'Der Vulkan', en: 'The volcano', lv: 'B2', x: 348, y: 408 },
    { id: 'palast', n: 'Der Wolkenpalast', en: 'The cloud palace', lv: 'B2', x: 494, y: 338 }
  ],
  town: {
    id: 'markt',
    n: 'Die Marktstadt',
    en: 'The market town, with shops, your house, the farm and the cave',
    lv: 'Town',
    x: 72,
    y: 318
  },
  jungle: {
    id: 'dschungel',
    n: 'Der Dschungel',
    en: 'The jungle. Explore it, follow German instructions, find 8 animals and open the temple',
    lv: 'All',
    x: 78,
    y: 446,
    /* id: [German, English, clue in German, clue in English] */
    animals: {
      affe: [
        'der Affe',
        'monkey',
        'Ich habe lange Arme und esse gern Bananen.',
        'I have long arms and like eating bananas.'
      ],
      papagei: [
        'der Papagei',
        'parrot',
        'Ich habe bunte Federn und kann Wörter nachsprechen.',
        'I have colourful feathers and can repeat words.'
      ],
      schildkroete: [
        'die Schildkröte',
        'turtle',
        'Ich bin langsam und trage einen Panzer auf dem Rücken.',
        'I am slow and carry a shell on my back.'
      ],
      frosch: [
        'der Frosch',
        'frog',
        'Ich bin grün, springe weit und lebe am Wasser.',
        'I am green, jump far and live by the water.'
      ],
      schlange: [
        'die Schlange',
        'snake',
        'Ich habe keine Beine und krieche über den Boden.',
        'I have no legs and crawl along the ground.'
      ],
      jaguar: [
        'der Jaguar',
        'jaguar',
        'Ich bin eine große Katze mit schwarzen Flecken.',
        'I am a big cat with black spots.'
      ],
      schmetterling: [
        'der Schmetterling',
        'butterfly',
        'Früher war ich eine Raupe, jetzt kann ich fliegen.',
        'I used to be a caterpillar, now I can fly.'
      ],
      faultier: [
        'das Faultier',
        'sloth',
        'Ich schlafe viel und hänge gern an einem Ast.',
        'I sleep a lot and like hanging from a branch.'
      ]
    }
  },
  office: {
    id: 'buero',
    n: 'Das Büro',
    en: 'The office. Learn work words, fix bugs and solve support tickets in German',
    lv: 'Work',
    x: 404,
    y: 322,
    /* Lessons: person, look, greeting, goodbye, words [article, German, English, plural, type: n noun, v verb, a adjective, x other] */
    lessons: [
      {
        n: 'Teamleiterin Katrin',
        h: '#c8502a',
        c: '#3a4a7a',
        x: 5,
        y: 5,
        hi: [
          'Guten Morgen! In zehn Minuten haben wir eine Besprechung.',
          'Good morning! We have a meeting in ten minutes. You will need these words.'
        ],
        bye: ['Gute Arbeit!', 'Good work!'],
        w: [
          ['die', 'Besprechung', 'meeting', 'Besprechungen'],
          ['der', 'Termin', 'appointment', 'Termine'],
          ['die', 'Frist', 'deadline', 'Fristen'],
          ['die', 'Aufgabe', 'task', 'Aufgaben'],
          ['der', 'Kollege', 'colleague', 'Kollegen'],
          ['die', 'Abteilung', 'department', 'Abteilungen'],
          ['die', 'Rückmeldung', 'feedback', 'Rückmeldungen'],
          ['', 'besprechen', 'to discuss', '', 'v'],
          ['', 'verschieben', 'to postpone', '', 'v'],
          ['', 'teilnehmen', 'to take part', '', 'v'],
          ['', 'zustimmen', 'to agree', '', 'v'],
          ['', 'vorbereiten', 'to prepare', '', 'v'],
          ['', 'dringend', 'urgent', '', 'a'],
          ['', 'verfügbar', 'available', '', 'a']
        ]
      },
      {
        n: 'Entwickler Tarek',
        h: '#2b2330',
        c: '#2d8c83',
        x: 12,
        y: 5,
        hi: [
          'Moment, ich muss noch schnell einen Fehler beheben.',
          'One moment, I just have to fix a bug. These are the words I use every day.'
        ],
        bye: ['Auf meinem Rechner läuft es!', 'It works on my machine!'],
        w: [
          ['der', 'Fehler', 'bug / error', 'Fehler'],
          ['die', 'Anwendung', 'application', 'Anwendungen'],
          ['die', 'Datenbank', 'database', 'Datenbanken'],
          ['die', 'Schnittstelle', 'interface / API', 'Schnittstellen'],
          ['der', 'Quellcode', 'source code', ''],
          ['die', 'Umgebung', 'system environment', 'Umgebungen'],
          ['', 'beheben', 'to fix', '', 'v'],
          ['', 'testen', 'to test', '', 'v'],
          ['', 'bereitstellen', 'to deploy / provide', '', 'v'],
          ['', 'abstürzen', 'to crash', '', 'v'],
          ['', 'aktualisieren', 'to update', '', 'v'],
          ['', 'hochladen', 'to upload', '', 'v'],
          ['', 'überprüfen', 'to check', '', 'v']
        ]
      },
      {
        n: 'Nina vom Support',
        h: '#e2a02d',
        c: '#d8436c',
        x: 18,
        y: 9,
        hi: [
          'Heute sind schon wieder viele Anfragen gekommen.',
          'A lot of requests have come in again today. Can you help me?'
        ],
        bye: ['Danke, das hilft mir sehr!', 'Thanks, that helps me a lot!'],
        w: [
          ['die', 'Anfrage', 'request', 'Anfragen'],
          ['die', 'Meldung', 'report / message', 'Meldungen'],
          ['die', 'Lösung', 'solution', 'Lösungen'],
          ['der', 'Benutzer', 'user', 'Benutzer'],
          ['das', 'Passwort', 'password', 'Passwörter'],
          ['die', 'Berechtigung', 'permission', 'Berechtigungen'],
          ['der', 'Zugriff', 'access', 'Zugriffe'],
          ['', 'bearbeiten', 'to work on / process', '', 'v'],
          ['', 'zuweisen', 'to assign', '', 'v'],
          ['', 'weiterleiten', 'to forward', '', 'v'],
          ['', 'schließen', 'to close', '', 'v'],
          ['', 'erneut', 'once again', '', 'x'],
          ['', 'inzwischen', 'by now / meanwhile', '', 'x']
        ]
      }
    ],
    sentences: [
      [
        'Der Fehler wurde gestern behoben.',
        'The bug was fixed yesterday.',
        'Passive in the past: wurde + past participle. beheben becomes behoben.'
      ],
      [
        'Kannst du mir das Ticket zuweisen?',
        'Can you assign the ticket to me?',
        'The person (dative) comes before the thing (accusative).'
      ],
      [
        'Die Anwendung stürzt beim Start ab.',
        'The application crashes on start.',
        'abstürzen splits: stürzt ... ab.'
      ],
      [
        'Wir verschieben die Besprechung auf morgen.',
        'We are postponing the meeting until tomorrow.',
        'verschieben auf + the new time.'
      ],
      [
        'Der Benutzer hat sein Passwort vergessen.',
        'The user has forgotten his password.',
        'The past participle goes to the end.'
      ],
      [
        'Ich warte noch auf eine Rückmeldung.',
        'I am still waiting for feedback.',
        'warten auf + accusative.'
      ],
      [
        'Bevor wir starten, testen wir die Schnittstelle.',
        'Before we start, we test the interface.',
        'bevor sends the verb to the end, then the main clause starts with its verb.'
      ],
      [
        'Könnten Sie die Anfrage weiterleiten?',
        'Could you forward the request?',
        'After könnten, weiterleiten stays in one piece.'
      ]
    ],
    /* Tickets: number and title, German message, English, question, answers (correct first), reply choices (correct first), reason */
    tickets: [
      [
        'Ticket 101: Anmeldung',
        'Seit heute Morgen kann ich mich nicht mehr anmelden. Mein Passwort wird nicht akzeptiert.',
        'Since this morning I cannot log in any more. My password is not accepted.',
        'What is the problem?',
        ['The user cannot log in.', 'The user cannot print.', 'The user wants to delete an account.'],
        [
          'Ich setze Ihr Passwort zurück und melde mich gleich.',
          'Ich setze Ihren Passwort zurück und melde mich gleich.',
          'Ich setze Ihr Passwort zurück und melde mir gleich.'
        ],
        'das Passwort, so Ihr Passwort. sich melden (to get in touch) takes mich.'
      ],
      [
        'Ticket 102: Absturz',
        'Wenn ich auf Speichern klicke, stürzt die Anwendung ab. Das passiert nur bei großen Dateien.',
        'When I click on save, the application crashes. It only happens with large files.',
        'When does it crash?',
        ['When saving large files', 'When opening any file', 'When logging out'],
        [
          'Können Sie mir bitte eine Beispieldatei schicken?',
          'Können Sie mich bitte eine Beispieldatei schicken?',
          'Können Sie mir bitte einen Beispieldatei schicken?'
        ],
        'schicken takes a dative person: mir. die Datei, so eine Beispieldatei.'
      ],
      [
        'Ticket 103: Zugriff',
        'Meine neue Kollegin braucht Zugriff auf die Kundendatenbank. Sie fängt am Montag an.',
        'My new colleague needs access to the customer database. She starts on Monday.',
        'When must it be ready?',
        ['By Monday', 'By the end of the month', 'It is already too late.'],
        [
          'Ich richte die Berechtigung bis Montag ein.',
          'Ich einrichte die Berechtigung bis Montag.',
          'Ich richte die Berechtigung ein bis am Montag.'
        ],
        'einrichten (to set up) splits, with ein at the end.'
      ],
      [
        'Ticket 104: Bericht',
        'Die Zahlen im Bericht stimmen nicht. Die Summe ist seit dem letzten Update zu hoch.',
        'The figures in the report are wrong. The total has been too high since the last update.',
        'Since when has it been wrong?',
        ['Since the last update', 'Since last year', 'Since this morning'],
        [
          'Danke für den Hinweis. Ich überprüfe die Berechnung.',
          'Danke für der Hinweis. Ich überprüfe die Berechnung.',
          'Danke für den Hinweis. Ich prüfe die Berechnung über.'
        ],
        'für takes the accusative: den Hinweis. überprüfen does not split.'
      ],
      [
        'Ticket 105: Termin',
        'Leider muss ich unseren Termin absagen. Könnten wir uns stattdessen am Donnerstag treffen?',
        'Unfortunately I have to cancel our appointment. Could we meet on Thursday instead?',
        'What does the person want?',
        ['To meet on Thursday instead', 'To cancel the whole project', 'To meet earlier today'],
        [
          'Donnerstag passt mir gut. Um wie viel Uhr?',
          'Donnerstag passt mich gut. Um wie viel Uhr?',
          'Donnerstag passe ich gut. Um wie viel Uhr?'
        ],
        'passen takes the dative: es passt mir.'
      ],
      [
        'Ticket 106: Erneut geöffnet',
        'Der Fehler tritt leider wieder auf, obwohl das Ticket geschlossen wurde.',
        'Unfortunately the bug has appeared again, although the ticket was closed.',
        'What happened?',
        ['The bug has come back.', 'The bug was fixed for good.', 'The ticket was never opened.'],
        [
          'Das tut mir leid. Ich schaue mir das Problem noch einmal an.',
          'Das tut mich leid. Ich schaue mir das Problem noch einmal an.',
          'Das tut mir leid. Ich anschaue mir das Problem noch einmal.'
        ],
        'es tut mir leid is dative. sich etwas anschauen splits.'
      ]
    ]
  },
  cities: [
    {
      id: 'hamburg',
      n: 'Hamburg',
      lv: 'A2',
      lon: 10.0,
      lat: 53.55,
      price: 6,
      see: 'The harbour and the Elbphilharmonie',
      lm: 'Elbphilharmonie',
      fact: [
        'Die Elbphilharmonie ist ein Konzerthaus am Hafen. Sie wurde 2017 eröffnet.',
        'The Elbphilharmonie is a concert hall by the harbour. It opened in 2017.'
      ],
      people: [
        [
          'Hafenarbeiter Hinnerk',
          '#b9b3c2',
          '#27508f',
          '#27508f',
          [
            [
              'Moin! Bist du zum ersten Mal in Hamburg?',
              'Hello! Is this your first time in Hamburg?',
              [
                'Moin! Ja, ich bin zum ersten Mal hier.',
                'Moin! Ja, ich habe zum ersten Mal hier.',
                'Moin! Ja, ich bin zu erste Mal hier.'
              ],
              'People in Hamburg say Moin at any time of day, not only in the morning.'
            ],
            [
              'Willst du eine Hafenrundfahrt machen?',
              'Do you want to take a harbour tour?',
              [
                'Ja, wann fährt das nächste Schiff ab?',
                'Ja, wann abfährt das nächste Schiff?',
                'Ja, wann fahrt das nächste Schiff ab?'
              ],
              'abfahren splits, and fahren becomes fährt.'
            ]
          ]
        ],
        [
          'Fischverkäuferin Wiebke',
          '#e2b04a',
          '#d1495b',
          '#ffffff',
          [
            [
              'Der Fischmarkt ist am Sonntagmorgen. Kommst du?',
              'The fish market is on Sunday morning. Are you coming?',
              [
                'Ja, gern. Um wie viel Uhr beginnt er?',
                'Ja, gern. Um wie viel Uhr beginnt sie?',
                'Ja, gern. An wie viel Uhr beginnt er?'
              ],
              'der Markt becomes er, and clock times use um.'
            ],
            [
              'Magst du Fisch?',
              'Do you like fish?',
              [
                'Ja, am liebsten esse ich Lachs.',
                'Ja, am liebsten ich esse Lachs.',
                'Ja, am lieber esse ich Lachs.'
              ],
              'After am liebsten the verb still comes second.'
            ]
          ]
        ],
        [
          'Musikerin Swantje',
          '#c8502a',
          '#3a3550',
          0,
          [
            [
              'Gehst du heute Abend ins Konzert?',
              'Are you going to the concert tonight?',
              [
                'Nein, ich habe leider keine Karte bekommen.',
                'Nein, ich habe leider nicht Karte bekommen.',
                'Nein, ich bin leider keine Karte bekommen.'
              ],
              'Use kein, not nicht, before a noun without an article.'
            ],
            [
              'Es regnet schon wieder!',
              'It is raining again!',
              [
                'Zum Glück habe ich einen Regenschirm dabei.',
                'Zum Glück ich habe einen Regenschirm dabei.',
                'Zum Glück habe ich ein Regenschirm dabei.'
              ],
              'Verb second after zum Glück, and der Regenschirm as an object: einen.'
            ]
          ]
        ]
      ],
      food: [
        [
          'das Franzbrötchen',
          'cinnamon pastry',
          8,
          'den Franzbrötchen|die Franzbrötchen',
          'das Franzbrötchen',
          0,
          { h: 3 },
          '5 HP for each right answer, 3 battles'
        ],
        [
          'das Fischbrötchen',
          'fish roll',
          9,
          'den Fischbrötchen|dem Fischbrötchen',
          'das Fischbrötchen',
          0,
          { d: 3 },
          '30% less damage, 3 battles'
        ]
      ]
    },
    {
      id: 'koeln',
      n: 'Köln',
      lv: 'A2',
      lon: 6.96,
      lat: 50.94,
      price: 7,
      see: 'The cathedral on the Rhine',
      lm: 'Kölner Dom',
      fact: ['Der Kölner Dom ist etwa 157 Meter hoch.', 'Cologne Cathedral is about 157 metres tall.'],
      people: [
        [
          'Rentner Jupp',
          '#e4dfea',
          '#c23b4e',
          '#c23b4e',
          [
            [
              'Weißt du, wann der Karneval anfängt?',
              'Do you know when carnival starts?',
              [
                'Ja, am elften November um elf Uhr elf.',
                'Ja, im elften November um elf Uhr elf.',
                'Ja, am elf November um elf Uhr elf.'
              ],
              'Dates take am + -ten. The carnival season opens on 11 November.'
            ],
            [
              'Wie hat dir der Dom gefallen?',
              'How did you like the cathedral?',
              [
                'Er hat mir sehr gut gefallen.',
                'Er hat mich sehr gut gefallen.',
                'Ich habe ihn sehr gut gefallen.'
              ],
              'gefallen takes the dative: mir.'
            ]
          ]
        ],
        [
          'Studentin Lale',
          '#2b2330',
          '#2d8c83',
          0,
          [
            [
              'Wohnst du allein?',
              'Do you live alone?',
              [
                'Nein, ich wohne mit zwei Freunden zusammen.',
                'Nein, ich wohne mit zwei Freunde zusammen.',
                'Nein, ich wohne mit zwei Freund zusammen.'
              ],
              'mit takes the dative plural: Freunden.'
            ],
            [
              'Treffen wir uns am Rhein?',
              'Shall we meet by the Rhine?',
              [
                'Gute Idee! Um drei Uhr an der Brücke?',
                'Gute Idee! Um drei Uhr an die Brücke?',
                'Gute Idee! Am drei Uhr an der Brücke?'
              ],
              'A meeting place takes the dative: an der Brücke.'
            ]
          ]
        ],
        [
          'Schaffner Ömer',
          '#2b2330',
          '#3a4a7a',
          '#c23b4e',
          [
            [
              'Ihre Fahrkarte, bitte.',
              'Your ticket, please.',
              ['Einen Moment, hier ist sie.', 'Einen Moment, hier ist er.', 'Ein Moment, hier ist sie.'],
              'die Fahrkarte becomes sie. Einen Moment is accusative.'
            ],
            [
              'Der Zug hat zwanzig Minuten Verspätung.',
              'The train is twenty minutes late.',
              [
                'Dann trinke ich noch einen Kaffee.',
                'Dann ich trinke noch einen Kaffee.',
                'Dann trinke ich noch ein Kaffee.'
              ],
              'After dann the verb comes straight away.'
            ]
          ]
        ]
      ],
      food: [
        [
          'den Halven Hahn',
          'rye roll with cheese',
          9,
          'der Halve Hahn|das Halve Hahn',
          'der Halve Hahn',
          0,
          { w: 3 },
          'Word attacks +50%, 3 battles'
        ],
        [
          'das Röggelchen',
          'small rye roll',
          5,
          'den Röggelchen|die Röggelchen',
          'das Röggelchen',
          35,
          {},
          'Restores 35 HP'
        ]
      ]
    },
    {
      id: 'berlin',
      n: 'Berlin',
      lv: 'B1',
      lon: 13.4,
      lat: 52.52,
      price: 9,
      see: 'The Brandenburg Gate',
      lm: 'Brandenburger Tor',
      fact: [
        'Das Brandenburger Tor wurde von 1788 bis 1791 gebaut.',
        'The Brandenburg Gate was built from 1788 to 1791.'
      ],
      people: [
        [
          'Taxifahrerin Gül',
          '#2b2330',
          '#e8b83e',
          0,
          [
            [
              'Wohin soll es gehen?',
              'Where to?',
              [
                'Zum Brandenburger Tor, bitte.',
                'Zur Brandenburger Tor, bitte.',
                'Nach Brandenburger Tor, bitte.'
              ],
              'das Tor, so zu + dem = zum. nach is for cities and countries.'
            ],
            [
              'Warum sind Sie nach Berlin gekommen?',
              'Why did you come to Berlin?',
              [
                'Weil ich mich für Geschichte interessiere.',
                'Weil ich interessiere mich für Geschichte.',
                'Weil ich mich an Geschichte interessiere.'
              ],
              'weil sends the verb to the end, and it is sich interessieren für.'
            ]
          ]
        ],
        [
          'Bäcker Kalle',
          '#7a4422',
          '#f4eee6',
          '#ffffff',
          [
            [
              'In Berlin sagen wir Schrippe. Und du?',
              'In Berlin we say Schrippe. And you?',
              ['Ich sage Brötchen dazu.', 'Ich sage Brötchen damit.', 'Ich sage Brötchen daran.'],
              'zu etwas ... sagen gives dazu. Schrippe is the Berlin word for a bread roll.'
            ],
            [
              'Darf es sonst noch etwas sein?',
              'Would you like anything else?',
              [
                'Ja, ich hätte gern noch zwei Croissants.',
                'Ja, ich hatte gern noch zwei Croissants.',
                'Ja, ich würde gern noch zwei Croissants.'
              ],
              'hätte gern stands alone. würde gern needs another verb, such as nehmen.'
            ]
          ]
        ],
        [
          'Stadtführerin Paula',
          '#c8502a',
          '#4b7a3c',
          '#4b7a3c',
          [
            [
              'Weißt du, wann die Mauer gefallen ist?',
              'Do you know when the Wall fell?',
              ['Ja, sie ist 1989 gefallen.', 'Ja, sie hat 1989 gefallen.', 'Ja, sie ist in 1989 gefallen.'],
              'fallen uses sein, and a year stands without in.'
            ],
            [
              'Interessierst du dich für Kunst?',
              'Are you interested in art?',
              [
                'Ja, deshalb möchte ich auf die Museumsinsel.',
                'Ja, deshalb ich möchte auf die Museumsinsel.',
                'Ja, weil möchte ich auf die Museumsinsel.'
              ],
              'deshalb takes first place, so the verb follows.'
            ]
          ]
        ]
      ],
      food: [
        [
          'den Pfannkuchen',
          'jam doughnut',
          8,
          'der Pfannkuchen|das Pfannkuchen',
          'der Pfannkuchen',
          0,
          { c: 3 },
          '50% more coins, 3 battles'
        ],
        [
          'die Bulette',
          'meat patty',
          10,
          'den Bulette|das Bulette',
          'die Bulette',
          0,
          { g: 3 },
          'Grammar and sentence attacks +50%, 3 battles'
        ]
      ]
    },
    {
      id: 'muenchen',
      n: 'München',
      lv: 'B1',
      lon: 11.58,
      lat: 48.14,
      price: 10,
      see: 'The Frauenkirche with its two domes',
      lm: 'Frauenkirche',
      fact: [
        'Die Türme der Frauenkirche sind fast 99 Meter hoch.',
        'The towers of the Frauenkirche are almost 99 metres tall.'
      ],
      people: [
        [
          'Wirtin Zenzi',
          '#e8b83e',
          '#2f7a4a',
          0,
          [
            [
              'Grüß Gott! Passt Ihnen der Tisch hier?',
              'Hello! Does this table suit you?',
              [
                'Ja, danke, der ist wunderbar.',
                'Ja, danke, das ist wunderbarer.',
                'Ja, danke, die ist wunderbar.'
              ],
              'der Tisch, so der. Grüß Gott means hello in Bavaria and Austria.'
            ],
            [
              'Möchten Sie eine Semmel dazu?',
              'Would you like a Semmel with that?',
              ['Was ist denn eine Semmel?', 'Was ist denn ein Semmel?', 'Wer ist denn eine Semmel?'],
              'die Semmel is the Bavarian and Austrian word for a bread roll.'
            ]
          ]
        ],
        [
          'Radfahrer Toni',
          '#7a4a2a',
          '#ef8a3a',
          '#58c26a',
          [
            [
              'Vorsicht, das ist ein Radweg!',
              'Careful, this is a cycle path!',
              [
                'Entschuldigung, den habe ich nicht gesehen.',
                'Entschuldigung, der habe ich nicht gesehen.',
                'Entschuldigung, den bin ich nicht gesehen.'
              ],
              'der Radweg as an object: den. sehen uses haben.'
            ],
            [
              'Kennst du den Englischen Garten?',
              'Do you know the English Garden?',
              [
                'Nein, aber ich habe davon gehört.',
                'Nein, aber ich habe darauf gehört.',
                'Nein, aber ich habe damit gehört.'
              ],
              'von etwas hören means to hear about something, so davon.'
            ]
          ]
        ],
        [
          'Ingenieurin Priya',
          '#2b2330',
          '#5a3d8b',
          0,
          [
            [
              'Wie lange arbeiten Sie schon in der IT-Branche?',
              'How long have you worked in IT?',
              [
                'Seit fünf Jahren arbeite ich in der IT.',
                'Seit fünf Jahre arbeite ich in der IT.',
                'Für fünf Jahren arbeite ich in der IT.'
              ],
              'seit + dative plural, with the present tense: seit fünf Jahren.'
            ],
            [
              'Könnten Sie mir das Problem kurz beschreiben?',
              'Could you briefly describe the problem?',
              [
                'Natürlich. Die Anwendung stürzt ständig ab.',
                'Natürlich. Die Anwendung abstürzt ständig.',
                'Natürlich. Die Anwendung sturzt ständig ab.'
              ],
              'abstürzen means to crash. It splits and keeps its ü.'
            ]
          ]
        ]
      ],
      food: [
        [
          'die Weißwurst',
          'white veal sausage',
          10,
          'den Weißwurst|das Weißwurst',
          'die Weißwurst',
          0,
          { a: 3 },
          'Attack +25%, 3 battles'
        ],
        [
          'den Obatzda',
          'Bavarian cheese spread',
          8,
          'der Obatzda|dem Obatzda',
          'der Obatzda',
          0,
          { r: 3 },
          '12 HP after each win, 3 battles'
        ]
      ]
    },
    {
      id: 'wien',
      n: 'Wien',
      lv: 'B2',
      lon: 16.37,
      lat: 48.21,
      price: 12,
      see: 'The giant Ferris wheel in the Prater',
      lm: 'Riesenrad',
      fact: [
        'Das Riesenrad im Prater dreht sich seit 1897.',
        'The giant Ferris wheel in the Prater has been turning since 1897.'
      ],
      people: [
        [
          'Kellner Leopold',
          '#2b2330',
          '#241a33',
          0,
          [
            [
              'Eine Melange, wie immer?',
              'A Melange, as always?',
              [
                'Ja bitte, und ein Stück Sachertorte dazu.',
                'Ja bitte, und einen Stück Sachertorte dazu.',
                'Ja bitte, und ein Stück von Sachertorte dazu.'
              ],
              'das Stück, with no word for of. A Melange is Viennese coffee with milk foam.'
            ],
            [
              'Brauchen Sie ein Sackerl?',
              'Do you need a bag?',
              [
                'Nein danke, ich habe selbst eine Tasche dabei.',
                'Nein danke, ich habe selbst ein Tasche dabei.',
                'Nein danke, ich bin selbst eine Tasche dabei.'
              ],
              'das Sackerl is the Austrian word for a small carrier bag.'
            ]
          ]
        ],
        [
          'Dirigentin Elfriede',
          '#e4dfea',
          '#8b2435',
          0,
          [
            [
              'Was halten Sie von der Aufführung?',
              'What do you think of the performance?',
              ['Ich bin davon begeistert.', 'Ich bin daran begeistert.', 'Ich bin dafür begeistert.'],
              'begeistert sein von, so davon.'
            ],
            [
              'Das Konzert wird leider verschoben.',
              'Unfortunately the concert is being postponed.',
              [
                'Wissen Sie, auf wann es verschoben wird?',
                'Wissen Sie, auf wann wird es verschoben?',
                'Wissen Sie, auf wann es verschoben werden?'
              ],
              'An indirect question sends the verb to the end.'
            ]
          ]
        ],
        [
          'Historiker Nepomuk',
          '#b9b3c2',
          '#7a5a3c',
          '#543c26',
          [
            [
              'Man sagt, hier habe schon Mozart gewohnt.',
              'They say Mozart once lived here.',
              [
                'Ist das belegt oder nur ein Gerücht?',
                'Ist das belegen oder nur ein Gerücht?',
                'Ist das belegt oder nur eine Gerücht?'
              ],
              'habe is Konjunktiv I: he reports it without saying it is true. belegt means proven.'
            ],
            [
              'Trotz des Regens sind viele Besucher gekommen.',
              'Many visitors came despite the rain.',
              [
                'Das zeigt, wie beliebt der Ort ist.',
                'Das zeigt, wie beliebt ist der Ort.',
                'Das zeigt, wie beliebte der Ort ist.'
              ],
              'After wie in a subordinate clause, the verb goes last.'
            ]
          ]
        ]
      ],
      food: [
        [
          'die Sachertorte',
          'chocolate cake with apricot jam',
          18,
          'den Sachertorte|das Sachertorte',
          'die Sachertorte',
          0,
          { v: 1 },
          'Rescues you once when you would faint'
        ],
        [
          'die Palatschinken',
          'thin filled pancakes',
          9,
          'den Palatschinken|das Palatschinken',
          'die Palatschinken (plural)',
          0,
          { x: 3 },
          '50% more XP, 3 battles'
        ]
      ]
    },
    {
      id: 'zuerich',
      n: 'Zürich',
      lv: 'B2',
      lon: 8.54,
      lat: 47.37,
      price: 12,
      see: 'The Grossmünster by the river',
      lm: 'Grossmünster',
      fact: [
        'Das Grossmünster steht am Fluss Limmat. In der Schweiz schreibt man ss statt ß.',
        'The Grossmünster stands by the river Limmat. In Switzerland people write ss instead of ß.'
      ],
      people: [
        [
          'Bankerin Seraina',
          '#7a4422',
          '#3a4a7a',
          0,
          [
            [
              'Grüezi! Haben Sie einen Termin vereinbart?',
              'Hello! Have you made an appointment?',
              [
                'Ja, ich bin um zehn Uhr mit Herrn Meier verabredet.',
                'Ja, ich bin um zehn Uhr mit Herr Meier verabredet.',
                'Ja, ich habe um zehn Uhr mit Herrn Meier verabredet.'
              ],
              'der Herr adds -n in the dative: mit Herrn Meier. Grüezi is hello in Swiss German.'
            ],
            [
              'Das hängt von den Zinsen ab.',
              'That depends on the interest rates.',
              [
                'Und wovon hängen die Zinsen ab?',
                'Und worauf hängen die Zinsen ab?',
                'Und wovon abhängen die Zinsen?'
              ],
              'abhängen von gives the question word wovon.'
            ]
          ]
        ],
        [
          'Velofahrer Reto',
          '#c8502a',
          '#d13b3b',
          '#d13b3b',
          [
            [
              'In der Schweiz sagen wir Velo statt Fahrrad.',
              'In Switzerland we say Velo instead of Fahrrad.',
              [
                'Interessant, das war mir nicht bekannt.',
                'Interessant, das war mich nicht bekannt.',
                'Interessant, das war mir nicht gekannt.'
              ],
              'jemandem bekannt sein takes the dative: mir.'
            ],
            [
              'Fahren Sie lieber Velo oder Tram?',
              'Do you prefer the bike or the tram?',
              [
                'Je nach Wetter nehme ich das eine oder das andere.',
                'Je nach Wetter ich nehme das eine oder das andere.',
                'Je nach Wetter nehme ich der eine oder der andere.'
              ],
              'je nach means depending on, and the verb stays second.'
            ]
          ]
        ],
        [
          'Forscher Beat',
          '#2b2330',
          '#ffffff',
          0,
          [
            [
              'Unsere Ergebnisse müssen noch überprüft werden.',
              'Our results still have to be checked.',
              [
                'Bis wann soll das erledigt sein?',
                'Bis wann soll das erledigen sein?',
                'Bis wann soll das sein erledigt?'
              ],
              'bis wann asks for a deadline, with erledigt sein at the end.'
            ],
            [
              'Wären Sie bereit, an einer Umfrage teilzunehmen?',
              'Would you be willing to take part in a survey?',
              [
                'Ja, sofern es nicht zu lange dauert.',
                'Ja, sofern es dauert nicht zu lange.',
                'Ja, sofern es nicht zu lange dauern.'
              ],
              'sofern (provided that) sends the verb to the end.'
            ]
          ]
        ]
      ],
      food: [
        [
          'das Zürcher Geschnetzelte',
          'sliced veal in cream sauce',
          17,
          'den Zürcher Geschnetzelte|die Zürcher Geschnetzelte',
          'das Zürcher Geschnetzelte',
          999,
          { d: 3 },
          'Full HP and 30% less damage, 3 battles'
        ],
        [
          'die Luxemburgerli',
          'small macarons',
          8,
          'den Luxemburgerli|das Luxemburgerli',
          'die Luxemburgerli (plural)',
          0,
          { k: 3 },
          'Double bonus for answers in a row, 3 battles'
        ]
      ]
    }
  ]
};
