#!/usr/bin/env node
/**
 * Seed script for Kapitel data: 12 Netzwerk Neu A1 chapters with vocabulary,
 * exercises and sentences. All content is original — only the word lists and
 * topic order come from the textbook.
 *
 * Usage:
 *   SUPABASE_URL=... SUPABASE_KEY=... node tools/seed-kapitel.mjs
 */
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_KEY;
if (!SUPABASE_URL || !SUPABASE_KEY) {
  console.error('Set SUPABASE_URL and SUPABASE_KEY (service_role) environment variables.');
  process.exit(1);
}
const db = createClient(SUPABASE_URL, SUPABASE_KEY);

async function insert(table, rows) {
  if (!rows.length) return;
  for (let i = 0; i < rows.length; i += 500) {
    const { error } = await db.from(table).insert(rows.slice(i, i + 500));
    if (error) { console.error(`  ERROR ${table}:`, error.message); throw error; }
  }
  console.log(`  ${table}: ${rows.length} rows`);
}

/* ================================================================
   KAPITEL DEFINITIONS
   ================================================================ */
const KAPITEL = [
  { id: 'K1', number: 1, title_de: 'Guten Tag!', title_en: 'Hello!', area: 0,
    wortschatz: ['Zahlen 1-20', 'Länder', 'Sprachen'], grammatik: ['W-Frage', 'Personalpronomen', 'Aussagesatz'] },
  { id: 'K2', number: 2, title_de: 'Freunde, Kollegen und ich', title_en: 'Friends, colleagues and me', area: 0,
    wortschatz: ['Hobbys', 'Wochentage', 'Berufe'], grammatik: ['Unregelm. Verben', 'Ja/Nein-Frage', 'Artikel', 'haben/sein'] },
  { id: 'K3', number: 3, title_de: 'In Hamburg', title_en: 'In Hamburg', area: 0,
    wortschatz: ['Plätze', 'Gebäude', 'Verkehrsmittel', 'Richtungen'], grammatik: ['ein/eine', 'kein/keine', 'Imperativ'] },
  { id: 'K4', number: 4, title_de: 'Guten Appetit!', title_en: 'Enjoy your meal!', area: 0,
    wortschatz: ['Mahlzeiten', 'Lebensmittel', 'Getränke'], grammatik: ['Akkusativ', 'mögen/möchten'] },
  { id: 'K5', number: 5, title_de: 'Alltag und Familie', title_en: 'Daily life and family', area: 1,
    wortschatz: ['Tagesablauf', 'Uhrzeiten', 'Familie'], grammatik: ['Possessivartikel', 'Modalverben', 'Satzklammer'] },
  { id: 'K6', number: 6, title_de: 'Zeit mit Freunden', title_en: 'Time with friends', area: 1,
    wortschatz: ['Freizeitaktivitäten', 'Essen', 'Veranstaltungen'], grammatik: ['trennbare Verben', 'Personalpronomen Akk.', 'Präteritum war/hatte'] },
  { id: 'K7', number: 7, title_de: 'Arbeitsalltag', title_en: 'Work routine', area: 1,
    wortschatz: ['Büroalltag', 'Ortsangaben', 'Bank', 'Medien'], grammatik: ['und/oder/aber', 'Artikel im Dativ', 'mit + Dativ'] },
  { id: 'K8', number: 8, title_de: 'Fit und gesund', title_en: 'Fit and healthy', area: 1,
    wortschatz: ['Körperteile', 'Krankheiten', 'Medikamente'], grammatik: ['Imperativ du/ihr/Sie', 'sollen/müssen/dürfen'] },
  { id: 'K9', number: 9, title_de: 'Meine Wohnung', title_en: 'My flat', area: 2,
    wortschatz: ['Zimmer', 'Möbel', 'Farben', 'Wohnformen'], grammatik: ['sein+Adjektiv', 'in+Akkusativ', 'Wechselpräpositionen'] },
  { id: 'K10', number: 10, title_de: 'Studium und Beruf', title_en: 'Studies and work', area: 2,
    wortschatz: ['Berufe', 'Arbeitsorte', 'Studium'], grammatik: ['Perfekt', 'Partizip II', 'haben/sein im Perfekt'] },
  { id: 'K11', number: 11, title_de: 'Die Jacke gefällt mir!', title_en: 'I like the jacket!', area: 2,
    wortschatz: ['Kleidung', 'im Kaufhaus', 'Geschäfte'], grammatik: ['Welcher/dieser', 'Personalpron. Dativ', 'gefallen+Dativ'] },
  { id: 'K12', number: 12, title_de: 'Ab in den Urlaub!', title_en: 'Off on holiday!', area: 2,
    wortschatz: ['Urlaubsarten', 'Reiseziele', 'Wetter'], grammatik: ['Pronomen man', 'denn', 'Fragewörter Wer/Wen/Wem'] }
];

/* ================================================================
   KAPITEL WORDS — Lernwortschatz per chapter
   All original, inspired by Netzwerk topics. ~25 words per chapter.
   ================================================================ */
