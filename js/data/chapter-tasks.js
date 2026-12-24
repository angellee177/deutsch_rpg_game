/* ---------- Tasks by course chapter ----------
   All sentences are written for this game. They train the same points as the chapters of the course books.
   rule:  title | explanation | example | example
   q:     sentence with ___ | right | wrong | wrong | English | reason
   build: sentence | English | tip       (only sentences with one natural word order)
   talk:  person | German | English | right reply | wrong | wrong | reason */
const CHAPTER_TASKS = {
  A1: {
    rule: 'Reasons with weil, reflexive verbs, my friend in the dative|weil sends the verb to the end. Reflexive verbs need mich, dich, sich, uns, euch. After mit, bei, von and zu, mein becomes meinem (der, das), meiner (die) or meinen + n (plural).|Ich koche heute, weil meine Schwester kommt.|Ich treffe mich mit meinem Bruder.',
    q: `Ich esse nichts, weil ich keinen Hunger ___.|habe|hat|haben|I am not eating because I am not hungry.|weil sends the verb to the end; ich needs habe.
Wir kochen heute mit ___ Nachbarin.|unserer|unsere|unserem|We are cooking with our neighbour today.|mit + dative: die Nachbarin becomes unserer Nachbarin.
Freust du ___ auf das Abendessen?|dich|dir|sich|Are you looking forward to dinner?|sich freuen takes the accusative: du freust dich.
Magst du keinen Fisch? – ___, sehr gern sogar!|Doch|Ja|Nein|Don’t you like fish? – Yes I do, very much!|doch contradicts a negative question.
Er zieht ___ vor der Party noch um.|sich|ihn|ihm|He is still getting changed before the party.|sich umziehen: er needs sich.
Das Kochbuch gehört ___ Vater.|meinem|meinen|mein|The cookbook belongs to my father.|gehören takes the dative: meinem Vater.`,
    build: `Ich bin müde, weil ich schlecht geschlafen habe.|I am tired because I slept badly.|After weil the verb goes to the very end: geschlafen habe.
Wir treffen uns um acht im Restaurant.|We are meeting at eight in the restaurant.|Time comes before place.`,
    talk: `Köchin Meike|Warum isst du so wenig? Schmeckt es dir nicht?|Why are you eating so little? Don’t you like it?|Doch, aber ich habe schon zu Mittag gegessen.|Ja, aber ich habe schon zu Mittag gegessen.|Doch, aber ich bin schon zu Mittag gegessen.|doch answers a negative question; essen takes haben.
Kellnerin Lotta|Mit wem möchten Sie heute Abend essen?|Who would you like to have dinner with tonight?|Mit meiner Schwester und ihrem Mann.|Mit meine Schwester und ihren Mann.|Mit meiner Schwester und ihr Mann.|mit takes the dative: meiner Schwester, ihrem Mann.`
  },
  A2: {
    rule: 'School days: konnte, musste, durfte; where and where to|Modal verbs lose their umlaut in the past: ich konnte, musste, durfte, wollte, sollte. Wohin? takes the accusative, Wo? takes the dative.|Als Kind musste ich früh aufstehen.|Ich lege das Heft auf den Tisch.',
    q: `Früher ___ wir in der Schule keine Handys benutzen.|durften|dürften|dürfen|We were not allowed to use phones at school in the past.|The past of dürfen has no umlaut: durften.
Als Kind ___ ich Tierärztin werden.|wollte|will|wollten|As a child I wanted to become a vet.|ich and er/sie have the same form: wollte.
Leg das Heft bitte in ___ Tasche.|die|der|den|Please put the exercise book in the bag.|Wohin? Accusative: die Tasche.
Der Stundenplan hängt an ___ Tür.|der|die|dem|The timetable is hanging on the door.|Wo? Dative: der Tür.
Nach dem Abitur ___ sie ein Praktikum machen.|musste|müsste|musstest|After her exams she had to do an internship.|The past of müssen: sie musste.
Stell die Stühle bitte neben ___ Fenster.|das|dem|den|Please put the chairs next to the window.|Wohin? Accusative: das Fenster.`,
    build: `Früher durften wir im Unterricht nicht essen.|In the past we were not allowed to eat in class.|Modal verb in second place, infinitive at the end.
Der Lehrer hängt das Bild an die Wand.|The teacher hangs the picture on the wall.|Wohin? an + accusative.`,
    talk: `Schüler Jannis|Was war dein Lieblingsfach in der Schule?|What was your favourite subject at school?|Kunst, weil ich gern gemalt habe.|Kunst, weil ich habe gern gemalt.|Kunst, denn ich gern gemalt habe.|weil sends habe to the end; denn does not.
Studentin Lale|Musstest du für die letzte Prüfung viel lernen?|Did you have to study a lot for the last exam?|Ja, ich musste jeden Abend lernen.|Ja, ich müsste jeden Abend gelernt.|Ja, ich musste jeden Abend gelernt.|musste is the past form; the second verb stays in the infinitive.`
  },
  A3: {
    rule: 'Comparing: größer als, so groß wie, am größten|Add -er for more: schneller. Use als after it. Use so … wie for the same. The highest form is am schnellsten or der schnellste. Special: gut, besser, am besten; viel, mehr, am meisten; gern, lieber, am liebsten.|Mein neues Handy ist schneller als das alte.|Der Film war so spannend wie das Buch.',
    q: `Der neue Bildschirm ist heller ___ der alte.|als|wie|so|The new screen is brighter than the old one.|After the -er form comes als.
Das Tablet ist genauso teuer ___ der Laptop.|wie|als|dass|The tablet is just as expensive as the laptop.|genauso … wie means the same amount.
Ich lese gern, aber ich sehe ___ Filme.|lieber|gerner|am liebsten|I like reading, but I prefer watching films.|gern, lieber, am liebsten.
Von allen Filmen gefällt mir die Komödie am ___.|besten|besser|guten|Of all the films I like the comedy best.|gut, besser, am besten.
Ich glaube, ___ der Drucker kaputt ist.|dass|das|weil|I think that the printer is broken.|dass joins the sentences and sends the verb to the end.
Mein Bruder verbringt ___ Zeit online als ich.|mehr|vieler|meisten|My brother spends more time online than I do.|viel, mehr, am meisten.`,
    build: `Ich finde, dass der Film zu lang war.|I think that the film was too long.|After dass the verb goes to the end.
Mein alter Computer war langsamer als dein Handy.|My old computer was slower than your phone.|Use als after a comparative.`,
    talk: `Programmierer Tarek|Liest du lieber Bücher aus Papier oder E-Books?|Do you prefer paper books or e-books?|Papier, weil das für meine Augen besser ist.|Papier, weil das für meine Augen ist besser.|Papier, weil das für meine Augen guter ist.|The verb goes to the end after weil, and gut becomes besser.
Musiker Leon|Ist das neue Modell wirklich besser?|Is the new model really better?|Ja, aber es ist auch teurer als das alte.|Ja, aber es ist auch teurer wie das alte.|Ja, aber es ist auch mehr teuer als das alte.|German adds -er and then uses als.`
  },
  A4: {
    rule: 'wenn, and endings after der, die, das|wenn means when (again and again) or if, and sends the verb to the end. After der, die, das the adjective ends in -e in the basic form, and in -en in the dative, in the plural and after den.|Wenn ich Geburtstag habe, backe ich einen Kuchen.|Die junge Frau trägt den alten Ring.',
    q: `___ ich nervös bin, höre ich ruhige Musik.|Wenn|Wann|Als|When I am nervous, I listen to calm music.|wenn for something that happens again and again. wann is only for questions.
Der ___ Blumenstrauß ist für meine Oma.|bunte|bunter|bunten|The colourful bunch of flowers is for my grandma.|der + basic form: -e.
Wir haben die ___ Gäste schon begrüßt.|ersten|erste|erster|We have already greeted the first guests.|Plural after die: -en.
Ich gratuliere ___ herzlich zum Geburtstag!|dir|dich|du|Happy birthday to you!|gratulieren takes the dative.
Sie trägt den ___ Ring von ihrer Mutter.|alten|alte|altes|She wears her mother’s old ring.|den (accusative, masculine): -en.
Er freut sich immer, wenn Besuch ___.|kommt|kommen|gekommen|He is always happy when visitors come.|Besuch is singular; the verb stands at the end.`,
    build: `Wenn es morgen regnet, feiern wir zu Hause.|If it rains tomorrow, we will celebrate at home.|The wenn part counts as position 1, so the verb feiern follows at once.
Die kleine Schwester singt das neue Lied.|The little sister is singing the new song.|After die and das in the basic form the ending is -e.`,
    talk: `Musikerin Swantje|Was machst du, wenn du traurig bist?|What do you do when you are sad?|Wenn ich traurig bin, rufe ich eine Freundin an.|Wenn ich bin traurig, rufe ich eine Freundin an.|Wenn ich traurig bin, ich rufe eine Freundin an.|Verb at the end of the wenn part, then the next verb at once.
Karnevalist Schäng|Wir haben gestern unser Jubiläum gefeiert!|We celebrated our anniversary yesterday!|Herzlichen Glückwunsch! Das freut mich sehr.|Herzliche Glückwunsch! Das freut mir sehr.|Herzlich Glückwunsch! Ich freue mir sehr.|den Glückwunsch: Herzlichen Glückwunsch. mich freuen is accusative.`
  },
  A5: {
    rule: 'Endings after ein, ohne and mit, the verb werden|After ein the adjective shows the gender: ein neuer Job (der), ein neues Büro (das), eine neue Stelle (die). ohne takes the accusative, mit the dative. werden + job: Ich werde Tischler.|Er hat ein kleines Büro.|Ohne einen Plan geht es nicht.',
    q: `Sie sucht einen ___ Beruf.|kreativen|kreativer|kreatives|She is looking for a creative job.|einen (accusative, masculine): -en.
Das ist ein ___ Angebot!|gutes|guter|gute|That is a good offer!|das Angebot: ein gutes Angebot.
Ohne ___ Ausweis kommen Sie nicht hinein.|Ihren|Ihrem|Ihr|You cannot get in without your ID.|ohne takes the accusative: den Ausweis, Ihren Ausweis.
Meine Tochter möchte später Anwältin ___.|werden|bekommen|wird|My daughter wants to become a lawyer later.|werden means to become; bekommen means to get.
Ich reise am liebsten mit einem ___ Koffer.|kleinen|kleinem|kleiner|I prefer to travel with a small suitcase.|After einem the adjective ends in -en.
Eine Fahrkarte nach Köln, hin und ___, bitte.|zurück|weg|weiter|A ticket to Cologne, return, please.|hin und zurück = there and back.`,
    build: `Nach der Ausbildung ist er ein guter Tischler geworden.|After his training he became a good carpenter.|werden takes sein in the Perfekt: ist … geworden.
Können Sie mir bitte die Durchwahl geben?|Could you give me the direct number, please?|The person (mir) comes before the thing.`,
    talk: `Schaffner Ömer|Ist dieser Platz hier noch frei?|Is this seat still free?|Nein, tut mir leid, er ist reserviert.|Nein, tut mir leid, es ist reserviert.|Nein, tue mir leid, er ist reservieren.|der Platz is replaced by er.
Stadtführerin Paula|Guten Tag, ich möchte bitte Frau Krüger sprechen.|Good day, I would like to speak to Ms Krüger, please.|Sie ist nicht da. Möchten Sie eine Nachricht hinterlassen?|Sie ist nicht da. Möchten Sie eine Nachricht hinterlasst?|Sie ist nicht da. Möchten Sie eine Nachricht verlassen?|You hinterlassen a message; after möchten comes the infinitive.`
  },
  A6: {
    rule: 'Indirect questions, and the way past the church|Können Sie mir sagen, wo …? sends the verb to the end. For yes/no questions use ob. durch and um … herum take the accusative; an … vorbei and gegenüber take the dative.|Weißt du, wann der Zug kommt?|Gehen Sie an der Kirche vorbei.',
    q: `Können Sie mir sagen, wo die Haltestelle ___?|ist|sein|sind|Can you tell me where the stop is?|Indirect question: the verb goes to the end.
Weißt du, ___ der Bus heute fährt?|ob|dass|wenn|Do you know whether the bus is running today?|A yes/no question becomes an ob part.
Gehen Sie an ___ Ampel vorbei und dann links.|der|die|den|Go past the traffic light and then left.|an … vorbei takes the dative: der Ampel.
Der Radweg führt durch ___ Park.|den|dem|der|The cycle path goes through the park.|durch takes the accusative.
Wir laufen einmal um ___ See herum.|den|dem|der|We are walking once around the lake.|um … herum takes the accusative.
Ich weiß nicht, wie lange der Stau ___.|dauert|dauern|gedauert|I don’t know how long the traffic jam will last.|der Stau is singular; the verb goes to the end.`,
    build: `Ich weiß nicht, ob der Zug pünktlich ist.|I do not know whether the train is on time.|ob for yes/no questions, verb at the end.
Können Sie mir sagen, wo der Bahnhof ist?|Can you tell me where the station is?|The verb of the indirect question goes to the end.`,
    talk: `Taxifahrerin Gül|Wissen Sie, warum hier so viel Stau ist?|Do you know why there is so much traffic here?|Nein, aber ich glaube, da vorne ist eine Baustelle.|Nein, aber ich glaube, da vorne ein Baustelle ist.|Nein, aber ich glaube da vorne sein eine Baustelle.|Without dass the verb stays in second place: da vorne ist.
Radfahrer Toni|Wie kommst du jeden Tag zur Arbeit?|How do you get to work every day?|Meistens mit dem Fahrrad, aber im Winter mit dem Bus.|Meistens mit das Fahrrad, aber im Winter mit den Bus.|Meistens bei dem Fahrrad, aber im Winter zu dem Bus.|mit takes the dative: mit dem Fahrrad, mit dem Bus.`
  },
  A7: {
    rule: 'Advice with sollte, reasons with denn, time with bis, über, ab|Du solltest … gives friendly advice. denn has no effect on the word order, unlike weil. bis and über take the accusative, ab the dative. A name adds -s: Marias Buch.|Du solltest eine Pause machen.|Ab nächster Woche lerne ich mehr.',
    q: `Du ___ vor der Prüfung gut schlafen.|solltest|sollte|sollen|You should sleep well before the exam.|Advice: du solltest + infinitive at the end.
Ich bleibe zu Hause, denn ich ___ eine Grippe.|habe|haben|hat|I am staying at home because I have the flu.|After denn the word order stays normal: ich habe.
Das ist ___ Gitarre.|Annas|Anna|Annes|That is Anna’s guitar.|Names add -s without an apostrophe.
Ab ___ Montag habe ich einen neuen Stundenplan.|nächstem|nächsten|nächster|From next Monday I have a new timetable.|ab takes the dative: der Montag, ab nächstem Montag.
Ich konnte nicht kommen, ___ ich arbeiten musste.|weil|denn|deshalb|I could not come because I had to work.|The verb musste stands at the end, so it must be weil.
Der Kurs dauert ___ Ende Juni.|bis|über|ab|The course goes on until the end of June.|bis names the end point.`,
    build: `Du solltest jeden Tag zehn neue Wörter lernen.|You should learn ten new words every day.|sollte in second place, infinitive at the end.
Er übt viel, denn die Prüfung ist bald.|He practises a lot because the exam is soon.|After denn comes a normal main clause.`,
    talk: `Austauschschülerin Noor|Ich vergesse die neuen Wörter immer sofort. Was soll ich tun?|I always forget the new words at once. What should I do?|Du solltest kleine Karten schreiben und sie oft wiederholen.|Du solltest kleine Karten geschrieben und sie oft wiederholt.|Du sollte kleine Karten schreiben und sie oft wiederholen.|du solltest + infinitives at the end.
Dolmetscherin Chiara|Bist du vor einer Präsentation auch so nervös?|Are you so nervous before a presentation, too?|Ja, deshalb übe ich sie vorher immer laut.|Ja, deshalb ich übe sie vorher immer laut.|Ja, weil übe ich sie vorher immer laut.|deshalb takes position 1, so the verb follows at once.`
  },
  A8: {
    rule: 'deshalb, trotzdem, and verbs with two objects|deshalb = that is why. trotzdem = in spite of that. Both take position 1, so the verb follows at once. geben, zeigen, schenken, bringen: the person is dative, the thing is accusative.|Es regnet. Trotzdem gehen wir laufen.|Ich zeige dem Kind den Weg.',
    q: `Es war sehr kalt. ___ sind wir schwimmen gegangen.|Trotzdem|Deshalb|Weil|It was very cold. We went swimming anyway.|trotzdem: the result is a surprise.
Sie hat viel trainiert. ___ hat sie gewonnen.|Deshalb|Trotzdem|Denn|She trained a lot. That is why she won.|deshalb names the expected result.
Der Trainer gibt ___ Spieler einen Tipp.|dem|den|der|The coach gives the player a tip.|The person who gets something is dative.
Ich leihe meiner Freundin ___ Helm.|meinen|meinem|mein|I am lending my friend my helmet.|The thing is accusative: den Helm.
Hast du Lust, am Samstag ___ klettern?|zu|für|um|Do you feel like climbing on Saturday?|Lust haben + zu + infinitive.
Er ist verletzt, trotzdem ___ er heute.|spielt|spielen|gespielt|He is injured, but he is playing today anyway.|trotzdem takes position 1, the verb comes next.`,
    build: `Das Wetter ist schlecht, trotzdem gehen wir wandern.|The weather is bad, but we are going hiking anyway.|After trotzdem the verb comes at once.
Der Trainer zeigt den Kindern eine neue Übung.|The coach shows the children a new exercise.|Person in the dative (den Kindern), thing in the accusative.`,
    talk: `Surferin Kira|Hast du Lust, morgen mit mir surfen zu gehen?|Do you feel like going surfing with me tomorrow?|Morgen kann ich leider nicht. Wie wäre es mit Sonntag?|Morgen ich kann leider nicht. Wie wäre es mit Sonntag?|Morgen kann ich leider nicht. Wie wäre es für Sonntag?|Verb in second place; the phrase is Wie wäre es mit …?
Bergsteigerin Annina|Hattest du keine Angst in der Höhle?|Weren’t you afraid in the cave?|Doch, aber ich bin trotzdem hineingegangen.|Ja, aber ich habe trotzdem hineingegangen.|Doch, aber trotzdem ich bin hineingegangen.|doch after a negative question; gehen takes sein.`
  },
  A9: {
    rule: 'Polite requests with könnte, and als or wenn for the past|Könnten Sie …? is a polite request. als is for one time in the past; wenn is for repeated things and for now and later.|Könnten Sie bitte leiser sein?|Als ich klein war, hatten wir einen Hund.',
    q: `___ Sie bitte die Musik leiser machen?|Könnten|Konnten|Kannten|Could you turn the music down, please?|The polite form has an umlaut: könnten.
___ ich fünf war, sind wir umgezogen.|Als|Wenn|Wann|When I was five, we moved house.|One time in the past: als.
Immer ___ es klingelt, bellt der Hund.|wenn|als|wann|Whenever the bell rings, the dog barks.|Again and again: wenn.
Hättest du kurz Zeit, ___ mir zu helfen?|um|für|damit|Would you have a moment to help me?|um … zu + infinitive names the purpose.
Es tut mir leid, ___ ich so laut war.|dass|das|ob|I am sorry that I was so loud.|dass joins the two parts.
Dürfte ich mein Fahrrad im Hof ___?|abstellen|abgestellt|stelle ab|Might I leave my bike in the yard?|After dürfte comes the infinitive.`,
    build: `Als ich ein Kind war, wohnten wir auf dem Land.|When I was a child, we lived in the country.|als for one period in the past. Verb at the end, then the next verb.
Könnten Sie bitte die Blumen gießen?|Could you please water the flowers?|könnten opens a polite request; the infinitive goes to the end.`,
    talk: `Rentnerin Antje|Entschuldigung, Ihre Musik ist wirklich sehr laut!|Excuse me, your music is really very loud!|Oh, das tut mir leid. Ich mache sie sofort leiser.|Oh, das tut mich leid. Ich mache es sofort leise.|Oh, ich bin leid. Ich mache sie sofort leiser.|Es tut mir leid is dative. die Musik is replaced by sie.
Gärtner Alois|Könntest du nächste Woche meine Pflanzen gießen?|Could you water my plants next week?|Klar, wie oft brauchen sie denn Wasser?|Klar, wie oft braucht sie denn Wasser?|Klar, wie viel mal brauchen denn sie Wasser?|die Pflanzen is plural: sie brauchen.`
  },
  A10: {
    rule: 'What kind of? and people who …|Was für ein …? asks what kind; Welcher …? asks which one out of a group. A relative clause describes a noun: der Mann, der singt; die Frau, die singt; das Kind, das singt. The verb goes to the end.|Was für Musik hörst du gern?|Das ist die Frau, die so schön singt.',
    q: `Was für ___ Film möchtest du sehen?|einen|ein|einem|What kind of film would you like to see?|The object is accusative: der Film, was für einen Film.
Das ist der Maler, ___ in unserer Straße wohnt.|der|den|das|That is the painter who lives in our street.|The painter is the subject of the relative clause: der.
Ich kenne ___, der gut Klavier spielt.|jemanden|niemand|man|I know somebody who plays the piano well.|jemand gets -en in the accusative.
Kennst du die Band, ___ heute spielt?|die|der|das|Do you know the band that is playing today?|die Band, die …
Hier darf ___ nicht fotografieren.|man|niemand|Mann|You are not allowed to take photos here.|man means people in general.
___ Bild gefällt dir besser, das linke oder das rechte?|Welches|Was für ein|Welcher|Which picture do you like better, the left or the right one?|A choice from a group: welches (das Bild).`,
    build: `Das ist die Sängerin, die gestern im Fernsehen war.|That is the singer who was on TV yesterday.|die Sängerin, die …: the verb goes to the end.
Was für einen Film möchtest du heute sehen?|What kind of film would you like to see today?|Was für ein asks for the kind.`,
    talk: `Opernsängerin Valerie|Was für Musik hören Sie am liebsten?|What kind of music do you like listening to most?|Am liebsten höre ich Musik, die mich fröhlich macht.|Am liebsten ich höre Musik, die mich fröhlich macht.|Am liebsten höre ich Musik, der mich fröhlich macht.|Verb second; die Musik, die …
Künstlerin Wanda|Was siehst du auf meinem neuen Bild?|What do you see in my new picture?|Im Vordergrund sitzt eine Frau, die ein Buch liest.|In Vordergrund sitzt eine Frau, das ein Buch liest.|Im Vordergrund eine Frau sitzt, die ein Buch liest.|im Vordergrund, verb second, die Frau, die …`
  },
  A11: {
    rule: 'Wishes with würde, hätte, wäre, and Worauf?|Ich würde gern … + infinitive, ich hätte gern, ich wäre gern. Ask about things with wo(r)- + preposition: Worauf wartest du? Ask about people with preposition + wen or wem: Auf wen wartest du?|Ich würde gern länger schlafen.|Worüber sprecht ihr gerade?',
    q: `Ich ___ gern mehr Zeit für meine Hobbys.|hätte|hatte|würde|I would like to have more time for my hobbies.|The wish form of haben is hätte.
An deiner Stelle ___ ich mich entschuldigen.|würde|wäre|hätte|If I were you, I would apologise.|würde + infinitive.
___ interessierst du dich? – Für alte Uhren.|Wofür|Worauf|Woran|What are you interested in? – Old clocks.|sich interessieren für: wofür asks about things.
Auf ___ wartest du? – Auf meinen Bruder.|wen|wem|was|Who are you waiting for? – My brother.|A person: auf + accusative, auf wen.
Wir ärgern uns ___ das schlechte Wetter.|über|auf|an|We are annoyed about the bad weather.|sich ärgern über + accusative.
Jetzt ___ ich am liebsten am Meer.|wäre|würde|hätte|Right now I would most like to be by the sea.|to be: ich wäre.`,
    build: `Ich würde gern eine Reise um die Welt machen.|I would like to go on a trip around the world.|würde in second place, infinitive at the end.
Worauf freust du dich am meisten?|What are you looking forward to most?|sich freuen auf: ask about things with worauf.`,
    talk: `Opa Heinz|Was würdest du machen, wenn du mehr Zeit hättest?|What would you do if you had more time?|Ich würde öfter meine Freunde besuchen.|Ich würde öfter meine Freunde besucht.|Ich wäre öfter meine Freunde besuchen.|würde + infinitive.
Zeitzeugin Brigitte|Worüber unterhaltet ihr jungen Leute euch heute?|What do you young people talk about today?|Meistens über Musik und über unsere Pläne.|Meistens auf Musik und auf unsere Pläne.|Meistens von Musik und an unsere Pläne.|sich unterhalten über + accusative.`
  },
  A12: {
    rule: 'Purpose with um … zu and damit, relative clauses with den|Use um … zu when both parts have the same person, damit when they are different. In a relative clause der becomes den when it is the object: der Mann, den ich kenne.|Ich lerne Deutsch, um in Wien zu arbeiten.|Der Tee, den du gekocht hast, ist gut.',
    q: `Ich ziehe die Schuhe aus, ___ den Boden nicht schmutzig zu machen.|um|damit|für|I take off my shoes so as not to make the floor dirty.|um … zu + infinitive: the same person in both parts.
Sprich bitte langsam, ___ ich dich verstehe.|damit|um|dass|Please speak slowly so that I understand you.|Different people (du, ich): damit.
Der Gast, ___ wir eingeladen haben, kommt später.|den|der|dem|The guest we have invited is coming later.|We invited him: accusative den.
Das Geschenk, ___ er mitgebracht hat, ist lustig.|das|den|dass|The present that he brought is funny.|das Geschenk, das … with one s.
Wir können uns gern ___.|duzen|siezt|geduzt|We can say du to each other.|duzen = to say du.
Man sollte pünktlich sein, ___ höflich zu sein.|um|damit|zu|You should be on time in order to be polite.|um … zu + infinitive.`,
    build: `Ich rufe an, um einen Termin zu vereinbaren.|I am calling to make an appointment.|um at the start, zu + infinitive at the end.
Der Kuchen, den du gebacken hast, schmeckt wunderbar.|The cake that you baked tastes wonderful.|der Kuchen is the object of backen: den.`,
    talk: `Bankerin Seraina|Wollen wir uns nicht einfach duzen?|Shall we not simply say du to each other?|Gern! Ich heiße Alex. Und wie heißt du?|Gern! Ich heiße Alex. Und wie heißen Sie?|Gern! Ich bin heiße Alex. Und wie du heißt?|After the offer you use du: Wie heißt du?
Wirtin Zenzi|Ziehst du bei euch zu Hause die Schuhe aus?|Do you take off your shoes at home?|Ja, damit der Boden sauber bleibt.|Ja, um der Boden sauber zu bleiben.|Ja, damit der Boden bleibt sauber.|Different subjects need damit, and the verb goes to the end.`
  },
  B1: {
    rule: 'Telling stories: Präteritum and what happened before|Use the Präteritum for written stories: er kam, sie ging. Use hatte or war + participle for something even earlier: Als ich ankam, hatte der Film schon begonnen.|Der Zug war schon abgefahren.|Früher schrieb man mehr Briefe.',
    q: `Als wir ankamen, ___ der Zug schon abgefahren.|war|hatte|ist|When we arrived, the train had already left.|Earlier than the past: war + abgefahren, because abfahren takes sein.
Nachdem ich gegessen ___, ging ich spazieren.|hatte|habe|war|After I had eaten, I went for a walk.|nachdem + Plusquamperfekt before a sentence in the Präteritum.
Früher ___ die Menschen weniger Stress.|hatten|hätten|hatte|In the past people had less stress.|Präteritum of haben: hatten.
Der Termin wurde auf Freitag ___.|verschoben|verschieben|verschiebt|The appointment was moved to Friday.|The participle of verschieben is verschoben.
Er dankt ___ Kollegin für die Hilfe.|seiner|seine|seinen|He thanks his colleague for the help.|danken takes the dative.
Am Morgen ___ sie früh auf und lief zum Bus.|stand|steht|stehte|In the morning she got up early and ran to the bus.|aufstehen: stand auf.`,
    build: `Als ich nach Hause kam, hatten die Kinder schon gegessen.|When I came home, the children had already eaten.|hatten + participle: it happened earlier.
Leider muss ich unseren Termin am Montag absagen.|Unfortunately I have to cancel our appointment on Monday.|muss in second place, absagen at the end.`,
    talk: `Uhrmacherin Verena|Haben Sie im Alltag oft Zeitdruck?|Are you often under time pressure in everyday life?|Ja, vor allem wenn ich morgens zu spät aufstehe.|Ja, vor allem als ich morgens zu spät aufstehe.|Ja, vor allem wenn ich morgens zu spät stehe auf.|Repeated: wenn. In a wenn part aufstehen stays together.
Straßenbahnfahrerin Mira|Können wir unser Treffen auf Donnerstag verschieben?|Can we move our meeting to Thursday?|Donnerstag passt mir gut. Um wie viel Uhr?|Donnerstag passt mich gut. Um wie viel Uhr?|Donnerstag ich passe gut. An wie viel Uhr?|Das passt mir: dative. Times take um.`
  },
  B2: {
    rule: 'With zu or without zu?|Most verbs and phrases take zu: Ich versuche zu schlafen. Es ist schwer, … zu lernen. No zu after modal verbs, werden, lassen, gehen, sehen and hören. With separable verbs zu goes in the middle: aufzustehen.|Ich habe vor, einen Kurs zu machen.|Wir gehen heute schwimmen.',
    q: `Es macht Spaß, neue Dinge ___.|zu lernen|lernen|gelernt|It is fun to learn new things.|Es macht Spaß takes zu + infinitive.
Ich lasse mein Fahrrad ___.|reparieren|zu reparieren|repariert|I am having my bike repaired.|After lassen there is no zu.
Vergiss nicht, mich ___!|anzurufen|zu anrufen|anrufen zu|Don’t forget to call me!|Separable verbs put zu in the middle.
Du brauchst morgen nicht ___.|zu kommen|kommen zu|gekommen|You do not need to come tomorrow.|nicht brauchen + zu = not have to.
Hörst du die Kinder im Garten ___?|spielen|zu spielen|gespielt|Can you hear the children playing in the garden?|After hören and sehen there is no zu.
Ich bin nicht imstande, das alles auswendig ___.|zu lernen|lernen|lerne|I am not able to learn all that by heart.|imstande sein + zu = können.`,
    build: `Ich habe keine Zeit, jeden Tag zu üben.|I do not have time to practise every day.|Zeit haben + zu + infinitive at the end.
Sie versucht, sich alle Namen zu merken.|She tries to remember all the names.|versuchen + zu + infinitive.`,
    talk: `Musiklehrerin Aylin|Fällt es Ihnen leicht, neue Sprachen zu lernen?|Is it easy for you to learn new languages?|Nicht immer. Ich vergesse oft, die Wörter zu wiederholen.|Nicht immer. Ich vergesse oft, die Wörter wiederzuholen.|Nicht immer. Ich vergesse oft die Wörter wiederholen.|wiederholen (repeat) is not separable: zu wiederholen.
Forscher Beat|Wie merken Sie sich lange Listen?|How do you remember long lists?|Ich versuche, eine kleine Geschichte daraus zu machen.|Ich versuche, eine kleine Geschichte daraus machen.|Ich versuche eine kleine Geschichte daraus gemacht.|versuchen takes zu + infinitive.`
  },
  B3: {
    rule: 'Separable or not?|be-, emp-, ent-, er-, ge-, miss-, ver- and zer- never separate, and their participle has no ge-: besucht, entdeckt. ab-, an-, auf-, aus-, ein-, mit- and zurück- separate: Wir fliegen ab, abgeflogen.|Wir haben die Stadt entdeckt.|Der Bus fährt um neun ab.',
    q: `Wir haben gestern das Schloss ___.|besichtigt|gebesichtigt|besichtigen|We visited the castle yesterday.|be- never separates, so there is no ge-.
Das Flugzeug ist pünktlich ___.|abgeflogen|geabflogen|abfliegt|The plane took off on time.|Separable: ge goes in the middle.
Um sechs Uhr ___ wir zu unserer Wanderung auf.|brechen|aufbrechen|gebrochen|At six we set out on our hike.|aufbrechen separates in a main clause.
Hast du im Hotel oder bei Freunden ___?|übernachtet|geübernachtet|übergenachtet|Did you stay at a hotel or with friends?|übernachten does not separate and has no ge-.
Ich habe meinen Flug leider ___.|verpasst|geverpasst|verpassen|Unfortunately I missed my flight.|ver- never separates.
Wir haben zwei ___ in Italien gemietet.|Ferienhäuser|Ferienhause|Ferienhaus|We rented two holiday homes in Italy.|das Haus, die Häuser.`,
    build: `Im Sommer haben wir viele kleine Dörfer entdeckt.|In summer we discovered many small villages.|entdecken has no ge- in the participle.
Der Zug fährt um zehn Uhr in Bremen ab.|The train leaves Bremen at ten o’clock.|abfahren separates: ab goes to the end.`,
    talk: `Touristin Sofia|Sollte man in den Urlaub lieber fliegen oder mit dem Zug fahren?|Is it better to fly on holiday or to take the train?|Mit dem Zug, denn das ist umweltfreundlicher.|Mit dem Zug, denn das umweltfreundlicher ist.|Mit dem Zug, weil das ist umweltfreundlicher.|After denn the verb stays in second place.
Seeretter Nino|Wo habt ihr auf eurer Reise übernachtet?|Where did you stay overnight on your trip?|Wir haben in einer kleinen Pension am See übernachtet.|Wir haben in eine kleine Pension am See geübernachtet.|Wir sind in einer kleinen Pension am See übernachtet.|Wo? Dative. übernachten takes haben, without ge-.`
  },
  B4: {
    rule: 'Adjective endings with and without an article|Without an article the adjective takes the ending of der, die, das: frischer Kaffee, kaltes Wasser, mit gutem Wein. After der, die, das: -e or -en. After ein: ein heller Raum, ein großes Fenster.|Suche helle Wohnung mit großem Balkon.|Wir haben ein altes Haus gekauft.',
    q: `Suche kleine Wohnung mit ___ Balkon.|großem|großen|großer|Looking for a small flat with a large balcony.|mit + dative without an article: -em, like dem.
Das Zimmer hat ein ___ Fenster.|großes|großer|große|The room has a big window.|das Fenster: ein großes Fenster.
In ___ Häusern ist es oft kalt.|alten|alte|alter|It is often cold in old houses.|Dative plural: -en.
Trinkst du gern ___ Tee?|schwarzen|schwarzer|schwarzem|Do you like black tea?|Accusative without an article: -en, like den.
Die Kisten stehen noch im ___ Flur.|engen|enger|engem|The boxes are still in the narrow hall.|im = in dem: after the article -en.
Wir wohnen seit einem Jahr in dieser ___ Straße.|ruhigen|ruhige|ruhiger|We have been living in this quiet street for a year.|After dieser in the dative: -en.`,
    build: `Meine neue Wohnung liegt in einer ruhigen Straße.|My new flat is in a quiet street.|Wo? Dative: in einer ruhigen Straße.
Wir suchen ein kleines Haus mit einem großen Garten.|We are looking for a small house with a large garden.|das Haus: kleines; mit + dative: großen.`,
    talk: `Busfahrer Goran|Lebst du lieber auf dem Land oder in der Stadt?|Do you prefer living in the country or in the city?|Auf dem Land, weil man dort frische Luft hat.|Auf dem Land, weil man dort hat frische Luft.|An dem Land, weil man dort frischen Luft hat.|auf dem Land; verb at the end; die Luft: frische Luft.
Postbotin Heike|Wie hoch sind denn die Nebenkosten für die Wohnung?|How high are the additional costs for the flat?|Ungefähr zweihundert Euro im Monat, inklusive Heizung.|Ungefähr zweihundert Euro in Monat, inklusive Heizung.|Ungefähr zweihundert Euros am Monat, mit die Heizung.|im Monat; Euro has no -s after a number.`
  },
  B5: {
    rule: 'Genitive, and trotz, wegen, während|The genitive shows who something belongs to: der Chef meines Bruders, die Farbe der Tür. trotz (in spite of), wegen (because of) and während (during) take the genitive. obwohl and sodass send the verb to the end.|Wegen des Staus komme ich später.|Die Stelle meiner Kollegin ist frei.',
    q: `Wegen ___ schlechten Wetters bleiben wir im Büro.|des|dem|das|Because of the bad weather we are staying in the office.|wegen + genitive: das Wetter, des Wetters.
Während ___ Pause gehe ich spazieren.|der|die|dem|During the break I go for a walk.|während + genitive: die Pause, der Pause.
Das ist das Büro ___ Chefin.|meiner|meine|meinem|That is my boss’s office.|Genitive, feminine: meiner Chefin.
Sie geht zur Arbeit, ___ sie krank ist.|obwohl|trotzdem|trotz|She goes to work although she is ill.|obwohl + verb at the end.
Er hat viel Erfahrung, ___ er die Stelle bekommen hat.|sodass|deshalb|denn|He has a lot of experience, so he got the job.|sodass + verb at the end gives the result.
Trotz ___ Überstunden mag ich meinen Job.|der vielen|die vielen|den viele|I like my job in spite of the many hours of overtime.|trotz + genitive plural: der vielen Überstunden.`,
    build: `Obwohl er müde war, blieb er lange im Büro.|Although he was tired, he stayed in the office for a long time.|obwohl sends the verb to the end; then the next verb follows.
Während der Besprechung klingelte das Telefon meines Chefs.|During the meeting my boss’s phone rang.|während and the owner both use the genitive.`,
    talk: `Ingenieurin Priya|Warum möchten Sie Ihre Stelle wechseln?|Why would you like to change your job?|Weil ich mich beruflich weiterentwickeln möchte.|Weil ich möchte mich beruflich weiterentwickeln.|Wegen ich mich beruflich weiterentwickeln möchte.|weil + verb at the end. wegen needs a noun.
Bankangestellter Ruben|Wie ist denn das Arbeitsklima bei Ihnen?|What is the working atmosphere like at your place?|Trotz des Stresses verstehen wir uns alle gut.|Trotz dem Stress wir verstehen uns alle gut.|Obwohl des Stresses verstehen wir uns alle gut.|trotz + genitive, then the verb in second place.`
  },
  B6: {
    rule: 'mir or mich? Comparing with je … desto|If the sentence has another object, the reflexive pronoun is dative: Ich wasche mir die Hände. Ich merke mir das. je + comparative + verb at the end, desto + comparative + verb.|Ich kaufe mir einen Hut.|Je älter ich werde, desto ruhiger bin ich.',
    q: `Ich wasche ___ die Hände.|mir|mich|sich|I wash my hands.|die Hände is the object, so the pronoun is dative.
Hast du ___ schon entschuldigt?|dich|dir|sich|Have you apologised yet?|No other object: accusative dich.
Je länger ich warte, ___ nervöser werde ich.|desto|als|wie|The longer I wait, the more nervous I get.|je … desto belong together.
Das war der ___ Tag meines Lebens.|schönste|schönsten|schöner|That was the most beautiful day of my life.|der + superlative: -ste.
Ich kann ___ seinen Namen einfach nicht merken.|mir|mich|mein|I just can’t remember his name.|sich etwas merken: dative mir.
Wir haben ___ nach dem Streit wieder versöhnt.|uns|sich|euch|We made up after the argument.|wir needs uns.`,
    build: `Je mehr ich übe, desto sicherer spreche ich.|The more I practise, the more confidently I speak.|je: verb at the end. desto: the verb comes straight after the comparative.
Ich habe mich sofort in diese Stadt verliebt.|I fell in love with this city at once.|sich verlieben in + accusative.`,
    talk: `Psychologin Dr. Freund|Was macht für Sie eine gute Freundschaft aus?|What makes a good friendship for you?|Dass man sich auf den anderen verlassen kann.|Dass man sich an den anderen verlassen kann.|Dass man kann sich auf den anderen verlassen.|sich verlassen auf + accusative; the verb goes to the end after dass.
Blumenhändlerin Rosalie|Sie haben ja heute richtig gute Laune!|You are in a really good mood today!|Ja, ich habe mir endlich meinen Traum erfüllt.|Ja, ich habe mich endlich meinen Traum erfüllt.|Ja, ich bin mir endlich meinen Traum erfüllt.|sich etwas erfüllen: dative mir, and haben.`
  },
  B7: {
    rule: 'The passive|werden + participle: the action is important, not the person. Present: wird gebaut. Past: wurde gebaut. Perfect: ist gebaut worden. With a modal verb: muss gebaut werden. von names the person.|Hier wird Käse hergestellt.|Die Ware muss heute geliefert werden.',
    q: `Die Pakete ___ jeden Tag um acht geliefert.|werden|wird|worden|The parcels are delivered every day at eight.|Present passive, plural: werden + participle.
Das Handy muss repariert ___.|werden|worden|geworden|The phone has to be repaired.|Modal verb + participle + werden.
Die Werbung ___ 1998 zum ersten Mal gezeigt.|wurde|wird|würde|The advert was shown for the first time in 1998.|Past passive: wurde + participle.
Das Geld ist schon überwiesen ___.|worden|geworden|werden|The money has already been transferred.|Perfect passive uses worden, without ge-.
Die Jacke wurde ___ einer Schülerin genäht.|von|für|durch|The jacket was sewn by a pupil.|von + dative names the person.
Innerhalb ___ Woche können Sie die Ware umtauschen.|einer|eine|einem|You can exchange the goods within a week.|innerhalb + genitive.`,
    build: `Die kaputte Lampe kann nicht mehr repariert werden.|The broken lamp can no longer be repaired.|Modal verb … participle + werden.
In dieser Fabrik werden seit 1950 Schuhe hergestellt.|Shoes have been produced in this factory since 1950.|Passive present for something that still goes on.`,
    talk: `Käsehändler Bastian|Wie wird dieser Käse eigentlich hergestellt?|How is this cheese actually made?|Er wird aus Schafsmilch gemacht und drei Monate gelagert.|Er wird aus Schafsmilch machen und drei Monate lagern.|Er werdet aus Schafsmilch gemacht und drei Monate gelagert.|er wird + participle.
Schmuckhändlerin Samira|Gibt es ein Problem mit der Kette?|Is there a problem with the necklace?|Ja, sie ist kaputt. Ich möchte sie umtauschen.|Ja, sie ist kaputt. Ich möchte ihr umtauschen.|Ja, er ist kaputt. Ich möchte ihn umgetauscht.|die Kette: sie, also as the object.`
  },
  B8: {
    rule: 'zum Schlafen, and dafür or für ihn|zum + verb as a noun: Zum Lesen brauche ich eine Brille. Things: da(r)- + preposition, darauf, damit, dafür. People: preposition + pronoun, auf ihn, mit ihr. damit and um … zu name a purpose.|Zum Kochen brauche ich Ruhe.|Ich freue mich darauf.',
    q: `___ Einschlafen trinke ich warme Milch.|Zum|Um|Für|To fall asleep I drink warm milk.|zum + verb as a noun with a capital letter.
Interessierst du dich für Yoga? – Nein, ___ interessiere ich mich nicht.|dafür|für es|wofür|Are you interested in yoga? – No, I am not interested in that.|A thing: da + für.
Denkst du oft an deine Oma? – Ja, ich denke oft ___.|an sie|daran|an ihr|Do you often think of your grandma? – Yes, I often think of her.|A person: preposition + pronoun; denken an + accusative.
Man sollte ___ Zucker verzichten.|auf|für|von|You should do without sugar.|verzichten auf + accusative.
Ich nehme die Tabletten, ___ ich schnell gesund werde.|damit|um|zum|I take the tablets so that I get well quickly.|A clause with ich and a verb at the end needs damit.
Er leidet ___ einer Allergie.|an|auf|über|He suffers from an allergy.|leiden an + dative for an illness.`,
    build: `Ich mache Sport, um gesund zu bleiben.|I do sport in order to stay healthy.|um … zu + infinitive at the end.
Zum Lesen brauche ich eine neue Brille.|I need new glasses for reading.|zum + noun in position 1, then the verb.`,
    talk: `Ärztin Dr. Wimmer|Bitte nehmen Sie diese Tropfen morgens und abends. Haben Sie noch Fragen?|Please take these drops in the morning and in the evening. Do you have any more questions?|Ja, hat das Medikament Nebenwirkungen?|Ja, haben das Medikament Nebenwirkungen?|Ja, hat der Medikament Nebenwirkung?|das Medikament is singular: hat.
Trachtenverkäufer Sepp|Kennst du einen guten Witz?|Do you know a good joke?|Leider nein, ich kann mir Witze einfach nicht merken.|Leider nein, ich kann mich Witze einfach nicht merken.|Leider nein, ich kann mir Witze einfach nicht zu merken.|sich etwas merken: mir; no zu after können.`
  },
  B9: {
    rule: 'Future and guesses with werden; der Student, den Studenten|werden + infinitive: a plan, a forecast or, with wohl, a guess about now. Some masculine nouns add -(e)n in every case except the basic form: den Studenten, dem Nachbarn, des Herrn.|Sie wird wohl noch im Zug sitzen.|Ich frage den Studenten.',
    q: `Er antwortet nicht. Er ___ wohl schlafen.|wird|würde|wurde|He is not answering. He is probably asleep.|werden + wohl + infinitive: a guess.
Nächstes Jahr ___ ich in Leipzig studieren.|werde|wurde|worden|Next year I am going to study in Leipzig.|Future: werde + infinitive.
Kannst du bitte den ___ fragen?|Nachbarn|Nachbar|Nachbars|Can you ask the neighbour, please?|der Nachbar adds -n in the accusative.
Ich habe mich ___ ein Studium im Ausland entschieden.|für|auf|zu|I have decided on studying abroad.|sich entscheiden für + accusative.
Die Rede des ___ war sehr kurz.|Präsidenten|Präsident|Präsidents|The president’s speech was very short.|n-declension: also -en in the genitive.
Ich zweifle ___ dieser Entscheidung.|an|auf|über|I have doubts about this decision.|zweifeln an + dative.`,
    build: `Morgen wird es im Norden den ganzen Tag regnen.|Tomorrow it will rain all day in the north.|wird in second place, infinitive at the end.
Ich kann mich einfach nicht für einen Beruf entscheiden.|I simply cannot decide on a profession.|sich entscheiden für; infinitive at the end.`,
    talk: `Student Mehdi|Hast du dich schon für einen Studiengang entschieden?|Have you already decided on a degree course?|Noch nicht. Ich werde mich nächste Woche beraten lassen.|Noch nicht. Ich werde mich nächste Woche zu beraten lassen.|Noch nicht. Ich würde mich nächste Woche beraten gelassen.|werden + two infinitives, without zu.
Polizistin Berg|Kennen Sie den Herrn dort drüben?|Do you know the gentleman over there?|Ja, das ist der Vater eines Studenten.|Ja, das ist der Vater eines Student.|Ja, das ist den Vater eines Studenten.|Genitive with -en; after das ist comes the nominative.`
  },
  B10: {
    rule: 'Relative clauses with prepositions, and bevor, nachdem, seit, während|die Freundin, mit der ich reise: the preposition comes first. bevor (before), nachdem (after), seit (since), während (while), bis (until) and sobald (as soon as) send the verb to the end.|Der Verein, in dem ich spiele, ist klein.|Bevor ich gehe, rufe ich dich an.',
    q: `Die Kollegin, mit ___ ich arbeite, kommt aus Peru.|der|die|dem|The colleague I work with comes from Peru.|mit + dative, feminine: der.
Das ist der Verein, für ___ ich mich engagiere.|den|der|dem|That is the club I am active for.|für + accusative, masculine: den.
___ ich hier lebe, spreche ich jeden Tag Deutsch.|Seit|Bis|Bevor|Since I have been living here, I speak German every day.|seit: it started in the past and still goes on.
Die Leute, ___ wir helfen, sind sehr freundlich.|denen|die|den|The people we help are very friendly.|helfen + dative, plural: denen.
Ruf mich bitte an, ___ du angekommen bist.|sobald|bevor|während|Please call me as soon as you have arrived.|sobald = as soon as.
Bevor wir ___, sage ich noch auf Wiedersehen.|gehen|gegangen|geht|Before we go, I will say goodbye.|bevor sends the verb to the end.`,
    build: `Nachdem sie umgezogen war, suchte sie neue Freunde.|After she had moved, she looked for new friends.|nachdem + war … umgezogen, then the Präteritum.
Das ist die Nachbarin, der ich immer helfe.|That is the neighbour I always help.|helfen takes the dative: die Nachbarin, der …`,
    talk: `Touristin Marisol|Hast du dich in der neuen Stadt schon eingelebt?|Have you settled in the new city yet?|Ja, seit ich im Chor singe, kenne ich viele Leute.|Ja, seit ich singe im Chor, kenne ich viele Leute.|Ja, seit ich im Chor singe, ich kenne viele Leute.|seit sends the verb to the end; then the next verb comes first.
Imbissbesitzer Orhan|Was ist dir im Zusammenleben mit anderen wichtig?|What is important to you when living with others?|Respekt, und dass man aufeinander Rücksicht nimmt.|Respekt, und dass man nimmt aufeinander Rücksicht.|Respekt, und das man aufeinander Rücksicht nimmt.|dass with ss, and the verb at the end.`
  },
  B11: {
    rule: 'If only … : Konjunktiv II, and alles, was …|Unreal conditions: Wenn ich Zeit hätte, würde ich helfen. Unreal wishes: Wenn es doch kühler wäre! After alles, etwas, nichts and das, use was. After places, use wo.|Alles, was ich brauche, ist hier.|Wenn wir weniger fliegen würden, wäre die Luft besser.',
    q: `Wenn es mehr Busse ___, würde ich nicht Auto fahren.|gäbe|gibt|gab|If there were more buses, I would not drive.|es gibt becomes es gäbe.
Das ist alles, ___ wir tun können.|was|das|wo|That is everything we can do.|After alles comes was.
In dem Dorf, ___ ich wohne, gibt es viele Solaranlagen.|wo|was|wohin|In the village where I live there are many solar panels.|For places you can use wo.
Wenn ich Zeit gehabt ___, hätte ich dir geholfen.|hätte|wäre|habe|If I had had time, I would have helped you.|Unreal past: hätte + participle.
Der Müll ___ besser getrennt werden.|sollte|solltet|sollt|The rubbish should be separated better.|der Müll is singular: sollte + passive.
Es gibt vieles, ___ ich mich ärgere.|worüber|woran|darüber|There are many things I am annoyed about.|sich ärgern über: worüber opens the relative clause.`,
    build: `Wenn ich mehr Geld hätte, würde ich spenden.|If I had more money, I would donate.|hätte at the end, then würde at once.
Das ist das Beste, was wir machen können.|That is the best we can do.|After das Beste comes was.`,
    talk: `Straßenkehrer Olaf|Was könnte man gegen den vielen Müll tun?|What could be done about all the rubbish?|Man könnte Verpackungen benutzen, die man zurückgeben kann.|Man könnte Verpackungen zu benutzen, die man zurückgeben kann.|Man könnte Verpackungen benutzen, die man kann zurückgeben.|könnte + infinitive; the verb goes to the end of the relative clause.
Fischverkäuferin Wiebke|Früher war das Meer hier viel sauberer.|The sea used to be much cleaner here.|Wenn es doch nur wieder so wäre!|Wenn es doch nur wieder so war!|Wenn es doch nur wieder so würde!|A wish: wäre.`
  },
  B12: {
    rule: 'Two-part connectors, and word building with -los, -bar, un-|sowohl … als auch = both. weder … noch = neither. entweder … oder = either. nicht nur … sondern auch = not only. zwar … aber = it is true that, but. -los = without, -bar = can be done, un- = not.|Der Roboter ist nicht nur schnell, sondern auch leise.|Das Gerät ist drahtlos.',
    q: `Das Gerät ist weder billig ___ praktisch.|noch|oder|aber|The device is neither cheap nor practical.|weder … noch.
Die Uhr misst ___ den Puls als auch den Schlaf.|sowohl|entweder|zwar|The watch measures both your pulse and your sleep.|sowohl … als auch.
Der Akku ist zwar klein, ___ er hält lange.|aber|noch|sondern|The battery is small, but it lasts a long time.|zwar … aber.
Entweder rufst du an, ___ du schreibst eine Nachricht.|oder|noch|aber|Either you call or you write a message.|entweder … oder.
Ein Wasser, das man trinken kann, ist ___.|trinkbar|trinklos|untrinken|Water that you can drink is drinkable.|-bar = can be done.
Er war die ganze Nacht wach. Die Nacht war ___.|schlaflos|schlafbar|unschlaf|He was awake all night. The night was sleepless.|-los = without.`,
    build: `Roboter können nicht nur arbeiten, sondern auch lernen.|Robots can not only work but also learn.|nicht nur … sondern auch.
Das neue Gerät ist weder teuer noch kompliziert.|The new device is neither expensive nor complicated.|weder … noch.`,
    talk: `Historiker Nepomuk|Glaubst du, dass Roboter bald alles für uns machen?|Do you think robots will soon do everything for us?|Nein, sie werden uns zwar helfen, aber nicht ersetzen.|Nein, sie werden uns zwar helfen, sondern nicht ersetzen.|Nein, sie werden uns zwar geholfen, aber nicht ersetzt.|zwar … aber; werden + infinitive.
Bootsführer Willi|Ich verstehe dieses neue Handy einfach nicht.|I simply don’t understand this new phone.|Lesen Sie zuerst die Anleitung, dann ist es ganz einfach.|Lesen Sie zuerst die Anleitung, dann es ist ganz einfach.|Liest Sie zuerst die Anleitung, dann ist es ganz einfach.|Imperative: Lesen Sie. After dann the verb comes at once.`
  }
};
/* ---------- Verbs with a fixed preposition ----------
   sentence with ___ | preposition | case | English. The wrong answers are other prepositions. */
