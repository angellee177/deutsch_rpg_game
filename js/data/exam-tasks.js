/* ---------- Exam practice: Lesen and Hören ----------
   The task types of the Goethe and ÖSD B1 exam, with texts written for this game.
   level: from which area monsters may ask it (A2 or B1). voice: who reads a listening text (js/data/voices.js).
   questions: [question or statement, [right answer, other answers], reason]. Answers R/F are richtig and falsch. */
const RIGHT = ['richtig', 'falsch'],
  WRONG = ['falsch', 'richtig'],
  YES = ['ja', 'nein'],
  NO = ['nein', 'ja'];
const READING_TASKS = [
  {
    level: 'A2',
    title: 'A message from the neighbour',
    text: 'Hallo Frau Peters, der Postbote hat heute ein Päckchen für Sie bei mir abgegeben. Ich bin bis sechs Uhr zu Hause. Danach gehe ich zum Sport und komme erst gegen neun zurück. Morgen bin ich den ganzen Tag da. Viele Grüße, Jan Kolb, 3. Stock',
    questions: [
      ['Das Päckchen ist für Jan Kolb.', WRONG, 'Es ist „für Sie“, also für Frau Peters.'],
      [
        'Um sieben Uhr abends ist Jan Kolb heute nicht zu Hause.',
        RIGHT,
        'Er geht nach sechs zum Sport und kommt erst gegen neun zurück.'
      ],
      ['Frau Peters kann das Päckchen auch morgen holen.', RIGHT, 'Er ist morgen den ganzen Tag da.']
    ]
  },
  {
    level: 'A2',
    title: 'A sign at the swimming pool',
    text: 'Liebe Gäste, wegen einer Reparatur ist das große Becken von Montag bis Mittwoch geschlossen. Das kleine Becken und die Sauna bleiben geöffnet. In diesen drei Tagen zahlen alle nur den halben Preis. Kinder unter sechs Jahren haben wie immer freien Eintritt.',
    questions: [
      [
        'Am Dienstag kann man hier gar nicht schwimmen.',
        WRONG,
        'Nur das große Becken ist geschlossen; das kleine bleibt geöffnet.'
      ],
      ['Von Montag bis Mittwoch ist der Eintritt billiger.', RIGHT, 'Alle zahlen nur den halben Preis.'],
      [
        'Was gilt für ein vierjähriges Kind?',
        ['Es zahlt nichts.', 'Es zahlt die Hälfte.', 'Es darf nicht hinein.'],
        'Kinder unter sechs Jahren haben freien Eintritt.'
      ]
    ]
  },
  {
    level: 'A2',
    title: 'Which advert fits?',
    text: 'A: Verkaufe Kinderfahrrad, fast neu, 40 Euro, nur abends anrufen.\nB: Fahrradwerkstatt sucht Aushilfe für samstags.\nC: Fahrrad kaputt? Wir reparieren in 24 Stunden, auch bei Ihnen zu Hause.',
    questions: [
      [
        'Olga hat einen kaputten Reifen und braucht ihr Rad morgen wieder.',
        ['Anzeige C', 'Anzeige A', 'Anzeige B'],
        'C repariert Räder in 24 Stunden.'
      ],
      [
        'Ben studiert und möchte am Wochenende etwas Geld verdienen.',
        ['Anzeige B', 'Anzeige A', 'Anzeige C'],
        'B sucht eine Aushilfe für samstags.'
      ],
      [
        'Familie Özer sucht ein Geschenk für ihre siebenjährige Tochter.',
        ['Anzeige A', 'Anzeige B', 'Anzeige C'],
        'A verkauft ein Kinderfahrrad.'
      ]
    ]
  },
  {
    level: 'B1',
    title: 'Mira’s blog: my first week',
    text: 'Seit einer Woche wohne ich in Leipzig, und ich bin müde, aber glücklich. Der Umzug war ein Abenteuer: Zuerst kam der Lastwagen drei Stunden zu spät, und dann passte mein Sofa nicht durch die Tür. Zum Glück hat mir ein Nachbar geholfen, den ich noch nie gesehen hatte. Jetzt steht das Sofa bei ihm im Wohnzimmer, und ich habe einen neuen Freund. Meine Kollegen sind nett, nur an die vielen Besprechungen muss ich mich noch gewöhnen. Am Wochenende kommt meine Schwester, die auch gern hierherziehen würde.',
    questions: [
      ['Mira lebt schon lange in Leipzig.', WRONG, 'Sie wohnt erst seit einer Woche dort.'],
      [
        'Das Sofa steht jetzt in Miras Wohnung.',
        WRONG,
        'Es passte nicht durch die Tür und steht beim Nachbarn.'
      ],
      ['Mira kannte den Nachbarn vor dem Umzug nicht.', RIGHT, 'Sie hatte ihn noch nie gesehen.'],
      ['Miras Schwester möchte auch in Leipzig wohnen.', RIGHT, 'Sie „würde gern hierherziehen“.']
    ]
  },
  {
    level: 'B1',
    title: 'From the newspaper: the repair café',
    text: 'Jeden ersten Samstag im Monat wird es im alten Bahnhof von Altdorf laut. Dann reparieren zwölf Freiwillige Lampen, Radios und Kaffeemaschinen, die ihre Besitzer sonst wegwerfen würden. Bezahlen muss man nichts, eine Spende ist aber willkommen. „Wir sind kein billiger Kundendienst“, sagt die Gründerin Ute Brandt. „Wer kommt, soll mitmachen und etwas lernen.“ Im letzten Jahr konnten mehr als die Hälfte der Geräte gerettet werden. Nur für Handys fehlt dem Verein noch jemand, der sich auskennt.',
    questions: [
      [
        'Was ist das Ziel des Repair-Cafés?',
        [
          'Die Leute sollen selbst mitreparieren.',
          'Der Verein möchte Geld verdienen.',
          'Alte Geräte sollen verkauft werden.'
        ],
        'Wer kommt, „soll mitmachen und etwas lernen“.'
      ],
      [
        'Was kostet eine Reparatur?',
        [
          'Man gibt so viel, wie man möchte.',
          'Mehr als die Hälfte des Neupreises.',
          'Jeder zahlt den gleichen Preis.'
        ],
        'Man muss nichts bezahlen, aber Spenden sind willkommen.'
      ],
      [
        'Wen sucht der Verein?',
        [
          'Eine Person, die Handys reparieren kann.',
          'Einen neuen Raum im Bahnhof.',
          'Zwölf neue Freiwillige.'
        ],
        'Für Handys fehlt noch jemand.'
      ]
    ]
  },
  {
    level: 'B1',
    title: 'Opinions: a day without phones at school?',
    text: 'Karim, 41: Ein Tag ohne Handy schadet niemandem. In der Pause sollten Kinder miteinander reden.\nLotte, 17: Ich brauche mein Handy, um den Vertretungsplan zu lesen. Verbote bringen nichts.\nHerr Sommer, 63: Früher hätte ich Nein gesagt. Aber seit unsere Schule das ausprobiert, sind die Schüler viel ruhiger.',
    questions: [
      ['Ist Karim für den Tag ohne Handys?', YES, 'Er meint, das schadet niemandem.'],
      ['Ist Lotte für den Tag ohne Handys?', NO, 'Sie sagt: „Verbote bringen nichts.“'],
      [
        'Ist Herr Sommer für den Tag ohne Handys?',
        YES,
        'Früher war er dagegen, aber jetzt sieht er Vorteile.'
      ]
    ]
  },
  {
    level: 'B1',
    title: 'House rules',
    text: 'Von 22 bis 7 Uhr muss es im Haus ruhig sein. Musik ist in dieser Zeit nur in Zimmerlautstärke erlaubt. Fahrräder gehören in den Keller und dürfen nicht im Treppenhaus stehen. Wer im Hof feiern möchte, fragt mindestens eine Woche vorher den Hausmeister. Grillen auf dem Balkon ist nur mit einem elektrischen Grill gestattet.',
    questions: [
      [
        'Musik hören ist nachts ...',
        ['leise erlaubt.', 'ganz verboten.', 'nur im Hof möglich.'],
        'In Zimmerlautstärke ist Musik erlaubt.'
      ],
      [
        'Wo soll man sein Fahrrad abstellen?',
        ['Im Keller.', 'Im Treppenhaus.', 'Auf dem Balkon.'],
        'Fahrräder gehören in den Keller.'
      ],
      [
        'Für ein Fest im Hof braucht man ...',
        [
          'eine frühe Anfrage beim Hausmeister.',
          'einen elektrischen Grill.',
          'das Einverständnis aller Mieter.'
        ],
        'Man fragt mindestens eine Woche vorher den Hausmeister.'
      ]
    ]
  },
  {
    level: 'B1',
    title: 'Letter from the energy company',
    text: 'Sehr geehrte Frau Alves, vielen Dank für Ihre E-Mail vom 3. Mai. Sie schreiben, dass Ihre Rechnung zu hoch ist. Wir haben den Zählerstand geprüft und festgestellt, dass Sie recht haben. Sie bekommen 86 Euro zurück. Bitte teilen Sie uns dafür Ihre Kontonummer mit. Der neue Monatsbetrag gilt ab Juli.',
    questions: [
      ['Frau Alves hat sich beschwert.', RIGHT, 'Sie hat geschrieben, dass die Rechnung zu hoch ist.'],
      ['Die Firma hat keinen Fehler gefunden.', WRONG, 'Sie schreibt, dass Frau Alves recht hat.'],
      [
        'Was muss Frau Alves jetzt tun?',
        ['Ihre Kontonummer schicken.', '86 Euro bezahlen.', 'Den Zähler ablesen.'],
        'Die Firma braucht die Kontonummer, um das Geld zurückzugeben.'
      ]
    ]
  }
];
const LISTENING_TASKS = [
  {
    level: 'A2',
    voice: 'woman',
    title: 'An announcement at the station',
    text: 'Achtung am Gleis vier! Der Regionalzug nach Ulm fährt heute von Gleis neun ab. Die Abfahrt ist um vierzehn Uhr zwanzig. Wir bitten um Entschuldigung.',
    questions: [
      [
        'Von welchem Gleis fährt der Zug nach Ulm?',
        ['Gleis neun', 'Gleis vier', 'Gleis vierzehn'],
        'Er fährt heute von Gleis neun ab.'
      ],
      ['Wann fährt der Zug?', ['14:20', '14:12', '4:20'], 'Um vierzehn Uhr zwanzig.']
    ]
  },
  {
    level: 'A2',
    voice: 'man',
    title: 'A message on the answering machine',
    text: 'Hallo Sabine, hier ist Timo. Ich kann heute Abend leider nicht mit ins Kino, weil meine Tochter krank ist. Wollen wir vielleicht am Freitag gehen? Ruf mich bitte zurück!',
    questions: [
      [
        'Warum kommt Timo nicht mit?',
        ['Seine Tochter ist krank.', 'Er ist selbst krank.', 'Er muss arbeiten.'],
        'Er sagt: „weil meine Tochter krank ist“.'
      ],
      ['Timo möchte am Freitag ins Kino gehen.', RIGHT, 'Er schlägt Freitag vor.']
    ]
  },
  {
    level: 'A2',
    voice: 'girl',
    title: 'In the supermarket',
    text: 'Liebe Kundinnen und Kunden, nur heute kosten zwei Kilo Äpfel aus der Region zwei Euro neunzig. Und an unserer Käsetheke dürfen Sie gern probieren. Bitte denken Sie daran: Wir schließen heute schon um achtzehn Uhr.',
    questions: [
      ['Was ist heute billiger?', ['Äpfel', 'Käse', 'Brot'], 'Zwei Kilo Äpfel kosten nur 2,90 Euro.'],
      [
        'Der Supermarkt schließt heute früher als sonst.',
        RIGHT,
        '„Wir schließen heute schon um achtzehn Uhr.“'
      ]
    ]
  },
  {
    level: 'B1',
    voice: 'man',
    title: 'The weather on the radio',
    text: 'Und nun das Wetter. Im Norden bleibt es den ganzen Tag bewölkt, am Abend beginnt es zu regnen. Im Süden scheint die Sonne bei bis zu vierundzwanzig Grad. Morgen wird es überall kühler, und in den Bergen kann es sogar schneien.',
    questions: [
      [
        'Wie ist das Wetter heute im Süden?',
        ['sonnig', 'bewölkt', 'regnerisch'],
        'Im Süden scheint die Sonne.'
      ],
      ['Morgen steigen die Temperaturen.', WRONG, 'Es wird überall kühler.'],
      [
        'Wo könnte es morgen Schnee geben?',
        ['In den Bergen', 'An der Küste', 'Überall'],
        'In den Bergen kann es sogar schneien.'
      ]
    ]
  },
  {
    level: 'B1',
    voice: 'lady',
    title: 'A guided tour of the town hall',
    text: 'Herzlich willkommen im alten Rathaus! Unsere Führung dauert etwa eine Stunde. Wir beginnen im großen Saal, gehen dann auf den Turm und treffen uns am Ende wieder hier am Eingang. Fotografieren ist erlaubt, aber bitte ohne Blitz. Wer nicht so gut Treppen steigen kann, wartet am besten im Café auf uns. Dort bekommen Sie mit Ihrer Eintrittskarte einen Kaffee umsonst.',
    questions: [
      [
        'Wo beginnt die Führung?',
        ['Im großen Saal', 'Auf dem Turm', 'Im Café'],
        'Zuerst geht es in den großen Saal.'
      ],
      ['Man darf hier nicht fotografieren.', WRONG, 'Es ist erlaubt, aber ohne Blitz.'],
      [
        'Mit der Eintrittskarte bekommt man ...',
        ['einen kostenlosen Kaffee.', 'ein Foto vom Turm.', 'einen Rabatt im Museum.'],
        '„umsonst“ bedeutet kostenlos.'
      ]
    ]
  },
  {
    level: 'B1',
    voice: 'grandpa',
    title: 'An interview: volunteering',
    text: 'Als ich in Rente ging, wusste ich zuerst nicht, was ich mit der vielen Zeit anfangen sollte. Dann hat mich meine Enkelin gefragt, ob ich in ihrer Schule vorlesen möchte. Das mache ich jetzt seit drei Jahren, jeden Dienstag. Geld bekomme ich dafür nicht, aber die Kinder freuen sich so, das ist mehr wert. Nur früh aufstehen mag ich immer noch nicht.',
    questions: [
      [
        'Wer hatte die Idee?',
        ['Seine Enkelin', 'Eine Lehrerin', 'Er selbst'],
        'Seine Enkelin hat ihn gefragt.'
      ],
      ['Er liest einmal pro Woche vor.', RIGHT, 'Jeden Dienstag, also einmal pro Woche.'],
      ['Er wird für das Vorlesen bezahlt.', WRONG, 'Er bekommt dafür kein Geld.']
    ]
  },
  {
    level: 'B1',
    voice: 'boy',
    title: 'A call to the landlord',
    text: 'Guten Tag, Herr Weiß, hier spricht Leon Maurer aus dem zweiten Stock. Seit gestern Abend haben wir kein warmes Wasser mehr. Die Heizung funktioniert zum Glück noch. Könnten Sie bitte so schnell wie möglich jemanden schicken? Ich bin morgen erst ab fünfzehn Uhr zu Hause, aber meine Mitbewohnerin ist den ganzen Vormittag da.',
    questions: [
      [
        'Welches Problem hat Leon?',
        ['Es gibt kein warmes Wasser.', 'Die Heizung ist kaputt.', 'Er hat den Schlüssel verloren.'],
        'Seit gestern Abend gibt es kein warmes Wasser mehr.'
      ],
      [
        'Morgen um zehn Uhr ist niemand in der Wohnung.',
        WRONG,
        'Seine Mitbewohnerin ist den ganzen Vormittag da.'
      ]
    ]
  },
  {
    level: 'B1',
    voice: 'woman',
    title: 'On the radio: less rubbish',
    text: 'Ich habe versucht, einen Monat lang ohne Plastik zu leben. Am Anfang war das ziemlich anstrengend, vor allem beim Einkaufen. Inzwischen nehme ich immer eigene Dosen mit, und auf dem Markt kennt man mich schon. Teurer ist es übrigens nicht geworden, weil ich weniger kaufe, was ich nicht brauche. Nur auf meine Zahnbürste wollte ich nicht verzichten.',
    questions: [
      [
        'Was war für die Frau am Anfang schwierig?',
        ['Das Einkaufen', 'Das Kochen', 'Das Aufräumen'],
        'Es war „vor allem beim Einkaufen“ anstrengend.'
      ],
      [
        'Sie gibt jetzt mehr Geld aus als früher.',
        WRONG,
        'Es ist nicht teurer geworden, weil sie weniger kauft.'
      ],
      ['Sie bringt auf den Markt ihre eigenen Dosen mit.', RIGHT, 'Sie nimmt immer eigene Dosen mit.']
    ]
  }
];