const WORDS = {
  K1: [
    ['', 'hallo', 'hello', '', 'x'], ['', 'tschüss', 'goodbye', '', 'x'],
    ['', 'guten Tag', 'good day', '', 'x'], ['', 'guten Abend', 'good evening', '', 'x'],
    ['der', 'Name', 'name', 'Namen'], ['die', 'Telefonnummer', 'phone number', 'Telefonnummern'],
    ['die', 'E-Mail', 'email', 'E-Mails'], ['das', 'Alphabet', 'alphabet', 'Alphabete'],
    ['die', 'Sprache', 'language', 'Sprachen'], ['das', 'Land', 'country', 'Länder'],
    ['die', 'Nummer', 'number', 'Nummern'], ['die', 'Adresse', 'address', 'Adressen'],
    ['', 'heißen', 'to be called', '', 'v'], ['', 'kommen', 'to come', '', 'v'],
    ['', 'wohnen', 'to live (reside)', '', 'v'], ['', 'sprechen', 'to speak', '', 'v'],
    ['', 'buchstabieren', 'to spell', '', 'v'],
    ['', 'wie', 'how', '', 'x'], ['', 'was', 'what', '', 'x'],
    ['', 'woher', 'where from', '', 'x'], ['', 'ja', 'yes', '', 'x'], ['', 'nein', 'no', '', 'x'],
    ['', 'auch', 'also', '', 'x'], ['', 'und', 'and', '', 'x'], ['', 'oder', 'or', '', 'x']
  ],
  K2: [
    ['das', 'Hobby', 'hobby', 'Hobbys'], ['der', 'Sport', 'sport', ''],
    ['die', 'Musik', 'music', ''], ['der', 'Film', 'film', 'Filme'],
    ['der', 'Beruf', 'profession', 'Berufe'], ['der', 'Lehrer', 'teacher (m)', 'Lehrer'],
    ['die', 'Lehrerin', 'teacher (f)', 'Lehrerinnen'], ['der', 'Kollege', 'colleague (m)', 'Kollegen'],
    ['die', 'Kollegin', 'colleague (f)', 'Kolleginnen'],
    ['', 'spielen', 'to play', '', 'v'], ['', 'lesen', 'to read', '', 'v'],
    ['', 'kochen', 'to cook', '', 'v'], ['', 'tanzen', 'to dance', '', 'v'],
    ['', 'schwimmen', 'to swim', '', 'v'], ['', 'haben', 'to have', '', 'v'],
    ['', 'sein', 'to be', '', 'v'], ['', 'machen', 'to do / make', '', 'v'],
    ['der', 'Montag', 'Monday', ''], ['der', 'Dienstag', 'Tuesday', ''],
    ['der', 'Mittwoch', 'Wednesday', ''], ['der', 'Donnerstag', 'Thursday', ''],
    ['der', 'Freitag', 'Friday', ''], ['der', 'Samstag', 'Saturday', ''],
    ['der', 'Sonntag', 'Sunday', ''], ['', 'gern', 'gladly / with pleasure', '', 'x']
  ],
  K3: [
    ['der', 'Bahnhof', 'train station', 'Bahnhöfe'], ['die', 'Kirche', 'church', 'Kirchen'],
    ['das', 'Museum', 'museum', 'Museen'], ['die', 'Brücke', 'bridge', 'Brücken'],
    ['der', 'Hafen', 'harbour', 'Häfen'], ['der', 'Markt', 'market', 'Märkte'],
    ['die', 'Straße', 'street', 'Straßen'], ['der', 'Platz', 'square / place', 'Plätze'],
    ['der', 'Bus', 'bus', 'Busse'], ['die', 'U-Bahn', 'underground', 'U-Bahnen'],
    ['das', 'Fahrrad', 'bicycle', 'Fahrräder'], ['das', 'Auto', 'car (Auto)', 'Autos'],
    ['', 'fahren', 'to drive / travel', '', 'v'], ['', 'gehen', 'to go / walk', '', 'v'],
    ['', 'nehmen', 'to take', '', 'v'], ['', 'finden', 'to find', '', 'v'],
    ['', 'links', 'left', '', 'x'], ['', 'rechts', 'right', '', 'x'],
    ['', 'geradeaus', 'straight ahead', '', 'x'], ['', 'hier', 'here', '', 'x'],
    ['', 'dort', 'there', '', 'x'], ['', 'neben', 'next to', '', 'x'],
    ['', 'schön', 'beautiful', '', 'a'], ['', 'alt', 'old', '', 'a'],
    ['', 'neu', 'new', '', 'a']
  ],
  K4: [
    ['das', 'Frühstück', 'breakfast', ''], ['das', 'Mittagessen', 'lunch', ''],
    ['das', 'Abendessen', 'dinner', ''], ['die', 'Tomate', 'tomato', 'Tomaten'],
    ['die', 'Kartoffel', 'potato', 'Kartoffeln'], ['das', 'Ei', 'egg', 'Eier'],
    ['der', 'Kuchen', 'cake', 'Kuchen'], ['das', 'Gemüse', 'vegetables', ''],
    ['das', 'Obst', 'fruit', ''], ['der', 'Reis', 'rice', ''],
    ['die', 'Butter', 'butter', ''], ['der', 'Saft', 'juice', 'Säfte'],
    ['der', 'Tee', 'tea', 'Tees'], ['der', 'Kaffee', 'coffee', ''],
    ['', 'essen', 'to eat', '', 'v'], ['', 'trinken', 'to drink', '', 'v'],
    ['', 'mögen', 'to like', '', 'v'], ['', 'möchten', 'would like', '', 'v'],
    ['', 'bestellen', 'to order', '', 'v'], ['', 'bezahlen', 'to pay', '', 'v'],
    ['', 'lecker', 'delicious', '', 'a'], ['', 'süß', 'sweet', '', 'a'],
    ['', 'sauer', 'sour', '', 'a'], ['', 'scharf', 'spicy', '', 'a'],
    ['', 'hungrig', 'hungry', '', 'a']
  ],
  K5: [
    ['die', 'Familie', 'family', 'Familien'], ['die', 'Mutter', 'mother', 'Mütter'],
    ['der', 'Vater', 'father', 'Väter'], ['der', 'Bruder', 'brother', 'Brüder'],
    ['die', 'Schwester', 'sister', 'Schwestern'], ['die', 'Tochter', 'daughter', 'Töchter'],
    ['der', 'Sohn', 'son', 'Söhne'], ['die', 'Großmutter', 'grandmother', 'Großmütter'],
    ['die', 'Uhr', 'clock / watch', 'Uhren'], ['die', 'Stunde', 'hour', 'Stunden'],
    ['die', 'Minute', 'minute', 'Minuten'], ['der', 'Morgen', 'morning', ''],
    ['der', 'Nachmittag', 'afternoon', 'Nachmittage'], ['der', 'Abend', 'evening', 'Abende'],
    ['', 'aufstehen', 'to get up', '', 'v'], ['', 'frühstücken', 'to have breakfast', '', 'v'],
    ['', 'anfangen', 'to start', '', 'v'], ['', 'aufhören', 'to stop', '', 'v'],
    ['', 'müssen', 'must / to have to', '', 'v'], ['', 'können', 'can / to be able to', '', 'v'],
    ['', 'wollen', 'to want', '', 'v'],
    ['', 'früh', 'early', '', 'a'], ['', 'spät', 'late', '', 'a'],
    ['', 'immer', 'always', '', 'x'], ['', 'manchmal', 'sometimes', '', 'x']
  ],
  K6: [
    ['die', 'Einladung', 'invitation', 'Einladungen'], ['die', 'Party', 'party', 'Partys'],
    ['der', 'Geburtstag', 'birthday', 'Geburtstage'], ['das', 'Geschenk', 'present', 'Geschenke'],
    ['die', 'Veranstaltung', 'event', 'Veranstaltungen'], ['das', 'Konzert', 'concert', 'Konzerte'],
    ['das', 'Kino', 'cinema', 'Kinos'], ['das', 'Restaurant', 'restaurant', 'Restaurants'],
    ['', 'einladen', 'to invite', '', 'v'], ['', 'mitbringen', 'to bring along', '', 'v'],
    ['', 'anfangen', 'to begin', '', 'v'], ['', 'aufmachen', 'to open', '', 'v'],
    ['', 'anrufen', 'to call (phone)', '', 'v'], ['', 'einkaufen', 'to go shopping', '', 'v'],
    ['', 'fernsehen', 'to watch TV', '', 'v'],
    ['', 'zusammen', 'together', '', 'x'], ['', 'allein', 'alone', '', 'x'],
    ['', 'leider', 'unfortunately', '', 'x'], ['', 'natürlich', 'of course', '', 'x'],
    ['', 'toll', 'great', '', 'a'], ['', 'langweilig', 'boring', '', 'a'],
    ['', 'lustig', 'funny', '', 'a'], ['', 'interessant', 'interesting', '', 'a'],
    ['', 'war', 'was (past of sein)', '', 'x'], ['', 'hatte', 'had (past of haben)', '', 'x']
  ],
  K7: [
    ['das', 'Büro', 'office', 'Büros'], ['der', 'Computer', 'computer', 'Computer'],
    ['die', 'Besprechung', 'meeting', 'Besprechungen'], ['der', 'Termin', 'appointment', 'Termine'],
    ['die', 'Bank', 'bank', 'Banken'], ['das', 'Geld', 'money', ''],
    ['der', 'Brief', 'letter', 'Briefe'], ['die', 'Zeitung', 'newspaper', 'Zeitungen'],
    ['das', 'Internet', 'internet', ''], ['das', 'Handy', 'mobile phone', 'Handys'],
    ['', 'arbeiten', 'to work', '', 'v'], ['', 'telefonieren', 'to make a phone call', '', 'v'],
    ['', 'schicken', 'to send', '', 'v'], ['', 'drucken', 'to print', '', 'v'],
    ['', 'überweisen', 'to transfer (money)', '', 'v'],
    ['', 'aber', 'but', '', 'x'], ['', 'denn', 'because (main clause)', '', 'x'],
    ['', 'zuerst', 'first', '', 'x'], ['', 'dann', 'then', '', 'x'],
    ['', 'danach', 'after that', '', 'x'],
    ['', 'wichtig', 'important', '', 'a'], ['', 'schnell', 'fast', '', 'a'],
    ['', 'langsam', 'slow', '', 'a'], ['', 'freundlich', 'friendly', '', 'a'],
    ['', 'nett', 'nice', '', 'a']
  ],
  K8: [
    ['der', 'Kopf', 'head', 'Köpfe'], ['der', 'Arm', 'arm', 'Arme'],
    ['das', 'Bein', 'leg', 'Beine'], ['der', 'Fuß', 'foot', 'Füße'],
    ['die', 'Hand', 'hand', 'Hände'], ['das', 'Auge', 'eye', 'Augen'],
    ['der', 'Rücken', 'back', 'Rücken'], ['der', 'Bauch', 'belly', 'Bäuche'],
    ['die', 'Tablette', 'pill', 'Tabletten'], ['das', 'Krankenhaus', 'hospital', 'Krankenhäuser'],
    ['die', 'Apotheke', 'pharmacy', 'Apotheken'], ['der', 'Schmerz', 'pain', 'Schmerzen'],
    ['das', 'Fieber', 'fever', ''], ['die', 'Erkältung', 'cold (illness)', 'Erkältungen'],
    ['', 'wehtun', 'to hurt', '', 'v'], ['', 'husten', 'to cough', '', 'v'],
    ['', 'sollen', 'should / ought to', '', 'v'], ['', 'dürfen', 'may / to be allowed', '', 'v'],
    ['', 'sich ausruhen', 'to rest', '', 'v'],
    ['', 'krank', 'ill', '', 'a'], ['', 'gesund', 'healthy', '', 'a'],
    ['', 'fit', 'fit', '', 'a'], ['', 'aktiv', 'active', '', 'a'],
    ['', 'regelmäßig', 'regularly', '', 'x'], ['', 'genug', 'enough', '', 'x']
  ],
  K9: [
    ['das', 'Zimmer', 'room', 'Zimmer'], ['die', 'Küche', 'kitchen', 'Küchen'],
    ['das', 'Bad', 'bathroom', 'Bäder'], ['das', 'Wohnzimmer', 'living room', 'Wohnzimmer'],
    ['das', 'Schlafzimmer', 'bedroom', 'Schlafzimmer'], ['der', 'Balkon', 'balcony', 'Balkone'],
    ['die', 'Lampe', 'lamp', 'Lampen'], ['das', 'Sofa', 'sofa', 'Sofas'],
    ['der', 'Schrank', 'cupboard', 'Schränke'], ['das', 'Regal', 'shelf', 'Regale'],
    ['die', 'Farbe', 'colour', 'Farben'],
    ['', 'weiß', 'white', '', 'a'], ['', 'schwarz', 'black', '', 'a'],
    ['', 'gelb', 'yellow', '', 'a'], ['', 'braun', 'brown', '', 'a'],
    ['', 'grau', 'grey', '', 'a'], ['', 'hell', 'light / bright', '', 'a'],
    ['', 'dunkel', 'dark', '', 'a'], ['', 'gemütlich', 'cosy', '', 'a'],
    ['', 'billig', 'cheap', '', 'a'], ['', 'teuer', 'expensive', '', 'a'],
    ['', 'stellen', 'to put (upright)', '', 'v'], ['', 'legen', 'to put (flat)', '', 'v'],
    ['', 'hängen', 'to hang', '', 'v'], ['', 'stehen', 'to stand', '', 'v']
  ],
  K10: [
    ['der', 'Beruf', 'profession', 'Berufe'], ['die', 'Ausbildung', 'vocational training', 'Ausbildungen'],
    ['das', 'Studium', 'university studies', 'Studien'], ['die', 'Universität', 'university', 'Universitäten'],
    ['die', 'Bewerbung', 'application', 'Bewerbungen'], ['der', 'Lebenslauf', 'CV', 'Lebensläufe'],
    ['die', 'Firma', 'company', 'Firmen'], ['der', 'Chef', 'boss', 'Chefs'],
    ['', 'studieren', 'to study (at uni)', '', 'v'], ['', 'lernen', 'to learn', '', 'v'],
    ['', 'arbeiten', 'to work', '', 'v'], ['', 'suchen', 'to search', '', 'v'],
    ['', 'finden', 'to find', '', 'v'], ['', 'beginnen', 'to begin', '', 'v'],
    ['', 'verdienen', 'to earn', '', 'v'],
    ['', 'aufstehen', 'to get up', '', 'v'], ['', 'ankommen', 'to arrive', '', 'v'],
    ['', 'zurückkommen', 'to come back', '', 'v'],
    ['', 'fertig', 'finished / ready', '', 'a'], ['', 'erfolgreich', 'successful', '', 'a'],
    ['', 'zufrieden', 'satisfied', '', 'a'], ['', 'fleißig', 'hard-working', '', 'a'],
    ['', 'seit', 'since', '', 'x'], ['', 'vor', 'ago / before', '', 'x'],
    ['', 'schon', 'already', '', 'x']
  ],
  K11: [
    ['die', 'Kleidung', 'clothing', ''], ['die', 'Hose', 'trousers', 'Hosen'],
    ['das', 'Kleid', 'dress', 'Kleider'], ['die', 'Jacke', 'jacket', 'Jacken'],
    ['der', 'Schuh', 'shoe', 'Schuhe'], ['der', 'Mantel', 'coat', 'Mäntel'],
    ['das', 'Hemd', 'shirt', 'Hemden'], ['die', 'Bluse', 'blouse', 'Blusen'],
    ['der', 'Hut', 'hat', 'Hüte'], ['die', 'Größe', 'size', 'Größen'],
    ['das', 'Kaufhaus', 'department store', 'Kaufhäuser'], ['die', 'Kasse', 'checkout', 'Kassen'],
    ['', 'kaufen', 'to buy', '', 'v'], ['', 'tragen', 'to wear / carry', '', 'v'],
    ['', 'anprobieren', 'to try on', '', 'v'], ['', 'gefallen', 'to please / to like', '', 'v'],
    ['', 'passen', 'to fit', '', 'v'], ['', 'stehen', 'to suit', '', 'v'],
    ['', 'welcher', 'which', '', 'x'], ['', 'dieser', 'this', '', 'x'],
    ['', 'kurz', 'short', '', 'a'], ['', 'lang', 'long', '', 'a'],
    ['', 'eng', 'tight', '', 'a'], ['', 'weit', 'wide / loose', '', 'a'],
    ['', 'modern', 'modern', '', 'a']
  ],
  K12: [
    ['der', 'Urlaub', 'holiday', 'Urlaube'], ['die', 'Reise', 'journey', 'Reisen'],
    ['der', 'Strand', 'beach', 'Strände'], ['die', 'Insel', 'island', 'Inseln'],
    ['der', 'See', 'lake', 'Seen'], ['das', 'Meer', 'sea', ''],
    ['der', 'Zug', 'train', 'Züge'], ['das', 'Flugzeug', 'aeroplane', 'Flugzeuge'],
    ['die', 'Fahrkarte', 'ticket', 'Fahrkarten'], ['der', 'Koffer', 'suitcase', 'Koffer'],
    ['', 'reisen', 'to travel', '', 'v'], ['', 'fliegen', 'to fly', '', 'v'],
    ['', 'packen', 'to pack', '', 'v'], ['', 'übernachten', 'to stay overnight', '', 'v'],
    ['', 'wandern', 'to hike', '', 'v'], ['', 'schwimmen', 'to swim', '', 'v'],
    ['', 'fotografieren', 'to take photos', '', 'v'],
    ['', 'warm', 'warm', '', 'a'], ['', 'kalt', 'cold', '', 'a'],
    ['', 'sonnig', 'sunny', '', 'a'], ['', 'regnerisch', 'rainy', '', 'a'],
    ['', 'windig', 'windy', '', 'a'],
    ['', 'nach', 'to (cities/countries)', '', 'x'],
    ['', 'an', 'at / to (water)', '', 'x'], ['', 'in', 'in / to', '', 'x']
  ]
};