const VERB_PREPOSITIONS = [
  [
    'Verbs with auf',
    `Wir warten schon lange ___ den Bus.|auf|+ accusative|We have been waiting for the bus for a long time.
Ich freue mich ___ das nächste Wochenende.|auf|+ accusative|I am looking forward to next weekend.
Pass bitte ___ deine Tasche auf!|auf|+ accusative|Please look after your bag!
Sie antwortet nicht ___ meine Nachricht.|auf|+ accusative|She does not reply to my message.
Bei der Arbeit muss ich mich ___ den Text konzentrieren.|auf|+ accusative|At work I have to concentrate on the text.
Er bereitet sich ___ das Gespräch vor.|auf|+ accusative|He is preparing for the interview.
Morgens kann ich nicht ___ meinen Kaffee verzichten.|auf|+ accusative|I cannot do without my coffee in the morning.
Achten Sie bitte ___ die Stufe!|auf|+ accusative|Please mind the step!`
  ],
  [
    'Verbs with an, in and über',
    `Denkst du bitte ___ die Milch?|an|+ accusative|Will you remember the milk, please?
Ich erinnere mich gern ___ unsere Schulzeit.|an|+ accusative|I like remembering our school days.
Man gewöhnt sich schnell ___ das neue Bett.|an|+ accusative|You quickly get used to the new bed.
Zwanzig Leute nehmen ___ dem Kurs teil.|an|+ dative|Twenty people are taking part in the course.
Sie hat sich ___ ihren Kollegen verliebt.|in|+ accusative|She has fallen in love with her colleague.
Wir sprechen gerade ___ den Urlaub.|über|+ accusative|We are just talking about the holiday.
Alle lachen ___ seinen Hut.|über|+ accusative|Everyone is laughing about his hat.
Er beschwert sich ___ das kalte Essen.|über|+ accusative|He complains about the cold food.
Ich muss noch ___ das Angebot nachdenken.|über|+ accusative|I still have to think about the offer.`
  ],
  [
    'Verbs with für, um and gegen',
    `Vielen Dank! Ich danke dir ___ das Geschenk.|für|+ accusative|Thank you! I thank you for the present.
Meine Nichte interessiert sich ___ Dinosaurier.|für|+ accusative|My niece is interested in dinosaurs.
Ich habe mich ___ das blaue Fahrrad entschieden.|für|+ accusative|I have decided on the blue bicycle.
Er entschuldigt sich ___ den Fehler.|für|+ accusative|He apologises for the mistake.
Wer kümmert sich ___ die Pflanzen?|um|+ accusative|Who looks after the plants?
Darf ich Sie ___ einen Gefallen bitten?|um|+ accusative|May I ask you for a favour?
Lina bewirbt sich ___ einen Studienplatz.|um|+ accusative|Lina is applying for a university place.
Viele Menschen protestieren ___ den neuen Flughafen.|gegen|+ accusative|Many people are protesting against the new airport.`
  ],
  [
    'Verbs with mit, von, zu, nach, bei, vor and aus',
    `Wann fängst du ___ dem Kochen an?|mit|+ dative|When will you start cooking?
Hast du schon ___ deiner Ärztin gesprochen?|mit|+ dative|Have you already spoken to your doctor?
Ich träume ___ einem Haus am Meer.|von|+ dative|I dream of a house by the sea.
Ob wir wandern, hängt ___ dem Wetter ab.|von|+ dative|Whether we go hiking depends on the weather.
Heute verabschieden wir uns ___ unserer Lehrerin.|von|+ dative|Today we are saying goodbye to our teacher.
Diese Schuhe passen gut ___ deinem Kleid.|zu|+ dative|These shoes go well with your dress.
Der Mann fragt ___ dem Weg.|nach|+ dative|The man asks the way.
Hier riecht es ___ frischem Brot.|nach|+ dative|It smells of fresh bread here.
Hilfst du mir ___ der Hausarbeit?|bei|+ dative|Will you help me with the housework?
Das kleine Kind hat Angst ___ der Dunkelheit.|vor|+ dative|The little child is afraid of the dark.
Die Prüfung besteht ___ vier Teilen.|aus|+ dative|The exam consists of four parts.`
  ]
];
