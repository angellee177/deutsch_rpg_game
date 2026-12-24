/* ---------- Writing tasks for the strong attack ----------
   The exercise types of a workbook, with sentences written for this game.
   One line is: kind | task | answer (other right answers after " / ") | reason
   A task with ___ is a gap, and the word in brackets shows what to put there. Other tasks want a whole sentence or word. */
const WRITING_KINDS = {
  form: 'Write the verb in the right form',
  ending: 'Complete the word in brackets with the right ending',
  prep: 'Write the missing preposition',
  join: 'Join the sentences with the word in brackets',
  change: 'Rewrite the sentence',
  fix: 'Find the mistake and write the whole sentence correctly',
  opposite: 'Write the opposite',
  word: 'Which word is it? Write nouns with der, die or das'
};
const WRITING_TASKS = {
  A1: `form|Lena ___ gern Brot. (essen)|isst|essen: ich esse, du isst, sie isst.
form|___ du heute mit dem Bus? (fahren)|Fährst|fahren changes a to ä: du fährst. It starts the question, so it has a capital.
form|Wir ___ müde. (sein)|sind|sein: wir sind.
form|Mein Bruder ___ ein neues Handy. (haben)|hat|haben: er hat.
form|Wann ___ der Film an? (anfangen)|fängt|anfangen separates and changes a to ä: er fängt … an.
form|Ihr ___ sehr gut Deutsch. (sprechen)|sprecht|ihr takes -t and no vowel change: ihr sprecht.
form|Oma ___ jeden Abend ein Buch. (lesen)|liest|lesen: sie liest.
form|Ich ___ heute nicht kommen. (können)|kann|können: ich kann, without an ending.
form|Der Arzt sagt, du ___ mehr schlafen. (müssen)|musst|müssen: du musst.
form|Gestern habe ich Pizza ___. (essen)|gegessen|The participle of essen is gegessen.
form|Wir haben am Sonntag Fußball ___. (spielen)|gespielt|Regular participle: ge- + spiel + -t.
form|Gestern ___ ich krank. (sein)|war|The past of sein: ich war.
ending|Ich trinke ___ Kaffee. (ein)|einen|der Kaffee is the object, so accusative: einen.
ending|Siehst du ___ Hund dort? (der)|den|Accusative, masculine: der becomes den.
ending|Das ist ___ Schwester. (mein)|meine|die Schwester: meine.
ending|Ich habe leider ___ Zeit. (kein)|keine|die Zeit: keine.
ending|Wir kaufen heute ___ Brot. (kein)|kein|das Brot: kein stays without an ending.
ending|Wo ist ___ Schlüssel, Anna? (dein)|dein|der Schlüssel is the subject: dein.
prep|Ich komme ___ Indonesien.|aus|Where you come from: aus.
prep|Der Kurs beginnt ___ neun Uhr.|um|Clock times take um.
prep|Wir fahren ___ dem Zug.|mit|Transport: mit + dative.
prep|Am Samstag gehe ich ___ Supermarkt.|zum / in den|zu dem becomes zum. "in den Supermarkt" is right, too.
prep|Mein Geburtstag ist ___ Mai.|im|Months take im.
prep|___ Montag habe ich frei.|Am|Days take am.
change|Ich trinke am Morgen Tee. (Start with: Am Morgen)|Am Morgen trinke ich Tee.|The verb stays in second place.
change|Du kommst heute. (Make a yes/no question.)|Kommst du heute?|In a yes/no question the verb comes first.
change|Sie öffnen das Fenster. (Make a polite request with bitte.)|Öffnen Sie bitte das Fenster! / Öffnen Sie das Fenster bitte! / Bitte öffnen Sie das Fenster!|The verb comes first, then Sie.
change|Ich habe Zeit. (Say the opposite with kein-.)|Ich habe keine Zeit.|Nouns without an article take kein-.
change|Das Buch ist gut. (Say no with nicht.)|Das Buch ist nicht gut.|nicht stands before the adjective.
fix|Ich habe zwei kinder.|Ich habe zwei Kinder.|Every noun takes a capital letter.
fix|Heute ich gehe ins Kino.|Heute gehe ich ins Kino. / Ich gehe heute ins Kino.|The verb must be in second place.
fix|Er wohnen in Berlin.|Er wohnt in Berlin.|er takes -t.
fix|Ich möchte trinke Wasser.|Ich möchte Wasser trinken.|After möchte the infinitive goes to the end.
opposite|groß|klein|groß = big, klein = small.
opposite|kalt|warm / heiß|kalt = cold, warm = warm, heiß = hot.
opposite|billig|teuer|billig = cheap, teuer = expensive.
opposite|der Tag|die Nacht|der Tag = day, die Nacht = night.
word|Hier schläft man. Es steht im Schlafzimmer.|das Bett|das Bett = bed.
word|Die Mutter von meiner Mutter|die Oma / die Großmutter / meine Oma / meine Großmutter|die Großmutter or die Oma = grandmother.
word|Man braucht ihn, um die Tür zu öffnen.|der Schlüssel|der Schlüssel = key. "ihn" tells you that it is der.`,
  A2: `form|Als Kind ___ ich kein Gemüse. (mögen)|mochte|The past of mögen: ich mochte.
form|Wir sind gestern spät nach Hause ___. (kommen)|gekommen|kommen, gekommen, with sein.
form|Hast du die E-Mail schon ___? (schreiben)|geschrieben|schreiben, geschrieben.
form|Der Zug ist pünktlich ___. (abfahren)|abgefahren|Separable: ge goes in the middle.
form|Ich habe meinen Schlüssel ___. (verlieren)|verloren|ver- verbs have no ge-: verloren.
form|Früher ___ wir jeden Sonntag wandern gehen. (müssen)|mussten|Past: wir mussten, without an umlaut.
form|___ Sie mir bitte helfen? (können, very polite)|Könnten|The polite form is könnten.
form|Du ___ mehr Sport machen. (sollen, as advice)|solltest|Advice: du solltest.
form|Er hat mich gestern ___. (anrufen)|angerufen|anrufen, angerufen.
form|Was ___ du später einmal werden? (wollen)|willst|wollen: du willst.
ending|Ich helfe ___ Mutter in der Küche. (mein)|meiner|helfen + dative, feminine: meiner.
ending|Sie wohnt bei ___ Bruder. (ihr)|ihrem|bei + dative, masculine: ihrem.
ending|Er trägt einen ___ Mantel. (schwarz)|schwarzen|einen + accusative masculine: -en.
ending|Das ist ein ___ Restaurant. (gut)|gutes|das Restaurant: ein gutes.
ending|Die ___ Schuhe waren teuer. (neu)|neuen|Plural after die: -en.
ending|Wir fahren mit dem ___ Zug. (nächst)|nächsten|Dative after dem: -en.
ending|Mein Bruder ist ___ als ich. (alt)|älter|alt becomes älter when you compare.
ending|Das ist der ___ Berg in Deutschland. (hoch)|höchste|hoch, höher, am höchsten: der höchste.
prep|Ich warte ___ meine Freundin.|auf|warten auf + accusative.
prep|Das Bild hängt ___ der Wand.|an|Vertical surfaces take an. Wo? Dative.
prep|Kannst du dich ___ den Garten kümmern?|um|sich kümmern um + accusative.
prep|Wir gehen ___ den Park nach Hause.|durch|through: durch + accusative.
prep|Ich lerne ___ zwei Jahren Deutsch.|seit|Since then and still now: seit + dative.
join|Ich bleibe zu Hause. Ich bin krank. (weil)|Ich bleibe zu Hause, weil ich krank bin. / Weil ich krank bin, bleibe ich zu Hause.|weil sends the verb to the end.
join|Ich hoffe es. Du kommst bald. (dass)|Ich hoffe, dass du bald kommst.|dass sends the verb to the end.
join|Es regnet. Wir gehen spazieren. (trotzdem)|Es regnet, trotzdem gehen wir spazieren. / Es regnet. Trotzdem gehen wir spazieren.|trotzdem takes position 1, then the verb.
join|Sie hat Hunger. Sie kocht etwas. (deshalb)|Sie hat Hunger, deshalb kocht sie etwas. / Sie hat Hunger. Deshalb kocht sie etwas.|deshalb takes position 1, then the verb.
join|Ich habe Zeit. Ich lese gern. (wenn)|Wenn ich Zeit habe, lese ich gern. / Ich lese gern, wenn ich Zeit habe.|wenn sends the verb to the end; the next part starts with the verb.
join|Wo ist der Bahnhof? (Start with: Weißt du,)|Weißt du, wo der Bahnhof ist?|Indirect question: the verb goes to the end.
change|Ich kaufe Obst. (Write it in the Perfekt.)|Ich habe Obst gekauft.|kaufen: habe … gekauft.
change|Wir gehen ins Kino. (Write it in the Perfekt.)|Wir sind ins Kino gegangen.|gehen takes sein: sind … gegangen.
change|Ich gebe dem Kind den Ball. (Use a pronoun for „dem Kind“.)|Ich gebe ihm den Ball.|das Kind, dative: ihm.
change|Er kann nicht schlafen. (Write it in the past.)|Er konnte nicht schlafen.|Past of können: konnte.
fix|Ich bin gestern Tennis gespielt.|Ich habe gestern Tennis gespielt. / Gestern habe ich Tennis gespielt.|spielen takes haben.
fix|Mein Auto ist schneller wie dein Auto.|Mein Auto ist schneller als dein Auto.|After the -er form comes als.
fix|Ich freue mir auf den Urlaub.|Ich freue mich auf den Urlaub.|sich freuen takes the accusative: mich.
fix|Er sagt, dass er kommt morgen.|Er sagt, dass er morgen kommt.|After dass the verb goes to the end.
opposite|früh|spät|früh = early, spät = late.
opposite|abfahren|ankommen|abfahren = to leave, ankommen = to arrive.
opposite|der Eingang|der Ausgang|der Eingang = entrance, der Ausgang = exit.
opposite|der Vorteil|der Nachteil|der Vorteil = advantage, der Nachteil = disadvantage.
word|Sie schneidet anderen Leuten die Haare. (woman, job)|die Friseurin|die Friseurin = hairdresser.
word|Viele Autos stehen auf der Straße und kommen nicht weiter.|der Stau / ein Stau|der Stau = traffic jam.
word|Ein Tier, das bei Menschen im Haus lebt|das Haustier / ein Haustier|das Haustier = pet.`,
  B1: `form|Bevor sie anrief, ___ sie ihre Notizen gelesen. (haben)|hatte|Earlier than the past: hatte + participle.
form|Wenn ich reich ___, würde ich ein Haus am Meer kaufen. (sein)|wäre|Unreal condition: wäre.
form|Das Paket ___ gestern geliefert. (werden, passive)|wurde|Past passive: wurde + participle.
form|Der König ___ in einem alten Schloss. (leben, Präteritum)|lebte|Regular Präteritum: -te.
form|Plötzlich ___ das Licht aus. (gehen, Präteritum)|ging|gehen, ging, gegangen.
form|Sie ___ nur kurz und fuhr dann weiter. (bleiben, Präteritum)|blieb|bleiben, blieb, geblieben.
form|An deiner Stelle ___ ich zum Arzt gehen. (werden)|würde|Advice: würde + infinitive.
form|Die Brücke ist letztes Jahr repariert ___. (werden, passive)|worden|Perfect passive uses worden, without ge-.
form|Er behauptet, die Antwort zu ___. (wissen)|wissen|zu + infinitive.
form|Vergiss nicht, das Licht ___! (ausmachen, with zu)|auszumachen|Separable verbs put zu in the middle.
ending|Trotz des ___ Wetters waren viele Leute da. (schlecht)|schlechten|Genitive after des: -en.
ending|Das ist das Auto ___ Nachbarin. (mein)|meiner|Genitive, feminine: meiner.
ending|Bei ___ Wetter essen wir draußen. (schön)|schönem|Without an article the adjective takes the dative ending -em.
ending|Ich habe mit einem alten ___ gesprochen. (Herr)|Herrn|der Herr adds -n in the dative.
ending|Der Mann, ___ ich geholfen habe, war sehr nett. (der)|dem|helfen + dative: der Mann, dem …
ending|Die Stadt, in ___ ich wohne, ist klein. (die)|der|in + dative, feminine: in der.
ending|Er ist der ___ Spieler der Mannschaft. (gut)|beste|gut, besser, am besten: der beste.
prep|___ des Regens blieb das Schwimmbad geschlossen.|Wegen / Aufgrund|because of: wegen + genitive. aufgrund is right, too.
prep|Ich habe mich ___ meine neue Arbeit gewöhnt.|an|sich gewöhnen an + accusative.
prep|Sie hat sich ___ eine Stelle in Wien beworben.|um / auf|sich bewerben um or auf + accusative.
prep|Der Erfolg hängt ___ deiner Vorbereitung ab.|von|abhängen von + dative.
prep|Er hat Angst ___ großen Hunden.|vor|Angst haben vor + dative.
prep|Was hältst du ___ dieser Idee?|von|halten von + dative.
join|Er ist reich. Er ist nicht glücklich. (obwohl)|Obwohl er reich ist, ist er nicht glücklich. / Er ist nicht glücklich, obwohl er reich ist.|obwohl sends the verb to the end.
join|Ich lerne Deutsch. Ich möchte in Köln arbeiten. (um … zu)|Ich lerne Deutsch, um in Köln zu arbeiten. / Um in Köln zu arbeiten, lerne ich Deutsch.|um … zu + infinitive. möchte disappears.
join|Ich war zehn. Wir zogen nach Bonn. (als)|Als ich zehn war, zogen wir nach Bonn. / Wir zogen nach Bonn, als ich zehn war.|One time in the past: als.
join|Das ist die Kollegin. Sie hat mir geholfen. (relative clause)|Das ist die Kollegin, die mir geholfen hat.|die Kollegin is the subject: die. The verb goes to the end.
join|Der Film war gut. Ich habe ihn gestern gesehen. (relative clause)|Der Film, den ich gestern gesehen habe, war gut.|The film is the object: den.
join|Ich spreche langsam. Du verstehst mich. (damit)|Ich spreche langsam, damit du mich verstehst. / Damit du mich verstehst, spreche ich langsam.|Two different people: damit.
join|Kommt er heute? (Start with: Ich weiß nicht,)|Ich weiß nicht, ob er heute kommt.|A yes/no question becomes ob + verb at the end.
change|Man repariert das Auto. (Write it in the passive.)|Das Auto wird repariert.|Present passive: wird + participle.
change|Man baute das Haus 1990. (Write it in the passive.)|Das Haus wurde 1990 gebaut. / 1990 wurde das Haus gebaut.|Past passive: wurde + participle.
change|Hilf mir! (Make a polite question with könnten and Sie.)|Könnten Sie mir helfen? / Könnten Sie mir bitte helfen?|könnten + infinitive at the end.
change|Ich habe keine Zeit, deshalb helfe ich dir nicht. (Start with: Wenn ich Zeit hätte,)|Wenn ich Zeit hätte, würde ich dir helfen.|Unreal condition: hätte, würde + infinitive.
fix|Ich interessiere mich an Musik.|Ich interessiere mich für Musik.|sich interessieren für.
fix|Wegen dem schlechtes Wetter bleiben wir hier.|Wegen des schlechten Wetters bleiben wir hier. / Wegen dem schlechten Wetter bleiben wir hier.|wegen + genitive: des schlechten Wetters. The dative is common in speech.
fix|Das ist der Mann, der ich gestern getroffen habe.|Das ist der Mann, den ich gestern getroffen habe.|You met him: accusative den.
fix|Ich habe vergessen das Fenster schließen.|Ich habe vergessen, das Fenster zu schließen.|vergessen takes zu + infinitive.
opposite|mieten|vermieten|mieten = to rent, vermieten = to rent out.
opposite|zunehmen|abnehmen|zunehmen = to increase, abnehmen = to decrease.
opposite|die Vergangenheit|die Zukunft|die Vergangenheit = past, die Zukunft = future.
word|Mit diesem Brief und einem Lebenslauf versucht man, eine Stelle zu bekommen.|die Bewerbung / eine Bewerbung|die Bewerbung = job application.
word|So viel Geld gibt man dem Vermieter am Anfang als Sicherheit.|die Kaution / eine Kaution|die Kaution = deposit.
word|Adjektiv: Man kann sich immer auf diese Person verlassen.|zuverlässig|zuverlässig = reliable.`,
  B2: `form|Sie sagte, sie ___ keine Zeit. (haben, Konjunktiv I)|habe|Reported speech: sie habe.
form|Laut Bericht ___ der Minister bereits abgereist. (sein, Konjunktiv I)|sei|Reported speech: er sei.
form|Hätte ich das gewusst, ___ ich früher gekommen. (sein)|wäre|Unreal past with sein: wäre … gekommen.
form|Der Antrag hätte früher gestellt werden ___. (müssen)|müssen|After hätte … werden the modal verb stays in the infinitive.
form|Er tut so, als ob er nichts gehört ___. (haben)|hätte|als ob + Konjunktiv II.
form|Das Problem lässt sich leicht ___. (lösen)|lösen|sich lassen + infinitive means "can be done".
form|Die ___ Preise machen vielen Menschen Sorgen. (steigen, participle as adjective)|steigenden|Partizip I + adjective ending: steigend + -en.
form|Der gestern ___ Brief liegt auf dem Tisch. (schreiben, participle as adjective)|geschriebene|Partizip II + ending: der geschriebene Brief.
ending|Aufgrund ___ hohen Kosten wurde das Projekt gestoppt. (die)|der|aufgrund + genitive plural: der hohen Kosten.
ending|Das ist eine Frage des ___. (Vertrauen)|Vertrauens|Genitive, neuter: -s.
ending|Er sprach mit dem ___ über seine Pläne. (Präsident)|Präsidenten|n-declension: dem Präsidenten.
ending|Die Autorin, ___ Bücher ich so mag, liest heute hier. (relative pronoun: whose)|deren|whose after a feminine noun: deren.
ending|Der Forscher, ___ Theorie umstritten ist, hält einen Vortrag. (relative pronoun: whose)|dessen|whose after a masculine noun: dessen.
ending|Alles ___ zum neuen Jahr! (gut)|Gute|After alles the adjective becomes a noun: Gute.
prep|Die Firma verzichtet ___ den Einsatz von Plastik.|auf|verzichten auf + accusative.
prep|Es besteht kein Zweifel ___ seiner Ehrlichkeit.|an|der Zweifel an + dative.
prep|Der Anstieg ist ___ mehrere Ursachen zurückzuführen.|auf|zurückzuführen auf + accusative.
prep|Wir legen großen Wert ___ Qualität.|auf|Wert legen auf + accusative.
prep|Der Bericht trägt ___ Verständnis des Themas bei.|zum|beitragen zu + dative: zu dem becomes zum.
prep|___ zunehmender Dunkelheit wurde es kälter.|Mit / Bei|mit + dative for something that develops at the same time.
join|Er hat viel gelernt. Er hat die Prüfung nicht bestanden. (zwar … aber)|Er hat zwar viel gelernt, aber er hat die Prüfung nicht bestanden. / Er hat zwar viel gelernt, aber die Prüfung nicht bestanden. / Zwar hat er viel gelernt, aber er hat die Prüfung nicht bestanden.|zwar in the first part, aber in the second.
join|Man übt viel. Man wird besser. (je … desto)|Je mehr man übt, desto besser wird man.|je: verb at the end. desto + comparative + verb.
join|Sie arbeitet viel. Sie verdient wenig. (obwohl)|Obwohl sie viel arbeitet, verdient sie wenig. / Sie verdient wenig, obwohl sie viel arbeitet.|obwohl sends the verb to the end.
join|Er spricht Englisch. Er spricht Spanisch. (sowohl … als auch)|Er spricht sowohl Englisch als auch Spanisch.|sowohl … als auch = both … and.
join|Sie hat keine Zeit. Sie hat keine Lust. (weder … noch)|Sie hat weder Zeit noch Lust.|weder … noch replaces both negatives.
join|Er ging. Er verabschiedete sich nicht. (ohne … zu)|Er ging, ohne sich zu verabschieden.|ohne … zu + infinitive.
join|Sie half nicht. Sie sah nur zu. (anstatt … zu)|Anstatt zu helfen, sah sie nur zu. / Sie sah nur zu, anstatt zu helfen.|anstatt … zu + infinitive.
change|Er sagt: „Ich bin krank.“ (reported speech, start with: Er sagt, er)|Er sagt, er sei krank.|Konjunktiv I of sein: er sei.
change|Man muss die Regeln beachten. (Write it in the passive.)|Die Regeln müssen beachtet werden.|Modal verb + participle + werden.
change|Man kann das Gerät leicht bedienen. (Use: sich lassen)|Das Gerät lässt sich leicht bedienen.|lässt sich + infinitive = can be done.
change|weil es stark regnete (Use wegen and a noun: der Regen, stark)|wegen des starken Regens|wegen + genitive: des starken Regens.
change|Die Politiker, die verantwortlich sind, schweigen. (without a relative clause)|Die verantwortlichen Politiker schweigen.|The adjective moves in front of the noun and takes -en.
change|Ich habe es nicht gewusst. Ich habe nichts gesagt. (Start with: Wenn ich es gewusst hätte,)|Wenn ich es gewusst hätte, hätte ich etwas gesagt.|Unreal past: hätte … gesagt.
fix|Je mehr ich lese, desto ich verstehe mehr.|Je mehr ich lese, desto mehr verstehe ich.|desto + comparative + verb + subject.
fix|Er benimmt sich, als ob er der Chef ist.|Er benimmt sich, als ob er der Chef wäre. / Er benimmt sich, als wäre er der Chef.|als ob takes the Konjunktiv II.
fix|Trotz er müde war, arbeitete er weiter.|Obwohl er müde war, arbeitete er weiter. / Trotz seiner Müdigkeit arbeitete er weiter.|trotz needs a noun. Before a clause use obwohl.
opposite|die Ursache|die Wirkung / die Folge / die Auswirkung|die Ursache = cause, die Wirkung or die Folge = effect.
opposite|zustimmen|widersprechen / ablehnen|zustimmen = to agree, widersprechen = to contradict.
opposite|die Mehrheit|die Minderheit|die Mehrheit = majority, die Minderheit = minority.
word|Nomen zu „entscheiden“|die Entscheidung|Verbs with -ung become feminine nouns: die Entscheidung.
word|Nomen zu „wachsen“|das Wachstum|wachsen becomes das Wachstum = growth.
word|Adjektiv: Man kann es nicht glauben.|unglaublich|unglaublich = unbelievable.`
};
/* Verb forms: infinitive | English | du (present) | er (Präteritum) | er hat or ist + participle */
const VERB_FORMS = `gehen|to go|gehst|ging|ist gegangen
kommen|to come|kommst|kam|ist gekommen
sehen|to see|siehst|sah|hat gesehen
essen|to eat|isst|aß|hat gegessen
trinken|to drink|trinkst|trank|hat getrunken
schlafen|to sleep|schläfst|schlief|hat geschlafen
fahren|to go, to drive|fährst|fuhr|ist gefahren
lesen|to read|liest|las|hat gelesen
schreiben|to write|schreibst|schrieb|hat geschrieben
sprechen|to speak|sprichst|sprach|hat gesprochen
nehmen|to take|nimmst|nahm|hat genommen
geben|to give|gibst|gab|hat gegeben
finden|to find|findest|fand|hat gefunden
helfen|to help|hilfst|half|hat geholfen
bleiben|to stay|bleibst|blieb|ist geblieben
treffen|to meet|triffst|traf|hat getroffen
vergessen|to forget|vergisst|vergaß|hat vergessen
verlieren|to lose|verlierst|verlor|hat verloren
gewinnen|to win|gewinnst|gewann|hat gewonnen
bringen|to bring|bringst|brachte|hat gebracht
denken|to think|denkst|dachte|hat gedacht
kennen|to know (a person)|kennst|kannte|hat gekannt
wissen|to know (a fact)|weißt|wusste|hat gewusst
laufen|to run|läufst|lief|ist gelaufen
fliegen|to fly|fliegst|flog|ist geflogen
schwimmen|to swim|schwimmst|schwamm|ist geschwommen
steigen|to rise, to climb|steigst|stieg|ist gestiegen
fallen|to fall|fällst|fiel|ist gefallen
sterben|to die|stirbst|starb|ist gestorben
wachsen|to grow|wächst|wuchs|ist gewachsen
waschen|to wash|wäschst|wusch|hat gewaschen
tragen|to carry, to wear|trägst|trug|hat getragen
schneiden|to cut|schneidest|schnitt|hat geschnitten
singen|to sing|singst|sang|hat gesungen
springen|to jump|springst|sprang|ist gesprungen
sitzen|to sit|sitzt|saß|hat gesessen
stehen|to stand|stehst|stand|hat gestanden
verstehen|to understand|verstehst|verstand|hat verstanden
beginnen|to begin|beginnst|begann|hat begonnen
bekommen|to get|bekommst|bekam|hat bekommen
schließen|to close|schließt|schloss|hat geschlossen
ziehen|to pull|ziehst|zog|hat gezogen
bitten|to ask for|bittest|bat|hat gebeten
bieten|to offer|bietest|bot|hat geboten
leihen|to lend, to borrow|leihst|lieh|hat geliehen
lügen|to lie|lügst|log|hat gelogen
schweigen|to be silent|schweigst|schwieg|hat geschwiegen
werfen|to throw|wirfst|warf|hat geworfen
empfehlen|to recommend|empfiehlst|empfahl|hat empfohlen
entscheiden|to decide|entscheidest|entschied|hat entschieden
unterschreiben|to sign|unterschreibst|unterschrieb|hat unterschrieben
verzeihen|to forgive|verzeihst|verzieh|hat verziehen
gelten|to be valid|giltst|galt|hat gegolten
erschrecken|to get a shock|erschrickst|erschrak|ist erschrocken
verschwinden|to disappear|verschwindest|verschwand|ist verschwunden`;
