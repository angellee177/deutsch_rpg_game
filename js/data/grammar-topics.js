/* ---------- Grammar school: topics from a 6-month path to B2 ---------- */
GRAMMAR.x = [
  [
    'Two-way prepositions: where, or where to?',
    'an, auf, hinter, in, neben, über, unter, vor and zwischen can take two cases. Wo? (where, no change of place) takes the dative. Wohin? (where to, movement to a new place) takes the accusative.',
    ['Ich bin im Büro.', 'Ich gehe ins Büro.'],
    [
      [
        'Der Laptop steht auf ___ Tisch.',
        'dem|den|der',
        'The laptop is on the table.',
        'Wo? It is already there, so dative: dem Tisch.'
      ],
      [
        'Ich stelle den Laptop auf ___ Tisch.',
        'den|dem|der',
        'I put the laptop on the table.',
        'Wohin? It moves there, so accusative: den Tisch.'
      ],
      [
        'Wir gehen heute in ___ Park.',
        'den|dem|der',
        'We are going to the park today.',
        'Wohin? Accusative: den Park.'
      ],
      [
        'Die Kinder spielen in ___ Garten.',
        'dem|den|das',
        'The children are playing in the garden.',
        'Wo? They stay in the garden, so dative: dem Garten.'
      ],
      [
        'Häng das Bild bitte an ___ Wand.',
        'die|der|dem',
        'Please hang the picture on the wall.',
        'Wohin? Accusative: die Wand.'
      ],
      [
        'Das Bild hängt an ___ Wand.',
        'der|die|dem',
        'The picture is hanging on the wall.',
        'Wo? Dative: die Wand becomes der Wand.'
      ],
      [
        'Die Katze schläft unter ___ Bett.',
        'dem|das|den',
        'The cat is sleeping under the bed.',
        'Wo? Dative: das Bett becomes dem Bett.'
      ],
      [
        'Er setzt sich neben ___ Kollegin.',
        'seine|seiner|seinem',
        'He sits down next to his colleague.',
        'Wohin? Sitting down is a movement, so accusative.'
      ]
    ]
  ],
  [
    'stellen or stehen, legen or liegen',
    'stellen, legen and setzen describe an action and take the accusative. stehen, liegen and sitzen describe the result and take the dative. Upright things stehen, flat things liegen.',
    ['Ich lege das Buch auf den Tisch.', 'Das Buch liegt auf dem Tisch.'],
    [
      [
        'Ich ___ die Tasse auf den Tisch.',
        'stelle|stehe|liege',
        'I put the cup on the table.',
        'An action with an object: stellen.'
      ],
      [
        'Die Tasse ___ auf dem Tisch.',
        'steht|stellt|legt',
        'The cup is on the table.',
        'A position: stehen.'
      ],
      ['Wo ___ mein Handy?', 'liegt|legt|setzt', 'Where is my phone?', 'A flat thing in a position: liegen.'],
      [
        'Er ___ das Handy neben den Computer.',
        'legt|liegt|sitzt',
        'He puts the phone next to the computer.',
        'An action with an object: legen.'
      ],
      ['Sie ___ auf dem Sofa.', 'sitzt|setzt|legt', 'She is sitting on the sofa.', 'A position: sitzen.'],
      [
        'Ich ___ mich auf das Sofa.',
        'setze|sitze|stehe',
        'I sit down on the sofa.',
        'sich setzen is the movement.'
      ]
    ]
  ],
  [
    'Präteritum: sein, haben and modal verbs',
    'Even in conversation, sein, haben and the modal verbs normally use the Präteritum: ich war, ich hatte, ich konnte, ich musste, ich wollte. The modal verbs lose their umlaut.',
    ['Ich war gestern im Büro.', 'Ich musste lange arbeiten.'],
    [
      [
        'Gestern ___ ich krank.',
        'war|bin|wäre',
        'I was ill yesterday.',
        'sein: ich war. wäre is hypothetical.'
      ],
      [
        'Wir ___ letzte Woche viel Arbeit.',
        'hatten|haben|hätten',
        'We had a lot of work last week.',
        'haben: wir hatten, with no umlaut.'
      ],
      [
        'Ich ___ nicht kommen, weil ich arbeiten musste.',
        'konnte|könnte|könne',
        'I could not come because I had to work.',
        'können in the past: ich konnte, with no umlaut.'
      ],
      [
        'Als Kind ___ er Pilot werden.',
        'wollte|will|wollt',
        'As a child he wanted to be a pilot.',
        'wollen: er wollte.'
      ],
      [
        'Ihr ___ gestern sehr leise.',
        'wart|war|seid',
        'You were all very quiet yesterday.',
        'ihr takes -t: ihr wart.'
      ],
      [
        '___ du am Samstag arbeiten?',
        'Musstest|Müsstest|Musste',
        'Did you have to work on Saturday?',
        'müssen in the past: du musstest, with no umlaut.'
      ]
    ]
  ],
  [
    'Präteritum in stories and reports',
    'Written stories, news and reports use the Präteritum. Regular verbs add -te: machte, arbeitete. Irregular verbs change their vowel, and ich and er have no ending: ging, kam, fand, schrieb. In conversation, most of these use the Perfekt instead.',
    ['Sie öffnete die Tür und ging hinein.', 'Das Team fand den Fehler.'],
    [
      [
        'Der Zug ___ um acht Uhr an.',
        'kam|kamte|kommte',
        'The train arrived at eight.',
        'ankommen is irregular: kam ... an.'
      ],
      [
        'Sie ___ drei Jahre in Köln.',
        'arbeitete|arbeitte|gearbeitet',
        'She worked in Cologne for three years.',
        'The stem ends in t, so add -ete.'
      ],
      [
        'Er ___ einen langen Bericht.',
        'schrieb|schreibte|geschrieben',
        'He wrote a long report.',
        'schreiben is irregular: er schrieb.'
      ],
      [
        'Das Team ___ den Fehler schnell.',
        'fand|findete|gefunden',
        'The team found the bug quickly.',
        'finden is irregular: fand.'
      ],
      [
        'Wir ___ nach der Arbeit ins Kino.',
        'gingen|gehten|ging',
        'We went to the cinema after work.',
        'gehen: ich ging, wir gingen.'
      ],
      [
        'Der Chef ___ die neue Software vor.',
        'stellte|gestellt|stellete',
        'The boss presented the new software.',
        'vorstellen is regular and splits: stellte ... vor.'
      ]
    ]
  ],
  [
    'Modal verbs: können, müssen, dürfen, sollen',
    'ich and er have the same form and no ending: ich kann, er kann. The main verb stays in the infinitive at the end of the sentence.',
    ['Ich kann heute nicht kommen.', 'Er muss die Aufgabe lösen.'],
    [
      [
        'Ich ___ heute früher gehen.',
        'muss|müsse|müssen',
        'I have to leave earlier today.',
        'ich muss, with no ending.'
      ],
      [
        'Er ___ sehr gut Deutsch sprechen.',
        'kann|können|kannt',
        'He can speak German very well.',
        'er kann, the same as ich kann.'
      ],
      [
        'Wir ___ hier nicht parken.',
        'dürfen|darf|dürft',
        'We are not allowed to park here.',
        'wir takes the infinitive form: dürfen.'
      ],
      [
        'Du ___ den Arzt anrufen.',
        'sollst|soll|sollen',
        'You should call the doctor.',
        'du takes -st: sollst.'
      ],
      [
        'Ich möchte das Ticket ___.',
        'schließen|schließe|geschlossen',
        'I would like to close the ticket.',
        'After a modal, the main verb is an infinitive at the end.'
      ],
      [
        'Kannst du mir das bitte ___?',
        'erklären|erklärst|erklärt',
        'Can you explain that to me, please?',
        'The infinitive goes to the end.'
      ]
    ]
  ],
  [
    'Adjective endings in every case',
    'Does the word in front already show the case? Then the adjective takes -e or -en. If nothing shows it, the adjective does: kalter Kaffee, frisches Brot. After an article, the dative and all plurals take -en.',
    ['Ich trinke kalten Kaffee.', 'Ich arbeite mit einem neuen Kollegen.'],
    [
      [
        'Ich trinke gern ___ Kaffee.',
        'schwarzen|schwarzer|schwarze',
        'I like drinking black coffee.',
        'No article, masculine accusative: schwarzen, like den.'
      ],
      [
        'Das ist ___ Brot.',
        'frisches|frische|frischer',
        'That is fresh bread.',
        'No article, neuter: frisches, like das.'
      ],
      [
        'Mit ___ Grüßen',
        'freundlichen|freundliche|freundlicher',
        'Kind regards',
        'mit + dative plural: -en. This closes every formal email.'
      ],
      [
        'Sie hat einen ___ Vorschlag gemacht.',
        'guten|guter|gute',
        'She made a good suggestion.',
        'einen shows masculine accusative, so -en.'
      ],
      [
        'Wir suchen eine ___ Lösung.',
        'einfache|einfachen|einfacher',
        'We are looking for a simple solution.',
        'eine with a feminine accusative noun: -e.'
      ],
      [
        'Die ___ Kollegen sind nett.',
        'neuen|neue|neuer',
        'The new colleagues are nice.',
        'Plural after die: always -en.'
      ],
      [
        'Ich habe viele ___ Aufgaben.',
        'neue|neuen|neuer',
        'I have many new tasks.',
        'viele behaves like an adjective itself, so both take -e.'
      ],
      [
        'Er arbeitet in einem ___ Büro.',
        'großen|großes|großer',
        'He works in a big office.',
        'Dative after einem: -en.'
      ]
    ]
  ],
  [
    'n-declension: more nouns',
    'Besides der Kollege and der Kunde, watch for der Name, der Nachbar, der Mensch, der Junge, and masculine people in -ent, -ist and -and: der Student, der Polizist. In a few cases the genitive adds -ns: des Namens.',
    ['Ich kenne den Studenten.', 'Sag mir bitte deinen Namen.'],
    [
      [
        'Ich habe die E-Mail des ___ gelesen.',
        'Kunden|Kunde|Kundens',
        "I have read the customer's email.",
        'Genitive: des Kunden.'
      ],
      [
        'Sie hilft einem ___.',
        'Studenten|Student|Students',
        'She is helping a student.',
        'Dative: einem Studenten.'
      ],
      [
        'Wir haben einen neuen ___.',
        'Nachbarn|Nachbar|Nachbars',
        'We have a new neighbour.',
        'Accusative: einen Nachbarn.'
      ],
      [
        'Der ___ kommt aus Polen.',
        'Junge|Jungen|Jungens',
        'The boy comes from Poland.',
        'It is the subject, so there is no extra -n.'
      ],
      [
        'Ich schreibe meinen ___ auf die Liste.',
        'Namen|Name|Namens',
        'I am writing my name on the list.',
        'Accusative: meinen Namen.'
      ],
      [
        'Er ist ein netter ___.',
        'Mensch|Menschen|Menschs',
        'He is a nice person.',
        'After ist the noun stays in the nominative.'
      ]
    ]
  ],
  [
    'Nominalisation: verbs as nouns',
    'Formal German likes nouns. Any infinitive can become a neuter noun with a capital: das Testen, beim Speichern. Many verbs also have a noun in -ung: beheben, die Behebung. What was the object then follows in the genitive: die Behebung des Fehlers.',
    ['Das Testen dauert lange.', 'Die Behebung des Fehlers war einfach.'],
    [
      [
        '___ dauert zwei Stunden.',
        'Das Testen|Die Testen|Das testen',
        'Testing takes two hours.',
        'Infinitives as nouns are neuter and take a capital.'
      ],
      [
        'Beim ___ stürzt die App ab.',
        'Speichern|speichern|Gespeichert',
        'The app crashes when saving.',
        'beim = bei dem, so a noun follows: Speichern.'
      ],
      [
        'Nach der ___ des Fehlers lief alles.',
        'Behebung|Beheben|behoben',
        'After the bug was fixed, everything worked.',
        'der shows a feminine noun: die Behebung.'
      ],
      [
        'Vielen Dank für Ihre ___.',
        'Unterstützung|unterstützen|Unterstützen',
        'Thank you for your support.',
        'Ihre goes with the feminine noun die Unterstützung.'
      ],
      [
        'Zum ___ brauche ich Ruhe.',
        'Arbeiten|arbeiten|Arbeit',
        'I need quiet to work.',
        'zum = zu dem, with the neuter noun das Arbeiten.'
      ],
      [
        'Die Prüfung ___ Tickets dauert lange.',
        'des|das|dem',
        'Checking the ticket takes a long time.',
        'The former object follows in the genitive: des Tickets.'
      ]
    ]
  ]
];
/* ---------- Gate topics: core grammar from each level that must be mastered before advancing ---------- */
GRAMMAR.g = [
  [
    'Präpositionen: always accusative',
    'durch, für, gegen, ohne, um and bis always take the accusative. The article does not change for feminine (die → die) or neuter (das → das), but masculine changes der to den and ein to einen.',
    ['Das Geschenk ist für den Kollegen.', 'Wir fahren durch die Stadt.'],
    [
      [
        'Das Geschenk ist ___ die Kollegin.',
        'für|von|mit',
        'The present is for the colleague.',
        'für always takes the accusative: für die Kollegin.'
      ],
      [
        'Wir fahren ___ die Stadt.',
        'durch|in|aus',
        'We are driving through the city.',
        'durch always takes the accusative.'
      ],
      [
        'Er kommt ___ seinen Bruder.',
        'ohne|mit|bei',
        'He is coming without his brother.',
        'ohne always takes the accusative: ohne seinen Bruder.'
      ],
      [
        'Ich bin ___ den Vorschlag.',
        'gegen|für|mit',
        'I am against the suggestion.',
        'gegen always takes the accusative.'
      ],
      [
        'Wir sitzen ___ den Tisch.',
        'um|an|auf',
        'We are sitting around the table.',
        'um always takes the accusative: um den Tisch.'
      ],
      [
        'Ich bleibe ___ Freitag hier.',
        'bis|seit|nach',
        'I am staying here until Friday.',
        'bis is followed by accusative or just a noun: bis Freitag.'
      ],
      [
        'Das Buch ist ___ mich.',
        'für|von|aus',
        'The book is for me.',
        'für + accusative: für mich.'
      ],
      [
        'Er läuft ___ den Wald.',
        'durch|in|aus',
        'He is running through the forest.',
        'durch + accusative: durch den Wald.'
      ]
    ]
  ],
  [
    'Präpositionen: always dative',
    'aus, bei, mit, nach, seit, von and zu always take the dative. der becomes dem, die becomes der, and the plural takes den (+ -n on the noun). Common contractions: bei dem → beim, von dem → vom, zu dem → zum, zu der → zur.',
    ['Ich fahre mit dem Bus.', 'Sie kommt aus der Schule.'],
    [
      [
        'Ich fahre mit ___ Bus.',
        'dem|den|der',
        'I am going by bus.',
        'mit + dative: der Bus → dem Bus.'
      ],
      [
        'Sie kommt aus ___ Schule.',
        'der|die|den',
        'She is coming from school.',
        'aus + dative: die Schule → der Schule.'
      ],
      [
        'Er wohnt ___ seinen Eltern.',
        'bei|mit|in',
        'He lives with his parents.',
        'bei + dative: bei seinen Eltern (at their place).'
      ],
      [
        'Ich lerne ___ September Deutsch.',
        'seit|vor|nach',
        'I have been learning German since September.',
        'seit + dative marks a starting point in the past.'
      ],
      [
        'Nach ___ Essen gehen wir schwimmen.',
        'dem|das|den',
        'After the meal we go swimming.',
        'nach + dative: das Essen → dem Essen.'
      ],
      [
        'Ich gehe ___ Ärztin.',
        'zur|bei der|von der',
        'I am going to the doctor.',
        'zu + der = zur. It means movement towards.'
      ],
      [
        'Das Geschenk ist ___ meinem Chef.',
        'von|aus|für',
        'The present is from my boss.',
        'von + dative: von meinem Chef.'
      ],
      [
        'Er spricht mit ___ Kindern.',
        'den|die|der',
        'He is talking to the children.',
        'mit + dative plural: die Kinder → den Kindern.'
      ]
    ]
  ],
  [
    'Wechselpräpositionen: Wo? or Wohin?',
    'an, auf, in, über, unter, vor, hinter, neben, zwischen: Wo? (location, no movement) → dative. Wohin? (movement to a new place) → accusative. Contractions: in dem → im, in das → ins, an dem → am, an das → ans.',
    ['Die Datei liegt im Ordner.', 'Ich lege die Datei in den Ordner.'],
    [
      [
        'Die Datei liegt ___ Ordner.',
        'im|in den|ins',
        'The file is in the folder.',
        'Wo? Location → dative: in dem → im.'
      ],
      [
        'Ich lege die Datei ___ den Ordner.',
        'in|im|ins',
        'I put the file into the folder.',
        'Wohin? Movement → accusative: in den Ordner.'
      ],
      [
        'Das Bild hängt ___ der Wand.',
        'an|auf|in',
        'The picture is hanging on the wall.',
        'Wo? Dative: an der Wand.'
      ],
      [
        'Ich hänge das Bild ___ die Wand.',
        'an|auf|in',
        'I am hanging the picture on the wall.',
        'Wohin? Accusative: an die Wand.'
      ],
      [
        'Der Stuhl steht ___ dem Tisch.',
        'vor|über|hinter',
        'The chair is in front of the table.',
        'Wo? Dative: vor dem Tisch.'
      ],
      [
        'Ich schiebe den Stuhl ___ den Tisch.',
        'vor|über|hinter',
        'I push the chair in front of the table.',
        'Wohin? Accusative: vor den Tisch.'
      ],
      [
        'Die Katze schläft ___ dem Bett.',
        'unter|auf|in',
        'The cat is sleeping under the bed.',
        'Wo? Dative: unter dem Bett.'
      ],
      [
        'Er rollt den Ball ___ das Auto.',
        'unter|auf|in',
        'He rolls the ball under the car.',
        'Wohin? Accusative: unter das Auto.'
      ]
    ]
  ],
  [
    'Dativverben: helfen, danken, gefallen',
    'Some verbs always take the dative, not the accusative. The most important ones: helfen (to help), danken (to thank), gefallen (to please), gehören (to belong), passen (to fit/suit), glauben (to believe someone), antworten (to answer someone). Learn them as a list.',
    ['Ich helfe meinem Kollegen.', 'Das gefällt mir.'],
    [
      [
        'Ich helfe ___ Kollegin.',
        'meiner|meine|meinen',
        'I am helping my colleague.',
        'helfen + dative: meine Kollegin → meiner Kollegin.'
      ],
      [
        'Das Buch gefällt ___.',
        'mir|mich|ich',
        'I like the book.',
        'gefallen + dative: mir, not mich.'
      ],
      [
        'Ich danke ___ für die Hilfe.',
        'dir|dich|du',
        'I thank you for the help.',
        'danken + dative: dir, not dich.'
      ],
      [
        'Gehört das Handy ___?',
        'Ihnen|Sie|Ihr',
        'Does this phone belong to you?',
        'gehören + dative: Ihnen (formal).'
      ],
      [
        'Die Jacke passt ___ gut.',
        'ihm|ihn|er',
        'The jacket fits him well.',
        'passen + dative: ihm, not ihn.'
      ],
      [
        'Ich glaube ___ nicht.',
        'dir|dich|du',
        'I do not believe you.',
        'glauben (believe a person) + dative: dir.'
      ],
      [
        'Er antwortet ___ Chef.',
        'seinem|seinen|seine',
        'He answers his boss.',
        'antworten + dative: seinem Chef.'
      ],
      [
        'Das Kleid steht ___ sehr gut.',
        'ihr|sie|ihre',
        'The dress suits her very well.',
        'stehen (to suit) + dative: ihr.'
      ]
    ]
  ],
  [
    'Possessivartikel: sein or ihr?',
    'sein = his or its (the owner is er or es). ihr = her or their (the owner is sie). The endings follow the same pattern as ein/kein: masculine accusative → seinen/ihren, dative → seinem/ihrem, feminine dative → seiner/ihrer.',
    ['Peter hat seinen Schlüssel.', 'Anna hat ihren Schlüssel.'],
    [
      [
        'Peter hat ___ Handy verloren.',
        'sein|ihr|seinen',
        'Peter lost his phone.',
        'Peter = er, das Handy = neuter accusative: sein Handy.'
      ],
      [
        'Anna hat ___ Handy verloren.',
        'ihr|sein|ihren',
        'Anna lost her phone.',
        'Anna = sie, das Handy = neuter accusative: ihr Handy.'
      ],
      [
        'Er besucht ___ Mutter.',
        'seine|ihre|seinem',
        'He is visiting his mother.',
        'er → sein, die Mutter = feminine accusative: seine Mutter.'
      ],
      [
        'Sie besucht ___ Mutter.',
        'ihre|seine|ihrem',
        'She is visiting her mother.',
        'sie → ihr, die Mutter = feminine accusative: ihre Mutter.'
      ],
      [
        'Tom liebt ___ Hund.',
        'seinen|ihren|seinem',
        'Tom loves his dog.',
        'Tom = er, der Hund = masculine accusative: seinen.'
      ],
      [
        'Die Katze sucht ___ Futter.',
        'ihr|sein|ihren',
        'The cat is looking for its food.',
        'die Katze = sie, das Futter = neuter accusative: ihr.'
      ],
      [
        'Mein Bruder wohnt bei ___ Freundin.',
        'seiner|ihre|ihrem',
        'My brother lives with his girlfriend.',
        'Bruder = er → sein, die Freundin + dative: seiner.'
      ],
      [
        'Die Firma dankt ___ Mitarbeitern.',
        'ihren|seinen|ihre',
        'The company thanks its employees.',
        'die Firma = sie → ihr, dative plural: ihren.'
      ]
    ]
  ],
  [
    'Verb + Präposition: feste Verbindungen',
    'Many German verbs always go with one fixed preposition — often different from English. Learn the verb, the preposition and the case as one block: warten auf + Akk., arbeiten an + Dat., sich freuen auf + Akk. (future) vs. sich freuen über + Akk. (past/present).',
    ['Ich warte auf den Bus.', 'Ich freue mich über das Geschenk.'],
    [
      [
        'Ich freue mich ___ den Urlaub nächste Woche.',
        'auf|über|für',
        'I am looking forward to the holiday next week.',
        'sich freuen auf + Akk. = looking forward to (future).'
      ],
      [
        'Ich freue mich ___ das Geschenk.',
        'über|auf|für',
        'I am pleased about the present.',
        'sich freuen über + Akk. = pleased about (already happened).'
      ],
      [
        'Kümmerst du dich ___ den Bug?',
        'um|für|auf',
        'Are you taking care of the bug?',
        'sich kümmern um + Akk.'
      ],
      [
        'Ich interessiere mich ___ die Ausbildung.',
        'für|an|auf',
        'I am interested in the training.',
        'sich interessieren für + Akk.'
      ],
      [
        'Das hängt ___ dem Test ab.',
        'von|an|auf',
        'That depends on the test.',
        'abhängen von + Dat.'
      ],
      [
        'Er denkt ___ seine Familie.',
        'an|über|von',
        'He is thinking about his family.',
        'denken an + Akk.'
      ],
      [
        'Ich bereite mich ___ die Prüfung vor.',
        'auf|für|an',
        'I am preparing for the exam.',
        'sich vorbereiten auf + Akk.'
      ],
      [
        'Er ärgert sich ___ den Fehler.',
        'über|auf|an',
        'He is annoyed about the mistake.',
        'sich ärgern über + Akk.'
      ]
    ]
  ],
  [
    'Nebensatz: weil, dass, wenn, ob',
    'After weil (because), dass (that), wenn (if/when) and ob (whether), the conjugated verb moves to the very end of the clause. A modal verb also goes to the end, after the infinitive.',
    ['Ich bleibe zu Hause, weil ich krank bin.', 'Ich weiß nicht, ob er kommt.'],
    [
      [
        'Ich bleibe zu Hause, weil ich krank ___.',
        'bin|ist|sein',
        'I am staying at home because I am ill.',
        'weil sends the verb to the end: weil ich krank bin.'
      ],
      [
        'Ich glaube, ___ er morgen kommt.',
        'dass|das|was',
        'I think that he is coming tomorrow.',
        'dass is the conjunction (that); das is an article.'
      ],
      [
        'Wenn du Fieber ___, geh zum Arzt.',
        'hast|hat|haben',
        'If you have a fever, go to the doctor.',
        'wenn sends the verb to the end: wenn du Fieber hast.'
      ],
      [
        'Ich weiß nicht, ___ er kommt.',
        'ob|wenn|weil',
        'I do not know whether he is coming.',
        'ob = whether. wenn = if/when (condition or time).'
      ],
      [
        'Sie lernt Deutsch, ___ sie in Berlin arbeiten will.',
        'weil|dass|ob',
        'She is learning German because she wants to work in Berlin.',
        'weil + reason. The modal verb goes to the very end.'
      ],
      [
        'Er sagt, dass er keine Zeit ___.',
        'hat|habe|haben',
        'He says that he has no time.',
        'dass sends the verb to the end: dass er keine Zeit hat.'
      ],
      [
        '___ es regnet, bleiben wir zu Hause.',
        'Wenn|Weil|Ob',
        'If it rains, we stay at home.',
        'wenn = if/when. After the wenn-clause, the main verb comes next.'
      ],
      [
        'Ich frage, ___ du morgen Zeit hast.',
        'ob|wenn|dass',
        'I am asking whether you have time tomorrow.',
        'ob = whether. The verb goes to the end: ob du Zeit hast.'
      ]
    ]
  ],
  [
    'Perfekt: haben or sein?',
    'Most verbs use haben. Verbs of movement (gehen, fahren, kommen, fliegen) and change of state (werden, aufwachen, einschlafen) use sein. bleiben and sein also use sein. The past participle goes to the end.',
    ['Ich habe Kaffee getrunken.', 'Ich bin nach Berlin gefahren.'],
    [
      [
        'Wir ___ nach Hamburg gefahren.',
        'sind|haben|sein',
        'We went to Hamburg.',
        'fahren = movement → sein: wir sind gefahren.'
      ],
      [
        'Ich ___ eine Fahrkarte gekauft.',
        'habe|bin|hat',
        'I bought a ticket.',
        'kaufen = no movement → haben: ich habe gekauft.'
      ],
      [
        'Er ___ gestern sehr spät aufgewacht.',
        'ist|hat|war',
        'He woke up very late yesterday.',
        'aufwachen = change of state → sein: er ist aufgewacht.'
      ],
      [
        'Sie ___ den ganzen Tag geblieben.',
        'ist|hat|war',
        'She stayed the whole day.',
        'bleiben always uses sein: sie ist geblieben.'
      ],
      [
        'Ich ___ einen langen Brief geschrieben.',
        'habe|bin|hat',
        'I wrote a long letter.',
        'schreiben = no movement → haben.'
      ],
      [
        'Die Kinder ___ schnell eingeschlafen.',
        'sind|haben|war',
        'The children fell asleep quickly.',
        'einschlafen = change of state → sein.'
      ],
      [
        'Was ___ du bestellt?',
        'hast|bist|hat',
        'What did you order?',
        'bestellen = no movement → haben: du hast bestellt.'
      ],
      [
        'Er ___ Lehrer geworden.',
        'ist|hat|war',
        'He became a teacher.',
        'werden = change of state → sein: er ist geworden.'
      ]
    ]
  ]
];
/* The path: month, goal, topics as key-number */
const GRAMMAR_PATH = [
  ['Month 1: solid basics', ['k0-0', 'k0-1', 'k1-0', 'k1-1', 'k2-0', 'k2-1', '3-1']],
  ['Month 1b: core A1 grammar', ['g-3', 'g-4', 'g-6', 'g-7']],
  ['Month 2: talking about the past', ['3-0', 'x-2', 'x-3', 'x-4', '4-0']],
  ['Month 2b: prepositions and cases', ['g-0', 'g-1', 'g-2', 'g-5']],
  ['Month 3: connecting and placing', ['5-0', 'x-0', 'x-1']],
  ['Month 4: passive and possibilities', ['6-1', '6-0']],
  ['Month 5: endings and linking words', ['x-5', 'work-1', 'work-0', 'x-6', '5-1', '4-1']],
  ['Month 6: formal German', ['x-7', '7-0', '7-1', '8-0', '8-1']],
  ['Speaking exam phrases', ['s1-0', 's1-1', 's1-2']]
];
/* ---------- Grammar gate: topics required to pass before fighting the level-transition boss ----------
   The boss at the end of area 2 (A1→A2), area 4 (A2→B1) and area 6 (B1→B2) is locked
   until every topic for that level reaches 80%. */
const GRAMMAR_GATE = {
  A1: ['k0-0', 'k0-1', 'k1-0', 'k1-1', 'k2-0', 'k2-1', 'g-3', 'g-6', 'g-7'],
  A2: ['3-0', '3-1', '4-0', '4-1', 'g-0', 'g-1', 'g-2', 'g-4', 'g-5'],
  B1: ['5-0', '5-1', '6-0', '6-1', 'x-0', 'x-1', 'x-2', 'x-3']
};
/* Which areas are level-transition points: beating this boss moves to the next CEFR level */
const LEVEL_GATE_AREA = { 2: 'A1', 4: 'A2', 6: 'B1' };
CHARACTERS.push({
  a: TOWN,
  x: 7,
  y: 13,
  n: 'Herr Komma',
  folk: [],
  sch: 1,
  hat: '#6b3fa0',
  p: {
    h: '#3a3550',
    c: '#2d8c83',
    d: '#1c5f59'
  }
});