/* ================================================================
   KAPITEL EXERCISES — original, Netzwerk-style
   Each chapter gets ~15 exercises across quick/strong/special.
   ================================================================ */
const EXERCISES = {
  K1: [
    { type: 'article', prompt_de: '___ Name', prompt_en: 'Choose the article', correct: 'der', wrong: ['die', 'das'], attack: 'quick' },
    { type: 'article', prompt_de: '___ Sprache', prompt_en: 'Choose the article', correct: 'die', wrong: ['der', 'das'], attack: 'quick' },
    { type: 'article', prompt_de: '___ Land', prompt_en: 'Choose the article', correct: 'das', wrong: ['der', 'die'], attack: 'quick' },
    { type: 'fill_blank', prompt_de: 'Wie ___ Sie?', prompt_en: 'What is your name? (formal)', correct: 'heißen', wrong: ['heißt', 'heiße'], attack: 'quick', hint: 'Sie + heißen', expl: 'Sie takes the infinitive form: heißen.' },
    { type: 'fill_blank', prompt_de: 'Ich ___ aus Indonesien.', prompt_en: 'I come from Indonesia.', correct: 'komme', wrong: ['kommst', 'kommen'], attack: 'quick', expl: 'ich takes -e: komme.' },
    { type: 'fill_blank', prompt_de: 'Woher ___ du?', prompt_en: 'Where are you from?', correct: 'kommst', wrong: ['komme', 'kommen'], attack: 'quick', expl: 'du takes -st: kommst.' },
    { type: 'translation', prompt_de: 'name', prompt_en: 'Type it in German with der, die or das', correct: 'der Name', wrong: [], attack: 'strong' },
    { type: 'translation', prompt_de: 'language', prompt_en: 'Type it in German with der, die or das', correct: 'die Sprache', wrong: [], attack: 'strong' },
    { type: 'translation', prompt_de: 'country', prompt_en: 'Type it in German with der, die or das', correct: 'das Land', wrong: [], attack: 'strong' },
    { type: 'conjugation', prompt_de: 'wohnen (ich)', prompt_en: 'Conjugate: I live', correct: 'wohne', wrong: [], attack: 'strong' },
    { type: 'conjugation', prompt_de: 'sprechen (du)', prompt_en: 'Conjugate: you speak', correct: 'sprichst', wrong: [], attack: 'strong', expl: 'sprechen: e→i in du/er forms.' },
    { type: 'conjugation', prompt_de: 'kommen (er)', prompt_en: 'Conjugate: he comes', correct: 'kommt', wrong: [], attack: 'strong' },
  ],
  K2: [
    { type: 'fill_blank', prompt_de: 'Ich ___ gern Fußball.', prompt_en: 'I like playing football.', correct: 'spiele', wrong: ['spielst', 'spielen'], attack: 'quick', expl: 'ich takes -e: spiele.' },
    { type: 'fill_blank', prompt_de: 'Er ___ als Lehrer.', prompt_en: 'He works as a teacher.', correct: 'arbeitet', wrong: ['arbeite', 'arbeiten'], attack: 'quick', expl: 'The stem ends in -t, so an e is added: arbeitet.' },
    { type: 'fill_blank', prompt_de: '___ du einen Hund?', prompt_en: 'Do you have a dog?', correct: 'Hast', wrong: ['Haben', 'Hat'], attack: 'quick', expl: 'haben: du hast. Ja/Nein-Frage: verb first.' },
    { type: 'fill_blank', prompt_de: 'Mein Bruder ___ Student.', prompt_en: 'My brother is a student.', correct: 'ist', wrong: ['bin', 'bist'], attack: 'quick', expl: 'sein: er ist.' },
    { type: 'article', prompt_de: '___ Hobby', prompt_en: 'Choose the article', correct: 'das', wrong: ['der', 'die'], attack: 'quick' },
    { type: 'article', prompt_de: '___ Beruf', prompt_en: 'Choose the article', correct: 'der', wrong: ['die', 'das'], attack: 'quick' },
    { type: 'conjugation', prompt_de: 'lesen (er)', prompt_en: 'Conjugate: he reads', correct: 'liest', wrong: [], attack: 'strong', expl: 'lesen: e→ie in du/er forms.' },
    { type: 'conjugation', prompt_de: 'haben (wir)', prompt_en: 'Conjugate: we have', correct: 'haben', wrong: [], attack: 'strong' },
    { type: 'conjugation', prompt_de: 'sein (ihr)', prompt_en: 'Conjugate: you all are', correct: 'seid', wrong: [], attack: 'strong' },
    { type: 'translation', prompt_de: 'Monday', prompt_en: 'Type it in German with der, die or das', correct: 'der Montag', wrong: [], attack: 'strong' },
    { type: 'translation', prompt_de: 'hobby', prompt_en: 'Type it in German with der, die or das', correct: 'das Hobby', wrong: [], attack: 'strong' },
    { type: 'translation', prompt_de: 'profession', prompt_en: 'Type it in German with der, die or das', correct: 'der Beruf', wrong: [], attack: 'strong' },
  ],
  K3: [
    { type: 'fill_blank', prompt_de: 'Das ist ___ Bahnhof.', prompt_en: 'That is a train station.', correct: 'ein', wrong: ['eine', 'ein-'], attack: 'quick', expl: 'der Bahnhof is masculine: ein Bahnhof.' },
    { type: 'fill_blank', prompt_de: 'Das ist ___ Kirche.', prompt_en: 'That is a church.', correct: 'eine', wrong: ['ein', 'einen'], attack: 'quick', expl: 'die Kirche is feminine: eine Kirche.' },
    { type: 'fill_blank', prompt_de: 'Hier ist ___ Museum.', prompt_en: 'There is no museum here.', correct: 'kein', wrong: ['keine', 'keinen'], attack: 'quick', expl: 'das Museum is neuter: kein Museum.' },
    { type: 'fill_blank', prompt_de: 'Ich ___ mit dem Bus.', prompt_en: 'I travel by bus.', correct: 'fahre', wrong: ['fährt', 'fahren'], attack: 'quick', expl: 'fahren: ich fahre (no umlaut for ich).' },
    { type: 'fill_blank', prompt_de: 'Er ___ die U-Bahn.', prompt_en: 'He takes the underground.', correct: 'nimmt', wrong: ['nehme', 'nehmen'], attack: 'quick', expl: 'nehmen: er nimmt (irregular).' },
    { type: 'translation', prompt_de: 'train station', prompt_en: 'Type in German with article', correct: 'der Bahnhof', wrong: [], attack: 'strong' },
    { type: 'translation', prompt_de: 'bicycle', prompt_en: 'Type in German with article', correct: 'das Fahrrad', wrong: [], attack: 'strong' },
    { type: 'translation', prompt_de: 'street', prompt_en: 'Type in German with article', correct: 'die Straße', wrong: [], attack: 'strong' },
    { type: 'fill_blank', prompt_de: '___ Sie bitte geradeaus!', prompt_en: 'Please go straight ahead! (formal)', correct: 'Gehen', wrong: ['Gehst', 'Geht'], attack: 'strong', expl: 'Imperativ with Sie: verb first + Sie.' },
  ],
  K4: [
    { type: 'fill_blank', prompt_de: 'Ich trinke ___ Kaffee.', prompt_en: 'I drink a coffee.', correct: 'einen', wrong: ['ein', 'eine'], attack: 'quick', expl: 'der Kaffee → Akkusativ maskulin: einen Kaffee.' },
    { type: 'fill_blank', prompt_de: 'Ich ___ Pizza.', prompt_en: 'I like pizza.', correct: 'mag', wrong: ['möchte', 'mögen'], attack: 'quick', expl: 'mögen: ich mag (what you generally like).' },
    { type: 'fill_blank', prompt_de: 'Ich ___ bitte einen Tee.', prompt_en: 'I would like a tea, please.', correct: 'möchte', wrong: ['mag', 'mögen'], attack: 'quick', expl: 'möchten: ich möchte (polite request, right now).' },
    { type: 'fill_blank', prompt_de: 'Sie isst ___ Tomate.', prompt_en: 'She eats a tomato.', correct: 'eine', wrong: ['ein', 'einen'], attack: 'quick', expl: 'die Tomate → Akkusativ feminin: eine Tomate (unchanged).' },
    { type: 'translation', prompt_de: 'breakfast', prompt_en: 'Type in German with article', correct: 'das Frühstück', wrong: [], attack: 'strong' },
    { type: 'translation', prompt_de: 'vegetables', prompt_en: 'Type in German with article', correct: 'das Gemüse', wrong: [], attack: 'strong' },
    { type: 'conjugation', prompt_de: 'essen (er)', prompt_en: 'Conjugate: he eats', correct: 'isst', wrong: [], attack: 'strong', expl: 'essen: er isst (e→i, double s).' },
    { type: 'conjugation', prompt_de: 'möchten (du)', prompt_en: 'Conjugate: you would like', correct: 'möchtest', wrong: [], attack: 'strong' },
  ],
  K5: [
    { type: 'fill_blank', prompt_de: '___ Mutter arbeitet im Krankenhaus.', prompt_en: 'My mother works in the hospital.', correct: 'Meine', wrong: ['Mein', 'Meinen'], attack: 'quick', expl: 'die Mutter → Nominativ feminin: meine.' },
    { type: 'fill_blank', prompt_de: 'Ich ___ um 7 Uhr aufstehen.', prompt_en: 'I have to get up at 7.', correct: 'muss', wrong: ['kann', 'will'], attack: 'quick', expl: 'müssen: ich muss (obligation).' },
    { type: 'fill_blank', prompt_de: 'Er ___ gut Klavier spielen.', prompt_en: 'He can play the piano well.', correct: 'kann', wrong: ['muss', 'will'], attack: 'quick', expl: 'können: er kann (ability).' },
    { type: 'fill_blank', prompt_de: '___ Bruder ist 15 Jahre alt.', prompt_en: 'His brother is 15 years old.', correct: 'Sein', wrong: ['Ihr', 'Mein'], attack: 'quick', expl: 'er → sein, der Bruder → Nominativ maskulin: Sein.' },
    { type: 'translation', prompt_de: 'family', prompt_en: 'Type in German with article', correct: 'die Familie', wrong: [], attack: 'strong' },
    { type: 'translation', prompt_de: 'hour', prompt_en: 'Type in German with article', correct: 'die Stunde', wrong: [], attack: 'strong' },
    { type: 'fill_blank', prompt_de: 'Wir ___ heute Abend ins Kino gehen.', prompt_en: 'We want to go to the cinema tonight.', correct: 'wollen', wrong: ['müssen', 'können'], attack: 'strong', expl: 'wollen: wir wollen. The main verb goes to the end: gehen.' },
  ],
  K6: [
    { type: 'fill_blank', prompt_de: 'Er ___ seine Freunde ___.', prompt_en: 'He invites his friends.', correct: 'lädt|ein', wrong: ['einladet', 'einlädt'], attack: 'quick', expl: 'einladen separates: er lädt ... ein.' },
    { type: 'fill_blank', prompt_de: 'Ich ___ jeden Tag ___.', prompt_en: 'I go shopping every day.', correct: 'kaufe|ein', wrong: ['einkaufe', 'einkauft'], attack: 'quick', expl: 'einkaufen separates: ich kaufe ... ein.' },
    { type: 'fill_blank', prompt_de: 'Die Party ___ toll.', prompt_en: 'The party was great.', correct: 'war', wrong: ['ist', 'hat'], attack: 'quick', expl: 'Präteritum of sein: war.' },
    { type: 'fill_blank', prompt_de: 'Wir ___ viel Spaß.', prompt_en: 'We had a lot of fun.', correct: 'hatten', wrong: ['haben', 'waren'], attack: 'quick', expl: 'Präteritum of haben: wir hatten.' },
    { type: 'translation', prompt_de: 'birthday', prompt_en: 'Type in German with article', correct: 'der Geburtstag', wrong: [], attack: 'strong' },
    { type: 'translation', prompt_de: 'present', prompt_en: 'Type in German with article', correct: 'das Geschenk', wrong: [], attack: 'strong' },
    { type: 'fill_blank', prompt_de: 'Ich rufe dich morgen ___.', prompt_en: 'I will call you tomorrow.', correct: 'an', wrong: ['auf', 'ein'], attack: 'strong', expl: 'anrufen separates: rufe ... an.' },
  ],
  K7: [
    { type: 'fill_blank', prompt_de: 'Ich fahre mit ___ Bus.', prompt_en: 'I go by bus.', correct: 'dem', wrong: ['den', 'der'], attack: 'quick', expl: 'mit + Dativ: der Bus → dem Bus.' },
    { type: 'fill_blank', prompt_de: 'Die Firma ist klein, ___ sie hat viele Kunden.', prompt_en: 'The company is small, but it has many customers.', correct: 'aber', wrong: ['und', 'oder'], attack: 'quick', expl: 'aber = but (contrast).' },
    { type: 'fill_blank', prompt_de: 'Ich schreibe ___ Kollegin eine E-Mail.', prompt_en: 'I write my colleague an email.', correct: 'der', wrong: ['die', 'den'], attack: 'quick', expl: 'schreiben + Dativ (person): die Kollegin → der Kollegin.' },
    { type: 'fill_blank', prompt_de: 'Er kommt ___ dem Büro.', prompt_en: 'He comes from the office.', correct: 'aus', wrong: ['von', 'mit'], attack: 'quick', expl: 'aus + Dativ: from (inside a place).' },
    { type: 'translation', prompt_de: 'office', prompt_en: 'Type in German with article', correct: 'das Büro', wrong: [], attack: 'strong' },
    { type: 'translation', prompt_de: 'appointment', prompt_en: 'Type in German with article', correct: 'der Termin', wrong: [], attack: 'strong' },
    { type: 'fill_blank', prompt_de: 'Ich gehe ___ Bank.', prompt_en: 'I am going to the bank.', correct: 'zur', wrong: ['zum', 'bei der'], attack: 'strong', expl: 'zu + der = zur (direction, feminine).' },
  ],
  K8: [
    { type: 'fill_blank', prompt_de: 'Mein Kopf tut ___!', prompt_en: 'My head hurts!', correct: 'weh', wrong: ['tut', 'schmerz'], attack: 'quick', expl: 'wehtun: Der Kopf tut weh.' },
    { type: 'fill_blank', prompt_de: 'Du ___ viel Wasser trinken.', prompt_en: 'You should drink a lot of water.', correct: 'sollst', wrong: ['musst', 'darfst'], attack: 'quick', expl: 'sollen: du sollst (doctor\'s advice).' },
    { type: 'fill_blank', prompt_de: 'Sie ___ hier nicht rauchen.', prompt_en: 'You may not smoke here.', correct: 'dürfen', wrong: ['müssen', 'sollen'], attack: 'quick', expl: 'dürfen: Sie dürfen nicht (prohibition).' },
    { type: 'fill_blank', prompt_de: '___ bitte im Bett!', prompt_en: 'Stay in bed, please! (du)', correct: 'Bleib', wrong: ['Bleiben', 'Bleibt'], attack: 'quick', expl: 'Imperativ du: Bleib! (no -st, no du).' },
    { type: 'translation', prompt_de: 'head', prompt_en: 'Type in German with article', correct: 'der Kopf', wrong: [], attack: 'strong' },
    { type: 'translation', prompt_de: 'pill', prompt_en: 'Type in German with article', correct: 'die Tablette', wrong: [], attack: 'strong' },
    { type: 'fill_blank', prompt_de: '___ Sie sich bitte aus!', prompt_en: 'Please rest! (formal)', correct: 'Ruhen', wrong: ['Ruhe', 'Ruht'], attack: 'strong', expl: 'Imperativ Sie: infinitive + Sie.' },
  ],
  K9: [
    { type: 'fill_blank', prompt_de: 'Die Lampe steht ___ dem Tisch.', prompt_en: 'The lamp is on the table.', correct: 'auf', wrong: ['an', 'in'], attack: 'quick', expl: 'Wo? auf + Dativ: auf dem Tisch.' },
    { type: 'fill_blank', prompt_de: 'Ich stelle die Lampe ___ den Tisch.', prompt_en: 'I put the lamp on the table.', correct: 'auf', wrong: ['an', 'in'], attack: 'quick', expl: 'Wohin? auf + Akkusativ: auf den Tisch.' },
    { type: 'fill_blank', prompt_de: 'Die Wohnung ___ sehr gemütlich.', prompt_en: 'The flat is very cosy.', correct: 'ist', wrong: ['hat', 'wird'], attack: 'quick', expl: 'sein + Adjektiv: Die Wohnung ist gemütlich.' },
    { type: 'fill_blank', prompt_de: 'Ich hänge das Bild ___ die Wand.', prompt_en: 'I hang the picture on the wall.', correct: 'an', wrong: ['auf', 'in'], attack: 'quick', expl: 'Wohin? an + Akkusativ: an die Wand (vertical surface).' },
    { type: 'translation', prompt_de: 'kitchen', prompt_en: 'Type in German with article', correct: 'die Küche', wrong: [], attack: 'strong' },
    { type: 'translation', prompt_de: 'cupboard', prompt_en: 'Type in German with article', correct: 'der Schrank', wrong: [], attack: 'strong' },
    { type: 'fill_blank', prompt_de: 'Das Sofa steht ___ Wohnzimmer.', prompt_en: 'The sofa is in the living room.', correct: 'im', wrong: ['in den', 'ins'], attack: 'strong', expl: 'Wo? in + dem = im (location, no movement).' },
  ],
  K10: [
    { type: 'fill_blank', prompt_de: 'Ich ___ Deutsch gelernt.', prompt_en: 'I have learned German.', correct: 'habe', wrong: ['bin', 'hat'], attack: 'quick', expl: 'lernen uses haben: ich habe gelernt.' },
    { type: 'fill_blank', prompt_de: 'Er ___ nach Berlin gefahren.', prompt_en: 'He went to Berlin.', correct: 'ist', wrong: ['hat', 'bin'], attack: 'quick', expl: 'fahren = movement → sein: er ist gefahren.' },
    { type: 'fill_blank', prompt_de: 'Sie hat den Brief ___.', prompt_en: 'She has written the letter.', correct: 'geschrieben', wrong: ['schreiben', 'geschreibt'], attack: 'quick', expl: 'schreiben → geschrieben (irregular Partizip II).' },
    { type: 'fill_blank', prompt_de: 'Wir sind um 8 Uhr ___.', prompt_en: 'We arrived at 8 o\'clock.', correct: 'angekommen', wrong: ['ankommen', 'angekommt'], attack: 'quick', expl: 'ankommen → angekommen (trennbar: an-ge-kommen).' },
    { type: 'conjugation', prompt_de: 'machen (Partizip II)', prompt_en: 'Past participle of: to do/make', correct: 'gemacht', wrong: [], attack: 'strong', expl: 'Regular: ge- + mach + -t.' },
    { type: 'conjugation', prompt_de: 'gehen (Partizip II)', prompt_en: 'Past participle of: to go', correct: 'gegangen', wrong: [], attack: 'strong', expl: 'Irregular: ge- + gang + -en.' },
    { type: 'conjugation', prompt_de: 'aufstehen (Partizip II)', prompt_en: 'Past participle of: to get up', correct: 'aufgestanden', wrong: [], attack: 'strong', expl: 'Trennbar: auf-ge-standen.' },
  ],
  K11: [
    { type: 'fill_blank', prompt_de: 'Die Jacke gefällt ___.', prompt_en: 'I like the jacket.', correct: 'mir', wrong: ['mich', 'ich'], attack: 'quick', expl: 'gefallen + Dativ: mir, not mich.' },
    { type: 'fill_blank', prompt_de: '___ Mantel möchten Sie?', prompt_en: 'Which coat would you like?', correct: 'Welchen', wrong: ['Welcher', 'Welches'], attack: 'quick', expl: 'der Mantel → Akkusativ maskulin: Welchen.' },
    { type: 'fill_blank', prompt_de: 'Ich nehme ___ Kleid.', prompt_en: 'I take this dress.', correct: 'dieses', wrong: ['dieser', 'diese'], attack: 'quick', expl: 'das Kleid → Akkusativ neutrum: dieses.' },
    { type: 'fill_blank', prompt_de: 'Die Schuhe passen ___ gut.', prompt_en: 'The shoes fit him well.', correct: 'ihm', wrong: ['ihn', 'er'], attack: 'quick', expl: 'passen + Dativ: ihm.' },
    { type: 'translation', prompt_de: 'dress', prompt_en: 'Type in German with article', correct: 'das Kleid', wrong: [], attack: 'strong' },
    { type: 'translation', prompt_de: 'shoe', prompt_en: 'Type in German with article', correct: 'der Schuh', wrong: [], attack: 'strong' },
    { type: 'fill_blank', prompt_de: 'Kann ich die Hose ___?', prompt_en: 'Can I try on the trousers?', correct: 'anprobieren', wrong: ['probieren', 'anprobiert'], attack: 'strong', expl: 'After kann, the infinitive goes to the end: anprobieren.' },
  ],
  K12: [
    { type: 'fill_blank', prompt_de: 'Wir fahren ___ Spanien.', prompt_en: 'We are going to Spain.', correct: 'nach', wrong: ['in', 'zu'], attack: 'quick', expl: 'nach + country without article: nach Spanien.' },
    { type: 'fill_blank', prompt_de: 'Im Sommer fahren wir ___ Meer.', prompt_en: 'In summer we go to the sea.', correct: 'ans', wrong: ['am', 'ins'], attack: 'quick', expl: 'Wohin? an + das = ans Meer.' },
    { type: 'fill_blank', prompt_de: '___ kann hier gut schwimmen.', prompt_en: 'One can swim well here.', correct: 'Man', wrong: ['Er', 'Wir'], attack: 'quick', expl: 'man = one/people, with er/sie form: man kann.' },
    { type: 'fill_blank', prompt_de: 'Ich fahre gern ans Meer, ___ ich mag die Sonne.', prompt_en: 'I like going to the sea because I like the sun.', correct: 'denn', wrong: ['aber', 'oder'], attack: 'quick', expl: 'denn = because (main clause word order, verb position 2).' },
    { type: 'translation', prompt_de: 'holiday', prompt_en: 'Type in German with article', correct: 'der Urlaub', wrong: [], attack: 'strong' },
    { type: 'translation', prompt_de: 'suitcase', prompt_en: 'Type in German with article', correct: 'der Koffer', wrong: [], attack: 'strong' },
    { type: 'translation', prompt_de: 'ticket', prompt_en: 'Type in German with article', correct: 'die Fahrkarte', wrong: [], attack: 'strong' },
  ]
};

