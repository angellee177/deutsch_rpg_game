/* ---------- More people to talk to ----------
   place: [name, hair, clothes, hat or 0, [dialogues]]
   A dialogue is one line: German | English | right reply | wrong | wrong | reason
   The places are the city ids from world_data.js, plus stadt (Die Stadt) and markt (Die Marktstadt).
   Always add new people at the end of a list, because saves count them by position. */
const MORE_PEOPLE = {
  hamburg: [
    [
      'Kapitän Fiete',
      '#e8e8ee',
      '#1f3a66',
      '#ffffff',
      [
        'Das Wetter ist heute schlecht, oder?|The weather is bad today, isn’t it?|Ja, es regnet und es ist windig.|Ja, er regnet und er ist windig.|Ja, es regnen und es ist windig.|Weather sentences use es: es regnet, es ist windig.',
        'Warst du schon einmal auf einem Schiff?|Have you ever been on a ship?|Ja, letztes Jahr bin ich nach Schweden gefahren.|Ja, letztes Jahr habe ich nach Schweden gefahren.|Ja, letztes Jahr bin ich nach Schweden fahren.|fahren with a destination takes sein in the Perfekt.'
      ]
    ],
    [
      'Touristin Marisol',
      '#3a2320',
      '#e8843a',
      '#e8c86a',
      [
        'Entschuldigung, wo ist die nächste U-Bahn-Station?|Excuse me, where is the nearest underground station?|Gehen Sie geradeaus und dann links.|Gehen Sie geradeaus und dann linke.|Sie gehen gestern geradeaus.|Directions use links and rechts, without an ending.',
        'Kannst du ein Foto von mir machen?|Can you take a photo of me?|Klar! Lächeln Sie bitte!|Klar! Sie lächelt bitte!|Klar! Ich bin ein Foto.|The polite request puts the verb first: Lächeln Sie!'
      ]
    ],
    [
      'Schüler Jannis',
      '#c89a4a',
      '#58b558',
      0,
      [
        'Ich habe heute keine Schule. Was machst du?|I have no school today. What are you doing?|Ich gehe an die Elbe spazieren.|Ich spazieren gehe an die Elbe.|Ich gehe an die Elbe zu spazieren.|spazieren gehen: gehe comes second, spazieren goes to the end.',
        'Spielst du gern Fußball?|Do you like playing football?|Ja, aber ich spiele lieber Handball.|Ja, aber ich spiele gern als Handball.|Ja, aber ich lieber spiele Handball.|gern becomes lieber when you compare.'
      ]
    ],
    [
      'Köchin Meike',
      '#8f5a34',
      '#f4f4f4',
      '#ffffff',
      [
        'Möchtest du meine Fischsuppe probieren?|Would you like to try my fish soup?|Ja, sie riecht wunderbar!|Ja, er riecht wunderbar!|Ja, sie riecht nach morgen!|die Suppe is replaced by sie.',
        'Isst du alles, oder bist du Vegetarier?|Do you eat everything, or are you a vegetarian?|Ich esse kein Fleisch, aber Fisch mag ich.|Ich esse nicht Fleisch, aber Fisch ich mag.|Ich esse keinen Fleisch, aber Fisch mag ich.|das Fleisch is neuter, so kein Fleisch.'
      ]
    ],
    [
      'Rentnerin Antje',
      '#dcdce4',
      '#8a5fd0',
      0,
      [
        'Früher war hier alles anders.|Everything used to be different here.|Wirklich? Wie war es denn früher?|Wirklich? Wie ist es denn früher?|Wirklich? Wie war es denn morgen?|früher is about the past, so ask with war.',
        'Hilfst du mir mit der Tasche?|Will you help me with my bag?|Natürlich helfe ich Ihnen.|Natürlich helfe ich Sie.|Natürlich hilfe ich Ihnen.|helfen takes the dative: Ihnen.'
      ]
    ]
  ],
  koeln: [
    [
      'Karnevalist Schäng',
      '#c8502a',
      '#e63a5c',
      '#3d8fd6',
      [
        'Kölle Alaaf! Feierst du mit uns Karneval?|Kölle Alaaf! Are you celebrating carnival with us?|Gern! Ich ziehe mir ein Kostüm an.|Gern! Ich anziehe mir ein Kostüm.|Gern! Ich ziehe mich ein Kostüm an.|sich etwas anziehen: the person is dative, mir, and an goes to the end.',
        'Als was verkleidest du dich?|What are you dressing up as?|Ich verkleide mich als Pirat.|Ich verkleide mir als Pirat.|Ich verkleide mich wie Pirat.|sich verkleiden als: mich and als.'
      ]
    ],
    [
      'Domführerin Agnes',
      '#5e371d',
      '#6b3fa0',
      0,
      [
        'Der Turm hat 533 Stufen. Kommst du mit nach oben?|The tower has 533 steps. Are you coming up?|Ja, obwohl ich ein bisschen Höhenangst habe.|Ja, obwohl ich habe ein bisschen Höhenangst.|Ja, trotzdem ich ein bisschen Höhenangst habe.|obwohl sends the verb to the end.',
        'Wissen Sie, wie lange man am Dom gebaut hat?|Do you know how long it took to build the cathedral?|Ich glaube, mehr als 600 Jahre.|Ich glaube, mehr wie 600 Jahre.|Ich glaube, mehr denn je Jahre.|After a comparative use als.'
      ]
    ],
    [
      'Kellnerin Lotta',
      '#f0c26a',
      '#2c1338',
      0,
      [
        'Noch ein Kölsch?|Another Kölsch?|Nein danke, ich muss noch fahren.|Nein danke, ich muss noch gefahren.|Nein danke, ich habe noch zu gefahren.|After müssen comes the infinitive: fahren.',
        'Wo möchtet ihr sitzen?|Where would you like to sit?|Am liebsten draußen in der Sonne.|Am liebsten draußen in die Sonne.|Am lieber draußen in der Sonne.|Asking where: in plus dative, in der Sonne.'
      ]
    ],
    [
      'Student Mehdi',
      '#2b2330',
      '#2d8c83',
      0,
      [
        'Ich lerne gerade für die Prüfung. Hast du einen Tipp?|I am studying for the exam. Do you have any tips?|Mach regelmäßig Pausen!|Machst regelmäßig Pausen!|Du machen regelmäßig Pausen!|The du command drops -st: Mach!',
        'Wie lange lernst du schon Deutsch?|How long have you been learning German?|Seit zwei Jahren.|Vor zwei Jahren.|Seit zwei Jahre.|seit takes the dative: seit zwei Jahren.'
      ]
    ],
    [
      'Bootsführer Willi',
      '#b9b3c2',
      '#27508f',
      '#27508f',
      [
        'Das Boot fährt um drei. Seid ihr pünktlich?|The boat leaves at three. Will you be on time?|Ja, wir beeilen uns!|Ja, wir beeilen!|Ja, wir beeilen euch!|sich beeilen needs a reflexive pronoun: wir beeilen uns.',
        'Der Rhein hat gerade viel Wasser.|The Rhine has a lot of water right now.|Ja, weil es so viel geregnet hat.|Ja, weil es hat so viel geregnet.|Ja, weil es so viele geregnet hat.|weil sends the verb to the very end: geregnet hat.'
      ]
    ]
  ],
  berlin: [
    [
      'Künstlerin Wanda',
      '#3fa7d6',
      '#443c50',
      0,
      [
        'Ich habe dieses Bild an die Mauer gemalt. Gefällt es dir?|I painted this picture on the wall. Do you like it?|Ja, die Farben gefallen mir sehr.|Ja, die Farben gefällt mir sehr.|Ja, ich gefalle die Farben sehr.|die Farben is the plural subject: gefallen.',
        'Was für Kunst magst du?|What kind of art do you like?|Ich interessiere mich für moderne Kunst.|Ich interessiere mich an moderne Kunst.|Ich interessiere für moderne Kunst.|sich interessieren für.'
      ]
    ],
    [
      'Programmierer Tarek',
      '#241a1a',
      '#58c26a',
      0,
      [
        'Unser Start-up sucht neue Leute. Wäre das etwas für dich?|Our start-up is looking for new people. Would that be something for you?|Vielleicht. Könntest du mir mehr darüber erzählen?|Vielleicht. Könntest du mich mehr darüber erzählen?|Vielleicht. Konntest du mir mehr darüber erzählen?|Könntest is the polite form, and erzählen takes a dative person: mir.',
        'Arbeitest du lieber zu Hause oder im Büro?|Do you prefer working at home or in the office?|Zu Hause, weil ich mich dort besser konzentrieren kann.|Nach Hause, weil ich mich dort besser konzentrieren kann.|Zu Hause, weil ich kann mich dort besser konzentrieren.|Where you are: zu Hause. nach Hause is movement.'
      ]
    ],
    [
      'Imbissbesitzer Orhan',
      '#2b2330',
      '#e63a3a',
      '#ffffff',
      [
        'Die Currywurst mit oder ohne Darm?|Currywurst with or without skin?|Ohne, bitte, und mit extra viel Soße.|Ohne, bitte, und mit extra viele Soße.|Ohne, bitte, und für extra viel Soße.|die Soße cannot be counted, so viel.',
        'Zum Mitnehmen oder zum Hieressen?|To take away or to eat here?|Zum Mitnehmen, bitte.|Zu mitnehmen, bitte.|Zum mitgenommen, bitte.|A verb becomes a noun after zum: zum Mitnehmen.'
      ]
    ],
    [
      'Zeitzeugin Brigitte',
      '#dcdce4',
      '#a03f6c',
      0,
      [
        'Ich war dabei, als die Mauer fiel.|I was there when the Wall came down.|Wie haben Sie sich in diesem Moment gefühlt?|Wie haben Sie in diesem Moment gefühlt sich?|Wie sind Sie sich in diesem Moment gefühlt?|sich fühlen takes haben, and sich comes right after Sie.',
        'Wir durften damals nicht einfach reisen.|Back then we were not allowed to simply travel.|Das kann ich mir kaum vorstellen.|Das kann ich mich kaum vorstellen.|Das kann ich kaum vorstellen mir.|sich etwas vorstellen: the reflexive is dative, mir.'
      ]
    ],
    [
      'Musiker Leon',
      '#c89a4a',
      '#3a3550',
      '#443c50',
      [
        'Ich spiele jeden Abend in der U-Bahn.|I play in the underground every evening.|Verdienst du damit genug Geld?|Verdienst du damit genug Gelder?|Verdienst du mit das genug Geld?|mit plus das becomes damit.',
        'Soll ich dir ein Lied vorspielen?|Shall I play you a song?|Ja, gern! Was für Musik spielst du?|Ja, gern! Was Musik für spielst du?|Ja, gern! Welche für Musik spielst du?|was für asks for the kind of thing and stays together here.'
      ]
    ]
  ],
  muenchen: [
    [
      'Gärtner Alois',
      '#8f5a34',
      '#4f8a3a',
      '#c9a45c',
      [
        'Im Englischen Garten blüht schon alles.|Everything is already in bloom in the English Garden.|Schön! Dann mache ich dort heute ein Picknick.|Schön! Dann ich mache dort heute ein Picknick.|Schön! Dann mache ich dorthin heute ein Picknick.|dann takes the first place, so the verb follows directly.',
        'Bitte nicht auf die Blumen treten!|Please do not step on the flowers!|Entschuldigung, das habe ich nicht gesehen.|Entschuldigung, das habe ich nicht sehen.|Entschuldigung, das bin ich nicht gesehen.|sehen takes haben: gesehen.'
      ]
    ],
    [
      'Surferin Kira',
      '#ffd84a',
      '#3d8fd6',
      0,
      [
        'Hast du schon einmal auf dem Eisbach gesurft?|Have you ever surfed on the Eisbach?|Nein, das wäre mir zu gefährlich.|Nein, das wäre mich zu gefährlich.|Nein, das wäre mir gefährlich zu.|too dangerous for me: mir zu gefährlich.',
        'Das Wasser hat nur zwölf Grad!|The water is only twelve degrees!|Ist dir nicht kalt?|Bist du nicht kalt?|Hast du nicht kalt?|Feeling cold is dative: mir ist kalt, ist dir kalt?'
      ]
    ],
    [
      'Trachtenverkäufer Sepp',
      '#5e371d',
      '#7a4422',
      '#2f8f48',
      [
        'Suchst du ein Dirndl oder eine Lederhose?|Are you looking for a dirndl or leather trousers?|Ich würde gern eine Lederhose anprobieren.|Ich würde gern eine Lederhose anprobiere.|Ich würde gern einen Lederhose anprobieren.|würde goes with the infinitive, and die Hose stays eine.',
        'Welche Größe trägst du?|What size do you wear?|Größe M, aber die Ärmel sind mir oft zu lang.|Größe M, aber die Ärmel sind mich oft zu lang.|Große M, aber die Ärmel sind mir oft zu lang.|die Größe is the noun, and too long for me is mir zu lang.'
      ]
    ],
    [
      'Ärztin Dr. Wimmer',
      '#3a2320',
      '#f4f4f4',
      0,
      [
        'Sie sehen müde aus. Schlafen Sie genug?|You look tired. Are you getting enough sleep?|Leider nicht. Ich wache nachts oft auf.|Leider nicht. Ich aufwache nachts oft.|Leider nicht. Ich wache oft nächste auf.|aufwachen splits: ich wache ... auf.',
        'Sie sollten mehr Sport treiben.|You should do more sport.|Sie haben recht. Ich melde mich im Verein an.|Sie sind recht. Ich melde mich im Verein an.|Sie haben recht. Ich melde im Verein an.|You are right: Sie haben recht. And sich anmelden is reflexive.'
      ]
    ],
    [
      'Austauschschülerin Noor',
      '#241a1a',
      '#e0609a',
      '#8fd0ff',
      [
        'Ich verstehe den bayerischen Dialekt nicht.|I do not understand the Bavarian dialect.|Mach dir keine Sorgen, das wird schon.|Mach dich keine Sorgen, das wird schon.|Mach dir nicht Sorgen, das wird schon.|sich Sorgen machen: dir and keine.',
        'Was heißt eigentlich „Servus“?|What does Servus actually mean?|Man sagt es zur Begrüßung und zum Abschied.|Man sagt es zum Begrüßung und zur Abschied.|Man sagen es zur Begrüßung und zum Abschied.|die Begrüßung: zur. der Abschied: zum.'
      ]
    ]
  ],
  wien: [
    [
      'Fiakerfahrer Poldi',
      '#5e371d',
      '#2c1338',
      '#241030',
      [
        'Eine Rundfahrt mit der Kutsche gefällig?|Would you care for a tour by carriage?|Gern, sofern es nicht zu teuer ist.|Gern, sofern es ist nicht zu teuer.|Gern, sofern es nicht zu teuer wäre gewesen ist.|sofern means provided that, and the verb goes to the end.',
        'Meine Pferde kennen jede Gasse.|My horses know every lane.|Wie lange machen Sie diese Arbeit schon?|Wie lange haben Sie diese Arbeit schon machen?|Wie lange machen Sie dieser Arbeit schon?|German uses the present tense for something still going on.'
      ]
    ],
    [
      'Opernsängerin Valerie',
      '#a5502a',
      '#8b2435',
      0,
      [
        'Heute Abend singe ich die Hauptrolle.|I am singing the lead role tonight.|Ich drücke Ihnen die Daumen!|Ich drücke Sie die Daumen!|Ich drücke Ihnen den Daumen auf!|die Daumen drücken: fingers crossed, with a dative person.',
        'Kurz vor dem Auftritt bin ich immer nervös.|I am always nervous just before going on stage.|Das merkt man Ihnen überhaupt nicht an.|Das merkt man Sie überhaupt nicht an.|Das anmerkt man Ihnen überhaupt nicht.|jemandem etwas anmerken: dative person, and an at the end.'
      ]
    ],
    [
      'Psychologin Dr. Freund',
      '#7a6a5a',
      '#5d6f80',
      0,
      [
        'Woran denken Sie gerade?|What are you thinking about right now?|An das Gespräch, das ich morgen führen muss.|Über das Gespräch, das ich morgen führen muss.|An das Gespräch, das ich muss morgen führen.|denken an, and in the relative clause the verb goes last.',
        'Träumen Sie manchmal auf Deutsch?|Do you sometimes dream in German?|Ja, je mehr ich spreche, desto öfter passiert es.|Ja, je mehr ich spreche, desto öfter es passiert.|Ja, je mehr spreche ich, desto öfter passiert es.|je: verb last. desto: comparative, then the verb.'
      ]
    ],
    [
      'Zuckerbäcker Ferdl',
      '#e8e8ee',
      '#f0c0c8',
      '#ffffff',
      [
        'Das Rezept ist seit 1850 in Familienbesitz.|The recipe has been in the family since 1850.|Dürfte ich erfahren, was das Geheimnis ist?|Dürfte ich erfahren, was ist das Geheimnis?|Dürfte ich erfahre, was das Geheimnis ist?|In an indirect question the verb goes to the end.',
        'Die Torte muss noch einen Tag ruhen.|The cake still has to rest for a day.|Schade, sonst hätte ich gleich ein Stück genommen.|Schade, sonst habe ich gleich ein Stück genommen würde.|Schade, sonst wäre ich gleich ein Stück genommen.|An unreal past: hätte plus participle.'
      ]
    ],
    [
      'Straßenbahnfahrerin Mira',
      '#2b2330',
      '#c23b4e',
      '#c23b4e',
      [
        'Wegen einer Demonstration fahren wir eine Umleitung.|Because of a demonstration we are taking a detour.|Wissen Sie, wie lange das dauern wird?|Wissen Sie, wie lange wird das dauern?|Wissen Sie, wie lange dauern das wird?|In an indirect question the conjugated verb is last.',
        'Haben Sie einen gültigen Fahrschein?|Do you have a valid ticket?|Selbstverständlich, ich habe ihn eben entwertet.|Selbstverständlich, ich habe es eben entwertet.|Selbstverständlich, ich bin ihn eben entwertet.|der Fahrschein as an object becomes ihn.'
      ]
    ]
  ],
  zuerich: [
    [
      'Uhrmacherin Verena',
      '#8f5a34',
      '#5b6b8c',
      0,
      [
        'Diese Uhr geht seit hundert Jahren genau.|This watch has kept perfect time for a hundred years.|Beeindruckend! Wird sie noch von Hand repariert?|Beeindruckend! Wird sie noch von Hand reparieren?|Beeindruckend! Werdet sie noch von Hand repariert?|The passive is wird plus participle: repariert.',
        'Pünktlichkeit ist uns sehr wichtig.|Punctuality is very important to us.|Darauf legt man auch bei meiner Arbeit großen Wert.|Daran legt man auch bei meiner Arbeit großen Wert.|Darauf legt man auch bei meiner Arbeit großer Wert.|Wert legen auf: darauf, and großen Wert is accusative.'
      ]
    ],
    [
      'Bergsteigerin Annina',
      '#ffd84a',
      '#e8503a',
      '#3d8fd6',
      [
        'Morgen besteigen wir einen Viertausender.|Tomorrow we are climbing a four-thousand-metre peak.|Ist das bei diesem Wetter nicht zu riskant?|Ist das bei dieses Wetter nicht zu riskant?|Ist das für diesem Wetter nicht zu riskant?|bei takes the dative: bei diesem Wetter.',
        'Oben auf dem Gipfel vergisst man alle Probleme.|At the summit you forget all your problems.|Das glaube ich dir sofort.|Das glaube ich dich sofort.|Das glaube ich sofort zu dir.|glauben takes a dative person: dir.'
      ]
    ],
    [
      'Chocolatier Urs',
      '#5e371d',
      '#7a4a2a',
      '#ffffff',
      [
        'Probier mal! Das ist unsere neue Sorte mit Chili.|Try this! It is our new flavour with chilli.|Zuerst schmeckt sie süß, danach ziemlich scharf.|Zuerst schmeckt er süß, danach ziemlich scharf.|Zuerst sie schmeckt süß, danach ziemlich scharf.|die Sorte becomes sie, and the verb follows zuerst.',
        'Soll ich es Ihnen als Geschenk einpacken?|Shall I gift-wrap it for you?|Das wäre sehr freundlich von Ihnen.|Das wäre sehr freundlich von Sie.|Das würde sehr freundlich von Ihnen.|von takes the dative: von Ihnen.'
      ]
    ],
    [
      'Dolmetscherin Chiara',
      '#241a1a',
      '#2d9c93',
      0,
      [
        'In der Schweiz spricht man vier Landessprachen.|Four national languages are spoken in Switzerland.|Welche davon beherrschen Sie fließend?|Welche davon beherrschen Sie fließende?|Welchen davon beherrschen Sie fließend?|die Sprachen, so welche. The adverb fließend has no ending.',
        'Beim Dolmetschen darf man nichts vergessen.|When interpreting you must not forget anything.|Dafür braucht man bestimmt ein ausgezeichnetes Gedächtnis.|Dafür braucht man bestimmt einen ausgezeichneten Gedächtnis.|Damit braucht man bestimmt ein ausgezeichnetes Gedächtnis.|das Gedächtnis: ein ausgezeichnetes. brauchen für: dafür.'
      ]
    ],
    [
      'Seeretter Nino',
      '#c89a4a',
      '#e63a3a',
      0,
      [
        'Heute ist das Baden verboten, weil Sturm kommt.|Swimming is forbidden today because a storm is coming.|Gut, dass Sie uns gewarnt haben.|Gut, dass Sie haben uns gewarnt.|Gut, dass Sie uns gewarnt sind.|dass sends haben to the end.',
        'Kannst du gut schwimmen?|Can you swim well?|Ja, trotzdem bleibe ich lieber nah am Ufer.|Ja, trotzdem ich bleibe lieber nah am Ufer.|Ja, obwohl bleibe ich lieber nah am Ufer.|trotzdem fills the first place, so the verb comes next.'
      ]
    ]
  ],
  stadt: [
    [
      'Busfahrer Goran',
      '#2b2330',
      '#27508f',
      '#27508f',
      [
        'Wohin möchtest du?|Where would you like to go?|Zum Bahnhof, bitte.|Im Bahnhof, bitte.|Zu Bahnhof, bitte.|Going to a place: zu plus dem Bahnhof is zum Bahnhof.',
        'Der Bus hat zehn Minuten Verspätung.|The bus is ten minutes late.|Kein Problem, ich habe Zeit.|Kein Problem, ich bin Zeit.|Keine Problem, ich habe Zeit.|das Problem: kein Problem. And you have time.'
      ]
    ],
    [
      'Postbotin Heike',
      '#e2b04a',
      '#ffd03b',
      '#27508f',
      [
        'Ich habe ein Paket für dich.|I have a parcel for you.|Danke! Wo muss ich unterschreiben?|Danke! Wo muss ich unterschreibe?|Danke! Wo ich muss unterschreiben?|Question word, modal verb, subject, infinitive at the end.',
        'Ist dein Nachbar zu Hause?|Is your neighbour at home?|Nein, er ist gerade einkaufen gegangen.|Nein, er hat gerade einkaufen gegangen.|Nein, sie ist gerade einkaufen gegangen.|gehen takes sein, and der Nachbar is er.'
      ]
    ],
    [
      'Polizist Carsten',
      '#8f5a34',
      '#1f3a66',
      '#1f3a66',
      [
        'Haben Sie Ihren Schlüssel verloren?|Have you lost your key?|Ja, ich finde ihn nicht mehr.|Ja, ich finde es nicht mehr.|Ja, ich finde er nicht mehr.|der Schlüssel as an object: ihn.',
        'Bei Rot müssen Sie stehen bleiben!|You have to stop at a red light!|Entschuldigung, ich habe nicht aufgepasst.|Entschuldigung, ich habe nicht geaufpasst.|Entschuldigung, ich bin nicht aufgepasst.|Separable verbs put ge in the middle: aufgepasst.'
      ]
    ],
    [
      'Musiklehrerin Aylin',
      '#3a2320',
      '#8a5fd0',
      0,
      [
        'Spielst du ein Instrument?|Do you play an instrument?|Ja, ich spiele seit drei Jahren Klavier.|Ja, ich spiele vor drei Jahren Klavier.|Ja, ich spiele seit drei Jahre Klavier.|seit plus dative plural: Jahren.',
        'Am Samstag geben meine Schüler ein Konzert.|My pupils are giving a concert on Saturday.|Toll! Um wie viel Uhr fängt es an?|Toll! Um wie viel Uhr anfängt es?|Toll! Um wie viel Uhr fangt es an?|anfangen: es fängt ... an, with an umlaut.'
      ]
    ],
    [
      'Kind Mats',
      '#ffd84a',
      '#e8843a',
      '#e63a5c',
      [
        'Mein Ball ist weg!|My ball is gone!|Schau mal, er liegt unter dem Auto.|Schau mal, er liegt unter das Auto.|Schau mal, er liegen unter dem Auto.|Where something is: unter plus dative, unter dem Auto.',
        'Wie alt bist du?|How old are you?|Das verrate ich dir nicht!|Das verrate ich dich nicht!|Das verrate ich nicht zu dir!|jemandem etwas verraten: dative, dir.'
      ]
    ],
    [
      'Bankangestellter Ruben',
      '#241a1a',
      '#5b6b8c',
      0,
      [
        'Möchten Sie ein Konto eröffnen?|Would you like to open an account?|Ja, welche Unterlagen brauchen Sie?|Ja, welcher Unterlagen brauchen Sie?|Ja, welche Unterlagen brauchst Sie?|die Unterlagen is plural: welche.',
        'Der Geldautomat ist leider kaputt.|Unfortunately the cash machine is broken.|Wann wird er wieder funktionieren?|Wann wird er wieder funktioniert?|Wann er wird wieder funktionieren?|The future is wird plus the infinitive at the end.'
      ]
    ],
    [
      'Friseurin Xenia',
      '#e0609a',
      '#2d9c93',
      0,
      [
        'Deine Haare sind aber lang geworden!|Your hair has got long!|Stimmt, ich muss sie bald schneiden lassen.|Stimmt, ich muss es bald schneiden lassen.|Stimmt, ich muss sie bald lassen schneiden.|die Haare is plural: sie. To have something done: schneiden lassen.',
        'Hast du morgen um zehn Zeit?|Are you free tomorrow at ten?|Um zehn kann ich leider nicht, aber um elf.|Um zehn ich kann leider nicht, aber um elf.|An zehn kann ich leider nicht, aber an elf.|Clock times use um, and the verb comes second.'
      ]
    ],
    [
      'Opa Heinz',
      '#dcdce4',
      '#8a6420',
      '#5e371d',
      [
        'Setz dich zu mir auf die Bank!|Sit down with me on the bench!|Gern, Sie erzählen immer so spannende Geschichten.|Gern, Sie erzählen immer so spannenden Geschichten.|Gern, Sie erzählt immer so spannende Geschichten.|Plural without an article: spannende Geschichten.',
        'Als ich jung war, gab es hier keine Autos.|When I was young there were no cars here.|Wie sind die Leute damals zur Arbeit gekommen?|Wie haben die Leute damals zur Arbeit gekommen?|Wie sind die Leute damals zum Arbeit gekommen?|kommen takes sein, and die Arbeit gives zur.'
      ]
    ]
  ],
  markt: [
    [
      'Blumenhändlerin Rosalie',
      '#c8502a',
      '#4f8a3a',
      '#e8c86a',
      [
        'Für wen sind die Blumen?|Who are the flowers for?|Für meine Mutter. Sie hat Geburtstag.|Für meiner Mutter. Sie hat Geburtstag.|Für meine Mutter. Sie ist Geburtstag.|für takes the accusative: meine Mutter.',
        'Rote oder gelbe Tulpen?|Red or yellow tulips?|Ich nehme die gelben.|Ich nehme die gelbe Tulpen.|Ich nehme der gelben.|Plural after die: -en, die gelben.'
      ]
    ],
    [
      'Käsehändler Bastian',
      '#8f5a34',
      '#f0b92e',
      '#ffffff',
      [
        'Wie viel Käse darf es sein?|How much cheese would you like?|Zweihundert Gramm, bitte.|Zweihundert Grammen, bitte.|Zweihundert Käsen, bitte.|Units of measurement have no plural ending: zweihundert Gramm.',
        'Dieser hier schmeckt sehr kräftig.|This one has a strong taste.|Haben Sie auch einen milderen?|Haben Sie auch ein milderer?|Haben Sie auch einen milder?|der Käse as an object: einen milderen.'
      ]
    ],
    [
      'Gaukler Fips',
      '#3fae62',
      '#e63a5c',
      '#8a5fd0',
      [
        'Ich kann mit fünf Bällen jonglieren!|I can juggle five balls!|Unglaublich! Wie hast du das gelernt?|Unglaublich! Wie hast du das lernen?|Unglaublich! Wie bist du das gelernt?|Perfekt: hast ... gelernt.',
        'Willst du es auch einmal versuchen?|Do you want to have a go too?|Lieber nicht, ich lasse immer alles fallen.|Lieber nicht, ich lasse immer alles gefallen.|Lieber nicht, ich lässt immer alles fallen.|fallen lassen: to drop. gefallen means to please.'
      ]
    ],
    [
      'Zwillingsschwester Pia',
      '#ffb52e',
      '#3fa7d6',
      0,
      [
        'Hast du meine Schwester gesehen?|Have you seen my sister?|Sieht sie genauso aus wie du?|Sieht sie genauso aus als du?|Sie sieht genauso wie du aus?|When two things are equal use wie.',
        'Wir streiten uns nie. Na ja, fast nie.|We never argue. Well, almost never.|Worüber streitet ihr euch dann?|Woran streitet ihr euch dann?|Worüber streitet ihr sich dann?|sich streiten über: worüber, and ihr goes with euch.'
      ]
    ],
    [
      'Schmuckhändlerin Samira',
      '#241a1a',
      '#6b3fa0',
      0,
      [
        'Dieser Ring ist aus echtem Silber.|This ring is made of real silver.|Er ist schöner als der andere.|Er ist schöner wie der andere.|Er ist mehr schön als der andere.|Comparative: schöner als.',
        'Suchst du ein Geschenk?|Are you looking for a present?|Ja, ich möchte meiner Freundin eine Kette schenken.|Ja, ich möchte meine Freundin eine Kette schenken.|Ja, ich möchte meiner Freundin einer Kette schenken.|The person is dative, the thing accusative.'
      ]
    ],
    [
      'Straßenkehrer Olaf',
      '#b9b3c2',
      '#e8843a',
      '#e8843a',
      [
        'Bitte werfen Sie den Müll in den Eimer.|Please throw your rubbish in the bin.|Natürlich. Wo steht der nächste Eimer?|Natürlich. Wo stellt der nächste Eimer?|Natürlich. Wohin steht der nächste Eimer?|Where something is: wo and stehen.',
        'Nach dem Markttag habe ich immer viel zu tun.|After market day I always have a lot to do.|Das glaube ich. Vielen Dank für Ihre Arbeit!|Das glaube ich. Vielen Dank für Ihrer Arbeit!|Das glaube ich. Viel Danke für Ihre Arbeit!|danken für takes the accusative: für Ihre Arbeit.'
      ]
    ]
  ]
};
/* One line of text becomes [German, English, [right, wrong, wrong], reason] */
const readDialogue = line => {
  const [de, en, right, wrong1, wrong2, why] = line.split('|');
  return [de, en, [right, wrong1, wrong2], why];
};
for (const place in MORE_PEOPLE) for (const p of MORE_PEOPLE[place]) p[4] = p[4].map(readDialogue);
for (const c of window.WORLD?.cities || [])
  for (const p of MORE_PEOPLE[c.id] || []) if (!c.people.some(q => q[0] == p[0])) c.people.push(p);
