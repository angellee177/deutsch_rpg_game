/* ---------- Words by course chapter ----------
   A2: the Lernwortschatz of the 12 chapters of Netzwerk A2. B1: the topics of the 12 lessons of Kontext B1+.
   One entry is German/plural=English. n: nouns, v: verbs, a: adjectives, x: other words.
   A word that the game already has is not added twice; it then simply belongs to the chapter, too. */
const CHAPTER_WORDS = {
  A1: {
    title: 'Food and cooking',
    n: `der Durst=thirst; der Hunger=hunger; das Geschirr=dishes, crockery; das Kochbuch/Kochbücher=cookbook; die Pfanne/Pfannen=frying pan; das Sieb/Siebe=sieve; der Topf/Töpfe=pot; die Bohne/Bohnen=bean; die Currywurst/Currywürste=curry sausage; die Kantine/Kantinen=canteen; das Rindfleisch=beef; die Zitrone/Zitronen=lemon; die Verabredung/Verabredungen=date, arrangement; das Fernsehen=television; die Dunkelheit=darkness; der Eindruck/Eindrücke=impression; die Erfahrung/Erfahrungen=experience; das Erlebnis/Erlebnisse=event you experience; der Gedanke/Gedanken=thought; der Geruch/Gerüche=smell; das Licht/Lichter=light; das Menü/Menüs=set meal; die Sorge/Sorgen=worry; der Gegenstand/Gegenstände=object; der Kleber/Kleber=glue; das Parfüm/Parfüms=perfume; der Sinn/Sinne=sense`,
    v: `decken=to set (the table); schälen=to peel; schneiden=to cut; spülen=to wash up; waschen=to wash; aufessen=to eat up; rübergeben=to pass (something over); sich ärgern=to be annoyed; sich aufregen=to get upset; sich ausruhen=to rest; sich beeilen=to hurry; sich freuen=to be happy; sich hinsetzen=to sit down; sich langweilen=to be bored; stören=to disturb; sich treffen=to meet up; sich umziehen=to change clothes; benutzen=to use; fühlen=to feel; führen=to lead; sich gewöhnen=to get used (to); riechen=to smell; vorbereiten=to prepare; begründen=to give reasons for; begrüßen=to greet; raten=to guess, to advise; rauchen=to smoke; vermuten=to suppose`,
    a: `bitter=bitter; fett=fatty; lecker=delicious; salzig=salty; sauer=sour; scharf=spicy; süß=sweet; blind=blind; erlaubt=allowed; schwierig=difficult; traurig=sad; egal=all the same; gemeinsam=together, joint`,
    x: `doch=yes, I do (after a negative question); nachher=afterwards; unterwegs=on the way`
  },
  A2: {
    title: 'School and studies',
    n: `die Klasse/Klassen=class; das Klassenzimmer/Klassenzimmer=classroom; die Hausaufgabe/Hausaufgaben=homework task; die Schuluniform/Schuluniformen=school uniform; die Stunde/Stunden=hour, lesson; der Stundenplan/Stundenpläne=timetable (school); der Unterricht=lessons, teaching; die Pause/Pausen=break; die Ferien=school holidays; das Fach/Fächer=school subject; die Geschichte/Geschichten=history, story; die Kunst/Künste=art; die Fremdsprache/Fremdsprachen=foreign language; das Lieblingsfach/Lieblingsfächer=favourite subject; die Note/Noten=mark, grade; das Zeugnis/Zeugnisse=school report; der Fehler/Fehler=mistake; die Prüfung/Prüfungen=exam; der Test/Tests=test; der Abendkurs/Abendkurse=evening course; die Ausbildung/Ausbildungen=vocational training; das Berufsleben=working life; die Berufsschule/Berufsschulen=vocational school; die Karriere/Karrieren=career; der Kontakt/Kontakte=contact; die Lehre/Lehren=apprenticeship; das Praktikum/Praktika=internship; der Plan/Pläne=plan; die Vorbereitung/Vorbereitungen=preparation; die Zukunft=future; die Universität/Universitäten=university; das Seminar/Seminare=seminar; das Semester/Semester=semester; der Professor/Professoren=professor; die Vorlesung/Vorlesungen=lecture; die Grundschule/Grundschulen=primary school; das Gymnasium/Gymnasien=academic secondary school; das Abitur=school-leaving exam for university; der Abschluss/Abschlüsse=qualification, degree; das Internat/Internate=boarding school; die Ausstellung/Ausstellungen=exhibition; der Besuch/Besuche=visit; der Tipp/Tipps=tip; die Erinnerung/Erinnerungen=memory`,
    v: `korrigieren=to correct; abschließen=to complete, to lock; hängen=to hang; liegen=to lie (flat); legen=to lay down; stehen=to stand; stellen=to put (upright); ausgeben=to spend (money); aufstehen=to get up; ausschlafen=to sleep in; sich erinnern=to remember; sich wundern=to be surprised`,
    a: `erwachsen=grown-up; günstig=cheap; lustig=funny`,
    x: `anders=differently`
  },
  A3: {
    title: 'Media and films',
    n: `der Bildschirm/Bildschirme=screen; der Drucker/Drucker=printer; das Laufwerk/Laufwerke=disk drive; der Lautsprecher/Lautsprecher=loudspeaker; die Maus/Mäuse=mouse; das Tablet/Tablets=tablet; die Tastatur/Tastaturen=keyboard; die Datei/Dateien=file; das Fernsehgerät/Fernsehgeräte=TV set; die Spielekonsole/Spielekonsolen=games console; das Radio/Radios=radio; die Komödie/Komödien=comedy; der Regisseur/Regisseure=film director; die Romanze/Romanzen=romance; der Schauspieler/Schauspieler=actor; der Thriller/Thriller=thriller; der Zuschauer/Zuschauer=viewer; der Ausländer/Ausländer=foreigner; der Fotograf/Fotografen=photographer; die Heimat=home (where you come from); der Konflikt/Konflikte=conflict; die Lösung/Lösungen=solution; das Papier/Papiere=paper; das Produkt/Produkte=product; die Umfrage/Umfragen=survey; das Vorurteil/Vorurteile=prejudice`,
    v: `anklicken=to click on; anmachen=to switch on; ausmachen=to switch off; herunterladen=to download; drucken=to print; kopieren=to copy; recherchieren=to research; senden=to send; speichern=to save (a file); fernsehen=to watch TV; aufpassen=to be careful; lachen=to laugh; weinen=to cry; verbringen=to spend (time)`,
    a: `realistisch=realistic; spannend=exciting; fremd=strange, unknown; gefährlich=dangerous; neugierig=curious; nützlich=useful; praktisch=practical; sympathisch=likeable; vorsichtig=careful`,
    x: `selten=rarely; ein bisschen=a little; genauso=just as; überall=everywhere; zurzeit=at the moment`
  },
  A4: {
    title: 'Celebrations and feelings',
    n: `die Blume/Blumen=flower; der Blumenstrauß/Blumensträuße=bunch of flowers; das Ereignis/Ereignisse=event; die Feier/Feiern=celebration; die Geburt/Geburten=birth; die Hochzeit/Hochzeiten=wedding; das Jubiläum/Jubiläen=anniversary; der Ring/Ringe=ring; der Glückwunsch/Glückwünsche=congratulations; die Angst/Ängste=fear; die Freundschaft/Freundschaften=friendship; das Gefühl/Gefühle=feeling; das Glück=luck, happiness; die Kindheit=childhood; die Liebe=love; das Pech=bad luck; die Sehnsucht/Sehnsüchte=longing; das Feuerwerk/Feuerwerke=fireworks; das Stadtfest/Stadtfeste=town festival; die Veranstaltung/Veranstaltungen=public event; die Band/Bands=band; das Lied/Lieder=song; die Melodie/Melodien=melody; der Musikstil/Musikstile=style of music; die Ankunft=arrival; das Ausland=foreign countries; das Wohnheim/Wohnheime=student residence; der Grund/Gründe=reason; der Kreis/Kreise=circle`,
    v: `anbieten=to offer; bekommen=to get, to receive; heiraten=to marry; gratulieren=to congratulate; wünschen=to wish; sich bedanken=to say thank you; danken=to thank; stattfinden=to take place; teilnehmen=to take part; klingen=to sound; erzählen=to tell; abwechseln=to alternate; fallen=to fall; warten=to wait; wegfahren=to go away (by vehicle)`,
    a: `wunderbar=wonderful; ärgerlich=annoying; aufregend=thrilling; böse=angry, evil; fröhlich=cheerful; gestresst=stressed; unglücklich=unhappy; nervös=nervous; peinlich=embarrassing; historisch=historical; ordentlich=tidy; schlimm=bad; überrascht=surprised; freundlich=friendly; hilfsbereit=helpful; interessiert=interested; beliebt=popular; verschieden=different, various; zahlreich=numerous`,
    x: `schade=what a pity; nirgends=nowhere; niemand=nobody`
  },
  A5: {
    title: 'Jobs and train journeys',
    n: `der Anwalt/Anwälte=lawyer; der Friseur/Friseure=hairdresser; der Grafiker/Grafiker=graphic designer; der Tischler/Tischler=carpenter; der Vermieter/Vermieter=landlord; der Kamm/Kämme=comb; die Schere/Scheren=scissors; die Abfahrt/Abfahrten=departure (train, bus); das Abteil/Abteile=train compartment; die Auskunft/Auskünfte=piece of information; der Bahnsteig/Bahnsteige=platform; die Durchsage/Durchsagen=announcement; der Fahrgast/Fahrgäste=passenger; der Fahrplan/Fahrpläne=timetable (transport); der Gang/Gänge=aisle, corridor; die Geschäftsreise/Geschäftsreisen=business trip; das Gleis/Gleise=track; die Hinfahrt/Hinfahrten=outward journey; die Rückfahrt/Rückfahrten=return journey; der Platz/Plätze=seat, square; der Schalter/Schalter=counter, switch; das Schild/Schilder=sign; der Waggon/Waggons=railway carriage; die Ermäßigung/Ermäßigungen=price reduction; die Sehenswürdigkeit/Sehenswürdigkeiten=tourist sight; der Senior/Senioren=senior citizen; der Anfang/Anfänge=beginning; die Autobahn/Autobahnen=motorway; der Berufswechsel/Berufswechsel=career change; die Freiheit/Freiheiten=freedom; der Lastwagen/Lastwagen=lorry; der Traum/Träume=dream; das Blatt/Blätter=sheet, leaf; die Durchwahl/Durchwahlen=direct extension number; die Nachricht/Nachrichten=message; die Ruhe=quiet, peace; der Austausch=exchange; die Fähigkeit/Fähigkeiten=ability; die Flexibilität=flexibility; die Position/Positionen=position; die Sicherheit=safety, security; die Teamarbeit=teamwork; die Internetverbindung/Internetverbindungen=internet connection`,
    v: `föhnen=to blow-dry; ankommen=to arrive; reservieren=to reserve; genießen=to enjoy; bereuen=to regret; erfüllen=to fulfil; gründen=to found; tauschen=to swap; ausrichten=to pass on (a message); ausschalten=to turn off; hinterlassen=to leave (a message); sich konzentrieren=to concentrate; lächeln=to smile; verbinden=to connect; vergessen=to forget; zurückrufen=to call back; betreuen=to look after; existieren=to exist; freihaben=to have time off; zurechtkommen=to manage, to cope`,
    a: `direkt=direct; aktuell=current; bekannt=well known; geschlossen=closed; großartig=great, magnificent; hübsch=pretty; verrückt=crazy; arbeitslos=unemployed; erfolgreich=successful; kreativ=creative; deutlich=clear (easy to hear); erreichbar=reachable; freiwillig=voluntary; selbstständig=independent; eigen=own`,
    x: `früher=in the past; plötzlich=suddenly`
  },
  A6: {
    title: 'Traffic and travel',
    n: `der Abflug/Abflüge=take-off, departure (plane); die Ampel/Ampeln=traffic light; der Anschluss/Anschlüsse=connection (train); die Baustelle/Baustellen=construction site; das Benzin=petrol; die Garage/Garagen=garage; die Kreuzung/Kreuzungen=crossroads; das Kennzeichen/Kennzeichen=number plate; der Motor/Motoren=engine; die Panne/Pannen=breakdown; das Parkhaus/Parkhäuser=multi-storey car park; der Parkplatz/Parkplätze=parking space; der Reifen/Reifen=tyre; die Reparatur/Reparaturen=repair; der Stau/Staus=traffic jam; die Tankstelle/Tankstellen=petrol station; der Wagen/Wagen=car; die Versicherung/Versicherungen=insurance; der Ausgang/Ausgänge=exit; der Spielplatz/Spielplätze=playground; der Weg/Wege=way, path; die Richtung/Richtungen=direction; die Strecke/Strecken=route, distance; der Verkehr=traffic; das Verkehrsmittel/Verkehrsmittel=means of transport; die Verspätung/Verspätungen=delay; das Ziel/Ziele=destination, goal; das Angebot/Angebote=offer; die Gebühr/Gebühren=fee; das Mitglied/Mitglieder=member; der Vertrag/Verträge=contract; die Begegnung/Begegnungen=encounter; das Ersatzteil/Ersatzteile=spare part; die Landkarte/Landkarten=map; das Notizbuch/Notizbücher=notebook; der Pass/Pässe=passport; die Wäsche=laundry; das Werkzeug/Werkzeuge=tool; der Nachteil/Nachteile=disadvantage; der Vorteil/Vorteile=advantage; der Durchschnitt/Durchschnitte=average; die Kamera/Kameras=camera; der Schlüssel/Schlüssel=key`,
    v: `bremsen=to brake; abfliegen=to take off; dauern=to last, to take (time); erreichen=to reach; landen=to land; parken=to park; pendeln=to commute; tanken=to fill up with petrol; verpassen=to miss (a train); abholen=to pick up; leihen=to borrow, to lend; mieten=to rent; unterschreiben=to sign; denken=to think; meinen=to mean, to have an opinion; einschalten=to turn on; funktionieren=to work, to function; installieren=to install; sich kümmern=to take care (of)`,
    a: `besetzt=occupied; weit=far; flexibel=flexible; einfach=simple; einverstanden=in agreement; kühl=cool; täglich=daily; unmöglich=impossible; möglich=possible; wach=awake`,
    x: `zu Fuß=on foot; rückwärts=backwards; vorwärts=forwards; entlang=along; außerdem=besides, also; übermorgen=the day after tomorrow`
  },
  A7: {
    title: 'Learning and presenting',
    n: `die Disziplin=discipline; die Erholung=rest, recovery; der Prüfer/Prüfer=examiner; der Stoff=subject matter; der Trick/Tricks=trick; der Zeitplan/Zeitpläne=schedule; der Auftrag/Aufträge=order, job to do; die Gebärdensprache/Gebärdensprachen=sign language; das Drehbuch/Drehbücher=film script; die Kommunikation=communication; die Konferenz/Konferenzen=conference; der Tagesablauf/Tagesabläufe=daily routine; der Übersetzer/Übersetzer=translator; die Generation/Generationen=generation; die Aushilfe/Aushilfen=temporary helper; der Preis/Preise=price, prize; die Reportage/Reportagen=report (radio, TV); der Wert/Werte=value; die Einleitung/Einleitungen=introduction; der Hauptteil/Hauptteile=main part; der Schluss/Schlüsse=conclusion; die Gliederung/Gliederungen=outline, structure; der Punkt/Punkte=point; der Zuhörer/Zuhörer=listener; das Ding/Dinge=thing; die Gitarre/Gitarren=guitar; die Grippe/Grippen=flu; das Standesamt/Standesämter=registry office; die Untersuchung/Untersuchungen=examination (doctor)`,
    v: `belohnen=to reward; einhalten=to keep to (a plan); sich entspannen=to relax; kapieren=to get it, to understand; lösen=to solve; motivieren=to motivate; nachfragen=to ask again; verschieben=to postpone; dolmetschen=to interpret (languages); faszinieren=to fascinate; vortragen=to present (a talk); begleiten=to accompany; sorgen=to make sure, to provide`,
    a: `gerecht=fair; konsequent=consistent; mündlich=oral; schriftlich=in writing; abwechslungsreich=varied; einsam=lonely; freiberuflich=freelance; gehörlos=deaf; dringend=urgent; knapp=scarce, tight; komplett=complete; tief=deep; ruhig=calm, quiet`,
    x: `denn=because (main clause follows); übrigens=by the way`
  },
  A8: {
    title: 'Sport and nature',
    n: `der Fallschirm/Fallschirme=parachute; der Helm/Helme=helmet; die Kondition=stamina; die Luft=air; der Muskel/Muskeln=muscle; der Schneeschuh/Schneeschuhe=snowshoe; der Sportschuh/Sportschuhe=trainer (shoe); die Taucherbrille/Taucherbrillen=diving mask; die Chance/Chancen=chance; der Fan/Fans=fan; die Mannschaft/Mannschaften=team; der Sportler/Sportler=athlete; das Spiel/Spiele=game, match; der Sieg/Siege=victory; die Niederlage/Niederlagen=defeat; der Star/Stars=star (famous person); das Tor/Tore=goal, gate; das Vorbild/Vorbilder=role model; der Vorschlag/Vorschläge=suggestion; die Lust=desire (to do something); die Aufgabe/Aufgaben=task; der Behälter/Behälter=container; die Dose/Dosen=tin, can; das Gelände=terrain; das Grad/Grade=degree (temperature); die Höhle/Höhlen=cave; das Loch/Löcher=hole; die Natur=nature; die Pflanze/Pflanzen=plant; das Plastik=plastic; der Schatz/Schätze=treasure; die Temperatur/Temperaturen=temperature; das Versteck/Verstecke=hiding place; das Tier/Tiere=animal; der Wald/Wälder=forest`,
    v: `anspannen=to tense; entspannen=to loosen, to relax (muscles); fliegen=to fly; reiten=to ride (a horse); springen=to jump; tauchen=to dive; klettern=to climb; gewinnen=to win; verlieren=to lose; schießen=to shoot; halten=to hold; sich verabreden=to arrange to meet; vorschlagen=to suggest; verstecken=to hide; kaputtgehen=to break; versuchen=to try`,
    a: `fit=fit; sportlich=sporty; berühmt=famous; toll=great; wahr=true; wasserdicht=waterproof`,
    x: `deshalb=therefore; trotzdem=nevertheless`
  },
  A9: {
    title: 'Homes, neighbours and pets',
    n: `der Bauernhof/Bauernhöfe=farm; das Dorf/Dörfer=village; der Einwohner/Einwohner=inhabitant; die Ferienwohnung/Ferienwohnungen=holiday flat; das Hausboot/Hausboote=houseboat; der Stadtrand/Stadtränder=outskirts; der Aufzug/Aufzüge=lift; das Dach/Dächer=roof; der Eingang/Eingänge=entrance; der Keller/Keller=cellar; der Strom=electricity; das Treppenhaus/Treppenhäuser=staircase; der Quadratmeter/Quadratmeter=square metre; die Bitte/Bitten=favour you ask for; der Briefkasten/Briefkästen=letter box; das Feuer/Feuer=fire; die Feuerwehr=fire brigade; der Hausmeister/Hausmeister=caretaker; die Haustür/Haustüren=front door; der Kinderwagen/Kinderwagen=pram; der Müll=rubbish; die Mülltonne/Mülltonnen=dustbin; die Ordnung=order, tidiness; das Päckchen/Päckchen=small parcel; der Umzug/Umzüge=move (house); die Ente/Enten=duck; das Haustier/Haustiere=pet; die Kuh/Kühe=cow; das Schwein/Schweine=pig; der Schwan/Schwäne=swan; der Bleistift/Bleistifte=pencil; die Breite/Breiten=width; die Fläche/Flächen=area, surface; der Haushalt/Haushalte=household; die Länge/Längen=length; die Spülmaschine/Spülmaschinen=dishwasher; der Strand/Strände=beach; die Wolke/Wolken=cloud`,
    v: `bauen=to build; gehören=to belong to; renovieren=to renovate; vermieten=to rent out; abstellen=to park, to put down; sich beschweren=to complain; erlauben=to allow; gießen=to water (plants), to pour; putzen=to clean; stinken=to stink; sich anmelden=to register; einziehen=to move in; packen=to pack; sich verabschieden=to say goodbye; sich verirren=to get lost; bellen=to bark; füttern=to feed; merken=to notice; sich unterhalten=to chat; versprechen=to promise`,
    a: `bewohnt=inhabited; entfernt=away, distant; eng=narrow; möbliert=furnished; leise=quiet (not loud); trocken=dry; verboten=forbidden; elektrisch=electric; genial=brilliant`,
    x: `zufällig=by chance; etwas=something, a little; kaum=hardly`
  },
  A10: {
    title: 'Music, art and tickets',
    n: `das Budget/Budgets=budget; der Hauptdarsteller/Hauptdarsteller=lead actor; die Rolle/Rollen=role; der Chor/Chöre=choir; der Musiker/Musiker=musician; die Oper/Opern=opera; der Sänger/Sänger=singer; der Solist/Solisten=soloist; der Autor/Autoren=author; die Verfilmung/Verfilmungen=film version; der Fernsehturm/Fernsehtürme=television tower; die Führung/Führungen=guided tour; das Konzerthaus/Konzerthäuser=concert hall; das Schloss/Schlösser=castle, lock; der Tourist/Touristen=tourist; die Karte/Karten=ticket, card; die Kasse/Kassen=ticket desk, checkout; das Konto/Konten=bank account; die Kreditkarte/Kreditkarten=credit card; die Mehrwertsteuer=value-added tax; die Quittung/Quittungen=receipt; der Rabatt/Rabatte=discount; der Sitzplatz/Sitzplätze=seat (not standing); der Stehplatz/Stehplätze=standing place; die Überweisung/Überweisungen=bank transfer; der Kontrolleur/Kontrolleure=ticket inspector; der Schirm/Schirme=umbrella; die Aussage/Aussagen=statement; das Medium/Medien=medium; die Moderatorin/Moderatorinnen=presenter (woman); das Programm/Programme=programme; die Sendung/Sendungen=TV or radio show; das Stück/Stücke=piece, play; der Witz/Witze=joke; das Interesse/Interessen=interest; der Maler/Maler=painter; die Ecke/Ecken=corner; die Mitte=middle; der Vordergrund/Vordergründe=foreground; der Hintergrund/Hintergründe=background; die Entscheidung/Entscheidungen=decision; der König/Könige=king; die Realität/Realitäten=reality`,
    v: `erscheinen=to appear, to be published; überweisen=to transfer (money); verkaufen=to sell; abgeben=to hand in; verdienen=to earn; malen=to paint`,
    a: `ausverkauft=sold out; bar=in cash; glatt=smooth; privat=private; abstrakt=abstract; bunt=colourful; dumm=stupid; jährlich=yearly`,
    x: `netto=net (after tax); links=on the left; rechts=on the right; oben=at the top; unten=at the bottom; vorne=at the front; hinten=at the back; alles=everything; nichts=nothing; jemand=somebody`
  },
  A11: {
    title: 'Stages of life and time',
    n: `die Enkelin/Enkelinnen=granddaughter; die Fete/Feten=party; das Heimweh=homesickness; die Welt/Welten=world; der Ausflug/Ausflüge=day trip; die Stimmung/Stimmungen=mood, atmosphere; die Mittagspause/Mittagspausen=lunch break; der Ratschlag/Ratschläge=piece of advice; das Abenteuer/Abenteuer=adventure; die Kerze/Kerzen=candle; die Zeitreise/Zeitreisen=journey through time; das Sprichwort/Sprichwörter=proverb; die Enttäuschung/Enttäuschungen=disappointment; die Geduld=patience; das Gold=gold; das Gras/Gräser=grass; die Wunde/Wunden=wound; der Alkohol=alcohol; das Blut=blood; der Kiosk/Kioske=kiosk; die Rose/Rosen=rose`,
    v: `backen=to bake; sich engagieren=to be actively involved; sich entschuldigen=to apologise; unternehmen=to do (an activity); lügen=to lie (not tell the truth); sparen=to save (money); sterben=to die; erledigen=to deal with, to get done; klingeln=to ring; losgehen=to set off, to start; streiten=to argue; weitergehen=to go on; beginnen=to begin; fließen=to flow; nutzen=to make use of; scheinen=to seem, to shine; vergehen=to pass (time); wachsen=to grow; ziehen=to pull; bluten=to bleed; diskutieren=to debate; sich interessieren=to be interested; schenken=to give (a present)`,
    a: `betrunken=drunk; pensioniert=retired; schwanger=pregnant; tot=dead; ständig=constant; hart=hard; kompliziert=complicated; effektiv=effective`,
    x: `eigentlich=actually`
  },
  A12: {
    title: 'Customs and politeness',
    n: `der Gast/Gäste=guest; die Gastfreundschaft=hospitality; der Gastgeber/Gastgeber=host; das Neujahr=New Year; der Ofen/Öfen=oven, stove; die Tradition/Traditionen=tradition; die Zeremonie/Zeremonien=ceremony; der Geselle/Gesellen=journeyman (trained craftsman); das Benehmen=behaviour; der Hausschuh/Hausschuhe=slipper; die Höflichkeit/Höflichkeiten=politeness; die Portion/Portionen=portion; die Regel/Regeln=rule; die Sache/Sachen=matter, thing; das Taschentuch/Taschentücher=handkerchief; die Anrede/Anreden=form of address; die Ausnahme/Ausnahmen=exception; die Distanz/Distanzen=distance; die Eigenschaft/Eigenschaften=characteristic; das Klischee/Klischees=cliché; der Quatsch=nonsense; die Industrie/Industrien=industry; die Qualität/Qualitäten=quality; die Wirtschaft=economy; das Thema/Themen=topic; die Zusammenfassung/Zusammenfassungen=summary`,
    v: `dazugehören=to be part of it; dekorieren=to decorate; rösten=to roast; anlassen=to keep on (shoes); beeindrucken=to impress; heißen=to be called, to mean; schlürfen=to slurp; umrühren=to stir; duzen=to say du to someone; siezen=to say Sie to someone; äußern=to express; zusammenfassen=to summarise; kriegen=to get (informal)`,
    a: `streng=strict; gierig=greedy; höflich=polite; unhöflich=impolite; klar=clear; normal=normal; traditionell=traditional; typisch=typical; sicher=sure, safe; unsicher=unsure; unzufrieden=dissatisfied; automatisch=automatic; befreundet=friends (with someone); generell=in general; korrekt=correct; passend=suitable; beleidigt=offended; persönlich=personal; unterschiedlich=different (from each other)`,
    x: `neulich=recently; überhaupt=at all; eher=rather; nämlich=namely, you see; schließlich=finally, after all`
  },
  B1: {
    title: 'Time and stress',
    n: `der Alltag=everyday life; die Gewohnheit/Gewohnheiten=habit; der Zeitdruck=time pressure; die Verschwendung=waste; das Jahrhundert/Jahrhunderte=century; der Rhythmus/Rhythmen=rhythm; die Gegenwart=present (time); die Vergangenheit=past (time); die Freizeitbeschäftigung/Freizeitbeschäftigungen=leisure activity; die Einstellung/Einstellungen=attitude, setting`,
    v: `sich verspäten=to be late; trödeln=to dawdle; einteilen=to divide up, to organise; verschwenden=to waste; hetzen=to rush; vereinbaren=to arrange, to agree; absagen=to cancel; sich leisten=to afford`,
    a: `hektisch=hectic; spontan=spontaneous; gelassen=calm, relaxed`,
    x: `rechtzeitig=in time; allmählich=gradually; mittlerweile=in the meantime`
  },
  B2: {
    title: 'Memory and learning',
    n: `das Gedächtnis/Gedächtnisse=memory (ability to remember); das Gehirn/Gehirne=brain; das Wissen=knowledge; die Fortbildung/Fortbildungen=further training; die Methode/Methoden=method; die Übung/Übungen=exercise, practice; der Zweck/Zwecke=purpose; die Neugier=curiosity; die Bildung=education; die Voraussetzung/Voraussetzungen=requirement`,
    v: `sich merken=to memorise; wiederholen=to repeat; nachschlagen=to look up (a word); beherrschen=to master; sich weiterbilden=to continue one’s education; aufgeben=to give up; auffallen=to stand out, to be noticed; beweisen=to prove`,
    a: `auswendig=by heart; lebenslang=lifelong; vergesslich=forgetful; gründlich=thorough; notwendig=necessary; imstande=able, capable`,
    x: `nebenbei=on the side`
  },
  B3: {
    title: 'Journeys and the environment',
    n: `der Aufenthalt/Aufenthalte=stay; die Unterkunft/Unterkünfte=accommodation; das Reiseziel/Reiseziele=travel destination; der Veranstalter/Veranstalter=organiser; das Gebirge/Gebirge=mountain range; die Küste/Küsten=coast; die Entfernung/Entfernungen=distance (between places); die Grenze/Grenzen=border, limit; der Flugverkehr=air traffic; die Erreichbarkeit=accessibility`,
    v: `aufbrechen=to set out; zurücklegen=to cover (a distance); entdecken=to discover; besichtigen=to visit (sights); übernachten=to stay overnight; stornieren=to cancel (a booking); sich einigen=to come to an agreement; zerstören=to destroy; verreisen=to go on a trip`,
    a: `umweltfreundlich=environmentally friendly; abgelegen=remote; überfüllt=overcrowded; unvergesslich=unforgettable`,
    x: `unterwegs=on the way; vermutlich=presumably`
  },
  B4: {
    title: 'Living in town and country',
    n: `der Mieter/Mieter=tenant; die Kaution/Kautionen=deposit; die Nebenkosten=additional costs; die Wohngemeinschaft/Wohngemeinschaften=shared flat; der Lärm=noise; die Umgebung/Umgebungen=surroundings; das Stockwerk/Stockwerke=floor, storey; die Einrichtung/Einrichtungen=furnishings; die Kiste/Kisten=box; der Schlafwandler/Schlafwandler=sleepwalker; die Hausordnung/Hausordnungen=house rules; das Grundstück/Grundstücke=plot of land`,
    v: `ausziehen=to move out; einrichten=to furnish; sortieren=to sort; wegwerfen=to throw away; heizen=to heat; besitzen=to own; sich wohlfühlen=to feel comfortable`,
    a: `gemütlich=cosy; ländlich=rural; geräumig=spacious; chaotisch=chaotic; abgeschlossen=locked, completed`,
    x: `nebenan=next door; draußen=outside`
  },
  B5: {
    title: 'Work and job applications',
    n: `die Bewerbung/Bewerbungen=job application; der Lebenslauf/Lebensläufe=CV; das Vorstellungsgespräch/Vorstellungsgespräche=job interview; der Arbeitgeber/Arbeitgeber=employer; der Angestellte/Angestellten=employee; die Überstunde/Überstunden=hour of overtime; die Kündigung/Kündigungen=notice, dismissal; das Einkommen/Einkommen=income; die Rente/Renten=pension; die Kenntnis/Kenntnisse=knowledge (of a field); die Branche/Branchen=industry sector; das Unternehmen/Unternehmen=company; die Kritik/Kritiken=criticism; das Arbeitsklima=working atmosphere; die Schicht/Schichten=shift, layer`,
    v: `sich bewerben=to apply for a job; einstellen=to employ, to adjust; leiten=to manage, to lead; erwerben=to acquire; klären=to clarify; loben=to praise; kritisieren=to criticise`,
    a: `beruflich=professional; berufstätig=working, employed; verantwortlich=responsible; befristet=temporary, fixed-term; zuverlässig=reliable`,
    x: `sofern=provided that`
  },
  B6: {
    title: 'Happiness and friendship',
    n: `das Vertrauen=trust; der Glückspilz/Glückspilze=lucky person; der Pechvogel/Pechvögel=unlucky person; die Laune/Launen=mood; die Stärke/Stärken=strength; die Schwäche/Schwächen=weakness; das Schicksal/Schicksale=fate; die Trauer=grief; die Wut=rage; die Freude/Freuden=joy; das Geheimnis/Geheimnisse=secret; der Zufall/Zufälle=coincidence; die Beziehung/Beziehungen=relationship (between people); das Verständnis=understanding`,
    v: `sich verlassen=to rely; sich verlieben=to fall in love; sich trennen=to separate; sich versöhnen=to make up (after an argument); vertrauen=to trust; umarmen=to hug; trösten=to comfort; sich aussprechen=to talk things out; schweigen=to be silent`,
    a: `zufrieden=satisfied; eifersüchtig=jealous; ehrlich=honest; dankbar=grateful; einzigartig=unique; optimistisch=optimistic`,
    x: `glücklicherweise=fortunately`
  },
  B7: {
    title: 'Shopping and advertising',
    n: `die Werbung/Werbungen=advertising; der Verbraucher/Verbraucher=consumer; die Marke/Marken=brand; die Ware/Waren=goods; die Garantie/Garantien=guarantee; die Reklamation/Reklamationen=complaint (about goods); der Umtausch=exchange (of goods); der Kunde/Kunden=customer; der Konsum=consumption; der Kassenbon/Kassenbons=till receipt; die Bestellung/Bestellungen=order (shopping); die Lieferung/Lieferungen=delivery; der Schaden/Schäden=damage; die Grafik/Grafiken=chart; die Schulden=debts`,
    v: `werben=to advertise; umtauschen=to exchange (goods); reklamieren=to complain about (goods); liefern=to deliver; teilen=to share; anschaffen=to buy (something lasting); herstellen=to produce; zunehmen=to grow in number, to put on weight; abnehmen=to decrease; erstatten=to refund`,
    a: `beschädigt=damaged; gebraucht=used, second-hand; überflüssig=unnecessary; kostenlos=free of charge; haltbar=durable`,
    x: `beinahe=almost`
  },
  B8: {
    title: 'Health and humour',
    n: `die Ernährung=nutrition, diet; das Lebensmittel/Lebensmittel=food item; die Bewegung/Bewegungen=movement, exercise; das Medikament/Medikamente=medicine; das Rezept/Rezepte=recipe, prescription; die Nebenwirkung/Nebenwirkungen=side effect; die Behandlung/Behandlungen=treatment; die Krankenkasse/Krankenkassen=health insurance company; der Schlaf=sleep; der Husten=cough; die Verletzung/Verletzungen=injury; der Humor=sense of humour; die Leistung/Leistungen=achievement, performance; die Entzündung/Entzündungen=inflammation`,
    v: `sich ernähren=to eat (a kind of diet); sich bewegen=to move; vorbeugen=to prevent (illness); behandeln=to treat; einnehmen=to take (medicine); sich verletzen=to hurt oneself; heilen=to heal; atmen=to breathe; husten=to cough; impfen=to vaccinate`,
    a: `ausgewogen=balanced; vegetarisch=vegetarian; vegan=vegan; schädlich=harmful; ansteckend=contagious; munter=lively, awake`,
    x: `nüchtern=sober, on an empty stomach`
  },
  B9: {
    title: 'Decisions and university',
    n: `die Wahl/Wahlen=choice, election; die Qual/Qualen=agony; die Möglichkeit/Möglichkeiten=possibility; der Zweifel/Zweifel=doubt; die Bedingung/Bedingungen=condition; der Studiengang/Studiengänge=degree course; die Bewerbungsfrist/Bewerbungsfristen=application deadline; das Stipendium/Stipendien=scholarship; die Folge/Folgen=consequence, episode; das Motiv/Motive=motive; der Rat=advice; das Risiko/Risiken=risk; die Beratung/Beratungen=consultation; der Studienplatz/Studienplätze=university place`,
    v: `sich entscheiden=to make up one’s mind; zögern=to hesitate; auswählen=to select; abwägen=to weigh up; bezweifeln=to doubt; beraten=to advise; sich einschreiben=to enrol; verzichten=to do without; wagen=to dare; zweifeln=to have doubts`,
    a: `endgültig=final; spontan=spontaneous; vernünftig=sensible; riskant=risky; entschlossen=determined`,
    x: `voraussichtlich=probably, expected; möglicherweise=possibly`
  },
  B10: {
    title: 'Living together and new beginnings',
    n: `der Zusammenhalt=solidarity; die Gemeinschaft/Gemeinschaften=community; die Rücksicht=consideration; der Respekt=respect; die Toleranz=tolerance; das Missverständnis/Missverständnisse=misunderstanding; der Flüchtling/Flüchtlinge=refugee; die Behörde/Behörden=public authority; die Staatsangehörigkeit/Staatsangehörigkeiten=nationality; die Integration=integration; das Ehrenamt/Ehrenämter=voluntary work; die Kultur/Kulturen=culture; die Minderheit/Minderheiten=minority; der Verein/Vereine=club, association`,
    v: `sich einleben=to settle in; auswandern=to emigrate; unterstützen=to support; sich verständigen=to communicate; respektieren=to respect; spenden=to donate; beantragen=to apply for (officially); verlangen=to demand; sich anpassen=to adapt; gelingen=to succeed, to work out`,
    a: `ehrenamtlich=voluntary (unpaid); hilfsbereit=helpful; ungewohnt=unfamiliar; tolerant=tolerant; gegenseitig=mutual`,
    x: `untereinander=among themselves`
  },
  B11: {
    title: 'Climate and environment',
    n: `der Klimawandel=climate change; der Umweltschutz=environmental protection; die Energie/Energien=energy; der Abfall/Abfälle=waste (rubbish); die Verpackung/Verpackungen=packaging; der Rohstoff/Rohstoffe=raw material; die Hitze=heat; das Hochwasser/Hochwasser=flood; die Dürre/Dürren=drought; der Meeresspiegel=sea level; die Verschmutzung/Verschmutzungen=pollution; die Baumwolle=cotton; die Maßnahme/Maßnahmen=measure, step; das Kraftwerk/Kraftwerke=power station; das Treibhausgas/Treibhausgase=greenhouse gas`,
    v: `verbrauchen=to use up; sich erwärmen=to get warmer; verschmutzen=to pollute; recyceln=to recycle; trennen=to sort (rubbish), to divide; retten=to rescue; verringern=to reduce; aussterben=to die out; empfehlen=to recommend; steigen=to rise; sinken=to sink, to fall`,
    a: `erneuerbar=renewable; giftig=poisonous; klimaneutral=climate-neutral; künstlich=artificial`,
    x: `weltweit=worldwide`
  },
  B12: {
    title: 'Technology and the future',
    n: `die Forschung/Forschungen=research; die Erfindung/Erfindungen=invention; das Weltall=outer space; die Rakete/Raketen=rocket; der Roboter/Roboter=robot; die Technik/Techniken=technology; die KI=artificial intelligence, AI; das Gerät/Geräte=device; die Anleitung/Anleitungen=instructions; der Akku/Akkus=rechargeable battery; der Datenschutz=data protection; die Entwicklung/Entwicklungen=development; das Vorhaben/Vorhaben=plan, project; die Bewertung/Bewertungen=review, rating; der Wissenschaftler/Wissenschaftler=scientist`,
    v: `erfinden=to invent; entwickeln=to develop; forschen=to do research; steuern=to steer, to control; ersetzen=to replace; aufladen=to charge (a battery); bedienen=to operate, to serve; vorhersagen=to predict; nachahmen=to imitate; ermöglichen=to make possible`,
    a: `intelligent=intelligent; drahtlos=wireless; technisch=technical; umständlich=laborious, awkward; biegsam=flexible (bends easily); lernfähig=able to learn`,
    x: `künftig=in future; sowohl=both (… and)`
  }
};