/* ================================================================
   KAPITEL SENTENCES — for Special attack (word ordering)
   ================================================================ */
const SENTENCES = {
  K1: [
    ['Ich heiße Anna und komme aus Deutschland.', 'My name is Anna and I come from Germany.', 'The verb stays in second position.'],
    ['Wie heißen Sie?', 'What is your name?', 'W-Frage: question word first, verb second.'],
    ['Er wohnt in Berlin und spricht Deutsch.', 'He lives in Berlin and speaks German.', 'und connects two main clauses.'],
    ['Woher kommen Sie?', 'Where are you from?', 'woher asks about origin.'],
  ],
  K2: [
    ['Mein Freund spielt gern Fußball.', 'My friend likes playing football.', 'gern after the verb = likes to.'],
    ['Am Samstag kochen wir zusammen.', 'On Saturday we cook together.', 'Time first, then verb in position 2.'],
    ['Hast du am Montag Zeit?', 'Do you have time on Monday?', 'Ja/Nein-Frage: verb first.'],
    ['Sie ist Lehrerin und arbeitet an einer Schule.', 'She is a teacher and works at a school.', 'No article before Lehrerin after ist.'],
  ],
  K3: [
    ['Gehen Sie geradeaus und dann links.', 'Go straight ahead and then left.', 'Imperativ with Sie: verb first.'],
    ['Der Bahnhof ist neben dem Museum.', 'The station is next to the museum.', 'neben + Dativ for location.'],
    ['Ich fahre mit dem Bus zur Arbeit.', 'I go to work by bus.', 'mit + Dativ: dem Bus.'],
    ['Hier gibt es kein Kino.', 'There is no cinema here.', 'kein + neuter: kein Kino.'],
  ],
  K4: [
    ['Ich möchte bitte einen Kaffee.', 'I would like a coffee, please.', 'möchte + Akkusativ: einen Kaffee.'],
    ['Zum Frühstück esse ich Brot mit Käse.', 'For breakfast I eat bread with cheese.', 'Zum = zu + dem. Verb in position 2.'],
    ['Er trinkt keinen Saft.', 'He does not drink juice.', 'kein + Akkusativ maskulin: keinen.'],
    ['Magst du scharfes Essen?', 'Do you like spicy food?', 'mögen: du magst. Adjective ending -es for neuter.'],
  ],
  K5: [
    ['Meine Schwester muss um sechs Uhr aufstehen.', 'My sister has to get up at six.', 'Satzklammer: muss ... aufstehen.'],
    ['Sein Vater kann gut kochen.', 'His father can cook well.', 'Possessivartikel: sein (er). Modal: kann ... kochen.'],
    ['Am Nachmittag will ich Deutsch lernen.', 'In the afternoon I want to learn German.', 'wollen: ich will. Main verb at the end.'],
    ['Wann fängt der Kurs an?', 'When does the course start?', 'anfangen separates: fängt ... an.'],
  ],
  K6: [
    ['Gestern war die Party sehr toll.', 'Yesterday the party was very great.', 'Präteritum: war. Time word first.'],
    ['Ich lade dich zu meiner Party ein.', 'I invite you to my party.', 'einladen separates: lade ... ein.'],
    ['Am Wochenende haben wir zusammen ferngesehen.', 'At the weekend we watched TV together.', 'fernsehen → Perfekt: haben ... ferngesehen.'],
    ['Er hat seine Freundin angerufen.', 'He called his girlfriend.', 'anrufen → angerufen.'],
  ],
  K7: [
    ['Ich arbeite bei einer Firma in Berlin.', 'I work at a company in Berlin.', 'bei + Dativ: einer Firma.'],
    ['Morgens fahre ich mit dem Bus.', 'In the mornings I go by bus.', 'mit + Dativ: dem Bus.'],
    ['Zuerst lese ich die E-Mails und dann telefoniere ich.', 'First I read the emails and then I make calls.', 'zuerst ... dann = first ... then.'],
    ['Mein Chef ist nett, aber er arbeitet zu viel.', 'My boss is nice, but he works too much.', 'aber = but (contrast).'],
  ],
  K8: [
    ['Mein Bauch tut weh und ich habe Fieber.', 'My belly hurts and I have a fever.', 'wehtun: tut weh. und connects.'],
    ['Du sollst viel Tee trinken.', 'You should drink a lot of tea.', 'sollen: du sollst (advice).'],
    ['Nehmen Sie dreimal täglich eine Tablette.', 'Take one pill three times a day.', 'Imperativ with Sie. Akkusativ: eine Tablette.'],
    ['Hier darf man nicht rauchen.', 'You may not smoke here.', 'dürfen: man darf nicht (prohibition).'],
  ],
  K9: [
    ['Das Bild hängt an der Wand.', 'The picture hangs on the wall.', 'Wo? an + Dativ: der Wand.'],
    ['Ich stelle den Stuhl neben das Sofa.', 'I put the chair next to the sofa.', 'Wohin? neben + Akkusativ: das Sofa.'],
    ['Die Küche ist klein, aber gemütlich.', 'The kitchen is small but cosy.', 'sein + Adjektiv. aber = but.'],
    ['Meine Wohnung hat drei Zimmer und einen Balkon.', 'My flat has three rooms and a balcony.', 'Akkusativ: einen Balkon (maskulin).'],
  ],
  K10: [
    ['Ich habe drei Jahre in Köln studiert.', 'I studied in Cologne for three years.', 'Perfekt: habe ... studiert (regular).'],
    ['Sie ist gestern nach Wien gefahren.', 'She went to Vienna yesterday.', 'fahren uses sein: ist ... gefahren.'],
    ['Wir haben die Bewerbung geschrieben.', 'We have written the application.', 'schreiben → geschrieben (irregular).'],
    ['Er hat als Lehrer gearbeitet.', 'He has worked as a teacher.', 'arbeiten → gearbeitet (stem ends in -t: add -et).'],
  ],
  K11: [
    ['Welche Jacke gefällt dir am besten?', 'Which jacket do you like best?', 'gefallen + Dativ: dir. Welche + feminin.'],
    ['Ich möchte diesen Mantel anprobieren.', 'I would like to try on this coat.', 'dieser + Akkusativ maskulin: diesen.'],
    ['Die Schuhe stehen dir sehr gut.', 'The shoes suit you very well.', 'stehen (to suit) + Dativ: dir.'],
    ['Kann ich mit Karte bezahlen?', 'Can I pay by card?', 'mit + Dativ. Modal: kann ... bezahlen.'],
  ],
  K12: [
    ['Im Sommer fahren wir ans Meer.', 'In summer we go to the sea.', 'an + das = ans. Wohin? Akkusativ.'],
    ['Man kann hier gut wandern.', 'One can hike well here.', 'man + 3rd person singular: kann.'],
    ['Das Hotel ist teuer, denn es liegt am Strand.', 'The hotel is expensive because it is on the beach.', 'denn: verb stays in position 2.'],
    ['Wir packen die Koffer und fahren zum Bahnhof.', 'We pack the suitcases and go to the station.', 'zum = zu + dem. und connects.'],
  ]
};

