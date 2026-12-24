/* ---------- Content A2 to B2 ---------- */
const LEVEL_OF_AREA = ['A1', 'A1', 'A1', 'A2', 'A2', 'B1', 'B1', 'B2', 'B2'],
  STARTS = {
    A1: 0,
    A2: 3,
    B1: 5,
    B2: 7
  },
  HERO_LEVEL_FOR_AREA = [1, 3, 5, 7, 8, 10, 11, 13, 14];
[
  ['der', 'Bahnhof', 'train station', 'Bahnhöfe'],
  ['die', 'Reise', 'journey', 'Reisen'],
  ['der', 'Koffer', 'suitcase', 'Koffer'],
  ['das', 'Gepäck', 'luggage', ''],
  ['die', 'Fahrkarte', 'ticket', 'Fahrkarten'],
  ['das', 'Schiff', 'ship', 'Schiffe'],
  ['der', 'Flughafen', 'airport', 'Flughäfen'],
  ['', 'abfahren', 'to depart', '', 'v'],
  ['', 'ankommen', 'to arrive', '', 'v'],
  ['', 'umsteigen', 'to change trains', '', 'v'],
  ['', 'mitnehmen', 'to take along', '', 'v'],
  ['', 'pünktlich', 'on time', '', 'a'],
  ['', 'verspätet', 'delayed', '', 'a'],
  ['die', 'Insel', 'island', 'Inseln'],
  ['', 'bestellen', 'to order', '', 'v'],
  ['', 'bezahlen', 'to pay', '', 'v'],
  ['die', 'Rechnung', 'bill', 'Rechnungen'],
  ['das', 'Gericht', 'dish', 'Gerichte'],
  ['', 'scharf', 'spicy', '', 'a'],
  ['', 'satt', 'full (not hungry)', '', 'a'],
  ['der', 'Arzt', 'doctor', 'Ärzte'],
  ['die', 'Gesundheit', 'health', ''],
  ['der', 'Schmerz', 'pain', 'Schmerzen'],
  ['das', 'Fieber', 'fever', ''],
  ['', 'gesund', 'healthy', '', 'a'],
  ['', 'krank', 'ill', '', 'a'],
  ['', 'sich erholen', 'to recover', '', 'v'],
  ['die', 'Wohnung', 'flat', 'Wohnungen'],
  ['die', 'Miete', 'rent', 'Mieten'],
  ['der', 'Nachbar', 'neighbour', 'Nachbarn'],
  ['', 'umziehen', 'to move house', '', 'v'],
  ['', 'aufräumen', 'to tidy up', '', 'v'],
  ['', 'einladen', 'to invite', '', 'v'],
  ['die', 'Einladung', 'invitation', 'Einladungen'],
  ['das', 'Geschäft', 'shop', 'Geschäfte'],
  ['die', 'Kleidung', 'clothing', ''],
  ['', 'anprobieren', 'to try on', '', 'v'],
  ['', 'teuer', 'expensive', '', 'a'],
  ['', 'günstig', 'inexpensive', '', 'a'],
  ['', 'verkaufen', 'to sell', '', 'v'],
  ['die', 'Umwelt', 'environment', ''],
  ['die', 'Landschaft', 'landscape', 'Landschaften'],
  ['das', 'Abenteuer', 'adventure', 'Abenteuer'],
  ['die', 'Gefahr', 'danger', 'Gefahren'],
  ['', 'schützen', 'to protect', '', 'v'],
  ['', 'vermeiden', 'to avoid', '', 'v'],
  ['', 'gefährlich', 'dangerous', '', 'a'],
  ['das', 'Gefühl', 'feeling', 'Gefühle'],
  ['die', 'Angst', 'fear', 'Ängste'],
  ['die', 'Hoffnung', 'hope', 'Hoffnungen'],
  ['', 'enttäuscht', 'disappointed', '', 'a'],
  ['', 'neugierig', 'curious', '', 'a'],
  ['', 'sich freuen', 'to be glad', '', 'v'],
  ['', 'sich erinnern', 'to remember', '', 'v'],
  ['die', 'Meinung', 'opinion', 'Meinungen'],
  ['der', 'Grund', 'reason', 'Gründe'],
  ['', 'obwohl', 'although', '', 'x'],
  ['', 'deshalb', 'therefore', '', 'x'],
  ['', 'trotzdem', 'nevertheless', '', 'x'],
  ['', 'behaupten', 'to claim', '', 'v'],
  ['die', 'Erfahrung', 'experience', 'Erfahrungen'],
  ['die', 'Ausbildung', 'vocational training', 'Ausbildungen'],
  ['die', 'Prüfung', 'exam', 'Prüfungen'],
  ['das', 'Ziel', 'goal', 'Ziele'],
  ['', 'bestehen', 'to pass (an exam)', '', 'v'],
  ['', 'sich bewerben', 'to apply (for a job)', '', 'v'],
  ['', 'erreichen', 'to achieve', '', 'v'],
  ['der', 'Vertrag', 'contract', 'Verträge'],
  ['das', 'Gehalt', 'salary', 'Gehälter'],
  ['die', 'Stelle', 'job / position', 'Stellen'],
  ['der', 'Vorschlag', 'suggestion', 'Vorschläge'],
  ['', 'entscheiden', 'to decide', '', 'v'],
  ['', 'kündigen', 'to give notice', '', 'v'],
  ['', 'zuverlässig', 'reliable', '', 'a'],
  ['die', 'Gesellschaft', 'society', 'Gesellschaften'],
  ['das', 'Verhältnis', 'relationship', 'Verhältnisse'],
  ['der', 'Unterschied', 'difference', 'Unterschiede'],
  ['', 'vergleichen', 'to compare', '', 'v'],
  ['', 'beschreiben', 'to describe', '', 'v'],
  ['', 'erklären', 'to explain', '', 'v'],
  ['die', 'Forschung', 'research', 'Forschungen'],
  ['die', 'Auswirkung', 'effect', 'Auswirkungen'],
  ['die', 'Ursache', 'cause', 'Ursachen'],
  ['die', 'Voraussetzung', 'prerequisite', 'Voraussetzungen'],
  ['', 'nachhaltig', 'sustainable', '', 'a'],
  ['', 'beeinflussen', 'to influence', '', 'v'],
  ['', 'verursachen', 'to cause', '', 'v'],
  ['die', 'Herausforderung', 'challenge', 'Herausforderungen'],
  ['der', 'Fortschritt', 'progress', 'Fortschritte'],
  ['das', 'Verfahren', 'procedure', 'Verfahren'],
  ['', 'bewältigen', 'to cope with', '', 'v'],
  ['', 'scheitern', 'to fail', '', 'v'],
  ['', 'ablehnen', 'to reject', '', 'v'],
  ['', 'erheblich', 'considerable', '', 'a'],
  ['die', 'Wirtschaft', 'economy', ''],
  ['der', 'Wettbewerb', 'competition', 'Wettbewerbe'],
  ['die', 'Nachfrage', 'demand', ''],
  ['', 'steigern', 'to increase', '', 'v'],
  ['', 'verzichten', 'to do without', '', 'v'],
  ['', 'angemessen', 'appropriate', '', 'a'],
  ['das', 'Urteil', 'verdict', 'Urteile'],
  ['die', 'Gerechtigkeit', 'justice', ''],
  ['die', 'Verantwortung', 'responsibility', ''],
  ['', 'berücksichtigen', 'to take into account', '', 'v'],
  ['', 'widersprechen', 'to contradict', '', 'v'],
  ['', 'überzeugen', 'to convince', '', 'v'],
  ['', 'umstritten', 'controversial', '', 'a'],
  ['die', 'Wahrnehmung', 'perception', 'Wahrnehmungen'],
  ['der', 'Zusammenhang', 'connection', 'Zusammenhänge'],
  ['das', 'Vorurteil', 'prejudice', 'Vorurteile'],
  ['', 'voraussetzen', 'to presuppose', '', 'v'],
  ['', 'infrage stellen', 'to call into question', '', 'v'],
  ['', 'allerdings', 'however', '', 'x'],
  ['', 'hingegen', 'by contrast', '', 'x'],
  ['die', 'Zustimmung', 'approval', ''],
  ['der', 'Ausdruck', 'expression', 'Ausdrücke'],
  ['das', 'Bedürfnis', 'need', 'Bedürfnisse'],
  ['', 'beitragen', 'to contribute', '', 'v'],
  ['', 'eindeutig', 'unambiguous', '', 'a'],
  ['', 'einerseits', 'on the one hand', '', 'x']
].forEach(w => WORDS.push(makeWord(w, WORDS.length)));
SENTENCES.push(
  [
    [
      'Der Zug kommt um acht Uhr an.',
      "The train arrives at eight o'clock.",
      'ankommen splits: kommt comes second, an goes to the end.'
    ],
    [
      'Wir sind gestern nach Köln gefahren.',
      'We went to Cologne yesterday.',
      'Verbs of movement form the Perfekt with sein. Time comes before place.'
    ],
    [
      'Ich habe meinen Koffer vergessen.',
      'I have forgotten my suitcase.',
      'The past participle (vergessen) goes to the end.'
    ],
    ['Wann fährt das Schiff ab?', 'When does the ship depart?', 'abfahren splits: fährt ... ab.'],
    ['Nimmst du deine Kamera mit?', 'Are you taking your camera along?', 'mitnehmen splits: nimmst ... mit.'],
    [
      'Kann ich mit Karte bezahlen?',
      'Can I pay by card?',
      'After kann, the infinitive bezahlen goes to the end.'
    ],
    [
      'Wir müssen in Berlin umsteigen.',
      'We have to change trains in Berlin.',
      'With müssen, umsteigen is not split.'
    ],
    ['Das Gericht ist mir zu scharf.', 'The dish is too spicy for me.', 'mir (dative) means "for me" here.']
  ],
  [
    [
      'Ich kann nicht kommen, weil ich krank bin.',
      "I can't come because I am ill.",
      'After weil, the verb moves to the end.'
    ],
    [
      'Er sagt, dass die Miete teuer ist.',
      'He says that the rent is expensive.',
      'After dass, the verb moves to the end.'
    ],
    [
      'Wenn du Zeit hast, besuche ich dich.',
      'If you have time, I will visit you.',
      'After the wenn clause, the main clause starts with its verb.'
    ],
    ['Ich ziehe nächste Woche um.', 'I am moving house next week.', 'umziehen splits: ziehe ... um.'],
    ['Darf ich die Jacke anprobieren?', 'May I try on the jacket?', 'dürfen asks for permission.'],
    [
      'Meine Wohnung ist kleiner als deine.',
      'My flat is smaller than yours.',
      'Comparison: adjective + -er + als.'
    ],
    [
      'Hast du dein Zimmer aufgeräumt?',
      'Have you tidied your room?',
      'In separable verbs, -ge- goes in the middle: auf-ge-räumt.'
    ],
    [
      'Mein Nachbar hat mich eingeladen.',
      'My neighbour has invited me.',
      'einladen becomes eingeladen in the Perfekt.'
    ]
  ],
  [
    [
      'Obwohl es schneit, gehen wir wandern.',
      'Although it is snowing, we are going hiking.',
      'After obwohl the verb goes last, then the main clause starts with its verb.'
    ],
    [
      'Ich freue mich auf das Abenteuer.',
      'I am looking forward to the adventure.',
      'sich freuen auf: to look forward to. sich freuen über: to be pleased about.'
    ],
    ['Ich erinnere mich an den alten Weg.', 'I remember the old path.', 'sich erinnern an + accusative.'],
    [
      'Das ist der Berg, den ich meine.',
      'That is the mountain that I mean.',
      'den, because Berg is the object of the relative clause.'
    ],
    [
      'Meiner Meinung nach ist das gefährlich.',
      'In my opinion, that is dangerous.',
      'nach comes last in the phrase: meiner Meinung nach.'
    ],
    [
      'Wir müssen die Umwelt schützen.',
      'We must protect the environment.',
      'After müssen, the main verb goes to the end.'
    ],
    ['Er hat Angst vor der Dunkelheit.', 'He is afraid of the dark.', 'Angst haben vor + dative.'],
    [
      'Es ist kalt, trotzdem schwimmt sie.',
      'It is cold; nevertheless, she is swimming.',
      'trotzdem fills the first position, so the verb follows at once.'
    ]
  ],
  [
    [
      'Wenn ich mehr Zeit hätte, würde ich reisen.',
      'If I had more time, I would travel.',
      'Hypothetical: hätte + würde + infinitive.'
    ],
    [
      'Sie hat sich um die Stelle beworben.',
      'She has applied for the job.',
      'sich bewerben um + accusative.'
    ],
    [
      'Der Vertrag wird morgen unterschrieben.',
      'The contract will be signed tomorrow.',
      'Passive: werden + past participle.'
    ],
    [
      'Ich habe die schwere Prüfung bestanden.',
      'I passed the difficult exam.',
      'The participle of bestehen has no ge-: bestanden.'
    ],
    [
      'Könnten Sie mir den Unterschied erklären?',
      'Could you explain the difference to me?',
      'The person (dative) comes before the thing (accusative).'
    ],
    [
      'Je mehr ich lerne, desto besser werde ich.',
      'The more I learn, the better I become.',
      'je + verb at the end, then desto + verb straight after.'
    ],
    [
      'Ich weiß nicht, ob er kommt.',
      "I don't know whether he is coming.",
      'ob means "whether" and sends the verb to the end.'
    ],
    [
      'Er lernt viel, um sein Ziel zu erreichen.',
      'He studies a lot in order to reach his goal.',
      'um ... zu + infinitive expresses purpose.'
    ]
  ],
  [
    [
      'Wegen des schlechten Wetters wurde alles abgesagt.',
      'Because of the bad weather, everything was cancelled.',
      'wegen + genitive: des Wetters.'
    ],
    [
      'Das Problem lässt sich leicht lösen.',
      'The problem can be solved easily.',
      'sich lassen + infinitive replaces a passive: "can be done".'
    ],
    [
      'Viele Menschen verzichten auf Fleisch.',
      'Many people do without meat.',
      'verzichten auf + accusative.'
    ],
    [
      'Die Ursache konnte nicht gefunden werden.',
      'The cause could not be found.',
      'Passive with a modal: konnte + participle + werden.'
    ],
    [
      'Wir stehen vor einer großen Herausforderung.',
      'We are facing a big challenge.',
      'vor einer Herausforderung stehen is a fixed phrase.'
    ],
    [
      'Das hätte nicht passieren dürfen.',
      'That should not have been allowed to happen.',
      'Past modal: hätte + two infinitives at the end.'
    ],
    [
      'Die Nachfrage ist stark gestiegen.',
      'Demand has risen sharply.',
      'steigen uses sein because it describes a change.'
    ],
    [
      'Trotz aller Mühe ist der Plan gescheitert.',
      'Despite every effort, the plan has failed.',
      'trotz + genitive. scheitern uses sein.'
    ]
  ],
  [
    [
      'Er behauptet, er habe nichts gewusst.',
      'He claims that he knew nothing.',
      'Konjunktiv I (habe) reports what someone else says.'
    ],
    [
      'Man sollte beide Seiten berücksichtigen.',
      'One should take both sides into account.',
      'sollte gives polite advice.'
    ],
    [
      'Sie tut so, als ob sie alles wüsste.',
      'She acts as if she knew everything.',
      'als ob + Konjunktiv II: wüsste.'
    ],
    [
      'Dieses Urteil ist nach wie vor umstritten.',
      'This verdict is still controversial.',
      'nach wie vor is a fixed phrase meaning "still".'
    ],
    [
      'Das trägt zum besseren Verständnis bei.',
      'That contributes to a better understanding.',
      'beitragen zu + dative, and it splits: trägt ... bei.'
    ],
    [
      'Ohne Vertrauen wäre das nicht möglich gewesen.',
      'Without trust, that would not have been possible.',
      'Past hypothetical: wäre + past participle.'
    ],
    [
      'Ich bin davon überzeugt, dass wir gewinnen.',
      'I am convinced that we will win.',
      'davon points ahead to the dass clause.'
    ],
    [
      'Er ging, ohne sich zu verabschieden.',
      'He left without saying goodbye.',
      'ohne ... zu + infinitive means "without doing".'
    ]
  ]
);
/* Grammar: title, explanation, examples, questions [sentence, options (correct first), meaning, reason] */
const GRAMMAR = {
  3: [
    [
      'Perfekt: talking about the past',
      'Put haben or sein in second position and the past participle at the end. Use sein for movement and changes of state, and haben for almost everything else.',
      ['Ich habe Kaffee getrunken.', 'Ich bin nach Bonn gefahren.'],
      [
        [
          'Wir ___ nach Hamburg gefahren.',
          'sind|haben|sein',
          'We went to Hamburg.',
          'fahren is a verb of movement, so it uses sein.'
        ],
        [
          'Ich ___ eine Fahrkarte gekauft.',
          'habe|bin|hat',
          'I bought a ticket.',
          'kaufen uses haben: ich habe.'
        ],
        [
          'Das Schiff ist pünktlich ___.',
          'angekommen|ankommen|ankommt',
          'The ship arrived on time.',
          'The participle of ankommen is angekommen.'
        ],
        [
          'Was hast du ___?',
          'bestellt|bestellen|bestellst',
          'What did you order?',
          'Verbs starting with be- take no ge-: bestellt.'
        ]
      ]
    ],
    [
      'Dative after prepositions',
      'aus, bei, mit, nach, seit, von and zu always take the dative: der and das become dem, die becomes der, and the plural becomes den.',
      ['Ich spiele mit dem Kind.', 'Er geht zu der Ärztin.'],
      [
        ['Ich fahre mit ___ Bus.', 'dem|den|der', 'I go by bus.', 'mit + dative: der Bus becomes dem Bus.'],
        [
          'Sie kommt aus ___ Stadt.',
          'der|die|den',
          'She comes from the city.',
          'aus + dative: die Stadt becomes der Stadt.'
        ],
        [
          'Nach ___ Essen gehen wir schwimmen.',
          'dem|das|den',
          'After the meal we go swimming.',
          'nach + dative: das Essen becomes dem Essen.'
        ],
        [
          'Er wohnt bei ___ Eltern.',
          'seinen|seine|seiner',
          'He lives with his parents.',
          'bei + dative plural: seinen Eltern.'
        ]
      ]
    ]
  ],
  4: [
    [
      'Subordinate clauses: weil, dass, wenn',
      'After weil (because), dass (that) and wenn (if, when), the conjugated verb moves to the very end.',
      ['Ich lerne, weil es Spaß macht.', 'Ich weiß, dass du recht hast.'],
      [
        [
          'Ich bleibe zu Hause, weil ich krank ___.',
          'bin|ist|sein',
          'I am staying at home because I am ill.',
          'The verb agrees with ich: bin.'
        ],
        [
          'Ich glaube, ___ er morgen kommt.',
          'dass|das|was',
          'I think that he is coming tomorrow.',
          'dass is the conjunction "that". das is an article or pronoun.'
        ],
        [
          'Wenn du Fieber ___, geh zum Arzt.',
          'hast|hat|haben',
          'If you have a fever, go to the doctor.',
          'The verb agrees with du: hast.'
        ],
        [
          'Sie lernt Deutsch, weil sie in Berlin ___.',
          'arbeiten will|will arbeiten|wollen arbeitet',
          'She is learning German because she wants to work in Berlin.',
          'The modal verb goes last: arbeiten will.'
        ]
      ]
    ],
    [
      'Comparing: comparative and superlative',
      'More = adjective + -er + als, even for long adjectives. Equal = so ... wie. Most = -ste before a noun, or am ... -sten.',
      ['Das Brot ist billiger als der Kuchen.', 'Er ist so alt wie ich.'],
      [
        [
          'Diese Jacke ist ___ als die andere.',
          'teurer|teuer|am teuersten',
          'This jacket is more expensive than the other one.',
          'teuer drops an e: teurer.'
        ],
        [
          'Berlin ist größer ___ Bonn.',
          'als|wie|dass',
          'Berlin is bigger than Bonn.',
          'The -er form is followed by als.'
        ],
        [
          'Mein Bruder ist so groß ___ ich.',
          'wie|als|dass',
          'My brother is as tall as I am.',
          'so ... wie means "as ... as".'
        ],
        [
          'Das ist das ___ Geschäft der Stadt.',
          'günstigste|günstiger|günstig',
          'That is the cheapest shop in the city.',
          'Superlative before a noun: das günstigste.'
        ]
      ]
    ]
  ],
  5: [
    [
      'Relative clauses: who, which, that',
      'The pronoun takes its gender from the noun, but its case from its role in the relative clause. The verb goes to the end, and the pronoun can never be left out.',
      ['Der Hund, der bellt, ist alt.', 'Der Film, den ich sehe, ist gut.'],
      [
        [
          'Der Mann, ___ dort steht, ist Bergführer.',
          'der|den|dem',
          'The man who is standing there is a mountain guide.',
          'It is the subject of the relative clause: nominative der.'
        ],
        [
          'Der Weg, ___ wir nehmen, ist steil.',
          'den|der|dem',
          'The path that we are taking is steep.',
          'It is the object of the relative clause: accusative den.'
        ],
        [
          'Die Frau, ___ ich geholfen habe, heißt Vroni.',
          'der|die|den',
          'The woman whom I helped is called Vroni.',
          'helfen takes the dative, so feminine becomes der.'
        ],
        [
          'Das Dorf, in ___ ich wohne, ist klein.',
          'dem|das|den',
          'The village in which I live is small.',
          'in + location takes the dative: dem.'
        ]
      ]
    ],
    [
      'Linking ideas: obwohl, trotzdem, deshalb, damit',
      'obwohl (although) and damit (so that) send the verb to the end. trotzdem (nevertheless) and deshalb (therefore) are followed directly by the verb.',
      ['Ich komme, obwohl ich müde bin.', 'Ich bin müde, deshalb gehe ich.'],
      [
        [
          '___ es regnet, gehen wir wandern.',
          'Obwohl|Trotzdem|Deshalb',
          'Although it is raining, we are going hiking.',
          'The verb regnet is at the end, so you need obwohl.'
        ],
        [
          'Es regnet. ___ gehen wir wandern.',
          'Trotzdem|Obwohl|Weil',
          'It is raining. Nevertheless, we are going hiking.',
          'The verb follows directly, so it is trotzdem.'
        ],
        [
          'Der Weg ist gefährlich, ___ gehen wir langsam.',
          'deshalb|weil|obwohl',
          'The path is dangerous, so we are walking slowly.',
          'A result with the verb straight after: deshalb.'
        ],
        [
          'Wir nehmen Wasser mit, ___ wir keinen Durst bekommen.',
          'damit|um|deshalb',
          "We are taking water along so that we don't get thirsty.",
          'A purpose with its own subject and the verb at the end: damit.'
        ]
      ]
    ]
  ],
  6: [
    [
      'Konjunktiv II: hypotheticals and politeness',
      'Use hätte (would have), wäre (would be), könnte (could) and würde + infinitive for hypotheticals, advice and polite requests.',
      ['Wenn ich Geld hätte, würde ich ein Haus kaufen.', 'Könntest du mir helfen?'],
      [
        [
          'Wenn ich Zeit ___, würde ich mehr lesen.',
          'hätte|habe|hatte',
          'If I had time, I would read more.',
          'Hypotheticals use hätte with an umlaut.'
        ],
        [
          'Wenn ich reich ___, würde ich reisen.',
          'wäre|war|bin',
          'If I were rich, I would travel.',
          'The Konjunktiv II of sein is wäre.'
        ],
        [
          'An deiner Stelle ___ ich mich bewerben.',
          'würde|werde|wurde',
          'In your place, I would apply.',
          'Hypothetical advice: würde + infinitive.'
        ],
        [
          '___ Sie mir bitte helfen?',
          'Könnten|Konnten|Gekonnt',
          'Could you please help me?',
          'Polite requests use könnten with an umlaut.'
        ]
      ]
    ],
    [
      'Passive: the action matters most',
      'werden + past participle. Past: wurde. With a modal: participle + werden at the end. The doer is named with von + dative.',
      ['Hier wird Deutsch gesprochen.', 'Das Haus wurde 1900 gebaut.'],
      [
        [
          'Das Buch ___ gerade gelesen.',
          'wird|hat|will',
          'The book is being read right now.',
          'Present passive: wird + past participle.'
        ],
        [
          'Die Akademie wurde 1890 ___.',
          'gegründet|gründen|gründete',
          'The academy was founded in 1890.',
          'The passive needs the past participle: gegründet.'
        ],
        [
          'Der Vertrag muss heute unterschrieben ___.',
          'werden|worden|wird',
          'The contract must be signed today.',
          'After a modal, the infinitive werden goes to the end.'
        ],
        [
          'Das Fenster wurde ___ dem Lehrer geöffnet.',
          'von|für|aus',
          'The window was opened by the teacher.',
          'The doer is named with von + dative.'
        ]
      ]
    ]
  ],
  7: [
    [
      'Prepositions with the genitive',
      'wegen (because of), trotz (despite), während (during) and aufgrund (due to) take the genitive: des or eines + -(e)s on masculine and neuter nouns, der or einer for feminine.',
      ['Wegen des Sturms fährt kein Zug.', 'Während der Pause schläft er.'],
      [
        [
          'Wegen ___ Regens blieben wir zu Hause.',
          'des|der|den',
          'Because of the rain, we stayed at home.',
          'wegen + masculine genitive: des Regens.'
        ],
        [
          'Trotz der ___ Herausforderung gab sie nicht auf.',
          'großen|große|großer',
          'Despite the big challenge, she did not give up.',
          'After a definite article in the genitive, the adjective ends in -en.'
        ],
        [
          'Während ___ Prüfung darf man nicht sprechen.',
          'der|die|den',
          'During the exam, you may not talk.',
          'während + feminine genitive: der Prüfung.'
        ],
        [
          'Aufgrund ___ Fehlers scheiterte das Verfahren.',
          'eines|einem|einen',
          'The procedure failed due to an error.',
          'aufgrund + genitive: eines Fehlers.'
        ]
      ]
    ],
    [
      'Participles as adjectives',
      'Participle I (infinitive + d) means it is happening now. Participle II means it is completed or was done. zu + participle I means it must or can be done. All of them take adjective endings.',
      ['das lachende Kind', 'das gekochte Ei'],
      [
        [
          'Das ___ Kind lag im Bett.',
          'schlafende|geschlafene|schlafen',
          'The sleeping child was lying in bed.',
          'Happening at that moment: participle I schlafend + e.'
        ],
        [
          'Die stark ___ Preise sind ein Problem.',
          'gestiegenen|steigen|gestiegen',
          'The sharply increased prices are a problem.',
          'Already happened: participle II + plural ending -en.'
        ],
        [
          'Der gestern ___ Brief kam heute an.',
          'geschriebene|schreibende|geschrieben',
          'The letter written yesterday arrived today.',
          'The letter was written, so participle II + e.'
        ],
        [
          'Die zu ___ Aufgabe ist schwierig.',
          'lösende|gelöste|lösen',
          'The task to be solved is difficult.',
          'zu + participle I + ending: zu lösende.'
        ]
      ]
    ]
  ],
  8: [
    [
      'Konjunktiv I: reporting speech',
      'News and formal texts use Konjunktiv I for what others say: er sei, er habe, er müsse, er komme. The writer does not say whether it is true.',
      ['Er sagt, er sei unschuldig.', 'Sie meint, das gehe nicht.'],
      [
        [
          'Er sagt, er ___ krank.',
          'sei|sein|seid',
          'He says that he is ill.',
          'Konjunktiv I of sein: er sei.'
        ],
        [
          'Die Richterin erklärte, sie ___ keine Zeit.',
          'habe|haben|gehabt',
          'The judge stated that she had no time.',
          'Konjunktiv I of haben: sie habe.'
        ],
        [
          'Der Zeuge behauptet, er ___ nichts gesehen.',
          'habe|sei|haben',
          'The witness claims that he saw nothing.',
          'sehen uses haben, so er habe gesehen.'
        ],
        [
          'Sie sagte, man ___ das Urteil überdenken.',
          'müsse|müssen|gemusst',
          'She said that the verdict must be reconsidered.',
          'Konjunktiv I of müssen: man müsse.'
        ]
      ]
    ],
    [
      'Two-part connectors',
      'nicht nur ... sondern auch (not only ... but also), je ... desto (the more ... the more), weder ... noch (neither ... nor), einerseits ... andererseits (on the one hand ... on the other).',
      ['Er ist nicht nur klug, sondern auch nett.', 'Je früher, desto besser.'],
      [
        [
          'Sie spricht nicht nur Deutsch, ___ auch Türkisch.',
          'sondern|aber|oder',
          'She speaks not only German but also Turkish.',
          'nicht nur pairs with sondern auch.'
        ],
        [
          'Je mehr man liest, ___ besser versteht man.',
          'desto|als|wie',
          'The more you read, the better you understand.',
          'je pairs with desto.'
        ],
        [
          'Er ist weder müde ___ hungrig.',
          'noch|oder|und',
          'He is neither tired nor hungry.',
          'weder pairs with noch.'
        ],
        [
          '___ ist das teuer, andererseits hält es lange.',
          'Einerseits|Entweder|Sowohl',
          'On the one hand it is expensive, on the other it lasts a long time.',
          'einerseits pairs with andererseits.'
        ]
      ]
    ]
  ]
};
AREAS.push(
  {
    n: 'Der Hafen',
    id: 'the harbour',
    boss: {
      n: 'Der Krake',
      s: 'kraken',
      hp: 240,
      d: 12,
      say: ['Niemand verlässt diesen Hafen!', 'No one leaves this harbour!']
    },
    mon: [
      ['Krabbe', 'crab'],
      ['Qualle', 'jelly']
    ],
    hp: 72,
    d: 9,
    xp: 48
  },
  {
    n: 'Die Stadt',
    id: 'the city',
    boss: {
      n: 'Der Uhrwerkriese',
      s: 'clock',
      hp: 280,
      d: 13,
      say: ['Du hast keine Zeit mehr!', 'You have no time left!']
    },
    mon: [
      ['Rußgeist', 'soot'],
      ['Pfütze', 'puddle']
    ],
    hp: 82,
    d: 10,
    xp: 60
  },
  {
    n: 'Das Gebirge',
    id: 'the mountains',
    boss: {
      n: 'Der Yeti',
      s: 'yeti',
      hp: 320,
      d: 14,
      say: ['Obwohl du mutig bist, wirst du verlieren!', 'Although you are brave, you will lose!']
    },
    mon: [
      ['Schneegeist', 'snow'],
      ['Eisfledermaus', 'icebat']
    ],
    hp: 96,
    d: 11,
    xp: 74
  },
  {
    n: 'Die Akademie',
    id: 'the academy',
    boss: {
      n: 'Das verfluchte Buch',
      s: 'tome',
      hp: 360,
      d: 15,
      say: ['Hättest du doch mehr gelernt!', 'If only you had studied more!']
    },
    mon: [
      ['Wörterbuch', 'book'],
      ['Tintenklecks', 'ink']
    ],
    hp: 106,
    d: 12,
    xp: 88
  },
  {
    n: 'Der Vulkan',
    id: 'the volcano',
    boss: {
      n: 'Der Lavagolem',
      s: 'golem',
      hp: 400,
      d: 16,
      say: ['Trotz deiner Mühe wirst du scheitern!', 'Despite your effort, you will fail!']
    },
    mon: [
      ['Feuergeist', 'fire'],
      ['Lavakrabbe', 'lavacrab']
    ],
    hp: 120,
    d: 13,
    xp: 104
  },
  {
    n: 'Der Wolkenpalast',
    id: 'the cloud palace',
    boss: {
      n: 'Der Wortkaiser',
      s: 'emperor',
      hp: 470,
      d: 17,
      say: ['Man sagt, du seist ein Held. Ich zweifle daran.', 'They say you are a hero. I doubt it.']
    },
    mon: [
      ['Zauberbuch', 'book2'],
      ['Schattengeist', 'shade']
    ],
    hp: 132,
    d: 14,
    xp: 120
  }
);
{
  const kp = {
      h: '#3a3550',
      c: '#2d8c83',
      d: '#1c5f59'
    },
    K = (a, x, y, de, id) => ({
      a,
      x,
      y,
      n: 'Herr Komma, grammar teacher',
      gr: a,
      hat: '#6b3fa0',
      p: kp,
      t: [de, id],
      b: ['Übung macht den Meister!', 'Practice makes perfect!']
    });
  let o = 60;
  const V = (a, x, y, n, c, p, t, b, hat) => {
    CHARACTERS.push({
      a,
      x,
      y,
      n,
      w: [o, (o += c)],
      p,
      hat,
      t,
      b
    });
  };
  V(
    3,
    9,
    5,
    'Kapitänin Jule',
    7,
    {
      h: '#c8502a',
      c: '#27508f',
      d: '#19365f'
    },
    ['Willst du mit uns reisen?', 'Do you want to travel with us? Learn the travel words first.'],
    ['Gute Fahrt!', 'Have a good journey!'],
    '#ffffff'
  );
  V(
    3,
    16,
    5,
    'Matrose Finn',
    7,
    {
      h: '#e2b04a',
      c: '#eef3ff',
      d: '#3f6fb5'
    },
    ['Das Schiff fährt bald ab!', 'The ship is leaving soon! Quick, learn these.'],
    ['Bis zum nächsten Hafen!', 'See you at the next harbour!']
  );
  V(
    3,
    9,
    11,
    'Köchin Rosa',
    6,
    {
      h: '#2b2330',
      c: '#f4eee6',
      d: '#c23b4e'
    },
    ['Setz dich! Was möchtest du bestellen?', 'Sit down! What would you like to order?'],
    ['Hat es geschmeckt?', 'Did you enjoy it?'],
    '#ffffff'
  );
  CHARACTERS.push(
    K(
      3,
      4,
      5,
      'Ich habe dich gesucht!',
      "I have been looking for you! Many people stumble over the Perfekt and the dative. Let's go through them."
    )
  );
  V(
    4,
    4,
    6,
    'Doktor Weber',
    7,
    {
      h: '#b9b3c2',
      c: '#ffffff',
      d: '#c9d4e2'
    },
    ['Was fehlt dir denn?', "What seems to be the trouble? You will need these words at the doctor's."],
    ['Gute Besserung!', 'Get well soon!']
  );
  V(
    4,
    10,
    6,
    'Nachbar Emre',
    7,
    {
      h: '#2b2330',
      c: '#d9822b',
      d: '#a35c17'
    },
    ['Bist du gerade eingezogen?', 'Have you just moved in? Welcome!'],
    ['Komm mal vorbei!', 'Drop by some time!']
  );
  V(
    4,
    16,
    6,
    'Verkäuferin Nele',
    6,
    {
      h: '#e2a02d',
      c: '#d8436c',
      d: '#a02a4d'
    },
    ['Kann ich dir helfen?', 'Can I help you? Pick up some shopping words too.'],
    ['Schönen Tag noch!', 'Have a nice day!']
  );
  CHARACTERS.push(
    K(
      4,
      9,
      11,
      'Ich freue mich, dass du da bist.',
      'I am glad you are here. Today: subordinate clauses and comparisons.'
    )
  );
  V(
    5,
    4,
    4,
    'Bergführerin Vroni',
    7,
    {
      h: '#c8502a',
      c: '#c23b4e',
      d: '#8b2435'
    },
    ['Bevor wir losgehen, hör gut zu!', 'Before we set off, listen carefully!'],
    ['Pass auf dich auf!', 'Take care of yourself!'],
    '#2c5a35'
  );
  V(
    5,
    15,
    11,
    'Einsiedler Bruno',
    7,
    {
      h: '#e4dfea',
      c: '#7a5a3c',
      d: '#543c26'
    },
    ['Hier oben hört man seine Gefühle.', 'Up here, you can hear your feelings.'],
    ['Bleib neugierig!', 'Stay curious!']
  );
  V(
    5,
    17,
    4,
    'Reporterin Mia',
    6,
    {
      h: '#2b2330',
      c: '#ffd03b',
      d: '#c79a16'
    },
    ['Was ist deine Meinung dazu?', 'What is your opinion on this?'],
    ['Danke für das Interview!', 'Thank you for the interview!']
  );
  CHARACTERS.push(
    K(
      5,
      5,
      11,
      'Du bist der Schüler, den ich suche.',
      'You are the student I am looking for. Notice the word den I just used!'
    )
  );
  V(
    6,
    4,
    4,
    'Professorin Stein',
    7,
    {
      h: '#b9b3c2',
      c: '#5a3d6b',
      d: '#3e2a4b'
    },
    ['Ohne Ziel kein Erfolg.', 'Without a goal, there is no success.'],
    ['Du wirst die Prüfung bestehen.', 'You will pass the exam.']
  );
  V(
    6,
    10,
    11,
    'Kollege Jonas',
    7,
    {
      h: '#7a4422',
      c: '#3f6fb5',
      d: '#284a7c'
    },
    ['Hast du dich schon beworben?', 'Have you applied yet? Learn these office words.'],
    ['Schönen Feierabend!', 'Enjoy your evening off!']
  );
  V(
    6,
    18,
    4,
    'Bibliothekar Theo',
    6,
    {
      h: '#c8502a',
      c: '#4b7a3c',
      d: '#33562a'
    },
    ['Psst! Hier wird gelesen.', 'Shh! People are reading here.'],
    ['Bring das Buch bitte zurück!', 'Please bring the book back!']
  );
  CHARACTERS.push(K(6, 11, 4, 'Wenn ich du wäre, würde ich zuhören.', 'If I were you, I would listen.'));
  V(
    7,
    3,
    4,
    'Forscherin Akin',
    7,
    {
      h: '#2b2330',
      c: '#ffffff',
      d: '#c9d4e2'
    },
    ['Wir untersuchen die Ursachen des Ausbruchs.', 'We are studying the causes of the eruption.'],
    ['Die Daten sprechen für dich.', 'The data speaks for you.']
  );
  V(
    7,
    10,
    11,
    'Schmied Hagen',
    7,
    {
      h: '#7a4422',
      c: '#5d5566',
      d: '#3a3440'
    },
    ['Jede Herausforderung macht dich stärker.', 'Every challenge makes you stronger.'],
    ['Gib nicht auf!', "Don't give up!"]
  );
  V(
    7,
    17,
    4,
    'Händlerin Selma',
    6,
    {
      h: '#5a3a22',
      c: '#5cc7c0',
      d: '#38918b'
    },
    ['Die Nachfrage bestimmt den Preis.', 'Demand determines the price.'],
    ['Es war mir ein Vergnügen.', 'It was a pleasure.'],
    '#d8436c'
  );
  CHARACTERS.push(
    K(7, 10, 4, 'Trotz der Hitze unterrichte ich.', 'Despite the heat, I am teaching. Notice my genitive!')
  );
  V(
    8,
    4,
    4,
    'Richterin Adler',
    7,
    {
      h: '#e4dfea',
      c: '#241a33',
      d: '#3d2f52'
    },
    ['Über Worte sollte man gerecht urteilen.', 'Words should be judged fairly.'],
    ['Das Urteil steht fest.', 'The verdict is final.']
  );
  V(
    8,
    10,
    11,
    'Philosoph Elias',
    7,
    {
      h: '#d9d4dd',
      c: '#f4eee6',
      d: '#bdb2a0'
    },
    ['Was wir sehen, ist nur Wahrnehmung.', 'What we see is only perception.'],
    ['Stell alles infrage!', 'Question everything!']
  );
  V(
    8,
    17,
    4,
    'Königin Silbe',
    6,
    {
      h: '#e2a02d',
      c: '#d8436c',
      d: '#a02a4d'
    },
    ['Dein Beitrag wird gebraucht.', 'Your contribution is needed. These are the last words.'],
    ['Wir verdanken dir viel.', 'We owe you a great deal.'],
    '#ffd03b'
  );
  CHARACTERS.push(
    K(
      8,
      10,
      3,
      'Man sagt, dies sei die letzte Lektion.',
      'They say this is the last lesson. Notice the word sei I just used!'
    )
  );
}