/* ================================================================
   XP LEVELS — progressive scaling
   ================================================================ */
const XP_LEVELS = [];
for (let level = 1; level <= 30; level++) {
  XP_LEVELS.push({
    level,
    xp_required: 2500 + 500 * level,
    hp_bonus: 6 * level
  });
}

/* ================================================================
   SEED
   ================================================================ */
async function seed() {
  console.log('Seeding Kapitel data...');

  // Clear existing kapitel data
  for (const t of ['kapitel_sentences', 'kapitel_exercises', 'kapitel_words', 'kapitel', 'xp_levels']) {
    try { await db.from(t).delete().neq('id', '___impossible___'); } catch {}
    try { await db.from(t).delete().gte('id', -999999); } catch {}
    try { await db.from(t).delete().gte('level', -999999); } catch {}
  }

  // Kapitel definitions
  await insert('kapitel', KAPITEL.map((k, i) => ({
    id: k.id, cefr_level: 'A1', number: k.number,
    title_de: k.title_de, title_en: k.title_en,
    wortschatz: k.wortschatz, grammatik: k.grammatik,
    area: k.area, sort_order: i
  })));

  // Kapitel words
  const wordRows = [];
  for (const [kid, words] of Object.entries(WORDS)) {
    for (const w of words) {
      wordRows.push({
        kapitel_id: kid, art: w[0], de: w[1], en: w[2], pl: w[3],
        kind: w[4] || 'n', difficulty: 1,
        example_de: '', example_en: ''
      });
    }
  }
  await insert('kapitel_words', wordRows);

  // Kapitel exercises
  const exRows = [];
  for (const [kid, exercises] of Object.entries(EXERCISES)) {
    for (const e of exercises) {
      exRows.push({
        kapitel_id: kid, exercise_type: e.type,
        prompt_de: e.prompt_de, prompt_en: e.prompt_en || '',
        correct_answer: e.correct, wrong_answers: e.wrong || [],
        hint: e.hint || '', explanation: e.expl || '',
        difficulty: e.difficulty || 1, attack_type: e.attack
      });
    }
  }
  await insert('kapitel_exercises', exRows);

  // Kapitel sentences
  const sentRows = [];
  for (const [kid, sents] of Object.entries(SENTENCES)) {
    for (const s of sents) {
      sentRows.push({
        kapitel_id: kid, de: s[0], en: s[1], tip: s[2], difficulty: 1
      });
    }
  }
  await insert('kapitel_sentences', sentRows);

  // XP levels
  await insert('xp_levels', XP_LEVELS);

  console.log('\nDone! Kapitel data seeded.');
}

seed().catch(e => { console.error('Seed failed:', e); process.exit(1); });
