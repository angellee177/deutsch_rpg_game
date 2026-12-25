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
    if (error) {
      console.error(`  ERROR ${table}:`, error.message);
      throw error;
    }
  }
  console.log(`  ${table}: ${rows.length} rows`);
}

/* ================================================================
   KAPITEL DEFINITIONS
   ================================================================ */
const KAPITEL = [
  {
    id: 'K1',
    number: 1,
    title_de: 'Guten Tag!',
    title_en: 'Hello!',
    area: 0,
    wortschatz: ['Zahlen 1-20', 'Länder', 'Sprachen'],
    grammatik: ['W-Frage', 'Personalpronomen', 'Aussagesatz']
  },
  {
    id: 'K2',
    number: 2,
    title_de: 'Freunde, Kollegen und ich',
    title_en: 'Friends, colleagues and me',
    area: 0,
    wortschatz: ['Hobbys', 'Wochentage', 'Berufe'],
    grammatik: ['Unregelm. Verben', 'Ja/Nein-Frage', 'Artikel', 'haben/sein']
  },
  {
    id: 'K3',
    number: 3,
    title_de: 'In Hamburg',
    title_en: 'In Hamburg',
    area: 0,
    wortschatz: ['Plätze', 'Gebäude', 'Verkehrsmittel', 'Richtungen'],
    grammatik: ['ein/eine', 'kein/keine', 'Imperativ']
  },
  {
    id: 'K4',
    number: 4,
    title_de: 'Guten Appetit!',
    title_en: 'Enjoy your meal!',
    area: 0,
    wortschatz: ['Mahlzeiten', 'Lebensmittel', 'Getränke'],
    grammatik: ['Akkusativ', 'mögen/möchten']
  },
  {
    id: 'K5',
    number: 5,
    title_de: 'Alltag und Familie',
    title_en: 'Daily life and family',
    area: 1,
    wortschatz: ['Tagesablauf', 'Uhrzeiten', 'Familie'],
    grammatik: ['Possessivartikel', 'Modalverben', 'Satzklammer']
  },
  {
    id: 'K6',
    number: 6,
    title_de: 'Zeit mit Freunden',
    title_en: 'Time with friends',
    area: 1,
    wortschatz: ['Freizeitaktivitäten', 'Essen', 'Veranstaltungen'],
    grammatik: ['trennbare Verben', 'Personalpronomen Akk.', 'Präteritum war/hatte']
  },
  {
    id: 'K7',
    number: 7,
    title_de: 'Arbeitsalltag',
    title_en: 'Work routine',
    area: 1,
    wortschatz: ['Büroalltag', 'Ortsangaben', 'Bank', 'Medien'],
    grammatik: ['und/oder/aber', 'Artikel im Dativ', 'mit + Dativ']
  },
  {
    id: 'K8',
    number: 8,
    title_de: 'Fit und gesund',
    title_en: 'Fit and healthy',
    area: 1,
    wortschatz: ['Körperteile', 'Krankheiten', 'Medikamente'],
    grammatik: ['Imperativ du/ihr/Sie', 'sollen/müssen/dürfen']
  },
  {
    id: 'K9',
    number: 9,
    title_de: 'Meine Wohnung',
    title_en: 'My flat',
    area: 2,
    wortschatz: ['Zimmer', 'Möbel', 'Farben', 'Wohnformen'],
    grammatik: ['sein+Adjektiv', 'in+Akkusativ', 'Wechselpräpositionen']
  },
  {
    id: 'K10',
    number: 10,
    title_de: 'Studium und Beruf',
    title_en: 'Studies and work',
    area: 2,
    wortschatz: ['Berufe', 'Arbeitsorte', 'Studium'],
    grammatik: ['Perfekt', 'Partizip II', 'haben/sein im Perfekt']
  },
  {
    id: 'K11',
    number: 11,
    title_de: 'Die Jacke gefällt mir!',
    title_en: 'I like the jacket!',
    area: 2,
    wortschatz: ['Kleidung', 'im Kaufhaus', 'Geschäfte'],
    grammatik: ['Welcher/dieser', 'Personalpron. Dativ', 'gefallen+Dativ']
  },
  {
    id: 'K12',
    number: 12,
    title_de: 'Ab in den Urlaub!',
    title_en: 'Off on holiday!',
    area: 2,
    wortschatz: ['Urlaubsarten', 'Reiseziele', 'Wetter'],
    grammatik: ['Pronomen man', 'denn', 'Fragewörter Wer/Wen/Wem']
  }
];

/* ================================================================
   KAPITEL WORDS — Lernwortschatz per chapter
   All original, inspired by Netzwerk topics. ~25 words per chapter.
   ================================================================ */
const WORDS = {
  K1: [
    ['', 'hallo', 'hello', '', 'x'],
    ['', 'tschüss', 'goodbye', '', 'x'],
    ['', 'guten Tag', 'good day', '', 'x'],
    ['', 'guten Abend', 'good evening', '', 'x'],
    ['der', 'Name', 'name', 'Namen'],
    ['die', 'Telefonnummer', 'phone number', 'Telefonnummern'],
    ['die', 'E-Mail', 'email', 'E-Mails'],
    ['das', 'Alphabet', 'alphabet', 'Alphabete'],
    ['die', 'Sprache', 'language', 'Sprachen'],
    ['das', 'Land', 'country', 'Länder'],
    ['die', 'Nummer', 'number', 'Nummern'],
    ['die', 'Adresse', 'address', 'Adressen'],
    ['', 'heißen', 'to be called', '', 'v'],
    ['', 'kommen', 'to come', '', 'v'],
    ['', 'wohnen', 'to live (reside)', '', 'v'],
    ['', 'sprechen', 'to speak', '', 'v'],
    ['', 'buchstabieren', 'to spell', '', 'v'],
    ['', 'wie', 'how', '', 'x'],
    ['', 'was', 'what', '', 'x'],
    ['', 'woher', 'where from', '', 'x'],
    ['', 'ja', 'yes', '', 'x'],
    ['', 'nein', 'no', '', 'x'],
    ['', 'auch', 'also', '', 'x'],
    ['', 'und', 'and', '', 'x'],
    ['', 'oder', 'or', '', 'x']
  ],
  K2: [
    ['das', 'Hobby', 'hobby', 'Hobbys'],
    ['der', 'Sport', 'sport', ''],
    ['die', 'Musik', 'music', ''],
    ['der', 'Film', 'film', 'Filme'],
    ['der', 'Beruf', 'profession', 'Berufe'],
    ['der', 'Lehrer', 'teacher (m)', 'Lehrer'],
    ['die', 'Lehrerin', 'teacher (f)', 'Lehrerinnen'],
    ['der', 'Kollege', 'colleague (m)', 'Kollegen'],
    ['die', 'Kollegin', 'colleague (f)', 'Kolleginnen'],
    ['', 'spielen', 'to play', '', 'v'],
    ['', 'lesen', 'to read', '', 'v'],
    ['', 'kochen', 'to cook', '', 'v'],
    ['', 'tanzen', 'to dance', '', 'v'],
    ['', 'schwimmen', 'to swim', '', 'v'],
    ['', 'haben', 'to have', '', 'v'],
    ['', 'sein', 'to be', '', 'v'],
    ['', 'machen', 'to do / make', '', 'v'],
    ['der', 'Montag', 'Monday', ''],
    ['der', 'Dienstag', 'Tuesday', ''],
    ['der', 'Mittwoch', 'Wednesday', ''],
    ['der', 'Donnerstag', 'Thursday', ''],
    ['der', 'Freitag', 'Friday', ''],
    ['der', 'Samstag', 'Saturday', ''],
    ['der', 'Sonntag', 'Sunday', ''],
    ['', 'gern', 'gladly / with pleasure', '', 'x']
  ],
  K3: [
    ['der', 'Bahnhof', 'train station', 'Bahnhöfe'],
    ['die', 'Kirche', 'church', 'Kirchen'],
    ['das', 'Museum', 'museum', 'Museen'],
    ['die', 'Brücke', 'bridge', 'Brücken'],
    ['der', 'Hafen', 'harbour', 'Häfen'],
    ['der', 'Markt', 'market', 'Märkte'],
    ['die', 'Straße', 'street', 'Straßen'],
    ['der', 'Platz', 'square / place', 'Plätze'],
    ['der', 'Bus', 'bus', 'Busse'],
    ['die', 'U-Bahn', 'underground', 'U-Bahnen'],
    ['das', 'Fahrrad', 'bicycle', 'Fahrräder'],
    ['das', 'Auto', 'car (Auto)', 'Autos'],
    ['', 'fahren', 'to drive / travel', '', 'v'],
    ['', 'gehen', 'to go / walk', '', 'v'],
    ['', 'nehmen', 'to take', '', 'v'],
    ['', 'finden', 'to find', '', 'v'],
    ['', 'links', 'left', '', 'x'],
    ['', 'rechts', 'right', '', 'x'],
    ['', 'geradeaus', 'straight ahead', '', 'x'],
    ['', 'hier', 'here', '', 'x'],
    ['', 'dort', 'there', '', 'x'],
    ['', 'neben', 'next to', '', 'x'],
    ['', 'schön', 'beautiful', '', 'a'],
    ['', 'alt', 'old', '', 'a'],
    ['', 'neu', 'new', '', 'a']
  ],
  K4: [
    ['das', 'Frühstück', 'breakfast', ''],
    ['das', 'Mittagessen', 'lunch', ''],
    ['das', 'Abendessen', 'dinner', ''],
    ['die', 'Tomate', 'tomato', 'Tomaten'],
    ['die', 'Kartoffel', 'potato', 'Kartoffeln'],
    ['das', 'Ei', 'egg', 'Eier'],
    ['der', 'Kuchen', 'cake', 'Kuchen'],
    ['das', 'Gemüse', 'vegetables', ''],
    ['das', 'Obst', 'fruit', ''],
    ['der', 'Reis', 'rice', ''],
    ['die', 'Butter', 'butter', ''],
    ['der', 'Saft', 'juice', 'Säfte'],
    ['der', 'Tee', 'tea', 'Tees'],
    ['der', 'Kaffee', 'coffee', ''],
    ['', 'essen', 'to eat', '', 'v'],
    ['', 'trinken', 'to drink', '', 'v'],
    ['', 'mögen', 'to like', '', 'v'],
    ['', 'möchten', 'would like', '', 'v'],
    ['', 'bestellen', 'to order', '', 'v'],
    ['', 'bezahlen', 'to pay', '', 'v'],
    ['', 'lecker', 'delicious', '', 'a'],
    ['', 'süß', 'sweet', '', 'a'],
    ['', 'sauer', 'sour', '', 'a'],
    ['', 'scharf', 'spicy', '', 'a'],
    ['', 'hungrig', 'hungry', '', 'a']
  ],
  K5: [
    ['die', 'Familie', 'family', 'Familien'],
    ['die', 'Mutter', 'mother', 'Mütter'],
    ['der', 'Vater', 'father', 'Väter'],
    ['der', 'Bruder', 'brother', 'Brüder'],
    ['die', 'Schwester', 'sister', 'Schwestern'],
    ['die', 'Tochter', 'daughter', 'Töchter'],
    ['der', 'Sohn', 'son', 'Söhne'],
    ['die', 'Großmutter', 'grandmother', 'Großmütter'],
    ['die', 'Uhr', 'clock / watch', 'Uhren'],
    ['die', 'Stunde', 'hour', 'Stunden'],
    ['die', 'Minute', 'minute', 'Minuten'],
    ['der', 'Morgen', 'morning', ''],
    ['der', 'Nachmittag', 'afternoon', 'Nachmittage'],
    ['der', 'Abend', 'evening', 'Abende'],
    ['', 'aufstehen', 'to get up', '', 'v'],
    ['', 'frühstücken', 'to have breakfast', '', 'v'],
    ['', 'anfangen', 'to start', '', 'v'],
    ['', 'aufhören', 'to stop', '', 'v'],
    ['', 'müssen', 'must / to have to', '', 'v'],
    ['', 'können', 'can / to be able to', '', 'v'],
    ['', 'wollen', 'to want', '', 'v'],
    ['', 'früh', 'early', '', 'a'],
    ['', 'spät', 'late', '', 'a'],
    ['', 'immer', 'always', '', 'x'],
    ['', 'manchmal', 'sometimes', '', 'x']
  ],
  K6: [
    ['die', 'Einladung', 'invitation', 'Einladungen'],
    ['die', 'Party', 'party', 'Partys'],
    ['der', 'Geburtstag', 'birthday', 'Geburtstage'],
    ['das', 'Geschenk', 'present', 'Geschenke'],
    ['die', 'Veranstaltung', 'event', 'Veranstaltungen'],
    ['das', 'Konzert', 'concert', 'Konzerte'],
    ['das', 'Kino', 'cinema', 'Kinos'],
    ['das', 'Restaurant', 'restaurant', 'Restaurants'],
    ['', 'einladen', 'to invite', '', 'v'],
    ['', 'mitbringen', 'to bring along', '', 'v'],
    ['', 'anfangen', 'to begin', '', 'v'],
    ['', 'aufmachen', 'to open', '', 'v'],
    ['', 'anrufen', 'to call (phone)', '', 'v'],
    ['', 'einkaufen', 'to go shopping', '', 'v'],
    ['', 'fernsehen', 'to watch TV', '', 'v'],
    ['', 'zusammen', 'together', '', 'x'],
    ['', 'allein', 'alone', '', 'x'],
    ['', 'leider', 'unfortunately', '', 'x'],
    ['', 'natürlich', 'of course', '', 'x'],
    ['', 'toll', 'great', '', 'a'],
    ['', 'langweilig', 'boring', '', 'a'],
    ['', 'lustig', 'funny', '', 'a'],
    ['', 'interessant', 'interesting', '', 'a'],
    ['', 'war', 'was (past of sein)', '', 'x'],
    ['', 'hatte', 'had (past of haben)', '', 'x']
  ],
  K7: [
    ['das', 'Büro', 'office', 'Büros'],
    ['der', 'Computer', 'computer', 'Computer'],
    ['die', 'Besprechung', 'meeting', 'Besprechungen'],
    ['der', 'Termin', 'appointment', 'Termine'],
    ['die', 'Bank', 'bank', 'Banken'],
    ['das', 'Geld', 'money', ''],
    ['der', 'Brief', 'letter', 'Briefe'],
    ['die', 'Zeitung', 'newspaper', 'Zeitungen'],
    ['das', 'Internet', 'internet', ''],
    ['das', 'Handy', 'mobile phone', 'Handys'],
    ['', 'arbeiten', 'to work', '', 'v'],
    ['', 'telefonieren', 'to make a phone call', '', 'v'],
    ['', 'schicken', 'to send', '', 'v'],
    ['', 'drucken', 'to print', '', 'v'],
    ['', 'überweisen', 'to transfer (money)', '', 'v'],
    ['', 'aber', 'but', '', 'x'],
    ['', 'denn', 'because (main clause)', '', 'x'],
    ['', 'zuerst', 'first', '', 'x'],
    ['', 'dann', 'then', '', 'x'],
    ['', 'danach', 'after that', '', 'x'],
    ['', 'wichtig', 'important', '', 'a'],
    ['', 'schnell', 'fast', '', 'a'],
    ['', 'langsam', 'slow', '', 'a'],
    ['', 'freundlich', 'friendly', '', 'a'],
    ['', 'nett', 'nice', '', 'a']
  ],
  K8: [
    ['der', 'Kopf', 'head', 'Köpfe'],
    ['der', 'Arm', 'arm', 'Arme'],
    ['das', 'Bein', 'leg', 'Beine'],
    ['der', 'Fuß', 'foot', 'Füße'],
    ['die', 'Hand', 'hand', 'Hände'],
    ['das', 'Auge', 'eye', 'Augen'],
    ['der', 'Rücken', 'back', 'Rücken'],
    ['der', 'Bauch', 'belly', 'Bäuche'],
    ['die', 'Tablette', 'pill', 'Tabletten'],
    ['das', 'Krankenhaus', 'hospital', 'Krankenhäuser'],
    ['die', 'Apotheke', 'pharmacy', 'Apotheken'],
    ['der', 'Schmerz', 'pain', 'Schmerzen'],
    ['das', 'Fieber', 'fever', ''],
    ['die', 'Erkältung', 'cold (illness)', 'Erkältungen'],
    ['', 'wehtun', 'to hurt', '', 'v'],
    ['', 'husten', 'to cough', '', 'v'],
    ['', 'sollen', 'should / ought to', '', 'v'],
    ['', 'dürfen', 'may / to be allowed', '', 'v'],
    ['', 'sich ausruhen', 'to rest', '', 'v'],
    ['', 'krank', 'ill', '', 'a'],
    ['', 'gesund', 'healthy', '', 'a'],
    ['', 'fit', 'fit', '', 'a'],
    ['', 'aktiv', 'active', '', 'a'],
    ['', 'regelmäßig', 'regularly', '', 'x'],
    ['', 'genug', 'enough', '', 'x']
  ],
  K9: [
    ['das', 'Zimmer', 'room', 'Zimmer'],
    ['die', 'Küche', 'kitchen', 'Küchen'],
    ['das', 'Bad', 'bathroom', 'Bäder'],
    ['das', 'Wohnzimmer', 'living room', 'Wohnzimmer'],
    ['das', 'Schlafzimmer', 'bedroom', 'Schlafzimmer'],
    ['der', 'Balkon', 'balcony', 'Balkone'],
    ['die', 'Lampe', 'lamp', 'Lampen'],
    ['das', 'Sofa', 'sofa', 'Sofas'],
    ['der', 'Schrank', 'cupboard', 'Schränke'],
    ['das', 'Regal', 'shelf', 'Regale'],
    ['die', 'Farbe', 'colour', 'Farben'],
    ['', 'weiß', 'white', '', 'a'],
    ['', 'schwarz', 'black', '', 'a'],
    ['', 'gelb', 'yellow', '', 'a'],
    ['', 'braun', 'brown', '', 'a'],
    ['', 'grau', 'grey', '', 'a'],
    ['', 'hell', 'light / bright', '', 'a'],
    ['', 'dunkel', 'dark', '', 'a'],
    ['', 'gemütlich', 'cosy', '', 'a'],
    ['', 'billig', 'cheap', '', 'a'],
    ['', 'teuer', 'expensive', '', 'a'],
    ['', 'stellen', 'to put (upright)', '', 'v'],
    ['', 'legen', 'to put (flat)', '', 'v'],
    ['', 'hängen', 'to hang', '', 'v'],
    ['', 'stehen', 'to stand', '', 'v']
  ],
  K10: [
    ['der', 'Beruf', 'profession', 'Berufe'],
    ['die', 'Ausbildung', 'vocational training', 'Ausbildungen'],
    ['das', 'Studium', 'university studies', 'Studien'],
    ['die', 'Universität', 'university', 'Universitäten'],
    ['die', 'Bewerbung', 'application', 'Bewerbungen'],
    ['der', 'Lebenslauf', 'CV', 'Lebensläufe'],
    ['die', 'Firma', 'company', 'Firmen'],
    ['der', 'Chef', 'boss', 'Chefs'],
    ['', 'studieren', 'to study (at uni)', '', 'v'],
    ['', 'lernen', 'to learn', '', 'v'],
    ['', 'arbeiten', 'to work', '', 'v'],
    ['', 'suchen', 'to search', '', 'v'],
    ['', 'finden', 'to find', '', 'v'],
    ['', 'beginnen', 'to begin', '', 'v'],
    ['', 'verdienen', 'to earn', '', 'v'],
    ['', 'aufstehen', 'to get up', '', 'v'],
    ['', 'ankommen', 'to arrive', '', 'v'],
    ['', 'zurückkommen', 'to come back', '', 'v'],
    ['', 'fertig', 'finished / ready', '', 'a'],
    ['', 'erfolgreich', 'successful', '', 'a'],
    ['', 'zufrieden', 'satisfied', '', 'a'],
    ['', 'fleißig', 'hard-working', '', 'a'],
    ['', 'seit', 'since', '', 'x'],
    ['', 'vor', 'ago / before', '', 'x'],
    ['', 'schon', 'already', '', 'x']
  ],
  K11: [
    ['die', 'Kleidung', 'clothing', ''],
    ['die', 'Hose', 'trousers', 'Hosen'],
    ['das', 'Kleid', 'dress', 'Kleider'],
    ['die', 'Jacke', 'jacket', 'Jacken'],
    ['der', 'Schuh', 'shoe', 'Schuhe'],
    ['der', 'Mantel', 'coat', 'Mäntel'],
    ['das', 'Hemd', 'shirt', 'Hemden'],
    ['die', 'Bluse', 'blouse', 'Blusen'],
    ['der', 'Hut', 'hat', 'Hüte'],
    ['die', 'Größe', 'size', 'Größen'],
    ['das', 'Kaufhaus', 'department store', 'Kaufhäuser'],
    ['die', 'Kasse', 'checkout', 'Kassen'],
    ['', 'kaufen', 'to buy', '', 'v'],
    ['', 'tragen', 'to wear / carry', '', 'v'],
    ['', 'anprobieren', 'to try on', '', 'v'],
    ['', 'gefallen', 'to please / to like', '', 'v'],
    ['', 'passen', 'to fit', '', 'v'],
    ['', 'stehen', 'to suit', '', 'v'],
    ['', 'welcher', 'which', '', 'x'],
    ['', 'dieser', 'this', '', 'x'],
    ['', 'kurz', 'short', '', 'a'],
    ['', 'lang', 'long', '', 'a'],
    ['', 'eng', 'tight', '', 'a'],
    ['', 'weit', 'wide / loose', '', 'a'],
    ['', 'modern', 'modern', '', 'a']
  ],
  K12: [
    ['der', 'Urlaub', 'holiday', 'Urlaube'],
    ['die', 'Reise', 'journey', 'Reisen'],
    ['der', 'Strand', 'beach', 'Strände'],
    ['die', 'Insel', 'island', 'Inseln'],
    ['der', 'See', 'lake', 'Seen'],
    ['das', 'Meer', 'sea', ''],
    ['der', 'Zug', 'train', 'Züge'],
    ['das', 'Flugzeug', 'aeroplane', 'Flugzeuge'],
    ['die', 'Fahrkarte', 'ticket', 'Fahrkarten'],
    ['der', 'Koffer', 'suitcase', 'Koffer'],
    ['', 'reisen', 'to travel', '', 'v'],
    ['', 'fliegen', 'to fly', '', 'v'],
    ['', 'packen', 'to pack', '', 'v'],
    ['', 'übernachten', 'to stay overnight', '', 'v'],
    ['', 'wandern', 'to hike', '', 'v'],
    ['', 'schwimmen', 'to swim', '', 'v'],
    ['', 'fotografieren', 'to take photos', '', 'v'],
    ['', 'warm', 'warm', '', 'a'],
    ['', 'kalt', 'cold', '', 'a'],
    ['', 'sonnig', 'sunny', '', 'a'],
    ['', 'regnerisch', 'rainy', '', 'a'],
    ['', 'windig', 'windy', '', 'a'],
    ['', 'nach', 'to (cities/countries)', '', 'x'],
    ['', 'an', 'at / to (water)', '', 'x'],
    ['', 'in', 'in / to', '', 'x']
  ]
};

/* ================================================================
   KAPITEL EXERCISES — original, Netzwerk-style
   Each chapter has varied exercise types across quick/strong attacks.
   Types: article, fill_blank, meaning, opposite, plural, negation,
          question_word, pronoun, translation, conjugation, error_fix,
          rewrite, preposition
   ================================================================ */
const EXERCISES = {
  K1: [
    // --- Quick ---
    {
      type: 'article',
      prompt_de: '___ Name',
      prompt_en: 'Choose the article',
      correct: 'der',
      wrong: ['die', 'das'],
      attack: 'quick'
    },
    {
      type: 'article',
      prompt_de: '___ Sprache',
      prompt_en: 'Choose the article',
      correct: 'die',
      wrong: ['der', 'das'],
      attack: 'quick'
    },
    {
      type: 'article',
      prompt_de: '___ Land',
      prompt_en: 'Choose the article',
      correct: 'das',
      wrong: ['der', 'die'],
      attack: 'quick'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Wie ___ Sie?',
      prompt_en: 'What is your name? (formal)',
      correct: 'heißen',
      wrong: ['heißt', 'heiße'],
      attack: 'quick',
      expl: 'Sie takes the infinitive form: heißen.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich ___ aus Indonesien.',
      prompt_en: 'I come from Indonesia.',
      correct: 'komme',
      wrong: ['kommst', 'kommen'],
      attack: 'quick',
      expl: 'ich takes -e: komme.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Woher ___ du?',
      prompt_en: 'Where are you from?',
      correct: 'kommst',
      wrong: ['komme', 'kommen'],
      attack: 'quick',
      expl: 'du takes -st: kommst.'
    },
    {
      type: 'question_word',
      prompt_de: '___ heißen Sie?',
      prompt_en: 'Choose the right question word',
      correct: 'Wie',
      wrong: ['Was', 'Wo'],
      attack: 'quick',
      expl: 'Wie = how. Wie heißen Sie? = What is your name?'
    },
    {
      type: 'question_word',
      prompt_de: '___ wohnst du?',
      prompt_en: 'Choose the right question word',
      correct: 'Wo',
      wrong: ['Wie', 'Was'],
      attack: 'quick',
      expl: 'Wo = where. Wo wohnst du? = Where do you live?'
    },
    {
      type: 'meaning',
      prompt_de: 'buchstabieren',
      prompt_en: 'What does this mean?',
      correct: 'to spell',
      wrong: ['to read', 'to write'],
      attack: 'quick'
    },
    {
      type: 'meaning',
      prompt_de: 'die Adresse',
      prompt_en: 'What does this mean?',
      correct: 'address',
      wrong: ['number', 'name'],
      attack: 'quick'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Er ___ in Berlin.',
      prompt_en: 'He lives in Berlin.',
      correct: 'wohnt',
      wrong: ['wohne', 'wohnen'],
      attack: 'quick',
      expl: 'er takes -t: wohnt.'
    },
    {
      type: 'article',
      prompt_de: '___ Telefonnummer',
      prompt_en: 'Choose the article',
      correct: 'die',
      wrong: ['der', 'das'],
      attack: 'quick'
    },
    // --- Strong ---
    {
      type: 'translation',
      prompt_de: 'name',
      prompt_en: 'Type it in German with der, die or das',
      correct: 'der Name',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'translation',
      prompt_de: 'language',
      prompt_en: 'Type it in German with der, die or das',
      correct: 'die Sprache',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'translation',
      prompt_de: 'country',
      prompt_en: 'Type it in German with der, die or das',
      correct: 'das Land',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'conjugation',
      prompt_de: 'wohnen (ich)',
      prompt_en: 'Conjugate: I live',
      correct: 'wohne',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'conjugation',
      prompt_de: 'sprechen (du)',
      prompt_en: 'Conjugate: you speak',
      correct: 'sprichst',
      wrong: [],
      attack: 'strong',
      expl: 'sprechen: e→i in du/er forms.'
    },
    {
      type: 'conjugation',
      prompt_de: 'kommen (er)',
      prompt_en: 'Conjugate: he comes',
      correct: 'kommt',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'conjugation',
      prompt_de: 'heißen (du)',
      prompt_en: 'Conjugate: you are called',
      correct: 'heißt',
      wrong: [],
      attack: 'strong',
      expl: 'The stem ends in ß, so du just adds -t: heißt.'
    },
    {
      type: 'translation',
      prompt_de: 'email',
      prompt_en: 'Type it in German with der, die or das',
      correct: 'die E-Mail',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Wie ___ du?',
      prompt_en: 'What is your name? (du)',
      correct: 'heißt',
      wrong: [],
      attack: 'strong',
      expl: 'du takes -st, but heißen + du = heißt.'
    },
    {
      type: 'plural',
      prompt_de: 'die Sprache (Plural)',
      prompt_en: 'Type the plural',
      correct: 'Sprachen',
      wrong: [],
      attack: 'strong',
      expl: 'Feminine nouns in -e add -n: Sprachen.'
    },
    {
      type: 'error_fix',
      prompt_de: 'Ich wohne in berlin.',
      prompt_en: 'Find and fix the mistake',
      correct: 'Ich wohne in Berlin.',
      wrong: [],
      attack: 'strong',
      expl: 'City names take a capital letter: Berlin.'
    },
    {
      type: 'error_fix',
      prompt_de: 'Sie spreche Deutsch.',
      prompt_en: 'Find and fix the mistake',
      correct: 'Sie spricht Deutsch.',
      wrong: [],
      attack: 'strong',
      expl: 'sie (she) takes -t: spricht. sprechen is irregular: e→i.'
    },
    {
      type: 'plural',
      prompt_de: 'das Land (Plural)',
      prompt_en: 'Type the plural',
      correct: 'Länder',
      wrong: [],
      attack: 'strong',
      expl: 'das Land, die Länder (umlaut + -er).'
    }
  ],
  K2: [
    // --- Quick ---
    {
      type: 'fill_blank',
      prompt_de: 'Ich ___ gern Fußball.',
      prompt_en: 'I like playing football.',
      correct: 'spiele',
      wrong: ['spielst', 'spielen'],
      attack: 'quick',
      expl: 'ich takes -e: spiele.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Er ___ als Lehrer.',
      prompt_en: 'He works as a teacher.',
      correct: 'arbeitet',
      wrong: ['arbeite', 'arbeiten'],
      attack: 'quick',
      expl: 'The stem ends in -t, so an e is added: arbeitet.'
    },
    {
      type: 'fill_blank',
      prompt_de: '___ du einen Hund?',
      prompt_en: 'Do you have a dog?',
      correct: 'Hast',
      wrong: ['Haben', 'Hat'],
      attack: 'quick',
      expl: 'haben: du hast. Ja/Nein-Frage: verb first.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Mein Bruder ___ Student.',
      prompt_en: 'My brother is a student.',
      correct: 'ist',
      wrong: ['bin', 'bist'],
      attack: 'quick',
      expl: 'sein: er ist.'
    },
    {
      type: 'article',
      prompt_de: '___ Hobby',
      prompt_en: 'Choose the article',
      correct: 'das',
      wrong: ['der', 'die'],
      attack: 'quick'
    },
    {
      type: 'article',
      prompt_de: '___ Beruf',
      prompt_en: 'Choose the article',
      correct: 'der',
      wrong: ['die', 'das'],
      attack: 'quick'
    },
    {
      type: 'meaning',
      prompt_de: 'tanzen',
      prompt_en: 'What does this mean?',
      correct: 'to dance',
      wrong: ['to sing', 'to play'],
      attack: 'quick'
    },
    {
      type: 'meaning',
      prompt_de: 'schwimmen',
      prompt_en: 'What does this mean?',
      correct: 'to swim',
      wrong: ['to run', 'to cook'],
      attack: 'quick'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Wir ___ drei Kinder.',
      prompt_en: 'We have three children.',
      correct: 'haben',
      wrong: ['hat', 'habt'],
      attack: 'quick',
      expl: 'haben: wir haben.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ihr ___ sehr nett.',
      prompt_en: 'You all are very nice.',
      correct: 'seid',
      wrong: ['sind', 'bist'],
      attack: 'quick',
      expl: 'sein: ihr seid.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Sie ___ gern Bücher.',
      prompt_en: 'She likes reading books.',
      correct: 'liest',
      wrong: ['lest', 'lesen'],
      attack: 'quick',
      expl: 'lesen: sie liest (e→ie).'
    },
    {
      type: 'opposite',
      prompt_de: 'What is the opposite of "langweilig"?',
      prompt_en: 'Choose the opposite',
      correct: 'interessant',
      wrong: ['lustig', 'toll'],
      attack: 'quick',
      expl: 'langweilig = boring, interessant = interesting.'
    },
    // --- Strong ---
    {
      type: 'conjugation',
      prompt_de: 'lesen (er)',
      prompt_en: 'Conjugate: he reads',
      correct: 'liest',
      wrong: [],
      attack: 'strong',
      expl: 'lesen: e→ie in du/er forms.'
    },
    {
      type: 'conjugation',
      prompt_de: 'haben (wir)',
      prompt_en: 'Conjugate: we have',
      correct: 'haben',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'conjugation',
      prompt_de: 'sein (ihr)',
      prompt_en: 'Conjugate: you all are',
      correct: 'seid',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'translation',
      prompt_de: 'Monday',
      prompt_en: 'Type it in German with der, die or das',
      correct: 'der Montag',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'translation',
      prompt_de: 'hobby',
      prompt_en: 'Type it in German with der, die or das',
      correct: 'das Hobby',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'translation',
      prompt_de: 'profession',
      prompt_en: 'Type it in German with der, die or das',
      correct: 'der Beruf',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'conjugation',
      prompt_de: 'tanzen (du)',
      prompt_en: 'Conjugate: you dance',
      correct: 'tanzt',
      wrong: [],
      attack: 'strong',
      expl: 'The stem ends in z, so du just adds -t: tanzt.'
    },
    {
      type: 'conjugation',
      prompt_de: 'machen (er)',
      prompt_en: 'Conjugate: he does',
      correct: 'macht',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'translation',
      prompt_de: 'Saturday',
      prompt_en: 'Type it in German with der, die or das',
      correct: 'der Samstag',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'opposite',
      prompt_de: 'gern',
      prompt_en: 'Type the opposite',
      correct: 'nicht gern',
      wrong: [],
      attack: 'strong',
      expl: 'gern = gladly, nicht gern = not gladly.'
    },
    {
      type: 'error_fix',
      prompt_de: 'Am montag spielen wir Tennis.',
      prompt_en: 'Find and fix the mistake',
      correct: 'Am Montag spielen wir Tennis.',
      wrong: [],
      attack: 'strong',
      expl: 'Days of the week are nouns: der Montag (capital M).'
    },
    {
      type: 'error_fix',
      prompt_de: 'Er lest gern Bücher.',
      prompt_en: 'Find and fix the mistake',
      correct: 'Er liest gern Bücher.',
      wrong: [],
      attack: 'strong',
      expl: 'lesen: er liest (e→ie), not lest.'
    },
    {
      type: 'fill_blank',
      prompt_de: '___ ihr am Wochenende Zeit?',
      prompt_en: 'Do you all have time at the weekend?',
      correct: 'Habt',
      wrong: ['Haben', 'Hast'],
      attack: 'quick',
      expl: 'haben: ihr habt. Ja/Nein-Frage: verb first.'
    },
    {
      type: 'article',
      prompt_de: '___ Film',
      prompt_en: 'Choose the article',
      correct: 'der',
      wrong: ['die', 'das'],
      attack: 'quick'
    },
    {
      type: 'translation',
      prompt_de: 'Wednesday',
      prompt_en: 'Type it in German with der, die or das',
      correct: 'der Mittwoch',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'plural',
      prompt_de: 'der Film (Plural)',
      prompt_en: 'Type the plural',
      correct: 'Filme',
      wrong: [],
      attack: 'strong',
      expl: 'der Film, die Filme.'
    }
  ],
  K3: [
    // --- Quick ---
    {
      type: 'fill_blank',
      prompt_de: 'Das ist ___ Bahnhof.',
      prompt_en: 'That is a train station.',
      correct: 'ein',
      wrong: ['eine', 'ein-'],
      attack: 'quick',
      expl: 'der Bahnhof is masculine: ein Bahnhof.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Das ist ___ Kirche.',
      prompt_en: 'That is a church.',
      correct: 'eine',
      wrong: ['ein', 'einen'],
      attack: 'quick',
      expl: 'die Kirche is feminine: eine Kirche.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Hier ist ___ Museum.',
      prompt_en: 'There is no museum here.',
      correct: 'kein',
      wrong: ['keine', 'keinen'],
      attack: 'quick',
      expl: 'das Museum is neuter: kein Museum.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich ___ mit dem Bus.',
      prompt_en: 'I travel by bus.',
      correct: 'fahre',
      wrong: ['fährt', 'fahren'],
      attack: 'quick',
      expl: 'fahren: ich fahre (no umlaut for ich).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Er ___ die U-Bahn.',
      prompt_en: 'He takes the underground.',
      correct: 'nimmt',
      wrong: ['nehme', 'nehmen'],
      attack: 'quick',
      expl: 'nehmen: er nimmt (irregular).'
    },
    {
      type: 'negation',
      prompt_de: 'Hier gibt es ___ Supermarkt.',
      prompt_en: 'Choose the right negation',
      correct: 'keinen',
      wrong: ['kein', 'keine'],
      attack: 'quick',
      expl: 'der Supermarkt → Akkusativ maskulin: keinen.'
    },
    {
      type: 'negation',
      prompt_de: 'Das ist ___ Brücke.',
      prompt_en: 'That is not a bridge.',
      correct: 'keine',
      wrong: ['kein', 'keinen'],
      attack: 'quick',
      expl: 'die Brücke is feminine: keine.'
    },
    {
      type: 'fill_blank',
      prompt_de: '___ bitte rechts!',
      prompt_en: 'Go right, please! (du)',
      correct: 'Geh',
      wrong: ['Gehst', 'Gehen'],
      attack: 'quick',
      expl: 'Imperativ du: Geh! (drop the -st ending and du).'
    },
    {
      type: 'meaning',
      prompt_de: 'geradeaus',
      prompt_en: 'What does this mean?',
      correct: 'straight ahead',
      wrong: ['left', 'right'],
      attack: 'quick'
    },
    {
      type: 'meaning',
      prompt_de: 'neben',
      prompt_en: 'What does this mean?',
      correct: 'next to',
      wrong: ['behind', 'in front of'],
      attack: 'quick'
    },
    {
      type: 'opposite',
      prompt_de: 'What is the opposite of "alt"?',
      prompt_en: 'Choose the opposite',
      correct: 'neu',
      wrong: ['schön', 'groß'],
      attack: 'quick',
      expl: 'alt = old, neu = new.'
    },
    {
      type: 'opposite',
      prompt_de: 'What is the opposite of "links"?',
      prompt_en: 'Choose the opposite',
      correct: 'rechts',
      wrong: ['geradeaus', 'hier'],
      attack: 'quick',
      expl: 'links = left, rechts = right.'
    },
    // --- Strong ---
    {
      type: 'translation',
      prompt_de: 'train station',
      prompt_en: 'Type in German with article',
      correct: 'der Bahnhof',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'translation',
      prompt_de: 'bicycle',
      prompt_en: 'Type in German with article',
      correct: 'das Fahrrad',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'translation',
      prompt_de: 'street',
      prompt_en: 'Type in German with article',
      correct: 'die Straße',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'fill_blank',
      prompt_de: '___ Sie bitte geradeaus!',
      prompt_en: 'Please go straight ahead! (formal)',
      correct: 'Gehen',
      wrong: [],
      attack: 'strong',
      expl: 'Imperativ with Sie: verb first + Sie.'
    },
    {
      type: 'translation',
      prompt_de: 'church',
      prompt_en: 'Type in German with article',
      correct: 'die Kirche',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'translation',
      prompt_de: 'bridge',
      prompt_en: 'Type in German with article',
      correct: 'die Brücke',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'fill_blank',
      prompt_de: '___ bitte links!',
      prompt_en: 'Turn left, please! (ihr)',
      correct: 'Geht',
      wrong: [],
      attack: 'strong',
      expl: 'Imperativ ihr: Geht! (same as ihr form without ihr).'
    },
    {
      type: 'conjugation',
      prompt_de: 'nehmen (er)',
      prompt_en: 'Conjugate: he takes',
      correct: 'nimmt',
      wrong: [],
      attack: 'strong',
      expl: 'nehmen: er nimmt (e→i, double m).'
    },
    {
      type: 'conjugation',
      prompt_de: 'fahren (du)',
      prompt_en: 'Conjugate: you drive',
      correct: 'fährst',
      wrong: [],
      attack: 'strong',
      expl: 'fahren: du fährst (a→ä).'
    },
    {
      type: 'error_fix',
      prompt_de: 'Hier ist kein Kirche.',
      prompt_en: 'Find and fix the mistake',
      correct: 'Hier ist keine Kirche.',
      wrong: [],
      attack: 'strong',
      expl: 'die Kirche is feminine: keine Kirche.'
    },
    {
      type: 'error_fix',
      prompt_de: 'Er nehmt die U-Bahn.',
      prompt_en: 'Find and fix the mistake',
      correct: 'Er nimmt die U-Bahn.',
      wrong: [],
      attack: 'strong',
      expl: 'nehmen is irregular: er nimmt (e→i).'
    },
    {
      type: 'plural',
      prompt_de: 'der Bahnhof (Plural)',
      prompt_en: 'Type the plural',
      correct: 'Bahnhöfe',
      wrong: [],
      attack: 'strong',
      expl: 'der Bahnhof, die Bahnhöfe (umlaut + -e).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Er ___ das Auto nach Hause.',
      prompt_en: 'He drives the car home.',
      correct: 'fährt',
      wrong: ['fahre', 'fahren'],
      attack: 'quick',
      expl: 'fahren: er fährt (a→ä for du/er).'
    },
    {
      type: 'article',
      prompt_de: '___ Markt',
      prompt_en: 'Choose the article',
      correct: 'der',
      wrong: ['die', 'das'],
      attack: 'quick'
    },
    {
      type: 'article',
      prompt_de: '___ Museum',
      prompt_en: 'Choose the article',
      correct: 'das',
      wrong: ['der', 'die'],
      attack: 'quick'
    }
  ],
  K4: [
    // --- Quick ---
    {
      type: 'fill_blank',
      prompt_de: 'Ich trinke ___ Kaffee.',
      prompt_en: 'I drink a coffee.',
      correct: 'einen',
      wrong: ['ein', 'eine'],
      attack: 'quick',
      expl: 'der Kaffee → Akkusativ maskulin: einen Kaffee.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich ___ Pizza.',
      prompt_en: 'I like pizza.',
      correct: 'mag',
      wrong: ['möchte', 'mögen'],
      attack: 'quick',
      expl: 'mögen: ich mag (what you generally like).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich ___ bitte einen Tee.',
      prompt_en: 'I would like a tea, please.',
      correct: 'möchte',
      wrong: ['mag', 'mögen'],
      attack: 'quick',
      expl: 'möchten: ich möchte (polite request, right now).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Sie isst ___ Tomate.',
      prompt_en: 'She eats a tomato.',
      correct: 'eine',
      wrong: ['ein', 'einen'],
      attack: 'quick',
      expl: 'die Tomate → Akkusativ feminin: eine Tomate (unchanged).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Er bestellt ___ Ei.',
      prompt_en: 'He orders an egg.',
      correct: 'ein',
      wrong: ['einen', 'eine'],
      attack: 'quick',
      expl: 'das Ei → Akkusativ neutrum: ein Ei (unchanged).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Wir essen ___ Kartoffeln.',
      prompt_en: 'We eat no potatoes.',
      correct: 'keine',
      wrong: ['keinen', 'kein'],
      attack: 'quick',
      expl: 'Plural Akkusativ: keine Kartoffeln.'
    },
    {
      type: 'meaning',
      prompt_de: 'lecker',
      prompt_en: 'What does this mean?',
      correct: 'delicious',
      wrong: ['sweet', 'spicy'],
      attack: 'quick'
    },
    {
      type: 'meaning',
      prompt_de: 'bestellen',
      prompt_en: 'What does this mean?',
      correct: 'to order',
      wrong: ['to pay', 'to cook'],
      attack: 'quick'
    },
    {
      type: 'opposite',
      prompt_de: 'What is the opposite of "süß"?',
      prompt_en: 'Choose the opposite',
      correct: 'sauer',
      wrong: ['scharf', 'lecker'],
      attack: 'quick',
      expl: 'süß = sweet, sauer = sour.'
    },
    {
      type: 'fill_blank',
      prompt_de: '___ du Fisch?',
      prompt_en: 'Do you like fish?',
      correct: 'Magst',
      wrong: ['Möchtest', 'Mögen'],
      attack: 'quick',
      expl: 'mögen: du magst. Ja/Nein-Frage: verb first.'
    },
    // --- Strong ---
    {
      type: 'translation',
      prompt_de: 'breakfast',
      prompt_en: 'Type in German with article',
      correct: 'das Frühstück',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'translation',
      prompt_de: 'vegetables',
      prompt_en: 'Type in German with article',
      correct: 'das Gemüse',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'conjugation',
      prompt_de: 'essen (er)',
      prompt_en: 'Conjugate: he eats',
      correct: 'isst',
      wrong: [],
      attack: 'strong',
      expl: 'essen: er isst (e→i, double s).'
    },
    {
      type: 'conjugation',
      prompt_de: 'möchten (du)',
      prompt_en: 'Conjugate: you would like',
      correct: 'möchtest',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'translation',
      prompt_de: 'lunch',
      prompt_en: 'Type in German with article',
      correct: 'das Mittagessen',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'translation',
      prompt_de: 'juice',
      prompt_en: 'Type in German with article',
      correct: 'der Saft',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'opposite',
      prompt_de: 'hungrig',
      prompt_en: 'Type the opposite',
      correct: 'satt',
      wrong: [],
      attack: 'strong',
      expl: 'hungrig = hungry, satt = full.'
    },
    {
      type: 'conjugation',
      prompt_de: 'bezahlen (ich)',
      prompt_en: 'Conjugate: I pay',
      correct: 'bezahle',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich ___ bitte die Rechnung.',
      prompt_en: 'I would like the bill, please.',
      correct: 'möchte',
      wrong: [],
      attack: 'strong',
      expl: 'möchte for a polite request.'
    },
    {
      type: 'error_fix',
      prompt_de: 'Ich möchte ein Kaffee.',
      prompt_en: 'Find and fix the mistake',
      correct: 'Ich möchte einen Kaffee.',
      wrong: [],
      attack: 'strong',
      expl: 'der Kaffee → Akkusativ maskulin: einen Kaffee.'
    },
    {
      type: 'error_fix',
      prompt_de: 'Sie isst ein Tomate.',
      prompt_en: 'Find and fix the mistake',
      correct: 'Sie isst eine Tomate.',
      wrong: [],
      attack: 'strong',
      expl: 'die Tomate → Akkusativ feminin: eine Tomate.'
    },
    {
      type: 'plural',
      prompt_de: 'das Ei (Plural)',
      prompt_en: 'Type the plural',
      correct: 'Eier',
      wrong: [],
      attack: 'strong',
      expl: 'das Ei, die Eier.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Er ___ keinen Kuchen.',
      prompt_en: 'He does not want any cake.',
      correct: 'möchte',
      wrong: ['mag', 'mögen'],
      attack: 'quick',
      expl: 'möchte for a specific moment. keinen = no (Akk mask).'
    },
    {
      type: 'article',
      prompt_de: '___ Butter',
      prompt_en: 'Choose the article',
      correct: 'die',
      wrong: ['der', 'das'],
      attack: 'quick'
    },
    {
      type: 'article',
      prompt_de: '___ Reis',
      prompt_en: 'Choose the article',
      correct: 'der',
      wrong: ['die', 'das'],
      attack: 'quick'
    },
    {
      type: 'meaning',
      prompt_de: 'bezahlen',
      prompt_en: 'What does this mean?',
      correct: 'to pay',
      wrong: ['to order', 'to eat'],
      attack: 'quick'
    }
  ],
  K5: [
    // --- Quick ---
    {
      type: 'fill_blank',
      prompt_de: '___ Mutter arbeitet im Krankenhaus.',
      prompt_en: 'My mother works in the hospital.',
      correct: 'Meine',
      wrong: ['Mein', 'Meinen'],
      attack: 'quick',
      expl: 'die Mutter → Nominativ feminin: meine.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich ___ um 7 Uhr aufstehen.',
      prompt_en: 'I have to get up at 7.',
      correct: 'muss',
      wrong: ['kann', 'will'],
      attack: 'quick',
      expl: 'müssen: ich muss (obligation).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Er ___ gut Klavier spielen.',
      prompt_en: 'He can play the piano well.',
      correct: 'kann',
      wrong: ['muss', 'will'],
      attack: 'quick',
      expl: 'können: er kann (ability).'
    },
    {
      type: 'fill_blank',
      prompt_de: '___ Bruder ist 15 Jahre alt.',
      prompt_en: 'His brother is 15 years old.',
      correct: 'Sein',
      wrong: ['Ihr', 'Mein'],
      attack: 'quick',
      expl: 'er → sein, der Bruder → Nominativ maskulin: Sein.'
    },
    {
      type: 'fill_blank',
      prompt_de: '___ Schwester studiert Medizin.',
      prompt_en: 'Her sister studies medicine.',
      correct: 'Ihre',
      wrong: ['Seine', 'Meine'],
      attack: 'quick',
      expl: 'sie → ihr, die Schwester → Nominativ feminin: Ihre.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Die Kinder ___ heute nicht in die Schule gehen.',
      prompt_en: 'The children do not want to go to school today.',
      correct: 'wollen',
      wrong: ['müssen', 'können'],
      attack: 'quick',
      expl: 'wollen: sie wollen. Main verb at the end: gehen.'
    },
    {
      type: 'meaning',
      prompt_de: 'aufstehen',
      prompt_en: 'What does this mean?',
      correct: 'to get up',
      wrong: ['to go to bed', 'to stand'],
      attack: 'quick'
    },
    {
      type: 'meaning',
      prompt_de: 'manchmal',
      prompt_en: 'What does this mean?',
      correct: 'sometimes',
      wrong: ['always', 'never'],
      attack: 'quick'
    },
    {
      type: 'opposite',
      prompt_de: 'What is the opposite of "früh"?',
      prompt_en: 'Choose the opposite',
      correct: 'spät',
      wrong: ['schnell', 'immer'],
      attack: 'quick',
      expl: 'früh = early, spät = late.'
    },
    {
      type: 'fill_blank',
      prompt_de: '___ Kinder spielen im Garten.',
      prompt_en: 'Our children play in the garden.',
      correct: 'Unsere',
      wrong: ['Unser', 'Unseren'],
      attack: 'quick',
      expl: 'Plural Nominativ: unsere Kinder.'
    },
    // --- Strong ---
    {
      type: 'translation',
      prompt_de: 'family',
      prompt_en: 'Type in German with article',
      correct: 'die Familie',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'translation',
      prompt_de: 'hour',
      prompt_en: 'Type in German with article',
      correct: 'die Stunde',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Wir ___ heute Abend ins Kino gehen.',
      prompt_en: 'We want to go to the cinema tonight.',
      correct: 'wollen',
      wrong: [],
      attack: 'strong',
      expl: 'wollen: wir wollen. The main verb goes to the end: gehen.'
    },
    {
      type: 'translation',
      prompt_de: 'daughter',
      prompt_en: 'Type in German with article',
      correct: 'die Tochter',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'translation',
      prompt_de: 'son',
      prompt_en: 'Type in German with article',
      correct: 'der Sohn',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'conjugation',
      prompt_de: 'müssen (du)',
      prompt_en: 'Conjugate: you must',
      correct: 'musst',
      wrong: [],
      attack: 'strong',
      expl: 'müssen: du musst.'
    },
    {
      type: 'conjugation',
      prompt_de: 'können (sie/pl)',
      prompt_en: 'Conjugate: they can',
      correct: 'können',
      wrong: [],
      attack: 'strong',
      expl: 'können: sie können (same as infinitive).'
    },
    {
      type: 'conjugation',
      prompt_de: 'anfangen (er)',
      prompt_en: 'Conjugate: he starts',
      correct: 'fängt an',
      wrong: [],
      attack: 'strong',
      expl: 'anfangen separates and a→ä: er fängt ... an.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Um halb acht ___ ich ___.',
      prompt_en: 'At half past seven I have breakfast.',
      correct: 'frühstücke',
      wrong: [],
      attack: 'strong',
      expl: 'frühstücken: ich frühstücke.'
    },
    {
      type: 'error_fix',
      prompt_de: 'Mein Schwester kann gut singen.',
      prompt_en: 'Find and fix the mistake',
      correct: 'Meine Schwester kann gut singen.',
      wrong: [],
      attack: 'strong',
      expl: 'die Schwester → feminin: meine, not mein.'
    },
    {
      type: 'error_fix',
      prompt_de: 'Er muss um 7 Uhr aufstehen kann.',
      prompt_en: 'Find and fix the mistake',
      correct: 'Er muss um 7 Uhr aufstehen.',
      wrong: [],
      attack: 'strong',
      expl: 'Satzklammer: only one modal verb. muss ... aufstehen.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Du ___ heute nicht arbeiten.',
      prompt_en: 'You do not have to work today.',
      correct: 'musst',
      wrong: ['kannst', 'willst'],
      attack: 'quick',
      expl: 'müssen: du musst (not have to, with nicht).'
    },
    {
      type: 'fill_blank',
      prompt_de: '___ Hobby ist Kochen.',
      prompt_en: 'Her hobby is cooking.',
      correct: 'Ihr',
      wrong: ['Sein', 'Mein'],
      attack: 'quick',
      expl: 'sie → ihr. das Hobby → Nominativ neutrum: Ihr.'
    },
    {
      type: 'plural',
      prompt_de: 'der Bruder (Plural)',
      prompt_en: 'Type the plural',
      correct: 'Brüder',
      wrong: [],
      attack: 'strong',
      expl: 'der Bruder, die Brüder (umlaut).'
    },
    {
      type: 'translation',
      prompt_de: 'grandmother',
      prompt_en: 'Type in German with article',
      correct: 'die Großmutter',
      wrong: [],
      attack: 'strong'
    }
  ],
  K6: [
    // --- Quick ---
    {
      type: 'fill_blank',
      prompt_de: 'Er ___ seine Freunde ___.',
      prompt_en: 'He invites his friends.',
      correct: 'lädt|ein',
      wrong: ['einladet', 'einlädt'],
      attack: 'quick',
      expl: 'einladen separates: er lädt ... ein.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich ___ jeden Tag ___.',
      prompt_en: 'I go shopping every day.',
      correct: 'kaufe|ein',
      wrong: ['einkaufe', 'einkauft'],
      attack: 'quick',
      expl: 'einkaufen separates: ich kaufe ... ein.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Die Party ___ toll.',
      prompt_en: 'The party was great.',
      correct: 'war',
      wrong: ['ist', 'hat'],
      attack: 'quick',
      expl: 'Präteritum of sein: war.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Wir ___ viel Spaß.',
      prompt_en: 'We had a lot of fun.',
      correct: 'hatten',
      wrong: ['haben', 'waren'],
      attack: 'quick',
      expl: 'Präteritum of haben: wir hatten.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich ___ am Samstag ___.',
      prompt_en: 'I watch TV on Saturday.',
      correct: 'sehe|fern',
      wrong: ['fernsehe', 'fernsieht'],
      attack: 'quick',
      expl: 'fernsehen separates: ich sehe ... fern.'
    },
    {
      type: 'pronoun',
      prompt_de: 'Ich kenne ___. (er)',
      prompt_en: 'I know him. Choose the pronoun.',
      correct: 'ihn',
      wrong: ['ihm', 'er'],
      attack: 'quick',
      expl: 'kennen + Akkusativ: er → ihn.'
    },
    {
      type: 'pronoun',
      prompt_de: 'Ich besuche ___. (du)',
      prompt_en: 'I visit you. Choose the pronoun.',
      correct: 'dich',
      wrong: ['dir', 'du'],
      attack: 'quick',
      expl: 'besuchen + Akkusativ: du → dich.'
    },
    {
      type: 'meaning',
      prompt_de: 'leider',
      prompt_en: 'What does this mean?',
      correct: 'unfortunately',
      wrong: ['of course', 'together'],
      attack: 'quick'
    },
    {
      type: 'meaning',
      prompt_de: 'allein',
      prompt_en: 'What does this mean?',
      correct: 'alone',
      wrong: ['together', 'boring'],
      attack: 'quick'
    },
    {
      type: 'opposite',
      prompt_de: 'What is the opposite of "langweilig"?',
      prompt_en: 'Choose the opposite',
      correct: 'interessant',
      wrong: ['toll', 'lustig'],
      attack: 'quick',
      expl: 'langweilig = boring, interessant = interesting.'
    },
    {
      type: 'opposite',
      prompt_de: 'What is the opposite of "zusammen"?',
      prompt_en: 'Choose the opposite',
      correct: 'allein',
      wrong: ['leider', 'natürlich'],
      attack: 'quick',
      expl: 'zusammen = together, allein = alone.'
    },
    // --- Strong ---
    {
      type: 'translation',
      prompt_de: 'birthday',
      prompt_en: 'Type in German with article',
      correct: 'der Geburtstag',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'translation',
      prompt_de: 'present',
      prompt_en: 'Type in German with article',
      correct: 'das Geschenk',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich rufe dich morgen ___.',
      prompt_en: 'I will call you tomorrow.',
      correct: 'an',
      wrong: [],
      attack: 'strong',
      expl: 'anrufen separates: rufe ... an.'
    },
    {
      type: 'translation',
      prompt_de: 'invitation',
      prompt_en: 'Type in German with article',
      correct: 'die Einladung',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'translation',
      prompt_de: 'cinema',
      prompt_en: 'Type in German with article',
      correct: 'das Kino',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Am Samstag ___ ich Freunde ___.',
      prompt_en: 'On Saturday I bring friends along.',
      correct: 'bringe|mit',
      wrong: [],
      attack: 'strong',
      expl: 'mitbringen separates: bringe ... mit.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Das Wetter ___ schlecht.',
      prompt_en: 'The weather was bad.',
      correct: 'war',
      wrong: [],
      attack: 'strong',
      expl: 'Präteritum of sein: war.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich ___ keine Zeit.',
      prompt_en: 'I had no time.',
      correct: 'hatte',
      wrong: [],
      attack: 'strong',
      expl: 'Präteritum of haben: ich hatte.'
    },
    {
      type: 'error_fix',
      prompt_de: 'Am Samstag ich kaufe ein.',
      prompt_en: 'Find and fix the mistake',
      correct: 'Am Samstag kaufe ich ein.',
      wrong: [],
      attack: 'strong',
      expl: 'The verb must be in position 2: Am Samstag kaufe ich ein.'
    },
    {
      type: 'error_fix',
      prompt_de: 'Die Party war toll und wir hatten viel Spaß gehabt.',
      prompt_en: 'Find and fix the mistake',
      correct: 'Die Party war toll und wir hatten viel Spaß.',
      wrong: [],
      attack: 'strong',
      expl: 'hatten is already past tense. No need for gehabt.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Wir ___ gestern nicht ___.',
      prompt_en: 'We did not go shopping yesterday.',
      correct: 'haben|eingekauft',
      wrong: ['sind|eingekauft', 'haben|einkaufen'],
      attack: 'quick',
      expl: 'einkaufen: Perfekt with haben → haben eingekauft.'
    },
    {
      type: 'pronoun',
      prompt_de: 'Siehst du ___? (sie/she)',
      prompt_en: 'Do you see her? Choose the pronoun.',
      correct: 'sie',
      wrong: ['ihr', 'ihr'],
      attack: 'quick',
      expl: 'sehen + Akkusativ: sie stays sie.'
    },
    {
      type: 'meaning',
      prompt_de: 'das Geschenk',
      prompt_en: 'What does this mean?',
      correct: 'present/gift',
      wrong: ['party', 'invitation'],
      attack: 'quick'
    },
    {
      type: 'translation',
      prompt_de: 'concert',
      prompt_en: 'Type in German with article',
      correct: 'das Konzert',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'plural',
      prompt_de: 'der Geburtstag (Plural)',
      prompt_en: 'Type the plural',
      correct: 'Geburtstage',
      wrong: [],
      attack: 'strong',
      expl: 'der Geburtstag, die Geburtstage.'
    }
  ],
  K7: [
    // --- Quick ---
    {
      type: 'fill_blank',
      prompt_de: 'Ich fahre mit ___ Bus.',
      prompt_en: 'I go by bus.',
      correct: 'dem',
      wrong: ['den', 'der'],
      attack: 'quick',
      expl: 'mit + Dativ: der Bus → dem Bus.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Die Firma ist klein, ___ sie hat viele Kunden.',
      prompt_en: 'The company is small, but it has many customers.',
      correct: 'aber',
      wrong: ['und', 'oder'],
      attack: 'quick',
      expl: 'aber = but (contrast).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich schreibe ___ Kollegin eine E-Mail.',
      prompt_en: 'I write my colleague an email.',
      correct: 'der',
      wrong: ['die', 'den'],
      attack: 'quick',
      expl: 'schreiben + Dativ (person): die Kollegin → der Kollegin.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Er kommt ___ dem Büro.',
      prompt_en: 'He comes from the office.',
      correct: 'aus',
      wrong: ['von', 'mit'],
      attack: 'quick',
      expl: 'aus + Dativ: from (inside a place).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich gehe ___ Arzt.',
      prompt_en: 'I am going to the doctor.',
      correct: 'zum',
      wrong: ['zur', 'bei dem'],
      attack: 'quick',
      expl: 'zu + dem = zum (masculine/neuter direction).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Er telefoniert mit ___ Chefin.',
      prompt_en: 'He is on the phone with his boss.',
      correct: 'der',
      wrong: ['die', 'den'],
      attack: 'quick',
      expl: 'mit + Dativ: die Chefin → der Chefin.'
    },
    {
      type: 'meaning',
      prompt_de: 'die Besprechung',
      prompt_en: 'What does this mean?',
      correct: 'meeting',
      wrong: ['letter', 'appointment'],
      attack: 'quick'
    },
    {
      type: 'meaning',
      prompt_de: 'überweisen',
      prompt_en: 'What does this mean?',
      correct: 'to transfer money',
      wrong: ['to print', 'to send'],
      attack: 'quick'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich trinke Kaffee ___ ich esse ein Brötchen.',
      prompt_en: 'I drink coffee and I eat a roll.',
      correct: 'und',
      wrong: ['aber', 'oder'],
      attack: 'quick',
      expl: 'und = and (addition).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Möchtest du Tee ___ Kaffee?',
      prompt_en: 'Would you like tea or coffee?',
      correct: 'oder',
      wrong: ['und', 'aber'],
      attack: 'quick',
      expl: 'oder = or (choice).'
    },
    {
      type: 'opposite',
      prompt_de: 'What is the opposite of "schnell"?',
      prompt_en: 'Choose the opposite',
      correct: 'langsam',
      wrong: ['freundlich', 'wichtig'],
      attack: 'quick',
      expl: 'schnell = fast, langsam = slow.'
    },
    // --- Strong ---
    {
      type: 'translation',
      prompt_de: 'office',
      prompt_en: 'Type in German with article',
      correct: 'das Büro',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'translation',
      prompt_de: 'appointment',
      prompt_en: 'Type in German with article',
      correct: 'der Termin',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich gehe ___ Bank.',
      prompt_en: 'I am going to the bank.',
      correct: 'zur',
      wrong: [],
      attack: 'strong',
      expl: 'zu + der = zur (direction, feminine).'
    },
    {
      type: 'translation',
      prompt_de: 'newspaper',
      prompt_en: 'Type in German with article',
      correct: 'die Zeitung',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'translation',
      prompt_de: 'money',
      prompt_en: 'Type in German with article',
      correct: 'das Geld',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'translation',
      prompt_de: 'mobile phone',
      prompt_en: 'Type in German with article',
      correct: 'das Handy',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich fahre mit ___ U-Bahn.',
      prompt_en: 'I go by underground.',
      correct: 'der',
      wrong: [],
      attack: 'strong',
      expl: 'mit + Dativ: die U-Bahn → der U-Bahn.'
    },
    {
      type: 'preposition',
      prompt_de: 'Ich arbeite ___ Siemens.',
      prompt_en: 'Type the preposition: I work at Siemens.',
      correct: 'bei',
      wrong: [],
      attack: 'strong',
      expl: 'bei + company name: bei Siemens.'
    },
    {
      type: 'error_fix',
      prompt_de: 'Ich fahre mit den Bus.',
      prompt_en: 'Find and fix the mistake',
      correct: 'Ich fahre mit dem Bus.',
      wrong: [],
      attack: 'strong',
      expl: 'mit + Dativ: der Bus → dem Bus, not den.'
    },
    {
      type: 'error_fix',
      prompt_de: 'Sie schreibt die Kollegin eine E-Mail.',
      prompt_en: 'Find and fix the mistake',
      correct: 'Sie schreibt der Kollegin eine E-Mail.',
      wrong: [],
      attack: 'strong',
      expl: 'schreiben + Dativ (person): die → der Kollegin.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich gehe ___ Post.',
      prompt_en: 'I am going to the post office.',
      correct: 'zur',
      wrong: ['zum', 'bei der'],
      attack: 'quick',
      expl: 'zu + der = zur (die Post is feminine).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Sie kommt ___ der Bank.',
      prompt_en: 'She comes from the bank.',
      correct: 'von',
      wrong: ['aus', 'mit'],
      attack: 'quick',
      expl: 'von + Dativ: from (a place or person).'
    },
    {
      type: 'article',
      prompt_de: '___ Besprechung',
      prompt_en: 'Choose the article',
      correct: 'die',
      wrong: ['der', 'das'],
      attack: 'quick'
    },
    {
      type: 'plural',
      prompt_de: 'der Termin (Plural)',
      prompt_en: 'Type the plural',
      correct: 'Termine',
      wrong: [],
      attack: 'strong',
      expl: 'der Termin, die Termine.'
    }
  ],
  K8: [
    // --- Quick ---
    {
      type: 'fill_blank',
      prompt_de: 'Mein Kopf tut ___!',
      prompt_en: 'My head hurts!',
      correct: 'weh',
      wrong: ['tut', 'schmerz'],
      attack: 'quick',
      expl: 'wehtun: Der Kopf tut weh.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Du ___ viel Wasser trinken.',
      prompt_en: 'You should drink a lot of water.',
      correct: 'sollst',
      wrong: ['musst', 'darfst'],
      attack: 'quick',
      expl: "sollen: du sollst (doctor's advice)."
    },
    {
      type: 'fill_blank',
      prompt_de: 'Sie ___ hier nicht rauchen.',
      prompt_en: 'You may not smoke here.',
      correct: 'dürfen',
      wrong: ['müssen', 'sollen'],
      attack: 'quick',
      expl: 'dürfen: Sie dürfen nicht (prohibition).'
    },
    {
      type: 'fill_blank',
      prompt_de: '___ bitte im Bett!',
      prompt_en: 'Stay in bed, please! (du)',
      correct: 'Bleib',
      wrong: ['Bleiben', 'Bleibt'],
      attack: 'quick',
      expl: 'Imperativ du: Bleib! (no -st, no du).'
    },
    {
      type: 'fill_blank',
      prompt_de: '___ mehr Sport!',
      prompt_en: 'Do more sport! (ihr)',
      correct: 'Macht',
      wrong: ['Machen', 'Mach'],
      attack: 'quick',
      expl: 'Imperativ ihr: Macht! (same as ihr form without ihr).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Sie ___ nicht so viel Zucker essen.',
      prompt_en: 'You should not eat so much sugar.',
      correct: 'sollen',
      wrong: ['müssen', 'dürfen'],
      attack: 'quick',
      expl: 'sollen: Sie sollen (advice/recommendation).'
    },
    {
      type: 'meaning',
      prompt_de: 'die Erkältung',
      prompt_en: 'What does this mean?',
      correct: 'cold (illness)',
      wrong: ['headache', 'fever'],
      attack: 'quick'
    },
    {
      type: 'meaning',
      prompt_de: 'sich ausruhen',
      prompt_en: 'What does this mean?',
      correct: 'to rest',
      wrong: ['to cough', 'to hurt'],
      attack: 'quick'
    },
    {
      type: 'meaning',
      prompt_de: 'die Apotheke',
      prompt_en: 'What does this mean?',
      correct: 'pharmacy',
      wrong: ['hospital', 'doctor'],
      attack: 'quick'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Man ___ in der Nacht genug schlafen.',
      prompt_en: 'One must sleep enough at night.',
      correct: 'muss',
      wrong: ['darf', 'soll'],
      attack: 'quick',
      expl: 'müssen: strong necessity. muss = must.'
    },
    {
      type: 'opposite',
      prompt_de: 'What is the opposite of "krank"?',
      prompt_en: 'Choose the opposite',
      correct: 'gesund',
      wrong: ['fit', 'aktiv'],
      attack: 'quick',
      expl: 'krank = ill, gesund = healthy.'
    },
    // --- Strong ---
    {
      type: 'translation',
      prompt_de: 'head',
      prompt_en: 'Type in German with article',
      correct: 'der Kopf',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'translation',
      prompt_de: 'pill',
      prompt_en: 'Type in German with article',
      correct: 'die Tablette',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'fill_blank',
      prompt_de: '___ Sie sich bitte aus!',
      prompt_en: 'Please rest! (formal)',
      correct: 'Ruhen',
      wrong: [],
      attack: 'strong',
      expl: 'Imperativ Sie: infinitive + Sie.'
    },
    {
      type: 'translation',
      prompt_de: 'hospital',
      prompt_en: 'Type in German with article',
      correct: 'das Krankenhaus',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'translation',
      prompt_de: 'pain',
      prompt_en: 'Type in German with article',
      correct: 'der Schmerz',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'fill_blank',
      prompt_de: '___ eine Tablette!',
      prompt_en: 'Take a pill! (du)',
      correct: 'Nimm',
      wrong: [],
      attack: 'strong',
      expl: 'Imperativ du of nehmen: Nimm! (e→i).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Du ___ heute nicht arbeiten.',
      prompt_en: 'You are not allowed to work today.',
      correct: 'darfst',
      wrong: [],
      attack: 'strong',
      expl: 'dürfen: du darfst nicht (prohibition).'
    },
    {
      type: 'conjugation',
      prompt_de: 'sollen (ihr)',
      prompt_en: 'Conjugate: you all should',
      correct: 'sollt',
      wrong: [],
      attack: 'strong',
      expl: 'sollen: ihr sollt.'
    },
    {
      type: 'error_fix',
      prompt_de: 'Trinkst bitte viel Wasser!',
      prompt_en: 'Find and fix the mistake',
      correct: 'Trink bitte viel Wasser!',
      wrong: [],
      attack: 'strong',
      expl: 'Imperativ du: drop -st and du → Trink!'
    },
    {
      type: 'error_fix',
      prompt_de: 'Du darfst hier nicht rauchen.',
      prompt_en: 'Is this correct? Type the sentence.',
      correct: 'Du darfst hier nicht rauchen.',
      wrong: [],
      attack: 'strong',
      expl: 'Correct! dürfen: du darfst nicht (prohibition).'
    },
    {
      type: 'fill_blank',
      prompt_de: '___ bitte leise!',
      prompt_en: 'Be quiet, please! (ihr)',
      correct: 'Seid',
      wrong: ['Sei', 'Sind'],
      attack: 'quick',
      expl: 'Imperativ ihr of sein: Seid!'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Man ___ hier nicht essen.',
      prompt_en: 'One is not allowed to eat here.',
      correct: 'darf',
      wrong: ['soll', 'muss'],
      attack: 'quick',
      expl: 'dürfen + nicht = not allowed: man darf nicht.'
    },
    {
      type: 'article',
      prompt_de: '___ Fieber',
      prompt_en: 'Choose the article',
      correct: 'das',
      wrong: ['der', 'die'],
      attack: 'quick'
    },
    {
      type: 'plural',
      prompt_de: 'die Hand (Plural)',
      prompt_en: 'Type the plural',
      correct: 'Hände',
      wrong: [],
      attack: 'strong',
      expl: 'die Hand, die Hände (umlaut + -e).'
    },
    {
      type: 'translation',
      prompt_de: 'pharmacy',
      prompt_en: 'Type in German with article',
      correct: 'die Apotheke',
      wrong: [],
      attack: 'strong'
    }
  ],
  K9: [
    // --- Quick ---
    {
      type: 'fill_blank',
      prompt_de: 'Die Lampe steht ___ dem Tisch.',
      prompt_en: 'The lamp is on the table.',
      correct: 'auf',
      wrong: ['an', 'in'],
      attack: 'quick',
      expl: 'Wo? auf + Dativ: auf dem Tisch.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich stelle die Lampe ___ den Tisch.',
      prompt_en: 'I put the lamp on the table.',
      correct: 'auf',
      wrong: ['an', 'in'],
      attack: 'quick',
      expl: 'Wohin? auf + Akkusativ: auf den Tisch.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Die Wohnung ___ sehr gemütlich.',
      prompt_en: 'The flat is very cosy.',
      correct: 'ist',
      wrong: ['hat', 'wird'],
      attack: 'quick',
      expl: 'sein + Adjektiv: Die Wohnung ist gemütlich.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich hänge das Bild ___ die Wand.',
      prompt_en: 'I hang the picture on the wall.',
      correct: 'an',
      wrong: ['auf', 'in'],
      attack: 'quick',
      expl: 'Wohin? an + Akkusativ: an die Wand (vertical surface).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Das Bild hängt ___ der Wand.',
      prompt_en: 'The picture hangs on the wall.',
      correct: 'an',
      wrong: ['auf', 'in'],
      attack: 'quick',
      expl: 'Wo? an + Dativ: an der Wand.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Die Bücher ___ im Regal.',
      prompt_en: 'The books are on the shelf.',
      correct: 'stehen',
      wrong: ['stellen', 'legen'],
      attack: 'quick',
      expl: 'stehen = position (they are there). stellen = action (you put them there).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich ___ die Bücher ins Regal.',
      prompt_en: 'I put the books on the shelf.',
      correct: 'stelle',
      wrong: ['stehe', 'lege'],
      attack: 'quick',
      expl: 'stellen = put upright (action + Akkusativ).'
    },
    {
      type: 'meaning',
      prompt_de: 'der Balkon',
      prompt_en: 'What does this mean?',
      correct: 'balcony',
      wrong: ['bedroom', 'bathroom'],
      attack: 'quick'
    },
    {
      type: 'meaning',
      prompt_de: 'gemütlich',
      prompt_en: 'What does this mean?',
      correct: 'cosy',
      wrong: ['cheap', 'dark'],
      attack: 'quick'
    },
    {
      type: 'opposite',
      prompt_de: 'What is the opposite of "hell"?',
      prompt_en: 'Choose the opposite',
      correct: 'dunkel',
      wrong: ['billig', 'teuer'],
      attack: 'quick',
      expl: 'hell = light/bright, dunkel = dark.'
    },
    {
      type: 'opposite',
      prompt_de: 'What is the opposite of "billig"?',
      prompt_en: 'Choose the opposite',
      correct: 'teuer',
      wrong: ['hell', 'gemütlich'],
      attack: 'quick',
      expl: 'billig = cheap, teuer = expensive.'
    },
    // --- Strong ---
    {
      type: 'translation',
      prompt_de: 'kitchen',
      prompt_en: 'Type in German with article',
      correct: 'die Küche',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'translation',
      prompt_de: 'cupboard',
      prompt_en: 'Type in German with article',
      correct: 'der Schrank',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Das Sofa steht ___ Wohnzimmer.',
      prompt_en: 'The sofa is in the living room.',
      correct: 'im',
      wrong: [],
      attack: 'strong',
      expl: 'Wo? in + dem = im (location, no movement).'
    },
    {
      type: 'translation',
      prompt_de: 'shelf',
      prompt_en: 'Type in German with article',
      correct: 'das Regal',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'translation',
      prompt_de: 'living room',
      prompt_en: 'Type in German with article',
      correct: 'das Wohnzimmer',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'translation',
      prompt_de: 'bedroom',
      prompt_en: 'Type in German with article',
      correct: 'das Schlafzimmer',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich lege den Teppich ___ den Boden.',
      prompt_en: 'I put the rug on the floor.',
      correct: 'auf',
      wrong: [],
      attack: 'strong',
      expl: 'Wohin? auf + Akkusativ: auf den Boden.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Er stellt den Schrank ___ Schlafzimmer.',
      prompt_en: 'He puts the cupboard in the bedroom.',
      correct: 'ins',
      wrong: [],
      attack: 'strong',
      expl: 'Wohin? in + das = ins Schlafzimmer.'
    },
    {
      type: 'opposite',
      prompt_de: 'teuer',
      prompt_en: 'Type the opposite',
      correct: 'billig',
      wrong: [],
      attack: 'strong',
      expl: 'teuer = expensive, billig = cheap.'
    },
    {
      type: 'error_fix',
      prompt_de: 'Die Lampe steht auf den Tisch.',
      prompt_en: 'Find and fix the mistake',
      correct: 'Die Lampe steht auf dem Tisch.',
      wrong: [],
      attack: 'strong',
      expl: 'Wo? (location) → Dativ: auf dem Tisch, not den.'
    },
    {
      type: 'error_fix',
      prompt_de: 'Ich hänge das Bild auf die Wand.',
      prompt_en: 'Find and fix the mistake',
      correct: 'Ich hänge das Bild an die Wand.',
      wrong: [],
      attack: 'strong',
      expl: 'Vertical surfaces use an, not auf: an die Wand.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Der Teppich ___ auf dem Boden.',
      prompt_en: 'The rug is on the floor.',
      correct: 'liegt',
      wrong: ['legt', 'steht'],
      attack: 'quick',
      expl: 'Flat things liegen (position). legen = action.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich ___ das Buch auf den Tisch.',
      prompt_en: 'I put the book on the table.',
      correct: 'lege',
      wrong: ['liege', 'stelle'],
      attack: 'quick',
      expl: 'legen = put flat (action + Akkusativ). Books lie flat.'
    },
    {
      type: 'article',
      prompt_de: '___ Regal',
      prompt_en: 'Choose the article',
      correct: 'das',
      wrong: ['der', 'die'],
      attack: 'quick'
    },
    {
      type: 'article',
      prompt_de: '___ Schrank',
      prompt_en: 'Choose the article',
      correct: 'der',
      wrong: ['die', 'das'],
      attack: 'quick'
    },
    {
      type: 'plural',
      prompt_de: 'das Zimmer (Plural)',
      prompt_en: 'Type the plural',
      correct: 'Zimmer',
      wrong: [],
      attack: 'strong',
      expl: 'das Zimmer, die Zimmer (no change).'
    }
  ],
  K10: [
    // --- Quick ---
    {
      type: 'fill_blank',
      prompt_de: 'Ich ___ Deutsch gelernt.',
      prompt_en: 'I have learned German.',
      correct: 'habe',
      wrong: ['bin', 'hat'],
      attack: 'quick',
      expl: 'lernen uses haben: ich habe gelernt.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Er ___ nach Berlin gefahren.',
      prompt_en: 'He went to Berlin.',
      correct: 'ist',
      wrong: ['hat', 'bin'],
      attack: 'quick',
      expl: 'fahren = movement → sein: er ist gefahren.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Sie hat den Brief ___.',
      prompt_en: 'She has written the letter.',
      correct: 'geschrieben',
      wrong: ['schreiben', 'geschreibt'],
      attack: 'quick',
      expl: 'schreiben → geschrieben (irregular Partizip II).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Wir sind um 8 Uhr ___.',
      prompt_en: "We arrived at 8 o'clock.",
      correct: 'angekommen',
      wrong: ['ankommen', 'angekommt'],
      attack: 'quick',
      expl: 'ankommen → angekommen (trennbar: an-ge-kommen).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Sie ___ drei Jahre in Wien studiert.',
      prompt_en: 'She studied in Vienna for three years.',
      correct: 'hat',
      wrong: ['ist', 'bin'],
      attack: 'quick',
      expl: 'studieren uses haben: hat studiert.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Wir ___ gestern spät eingeschlafen.',
      prompt_en: 'We fell asleep late yesterday.',
      correct: 'sind',
      wrong: ['haben', 'hat'],
      attack: 'quick',
      expl: 'einschlafen = change of state → sein: sind eingeschlafen.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Er hat die Bewerbung ___.',
      prompt_en: 'He has sent the application.',
      correct: 'geschickt',
      wrong: ['schicken', 'geschicken'],
      attack: 'quick',
      expl: 'schicken → geschickt (regular: ge- + schick + -t).'
    },
    {
      type: 'meaning',
      prompt_de: 'die Bewerbung',
      prompt_en: 'What does this mean?',
      correct: 'application',
      wrong: ['CV', 'company'],
      attack: 'quick'
    },
    {
      type: 'meaning',
      prompt_de: 'verdienen',
      prompt_en: 'What does this mean?',
      correct: 'to earn',
      wrong: ['to learn', 'to search'],
      attack: 'quick'
    },
    {
      type: 'meaning',
      prompt_de: 'der Lebenslauf',
      prompt_en: 'What does this mean?',
      correct: 'CV',
      wrong: ['career', 'application'],
      attack: 'quick'
    },
    {
      type: 'opposite',
      prompt_de: 'What is the opposite of "anfangen"?',
      prompt_en: 'Choose the opposite',
      correct: 'aufhören',
      wrong: ['ankommen', 'beginnen'],
      attack: 'quick',
      expl: 'anfangen = to start, aufhören = to stop.'
    },
    // --- Strong ---
    {
      type: 'conjugation',
      prompt_de: 'machen (Partizip II)',
      prompt_en: 'Past participle of: to do/make',
      correct: 'gemacht',
      wrong: [],
      attack: 'strong',
      expl: 'Regular: ge- + mach + -t.'
    },
    {
      type: 'conjugation',
      prompt_de: 'gehen (Partizip II)',
      prompt_en: 'Past participle of: to go',
      correct: 'gegangen',
      wrong: [],
      attack: 'strong',
      expl: 'Irregular: ge- + gang + -en.'
    },
    {
      type: 'conjugation',
      prompt_de: 'aufstehen (Partizip II)',
      prompt_en: 'Past participle of: to get up',
      correct: 'aufgestanden',
      wrong: [],
      attack: 'strong',
      expl: 'Trennbar: auf-ge-standen.'
    },
    {
      type: 'conjugation',
      prompt_de: 'schreiben (Partizip II)',
      prompt_en: 'Past participle of: to write',
      correct: 'geschrieben',
      wrong: [],
      attack: 'strong',
      expl: 'Irregular: ge- + schrieb + -en.'
    },
    {
      type: 'conjugation',
      prompt_de: 'lernen (Partizip II)',
      prompt_en: 'Past participle of: to learn',
      correct: 'gelernt',
      wrong: [],
      attack: 'strong',
      expl: 'Regular: ge- + lern + -t.'
    },
    {
      type: 'conjugation',
      prompt_de: 'kommen (Partizip II)',
      prompt_en: 'Past participle of: to come',
      correct: 'gekommen',
      wrong: [],
      attack: 'strong',
      expl: 'Irregular: ge- + komm + -en.'
    },
    {
      type: 'conjugation',
      prompt_de: 'studieren (Partizip II)',
      prompt_en: 'Past participle of: to study',
      correct: 'studiert',
      wrong: [],
      attack: 'strong',
      expl: 'Verbs in -ieren have no ge-: studiert.'
    },
    {
      type: 'translation',
      prompt_de: 'university',
      prompt_en: 'Type in German with article',
      correct: 'die Universität',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'translation',
      prompt_de: 'company',
      prompt_en: 'Type in German with article',
      correct: 'die Firma',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'error_fix',
      prompt_de: 'Ich bin gestern Tennis gespielt.',
      prompt_en: 'Find and fix the mistake',
      correct: 'Ich habe gestern Tennis gespielt.',
      wrong: [],
      attack: 'strong',
      expl: 'spielen uses haben, not sein: habe gespielt.'
    },
    {
      type: 'error_fix',
      prompt_de: 'Sie hat nach Berlin gefahren.',
      prompt_en: 'Find and fix the mistake',
      correct: 'Sie ist nach Berlin gefahren.',
      wrong: [],
      attack: 'strong',
      expl: 'fahren = movement → sein: ist gefahren.'
    },
    {
      type: 'conjugation',
      prompt_de: 'fahren (Partizip II)',
      prompt_en: 'Past participle of: to drive',
      correct: 'gefahren',
      wrong: [],
      attack: 'strong',
      expl: 'Irregular: ge- + fahr + -en.'
    },
    {
      type: 'conjugation',
      prompt_de: 'arbeiten (Partizip II)',
      prompt_en: 'Past participle of: to work',
      correct: 'gearbeitet',
      wrong: [],
      attack: 'strong',
      expl: 'Stem ends in -t: ge- + arbeit + -et.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Hast du schon ___?',
      prompt_en: 'Have you already eaten?',
      correct: 'gegessen',
      wrong: ['geessen', 'gegesst'],
      attack: 'quick',
      expl: 'essen → gegessen (irregular).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Sie ___ letztes Jahr viel gereist.',
      prompt_en: 'She travelled a lot last year.',
      correct: 'ist',
      wrong: ['hat', 'bin'],
      attack: 'quick',
      expl: 'reisen = movement → sein: ist gereist.'
    },
    {
      type: 'article',
      prompt_de: '___ Ausbildung',
      prompt_en: 'Choose the article',
      correct: 'die',
      wrong: ['der', 'das'],
      attack: 'quick'
    }
  ],
  K11: [
    // --- Quick ---
    {
      type: 'fill_blank',
      prompt_de: 'Die Jacke gefällt ___.',
      prompt_en: 'I like the jacket.',
      correct: 'mir',
      wrong: ['mich', 'ich'],
      attack: 'quick',
      expl: 'gefallen + Dativ: mir, not mich.'
    },
    {
      type: 'fill_blank',
      prompt_de: '___ Mantel möchten Sie?',
      prompt_en: 'Which coat would you like?',
      correct: 'Welchen',
      wrong: ['Welcher', 'Welches'],
      attack: 'quick',
      expl: 'der Mantel → Akkusativ maskulin: Welchen.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich nehme ___ Kleid.',
      prompt_en: 'I take this dress.',
      correct: 'dieses',
      wrong: ['dieser', 'diese'],
      attack: 'quick',
      expl: 'das Kleid → Akkusativ neutrum: dieses.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Die Schuhe passen ___ gut.',
      prompt_en: 'The shoes fit him well.',
      correct: 'ihm',
      wrong: ['ihn', 'er'],
      attack: 'quick',
      expl: 'passen + Dativ: ihm.'
    },
    {
      type: 'fill_blank',
      prompt_de: '___ Bluse gefällt dir?',
      prompt_en: 'Which blouse do you like?',
      correct: 'Welche',
      wrong: ['Welcher', 'Welches'],
      attack: 'quick',
      expl: 'die Bluse → Nominativ feminin: Welche.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich nehme ___ Schuhe.',
      prompt_en: 'I take these shoes.',
      correct: 'diese',
      wrong: ['dieser', 'diesen'],
      attack: 'quick',
      expl: 'Plural Akkusativ: diese Schuhe.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Das Hemd steht ___ sehr gut.',
      prompt_en: 'The shirt suits her very well.',
      correct: 'ihr',
      wrong: ['sie', 'ihre'],
      attack: 'quick',
      expl: 'stehen (to suit) + Dativ: ihr.'
    },
    {
      type: 'pronoun',
      prompt_de: 'Ich helfe ___. (du)',
      prompt_en: 'I help you. Choose the pronoun.',
      correct: 'dir',
      wrong: ['dich', 'du'],
      attack: 'quick',
      expl: 'helfen + Dativ: du → dir.'
    },
    {
      type: 'meaning',
      prompt_de: 'anprobieren',
      prompt_en: 'What does this mean?',
      correct: 'to try on',
      wrong: ['to buy', 'to wear'],
      attack: 'quick'
    },
    {
      type: 'meaning',
      prompt_de: 'die Größe',
      prompt_en: 'What does this mean?',
      correct: 'size',
      wrong: ['colour', 'price'],
      attack: 'quick'
    },
    {
      type: 'opposite',
      prompt_de: 'What is the opposite of "kurz"?',
      prompt_en: 'Choose the opposite',
      correct: 'lang',
      wrong: ['eng', 'weit'],
      attack: 'quick',
      expl: 'kurz = short, lang = long.'
    },
    {
      type: 'opposite',
      prompt_de: 'What is the opposite of "eng"?',
      prompt_en: 'Choose the opposite',
      correct: 'weit',
      wrong: ['kurz', 'modern'],
      attack: 'quick',
      expl: 'eng = tight, weit = wide/loose.'
    },
    // --- Strong ---
    {
      type: 'translation',
      prompt_de: 'dress',
      prompt_en: 'Type in German with article',
      correct: 'das Kleid',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'translation',
      prompt_de: 'shoe',
      prompt_en: 'Type in German with article',
      correct: 'der Schuh',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Kann ich die Hose ___?',
      prompt_en: 'Can I try on the trousers?',
      correct: 'anprobieren',
      wrong: [],
      attack: 'strong',
      expl: 'After kann, the infinitive goes to the end: anprobieren.'
    },
    {
      type: 'translation',
      prompt_de: 'coat',
      prompt_en: 'Type in German with article',
      correct: 'der Mantel',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'translation',
      prompt_de: 'blouse',
      prompt_en: 'Type in German with article',
      correct: 'die Bluse',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'translation',
      prompt_de: 'hat',
      prompt_en: 'Type in German with article',
      correct: 'der Hut',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'translation',
      prompt_de: 'department store',
      prompt_en: 'Type in German with article',
      correct: 'das Kaufhaus',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'fill_blank',
      prompt_de: '___ Hemd passt Ihnen besser?',
      prompt_en: 'Which shirt fits you better?',
      correct: 'Welches',
      wrong: [],
      attack: 'strong',
      expl: 'das Hemd → Nominativ neutrum: Welches.'
    },
    {
      type: 'opposite',
      prompt_de: 'kurz',
      prompt_en: 'Type the opposite',
      correct: 'lang',
      wrong: [],
      attack: 'strong',
      expl: 'kurz = short, lang = long.'
    },
    {
      type: 'error_fix',
      prompt_de: 'Die Jacke gefällt mich.',
      prompt_en: 'Find and fix the mistake',
      correct: 'Die Jacke gefällt mir.',
      wrong: [],
      attack: 'strong',
      expl: 'gefallen + Dativ: mir, not mich.'
    },
    {
      type: 'error_fix',
      prompt_de: 'Welcher Kleid möchten Sie?',
      prompt_en: 'Find and fix the mistake',
      correct: 'Welches Kleid möchten Sie?',
      wrong: [],
      attack: 'strong',
      expl: 'das Kleid → Akkusativ neutrum: Welches, not Welcher.'
    },
    {
      type: 'fill_blank',
      prompt_de: '___ Hose nehmen Sie?',
      prompt_en: 'Which trousers do you take?',
      correct: 'Welche',
      wrong: ['Welcher', 'Welchen'],
      attack: 'quick',
      expl: 'die Hose → Akkusativ feminin: Welche.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Die Farbe gefällt ___ nicht.',
      prompt_en: 'She does not like the colour.',
      correct: 'ihr',
      wrong: ['sie', 'ihre'],
      attack: 'quick',
      expl: 'gefallen + Dativ: sie → ihr.'
    },
    {
      type: 'pronoun',
      prompt_de: 'Die Jacke steht ___. (ich)',
      prompt_en: 'The jacket suits me. Choose the pronoun.',
      correct: 'mir',
      wrong: ['mich', 'ich'],
      attack: 'quick',
      expl: 'stehen (to suit) + Dativ: mir.'
    },
    {
      type: 'plural',
      prompt_de: 'der Schuh (Plural)',
      prompt_en: 'Type the plural',
      correct: 'Schuhe',
      wrong: [],
      attack: 'strong',
      expl: 'der Schuh, die Schuhe.'
    },
    {
      type: 'translation',
      prompt_de: 'checkout',
      prompt_en: 'Type in German with article',
      correct: 'die Kasse',
      wrong: [],
      attack: 'strong'
    }
  ],
  K12: [
    // --- Quick ---
    {
      type: 'fill_blank',
      prompt_de: 'Wir fahren ___ Spanien.',
      prompt_en: 'We are going to Spain.',
      correct: 'nach',
      wrong: ['in', 'zu'],
      attack: 'quick',
      expl: 'nach + country without article: nach Spanien.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Im Sommer fahren wir ___ Meer.',
      prompt_en: 'In summer we go to the sea.',
      correct: 'ans',
      wrong: ['am', 'ins'],
      attack: 'quick',
      expl: 'Wohin? an + das = ans Meer.'
    },
    {
      type: 'fill_blank',
      prompt_de: '___ kann hier gut schwimmen.',
      prompt_en: 'One can swim well here.',
      correct: 'Man',
      wrong: ['Er', 'Wir'],
      attack: 'quick',
      expl: 'man = one/people, with er/sie form: man kann.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich fahre gern ans Meer, ___ ich mag die Sonne.',
      prompt_en: 'I like going to the sea because I like the sun.',
      correct: 'denn',
      wrong: ['aber', 'oder'],
      attack: 'quick',
      expl: 'denn = because (main clause word order, verb position 2).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Wir fahren ___ die Türkei.',
      prompt_en: 'We are going to Turkey.',
      correct: 'in',
      wrong: ['nach', 'an'],
      attack: 'quick',
      expl: 'Countries with article use in: in die Türkei.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Im Winter fahren wir ___ die Berge.',
      prompt_en: 'In winter we go to the mountains.',
      correct: 'in',
      wrong: ['an', 'nach'],
      attack: 'quick',
      expl: 'Wohin? in + Akkusativ: in die Berge.'
    },
    {
      type: 'fill_blank',
      prompt_de: '___ fährt am liebsten mit dem Zug.',
      prompt_en: 'One prefers to go by train.',
      correct: 'Man',
      wrong: ['Er', 'Sie'],
      attack: 'quick',
      expl: 'man = one/people in general.'
    },
    {
      type: 'question_word',
      prompt_de: '___ fährt ihr in den Urlaub?',
      prompt_en: 'Choose: Where / Who / When',
      correct: 'Wohin',
      wrong: ['Wer', 'Wann'],
      attack: 'quick',
      expl: 'Wohin = where to (with movement).'
    },
    {
      type: 'question_word',
      prompt_de: '___ kommt mit ans Meer?',
      prompt_en: 'Choose: Who / Where / What',
      correct: 'Wer',
      wrong: ['Wo', 'Was'],
      attack: 'quick',
      expl: 'Wer = who (Nominativ).'
    },
    {
      type: 'meaning',
      prompt_de: 'die Fahrkarte',
      prompt_en: 'What does this mean?',
      correct: 'ticket',
      wrong: ['suitcase', 'journey'],
      attack: 'quick'
    },
    {
      type: 'meaning',
      prompt_de: 'übernachten',
      prompt_en: 'What does this mean?',
      correct: 'to stay overnight',
      wrong: ['to pack', 'to fly'],
      attack: 'quick'
    },
    {
      type: 'opposite',
      prompt_de: 'What is the opposite of "warm"?',
      prompt_en: 'Choose the opposite',
      correct: 'kalt',
      wrong: ['sonnig', 'windig'],
      attack: 'quick',
      expl: 'warm = warm, kalt = cold.'
    },
    // --- Strong ---
    {
      type: 'translation',
      prompt_de: 'holiday',
      prompt_en: 'Type in German with article',
      correct: 'der Urlaub',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'translation',
      prompt_de: 'suitcase',
      prompt_en: 'Type in German with article',
      correct: 'der Koffer',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'translation',
      prompt_de: 'ticket',
      prompt_en: 'Type in German with article',
      correct: 'die Fahrkarte',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'translation',
      prompt_de: 'beach',
      prompt_en: 'Type in German with article',
      correct: 'der Strand',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'translation',
      prompt_de: 'island',
      prompt_en: 'Type in German with article',
      correct: 'die Insel',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'translation',
      prompt_de: 'aeroplane',
      prompt_en: 'Type in German with article',
      correct: 'das Flugzeug',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'preposition',
      prompt_de: 'Wir fahren ___ Italien.',
      prompt_en: 'Type the preposition: We go to Italy.',
      correct: 'nach',
      wrong: [],
      attack: 'strong',
      expl: 'nach + country without article: nach Italien.'
    },
    {
      type: 'preposition',
      prompt_de: 'Im Urlaub gehen wir ___ Strand.',
      prompt_en: 'Type: On holiday we go to the beach.',
      correct: 'an den',
      wrong: [],
      attack: 'strong',
      expl: 'Wohin? an + Akkusativ: an den Strand.'
    },
    {
      type: 'opposite',
      prompt_de: 'warm',
      prompt_en: 'Type the opposite',
      correct: 'kalt',
      wrong: [],
      attack: 'strong',
      expl: 'warm = warm, kalt = cold.'
    },
    {
      type: 'error_fix',
      prompt_de: 'Wir fahren nach die Türkei.',
      prompt_en: 'Find and fix the mistake',
      correct: 'Wir fahren in die Türkei.',
      wrong: [],
      attack: 'strong',
      expl: 'Countries with article use in, not nach: in die Türkei.'
    },
    {
      type: 'error_fix',
      prompt_de: 'Im Sommer fahren wir am Meer.',
      prompt_en: 'Find and fix the mistake',
      correct: 'Im Sommer fahren wir ans Meer.',
      wrong: [],
      attack: 'strong',
      expl: 'Wohin? (movement) → an + das = ans Meer, not am (= an dem, location).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Im Winter ist es ___ und es schneit.',
      prompt_en: 'In winter it is cold and it snows.',
      correct: 'kalt',
      wrong: ['warm', 'sonnig'],
      attack: 'quick',
      expl: 'kalt = cold. Winter weather vocabulary.'
    },
    {
      type: 'fill_blank',
      prompt_de: '___ trinkst du lieber, Tee oder Kaffee?',
      prompt_en: 'What do you prefer to drink?',
      correct: 'Was',
      wrong: ['Wer', 'Wo'],
      attack: 'quick',
      expl: 'Was = what. Was trinkst du?'
    },
    {
      type: 'fill_blank',
      prompt_de: '___ besuchst du im Urlaub?',
      prompt_en: 'Who are you visiting on holiday?',
      correct: 'Wen',
      wrong: ['Wer', 'Wem'],
      attack: 'quick',
      expl: 'Wen = whom (Akkusativ). besuchen + Akkusativ.'
    },
    {
      type: 'meaning',
      prompt_de: 'wandern',
      prompt_en: 'What does this mean?',
      correct: 'to hike',
      wrong: ['to swim', 'to fly'],
      attack: 'quick'
    },
    {
      type: 'meaning',
      prompt_de: 'der Koffer',
      prompt_en: 'What does this mean?',
      correct: 'suitcase',
      wrong: ['ticket', 'train'],
      attack: 'quick'
    },
    {
      type: 'plural',
      prompt_de: 'der Strand (Plural)',
      prompt_en: 'Type the plural',
      correct: 'Strände',
      wrong: [],
      attack: 'strong',
      expl: 'der Strand, die Strände (umlaut + -e).'
    },
    {
      type: 'translation',
      prompt_de: 'sea',
      prompt_en: 'Type in German with article',
      correct: 'das Meer',
      wrong: [],
      attack: 'strong'
    },
    {
      type: 'preposition',
      prompt_de: 'Wir fliegen ___ die Schweiz.',
      prompt_en: 'Type: We fly to Switzerland.',
      correct: 'in',
      wrong: [],
      attack: 'strong',
      expl: 'die Schweiz has an article: in die Schweiz (not nach).'
    }
  ]
};

/* ================================================================
   KAPITEL SENTENCES — for Special attack (word ordering)
   Each chapter has 7-8 sentences with varied grammar and vocabulary.
   ================================================================ */
const SENTENCES = {
  K1: [
    [
      'Ich heiße Anna und komme aus Deutschland.',
      'My name is Anna and I come from Germany.',
      'The verb stays in second position.'
    ],
    ['Wie heißen Sie?', 'What is your name?', 'W-Frage: question word first, verb second.'],
    [
      'Er wohnt in Berlin und spricht Deutsch.',
      'He lives in Berlin and speaks German.',
      'und connects two main clauses.'
    ],
    ['Woher kommen Sie?', 'Where are you from?', 'woher asks about origin.'],
    [
      'Mein Name ist Paul und ich komme aus Österreich.',
      'My name is Paul and I come from Austria.',
      'Two facts connected with und.'
    ],
    ['Sie spricht Deutsch und Englisch.', 'She speaks German and English.', 'sprechen: sie spricht (e→i).'],
    ['Wo wohnen Sie?', 'Where do you live?', 'Wo = where. Formal: Sie.'],
    ['Ich buchstabiere meinen Namen.', 'I spell my name.', 'Akkusativ: meinen Namen (maskulin).'],
    ['Was ist Ihre Telefonnummer?', 'What is your phone number?', 'Was = what. Formal: Ihre.'],
    [
      'Er kommt aus der Schweiz und spricht Französisch.',
      'He comes from Switzerland and speaks French.',
      'aus + Dativ: der Schweiz (die Schweiz has an article).'
    ],
    [
      'Wir wohnen in Hamburg und sprechen Deutsch.',
      'We live in Hamburg and speak German.',
      'sprechen: wir sprechen (regular for wir).'
    ],
    [
      'Ich komme aus Japan und lerne Deutsch.',
      'I come from Japan and I am learning German.',
      'Two verbs: komme and lerne, both -e for ich.'
    ],
    ['Wie ist Ihre E-Mail-Adresse?', 'What is your email address?', 'Wie = how/what. Formal: Ihre.'],
    [
      'Meine Telefonnummer ist null-drei-eins-fünf.',
      'My phone number is 0315.',
      'Numbers are spelled out in spoken German.'
    ],
    [
      'Sie heißt Maria und wohnt in Wien.',
      'Her name is Maria and she lives in Vienna.',
      'heißen: sie heißt. wohnen: sie wohnt.'
    ],
    [
      'Sprichst du auch Englisch?',
      'Do you also speak English?',
      'Ja/Nein-Frage: verb first. sprechen: du sprichst (e→i).'
    ],
    ['Nein, ich spreche kein Französisch.', 'No, I do not speak French.', 'kein + neuter: kein Französisch.'],
    ['Woher kommt Ihr Kollege?', 'Where does your colleague come from?', 'Formal: Ihr. kommen: er kommt.'],
    [
      'Ja, ich wohne auch in Berlin.',
      'Yes, I also live in Berlin.',
      'auch = also. Simple statement with ja.'
    ],
    [
      'Können Sie bitte Ihren Namen buchstabieren?',
      'Can you please spell your name?',
      'Formal: Ihren (Akk mask). buchstabieren at end.'
    ]
  ],
  K2: [
    [
      'Mein Freund spielt gern Fußball.',
      'My friend likes playing football.',
      'gern after the verb = likes to.'
    ],
    [
      'Am Samstag kochen wir zusammen.',
      'On Saturday we cook together.',
      'Time first, then verb in position 2.'
    ],
    ['Hast du am Montag Zeit?', 'Do you have time on Monday?', 'Ja/Nein-Frage: verb first.'],
    [
      'Sie ist Lehrerin und arbeitet an einer Schule.',
      'She is a teacher and works at a school.',
      'No article before Lehrerin after ist.'
    ],
    [
      'Am Sonntag liest er gern Bücher.',
      'On Sunday he likes reading books.',
      'lesen: er liest (e→ie). Time word first.'
    ],
    ['Ich tanze und schwimme gern.', 'I like dancing and swimming.', 'gern at the end covers both verbs.'],
    [
      'Meine Kollegin macht gern Sport.',
      'My colleague likes doing sport.',
      'machen: sie macht. gern = gladly.'
    ],
    ['Wir haben am Freitag keine Zeit.', 'We have no time on Friday.', 'keine + feminin: keine Zeit.'],
    [
      'Sein Beruf ist Lehrer.',
      'His profession is teacher.',
      'sein: Possessivartikel. No article before Lehrer after ist.'
    ],
    [
      'Schwimmst du gern oder spielst du lieber Tennis?',
      'Do you like swimming or do you prefer playing tennis?',
      'oder = or. lieber = rather/prefer.'
    ],
    [
      'Am Dienstag und Donnerstag spiele ich Fußball.',
      'On Tuesday and Thursday I play football.',
      'Time expressions with am + day.'
    ],
    [
      'Mein Hobby ist Kochen und ich koche jeden Tag.',
      'My hobby is cooking and I cook every day.',
      'jeden Tag = every day (Akkusativ time).'
    ],
    [
      'Liest du gern Bücher oder siehst du lieber Filme?',
      'Do you like reading books or do you prefer watching films?',
      'lesen: du liest (e→ie). oder = or.'
    ],
    [
      'Seine Kollegin tanzt am Wochenende gern.',
      'His colleague likes dancing at the weekend.',
      'sein: Possessivartikel. gern after the verb.'
    ],
    [
      'Haben Sie am Mittwoch einen Termin?',
      'Do you have an appointment on Wednesday?',
      'Formal Ja/Nein-Frage: verb first.'
    ],
    [
      'Ich bin Lehrer und arbeite an einer Schule.',
      'I am a teacher and work at a school.',
      'No article before Lehrer after bin.'
    ],
    ['Wir machen am Sonntag Sport im Park.', 'We do sport in the park on Sunday.', 'am + day, im + place.'],
    [
      'Er schwimmt gern und spielt auch gern Tennis.',
      'He likes swimming and also likes playing tennis.',
      'gern after each verb. auch = also.'
    ],
    [
      'Am Freitag haben wir keine Schule.',
      'On Friday we have no school.',
      'keine + feminin: keine Schule. Time word first.'
    ],
    [
      'Ich bin Arzt und arbeite am Wochenende nicht.',
      'I am a doctor and do not work on weekends.',
      'No article before Arzt after bin. nicht at end.'
    ]
  ],
  K3: [
    [
      'Gehen Sie geradeaus und dann links.',
      'Go straight ahead and then left.',
      'Imperativ with Sie: verb first.'
    ],
    [
      'Der Bahnhof ist neben dem Museum.',
      'The station is next to the museum.',
      'neben + Dativ for location.'
    ],
    ['Ich fahre mit dem Bus zur Arbeit.', 'I go to work by bus.', 'mit + Dativ: dem Bus.'],
    ['Hier gibt es kein Kino.', 'There is no cinema here.', 'kein + neuter: kein Kino.'],
    [
      'Es gibt eine Kirche und einen Markt.',
      'There is a church and a market.',
      'Akkusativ: eine (fem), einen (mask).'
    ],
    ['Nimm die U-Bahn zum Bahnhof.', 'Take the underground to the station.', 'Imperativ du of nehmen: Nimm!'],
    [
      'Die Brücke ist alt und sehr schön.',
      'The bridge is old and very beautiful.',
      'Adjectives after ist need no ending.'
    ],
    [
      'Fahr bitte nicht so schnell!',
      "Please don't drive so fast!",
      'Imperativ du of fahren: Fahr! (a, no umlaut).'
    ],
    [
      'Wo ist hier eine Apotheke?',
      'Where is a pharmacy around here?',
      'Wo = where. eine Apotheke (feminin).'
    ],
    [
      'Das Auto steht dort neben der Kirche.',
      'The car is there next to the church.',
      'Wo? neben + Dativ: der Kirche.'
    ],
    [
      'Gibt es hier einen Supermarkt?',
      'Is there a supermarket here?',
      'es gibt + Akkusativ: einen Supermarkt (maskulin).'
    ],
    ['Nehmen Sie den Bus zum Markt.', 'Take the bus to the market.', 'Imperativ Sie. zum = zu + dem.'],
    [
      'Das Museum ist alt, aber sehr schön.',
      'The museum is old but very beautiful.',
      'aber = but. Adjectives after ist.'
    ],
    [
      'Fahr geradeaus und dann rechts.',
      'Drive straight ahead and then right.',
      'Imperativ du of fahren: Fahr! (no umlaut).'
    ],
    [
      'Hier gibt es keine U-Bahn und keinen Bahnhof.',
      'There is no underground and no train station here.',
      'keine (fem) and keinen (mask Akk).'
    ],
    [
      'Er fährt jeden Tag mit dem Fahrrad zur Schule.',
      'He rides his bicycle to school every day.',
      'mit + Dativ: dem Fahrrad. zur = zu + der.'
    ],
    ['Wo ist die Straße zum Hafen?', 'Where is the street to the harbour?', 'zum = zu + dem (der Hafen).'],
    [
      'Geht bitte links und dann geradeaus.',
      'Please go left and then straight ahead.',
      'Imperativ ihr: Geht!'
    ],
    [
      'Das neue Museum liegt neben dem alten Bahnhof.',
      'The new museum is next to the old train station.',
      'neben + Dativ. Adjective endings before nouns.'
    ],
    [
      'Ich nehme das Fahrrad, denn der Bus kommt nicht.',
      'I take the bicycle because the bus is not coming.',
      'nehmen: ich nehme. denn = because.'
    ]
  ],
  K4: [
    ['Ich möchte bitte einen Kaffee.', 'I would like a coffee, please.', 'möchte + Akkusativ: einen Kaffee.'],
    [
      'Zum Frühstück esse ich Brot mit Käse.',
      'For breakfast I eat bread with cheese.',
      'Zum = zu + dem. Verb in position 2.'
    ],
    ['Er trinkt keinen Saft.', 'He does not drink juice.', 'kein + Akkusativ maskulin: keinen.'],
    [
      'Magst du scharfes Essen?',
      'Do you like spicy food?',
      'mögen: du magst. Adjective ending -es for neuter.'
    ],
    [
      'Wir bestellen eine Suppe und einen Salat.',
      'We order a soup and a salad.',
      'Akkusativ: eine (fem), einen (mask).'
    ],
    [
      'Zum Mittagessen gibt es Reis mit Gemüse.',
      'For lunch there is rice with vegetables.',
      'Zum = zu + dem. es gibt + Akkusativ.'
    ],
    ['Ich mag keinen Fisch.', 'I do not like fish.', 'kein + Akkusativ maskulin: keinen.'],
    ['Möchtest du Tee oder Kaffee?', 'Would you like tea or coffee?', 'möchten: du möchtest. oder = or.'],
    [
      'Das Essen ist lecker und nicht zu scharf.',
      'The food is delicious and not too spicy.',
      'nicht zu = not too. No adjective endings after ist.'
    ],
    [
      'Was möchten Sie zum Abendessen bestellen?',
      'What would you like to order for dinner?',
      'möchten: Sie möchten. zum = zu + dem.'
    ],
    [
      'Ich trinke morgens immer einen Kaffee.',
      'I always drink a coffee in the morning.',
      'morgens = in the mornings. Akkusativ: einen Kaffee.'
    ],
    [
      'Er isst keine Kartoffeln und keinen Reis.',
      'He does not eat potatoes or rice.',
      'keinen + maskulin Akk. keine + Plural.'
    ],
    [
      'Zum Frühstück möchte ich ein Ei und Butter.',
      'For breakfast I would like an egg and butter.',
      'Akkusativ: ein Ei (neuter, unchanged).'
    ],
    [
      'Sie bestellt eine Suppe und trinkt einen Saft.',
      'She orders a soup and drinks a juice.',
      'Akkusativ: eine (fem), einen (mask).'
    ],
    [
      'Wir bezahlen zusammen und gehen nach Hause.',
      'We pay together and go home.',
      'nach Hause = going home (direction).'
    ],
    [
      'Magst du süßen oder scharfen Kuchen?',
      'Do you like sweet or spicy cake?',
      'mögen: du magst. Adjective endings + Akkusativ.'
    ],
    [
      'Das Obst ist frisch und das Gemüse auch.',
      'The fruit is fresh and the vegetables too.',
      'auch = too/also. No endings after ist.'
    ],
    [
      'Sie möchte einen Tee ohne Zucker bestellen.',
      'She would like to order a tea without sugar.',
      'ohne + Akkusativ. möchte + infinitive at end.'
    ],
    [
      'Ich bin hungrig und möchte bitte die Speisekarte.',
      'I am hungry and would like the menu, please.',
      'hungrig = hungry. die Speisekarte = the menu.'
    ],
    [
      'Er isst zum Mittagessen einen Salat mit Brot.',
      'He eats a salad with bread for lunch.',
      'essen: er isst (e→i). zum = zu + dem.'
    ]
  ],
  K5: [
    [
      'Meine Schwester muss um sechs Uhr aufstehen.',
      'My sister has to get up at six.',
      'Satzklammer: muss ... aufstehen.'
    ],
    [
      'Sein Vater kann gut kochen.',
      'His father can cook well.',
      'Possessivartikel: sein (er). Modal: kann ... kochen.'
    ],
    [
      'Am Nachmittag will ich Deutsch lernen.',
      'In the afternoon I want to learn German.',
      'wollen: ich will. Main verb at the end.'
    ],
    ['Wann fängt der Kurs an?', 'When does the course start?', 'anfangen separates: fängt ... an.'],
    [
      'Unsere Großmutter kommt am Sonntag.',
      'Our grandmother comes on Sunday.',
      'Possessiv Plural: unsere. am + Tag.'
    ],
    [
      'Um halb acht frühstücke ich.',
      'At half past seven I have breakfast.',
      'Time word first, verb in position 2.'
    ],
    [
      'Ihr Sohn muss jeden Tag Hausaufgaben machen.',
      'Her son has to do homework every day.',
      'Satzklammer: muss ... machen. ihr = her.'
    ],
    [
      'Die Kinder können schon gut schwimmen.',
      'The children can already swim well.',
      'können: sie können. schon = already.'
    ],
    [
      'Dein Vater muss morgen früh aufstehen.',
      'Your father has to get up early tomorrow.',
      'dein: Possessivartikel (du). Satzklammer: muss ... aufstehen.'
    ],
    [
      'Wir wollen am Abend zusammen kochen.',
      'We want to cook together in the evening.',
      'wollen: wir wollen. am Abend = in the evening.'
    ],
    [
      'Mein Bruder kann schon um fünf Uhr aufstehen.',
      'My brother can already get up at five.',
      'können: er kann. schon = already. aufstehen at end.'
    ],
    [
      'Ihre Tochter muss jeden Tag Deutsch lernen.',
      'Her daughter has to learn German every day.',
      'müssen: sie muss. ihr = her (formal or 3rd person).'
    ],
    [
      'Um Viertel nach acht fängt die Schule an.',
      'At quarter past eight school starts.',
      'anfangen separates: fängt ... an. Time word first.'
    ],
    [
      'Am Morgen frühstücke ich mit meiner Familie.',
      'In the morning I have breakfast with my family.',
      'mit + Dativ: meiner Familie.'
    ],
    [
      'Sein Sohn will am Nachmittag Fußball spielen.',
      'His son wants to play football in the afternoon.',
      'wollen: er will. Satzklammer: will ... spielen.'
    ],
    [
      'Meine Mutter muss heute spät arbeiten.',
      'My mother has to work late today.',
      'müssen: sie muss. Satzklammer: muss ... arbeiten.'
    ],
    [
      'Wann können die Kinder nach Hause kommen?',
      'When can the children come home?',
      'können: sie können. nach Hause = home (direction).'
    ],
    [
      'Manchmal stehe ich am Wochenende spät auf.',
      'Sometimes I get up late at the weekend.',
      'aufstehen separates: stehe ... auf. manchmal = sometimes.'
    ],
    [
      'Unsere Großmutter will immer für uns kochen.',
      'Our grandmother always wants to cook for us.',
      'wollen: sie will. für + Akkusativ: uns.'
    ],
    [
      'Um wie viel Uhr muss dein Vater morgen aufstehen?',
      'What time does your father have to get up tomorrow?',
      'Um wie viel Uhr = at what time. Satzklammer: muss ... aufstehen.'
    ]
  ],
  K6: [
    [
      'Gestern war die Party sehr toll.',
      'Yesterday the party was very great.',
      'Präteritum: war. Time word first.'
    ],
    ['Ich lade dich zu meiner Party ein.', 'I invite you to my party.', 'einladen separates: lade ... ein.'],
    [
      'Am Wochenende haben wir zusammen ferngesehen.',
      'At the weekend we watched TV together.',
      'fernsehen → Perfekt: haben ... ferngesehen.'
    ],
    ['Er hat seine Freundin angerufen.', 'He called his girlfriend.', 'anrufen → angerufen.'],
    [
      'Das Konzert war leider langweilig.',
      'The concert was unfortunately boring.',
      'Präteritum: war. leider = unfortunately.'
    ],
    [
      'Ich bringe einen Kuchen zur Party mit.',
      'I bring a cake to the party.',
      'mitbringen separates: bringe ... mit.'
    ],
    [
      'Wir hatten gestern viel Spaß im Kino.',
      'We had a lot of fun at the cinema yesterday.',
      'Präteritum: hatten. im = in + dem.'
    ],
    [
      'Machst du das Fenster bitte auf?',
      'Can you open the window, please?',
      'aufmachen separates: machst ... auf.'
    ],
    [
      'Wir waren gestern allein zu Hause.',
      'We were alone at home yesterday.',
      'Präteritum: waren. zu Hause = at home.'
    ],
    [
      'Ich habe ihn zum Geburtstag eingeladen.',
      'I invited him for his birthday.',
      'einladen → eingeladen. ihn = Akkusativ.'
    ],
    [
      'Am Freitag kaufe ich Geschenke für die Party ein.',
      'On Friday I buy presents for the party.',
      'einkaufen separates: kaufe ... ein. für + Akkusativ.'
    ],
    [
      'Die Veranstaltung war interessant und lustig.',
      'The event was interesting and funny.',
      'Präteritum: war. Two adjectives after war.'
    ],
    [
      'Er hatte gestern Geburtstag und wir haben gefeiert.',
      'It was his birthday yesterday and we celebrated.',
      'Präteritum: hatte. Perfekt: haben gefeiert.'
    ],
    [
      'Wir sehen am Samstag zusammen fern.',
      'We watch TV together on Saturday.',
      'fernsehen separates: sehen ... fern.'
    ],
    [
      'Ich rufe dich heute Abend an.',
      'I will call you this evening.',
      'anrufen separates: rufe ... an. dich = Akkusativ.'
    ],
    [
      'Natürlich bringe ich etwas zur Party mit.',
      'Of course I bring something to the party.',
      'mitbringen separates: bringe ... mit.'
    ],
    [
      'Das Kino war leider geschlossen und wir waren allein.',
      'The cinema was unfortunately closed and we were alone.',
      'Präteritum: war/waren. leider = unfortunately.'
    ],
    [
      'Hast du die Einladung von Maria bekommen?',
      'Did you get the invitation from Maria?',
      'Perfekt: hast ... bekommen. von + Dativ.'
    ],
    [
      'Am Wochenende mache ich die Fenster auf.',
      'At the weekend I open the windows.',
      'aufmachen separates: mache ... auf.'
    ],
    [
      'Gestern Abend haben wir zusammen gekocht und ferngesehen.',
      'Yesterday evening we cooked together and watched TV.',
      'Two Perfekt: haben gekocht, haben ferngesehen.'
    ]
  ],
  K7: [
    ['Ich arbeite bei einer Firma in Berlin.', 'I work at a company in Berlin.', 'bei + Dativ: einer Firma.'],
    ['Morgens fahre ich mit dem Bus.', 'In the mornings I go by bus.', 'mit + Dativ: dem Bus.'],
    [
      'Zuerst lese ich die E-Mails und dann telefoniere ich.',
      'First I read the emails and then I make calls.',
      'zuerst ... dann = first ... then.'
    ],
    [
      'Mein Chef ist nett, aber er arbeitet zu viel.',
      'My boss is nice, but he works too much.',
      'aber = but (contrast).'
    ],
    [
      'Ich schicke der Kollegin einen Brief.',
      'I send the colleague a letter.',
      'schicken + Dativ (person) + Akk (thing).'
    ],
    [
      'Am Nachmittag habe ich einen Termin.',
      'In the afternoon I have an appointment.',
      'Akkusativ: einen Termin (maskulin).'
    ],
    [
      'Er druckt die Zeitung und liest sie.',
      'He prints the newspaper and reads it.',
      'und connects. sie = it (die Zeitung).'
    ],
    [
      'Das Internet ist heute sehr langsam.',
      'The internet is very slow today.',
      'heute can stand between subject and adjective.'
    ],
    [
      'Danach gehe ich zum Supermarkt und kaufe ein.',
      'After that I go to the supermarket and go shopping.',
      'danach = after that. einkaufen separates.'
    ],
    [
      'Ich schicke dem Chef den Brief per Post.',
      'I send the boss the letter by post.',
      'schicken + Dativ (person) + Akk (thing).'
    ],
    [
      'Sie arbeitet bei einer Bank und verdient gut.',
      'She works at a bank and earns well.',
      'bei + Dativ: einer Bank. und connects.'
    ],
    [
      'Zuerst drucke ich den Brief und dann schicke ich ihn.',
      'First I print the letter and then I send it.',
      'zuerst ... dann. ihn = Akkusativ (der Brief).'
    ],
    [
      'Mein Handy ist langsam, aber mein Computer ist schnell.',
      'My phone is slow but my computer is fast.',
      'aber = but (contrast between two clauses).'
    ],
    [
      'Er liest die Zeitung und trinkt einen Kaffee.',
      'He reads the newspaper and drinks a coffee.',
      'lesen: er liest. und connects two actions.'
    ],
    [
      'Ich überweise das Geld von meinem Konto.',
      'I transfer the money from my account.',
      'von + Dativ: meinem Konto.'
    ],
    [
      'Am Montag habe ich eine Besprechung mit dem Chef.',
      'On Monday I have a meeting with the boss.',
      'mit + Dativ: dem Chef.'
    ],
    [
      'Danach gehe ich zur Post und schicke den Brief.',
      'After that I go to the post office and send the letter.',
      'zur = zu + der (die Post). danach = after that.'
    ],
    [
      'Das Internet ist wichtig für die Arbeit.',
      'The internet is important for work.',
      'für + Akkusativ: die Arbeit.'
    ],
    [
      'Sie telefoniert mit der Kollegin und schreibt eine E-Mail.',
      'She calls her colleague and writes an email.',
      'mit + Dativ: der Kollegin.'
    ],
    [
      'Er arbeitet zuerst am Computer und druckt danach den Brief.',
      'He works at the computer first and then prints the letter.',
      'zuerst ... danach = first ... after that.'
    ]
  ],
  K8: [
    [
      'Mein Bauch tut weh und ich habe Fieber.',
      'My belly hurts and I have a fever.',
      'wehtun: tut weh. und connects.'
    ],
    ['Du sollst viel Tee trinken.', 'You should drink a lot of tea.', 'sollen: du sollst (advice).'],
    [
      'Nehmen Sie dreimal täglich eine Tablette.',
      'Take one pill three times a day.',
      'Imperativ with Sie. Akkusativ: eine Tablette.'
    ],
    ['Hier darf man nicht rauchen.', 'You may not smoke here.', 'dürfen: man darf nicht (prohibition).'],
    ['Geh zum Arzt und ruh dich aus.', 'Go to the doctor and rest.', 'Imperativ du: Geh! ruh ... aus!'],
    [
      'Mein Rücken tut weh und mein Kopf auch.',
      'My back hurts and my head too.',
      'wehtun: tut weh. auch = too.'
    ],
    [
      'Ihr müsst regelmäßig Sport machen.',
      'You all must do sport regularly.',
      'müssen: ihr müsst. Satzklammer.'
    ],
    [
      'Trink genug Wasser und schlaf gut!',
      'Drink enough water and sleep well!',
      'Imperativ du: Trink! Schlaf! (no -st).'
    ],
    [
      'Ich habe Kopfschmerzen und mein Rücken tut weh.',
      'I have a headache and my back hurts.',
      'Kopfschmerzen: body part + Schmerzen.'
    ],
    [
      'Gehen Sie in die Apotheke und kaufen Sie Tabletten.',
      'Go to the pharmacy and buy pills.',
      'Imperativ Sie: two commands with und.'
    ],
    [
      'Mein Arm tut weh und ich kann nicht schreiben.',
      'My arm hurts and I cannot write.',
      'wehtun: tut weh. nicht + infinitive at end.'
    ],
    [
      'Du darfst heute keinen Sport machen.',
      'You are not allowed to do sport today.',
      'dürfen: du darfst. keinen Sport (mask Akk).'
    ],
    [
      'Seid bitte leise und ruht euch aus!',
      'Please be quiet and rest!',
      'Imperativ ihr: Seid! ruht ... aus!'
    ],
    [
      'Meine Augen tun weh und ich brauche eine Brille.',
      'My eyes hurt and I need glasses.',
      'wehtun Plural: tun weh.'
    ],
    [
      'Er soll weniger Zucker essen und mehr Wasser trinken.',
      'He should eat less sugar and drink more water.',
      'sollen: er soll. weniger/mehr = less/more.'
    ],
    [
      'Ich bin krank und muss zum Arzt gehen.',
      'I am sick and have to go to the doctor.',
      'müssen: ich muss. zum = zu + dem.'
    ],
    [
      'Machen Sie regelmäßig Sport und essen Sie gesund!',
      'Exercise regularly and eat healthily!',
      'Imperativ Sie: two commands.'
    ],
    [
      'Nimm bitte eine Tablette und trink viel Tee!',
      'Please take a pill and drink a lot of tea!',
      'Imperativ du: Nimm! Trink!'
    ],
    [
      'Seit drei Tagen habe ich Kopfschmerzen und Fieber.',
      'For three days I have had a headache and fever.',
      'seit + Dativ: drei Tagen (ongoing).'
    ],
    [
      'Du sollst dich ausruhen und viel Wasser trinken.',
      'You should rest and drink a lot of water.',
      'sollen: du sollst. sich ausruhen: reflexive verb.'
    ]
  ],
  K9: [
    ['Das Bild hängt an der Wand.', 'The picture hangs on the wall.', 'Wo? an + Dativ: der Wand.'],
    [
      'Ich stelle den Stuhl neben das Sofa.',
      'I put the chair next to the sofa.',
      'Wohin? neben + Akkusativ: das Sofa.'
    ],
    [
      'Die Küche ist klein, aber gemütlich.',
      'The kitchen is small but cosy.',
      'sein + Adjektiv. aber = but.'
    ],
    [
      'Meine Wohnung hat drei Zimmer und einen Balkon.',
      'My flat has three rooms and a balcony.',
      'Akkusativ: einen Balkon (maskulin).'
    ],
    [
      'Ich lege den Teppich auf den Boden.',
      'I put the rug on the floor.',
      'Wohin? auf + Akkusativ: den Boden.'
    ],
    [
      'Das Schlafzimmer ist hell und groß.',
      'The bedroom is bright and big.',
      'sein + two adjectives, no endings.'
    ],
    [
      'Wohin stellst du den Schrank?',
      'Where do you put the cupboard?',
      'Wohin? stellen = put (upright, action).'
    ],
    ['Die Lampe steht neben dem Regal.', 'The lamp is next to the shelf.', 'Wo? neben + Dativ: dem Regal.'],
    [
      'Ich hänge die Jacke in den Schrank.',
      'I hang the jacket in the cupboard.',
      'Wohin? in + Akkusativ: den Schrank.'
    ],
    [
      'Die Farbe der Wand ist weiß und grau.',
      'The colour of the wall is white and grey.',
      'Genitive with der (fem): der Wand.'
    ],
    [
      'Ich stelle die Lampe auf den Tisch neben das Sofa.',
      'I put the lamp on the table next to the sofa.',
      'Wohin? auf + Akk, neben + Akk (movement).'
    ],
    [
      'Das Bad ist klein, aber die Küche ist groß.',
      'The bathroom is small but the kitchen is big.',
      'aber = but. Adjectives after ist.'
    ],
    [
      'Die Möbel in meiner Wohnung sind neu und modern.',
      'The furniture in my flat is new and modern.',
      'in + Dativ: meiner Wohnung.'
    ],
    ['Wohin legst du den Teppich?', 'Where do you put the rug?', 'Wohin? legen = put flat (action).'],
    [
      'Der braune Schrank steht neben dem weißen Regal.',
      'The brown cupboard stands next to the white shelf.',
      'Wo? neben + Dativ. Adjective endings.'
    ],
    [
      'Mein Schlafzimmer ist hell und hat einen Balkon.',
      'My bedroom is bright and has a balcony.',
      'Akkusativ: einen Balkon (maskulin).'
    ],
    [
      'Ich hänge die Lampe über den Tisch.',
      'I hang the lamp above the table.',
      'Wohin? über + Akkusativ: den Tisch.'
    ],
    [
      'Das Sofa ist gemütlich und die Farbe ist dunkelbraun.',
      'The sofa is cosy and the colour is dark brown.',
      'dunkelbraun = dark brown. Compound adjective.'
    ],
    [
      'Sie stellt den Schrank ins Schlafzimmer neben das Bett.',
      'She puts the cupboard in the bedroom next to the bed.',
      'ins = in + das. neben + Akk (movement).'
    ],
    [
      'Zwischen dem Sofa und dem Regal steht eine Lampe.',
      'Between the sofa and the shelf there is a lamp.',
      'Wo? zwischen + Dativ: dem Sofa, dem Regal.'
    ]
  ],
  K10: [
    [
      'Ich habe drei Jahre in Köln studiert.',
      'I studied in Cologne for three years.',
      'Perfekt: habe ... studiert (regular).'
    ],
    [
      'Sie ist gestern nach Wien gefahren.',
      'She went to Vienna yesterday.',
      'fahren uses sein: ist ... gefahren.'
    ],
    [
      'Wir haben die Bewerbung geschrieben.',
      'We have written the application.',
      'schreiben → geschrieben (irregular).'
    ],
    [
      'Er hat als Lehrer gearbeitet.',
      'He has worked as a teacher.',
      'arbeiten → gearbeitet (stem ends in -t: add -et).'
    ],
    [
      'Ich bin heute früh aufgestanden.',
      'I got up early today.',
      'aufstehen → aufgestanden. sein (change of state).'
    ],
    [
      'Hast du den Lebenslauf schon geschickt?',
      'Have you already sent the CV?',
      'haben + Partizip II at the end.'
    ],
    [
      'Wir sind gestern spät angekommen.',
      'We arrived late yesterday.',
      'ankommen → angekommen. sein (movement).'
    ],
    [
      'Sie hat Medizin an der Universität studiert.',
      'She studied medicine at the university.',
      'studieren → studiert (no ge-, -ieren verb).'
    ],
    [
      'Zuerst habe ich gefrühstückt und dann bin ich zur Arbeit gefahren.',
      'First I had breakfast and then I went to work.',
      'Two Perfekt actions: haben + gefrühstückt, sein + gefahren.'
    ],
    [
      'Wann hast du mit der Ausbildung angefangen?',
      'When did you start the vocational training?',
      'anfangen → angefangen. Trennbar: an-ge-fangen.'
    ],
    [
      'Er hat die Firma gewechselt und verdient jetzt mehr.',
      'He changed company and now earns more.',
      'Perfekt: hat gewechselt. jetzt = now.'
    ],
    [
      'Ich habe gestern den ganzen Tag gelernt.',
      'I studied the whole day yesterday.',
      'den ganzen Tag = Akkusativ (time expression).'
    ],
    [
      'Sie ist um sechs Uhr aufgestanden und zur Arbeit gefahren.',
      'She got up at six and went to work.',
      'Two Perfekt: ist aufgestanden, ist gefahren.'
    ],
    [
      'Wir haben unsere Bewerbungen an die Firma geschickt.',
      'We sent our applications to the company.',
      'Perfekt: haben geschickt. an + Akkusativ.'
    ],
    [
      'Hast du schon an der Universität studiert?',
      'Have you already studied at university?',
      'an + Dativ: der Universität (location).'
    ],
    [
      'Mein Chef hat mich gestern angerufen.',
      'My boss called me yesterday.',
      'anrufen → angerufen. mich = Akkusativ.'
    ],
    [
      'Seit wann arbeitest du bei dieser Firma?',
      'Since when have you been working at this company?',
      'seit + Dativ. bei + Dativ: dieser Firma.'
    ],
    [
      'Ich bin vor zwei Jahren nach Deutschland gekommen.',
      'I came to Germany two years ago.',
      'kommen → gekommen with sein. vor = ago.'
    ],
    [
      'Sie hat ihren Lebenslauf geschrieben und abgeschickt.',
      'She wrote and sent her CV.',
      'Two Partizip II: geschrieben, abgeschickt.'
    ],
    [
      'Wo hast du deine Ausbildung gemacht?',
      'Where did you do your vocational training?',
      'Perfekt: hast gemacht. deine + fem Akk.'
    ]
  ],
  K11: [
    [
      'Welche Jacke gefällt dir am besten?',
      'Which jacket do you like best?',
      'gefallen + Dativ: dir. Welche + feminin.'
    ],
    [
      'Ich möchte diesen Mantel anprobieren.',
      'I would like to try on this coat.',
      'dieser + Akkusativ maskulin: diesen.'
    ],
    ['Die Schuhe stehen dir sehr gut.', 'The shoes suit you very well.', 'stehen (to suit) + Dativ: dir.'],
    ['Kann ich mit Karte bezahlen?', 'Can I pay by card?', 'mit + Dativ. Modal: kann ... bezahlen.'],
    ['Das Hemd ist zu eng und zu kurz.', 'The shirt is too tight and too short.', 'zu + Adjektiv = too.'],
    [
      'Welches Kleid passt mir besser?',
      'Which dress fits me better?',
      'Welches + neuter. passen + Dativ: mir.'
    ],
    [
      'Dieser Hut gefällt mir sehr gut.',
      'I really like this hat.',
      'dieser + maskulin Nominativ. gefallen + mir.'
    ],
    [
      'Die Bluse ist modern und nicht zu teuer.',
      'The blouse is modern and not too expensive.',
      'nicht zu = not too. No adjective endings after ist.'
    ],
    [
      'Was kostet dieser Mantel?',
      'How much does this coat cost?',
      'Was kostet = how much. dieser + maskulin Nominativ.'
    ],
    [
      'Die Hose ist zu lang und zu weit.',
      'The trousers are too long and too loose.',
      'zu + Adjektiv = too. lang and weit describe fit.'
    ],
    [
      'Welchen Mantel möchten Sie anprobieren?',
      'Which coat would you like to try on?',
      'Welchen + mask Akk. anprobieren at end.'
    ],
    [
      'Die Schuhe gefallen mir, aber sie sind zu teuer.',
      'I like the shoes but they are too expensive.',
      'gefallen + Dativ: mir. aber = but.'
    ],
    [
      'Dieser Hut passt gut zu dem schwarzen Kleid.',
      'This hat goes well with the black dress.',
      'dieser + mask Nom. zu + Dativ: dem Kleid.'
    ],
    [
      'Ich kaufe dieses Hemd und diese Hose.',
      'I buy this shirt and these trousers.',
      'dieses + neuter Akk. diese + fem Akk.'
    ],
    [
      'Können Sie mir bitte die Größe 40 bringen?',
      'Can you please bring me size 40?',
      'mir = Dativ. die Größe = the size.'
    ],
    [
      'Die Bluse steht Ihnen sehr gut.',
      'The blouse suits you very well.',
      'stehen (to suit) + Dativ: Ihnen (formal).'
    ],
    [
      'Er trägt gern moderne und bequeme Kleidung.',
      'He likes wearing modern and comfortable clothing.',
      'tragen: er trägt (a→ä). Adjective endings.'
    ],
    ['Bezahlen Sie an der Kasse bitte.', 'Please pay at the checkout.', 'an + Dativ: der Kasse.'],
    [
      'Welche Farbe gefällt dir am besten?',
      'Which colour do you like best?',
      'Welche + fem Nom. gefallen + Dativ: dir.'
    ],
    [
      'Ich möchte diesen Hut und diese Schuhe kaufen.',
      'I would like to buy this hat and these shoes.',
      'diesen + mask Akk. diese + Plural Akk.'
    ]
  ],
  K12: [
    ['Im Sommer fahren wir ans Meer.', 'In summer we go to the sea.', 'an + das = ans. Wohin? Akkusativ.'],
    ['Man kann hier gut wandern.', 'One can hike well here.', 'man + 3rd person singular: kann.'],
    [
      'Das Hotel ist teuer, denn es liegt am Strand.',
      'The hotel is expensive because it is on the beach.',
      'denn: verb stays in position 2.'
    ],
    [
      'Wir packen die Koffer und fahren zum Bahnhof.',
      'We pack the suitcases and go to the station.',
      'zum = zu + dem. und connects.'
    ],
    [
      'Ich fliege im Winter in die Türkei.',
      'I fly to Turkey in winter.',
      'in + Akkusativ for countries with article.'
    ],
    [
      'Wohin fahrt ihr in den Urlaub?',
      'Where are you going on holiday?',
      'Wohin = where to. fahren: ihr fahrt.'
    ],
    ['Es ist sonnig und warm am See.', 'It is sunny and warm at the lake.', 'am = an + dem. Wo? Dativ.'],
    [
      'Wer möchte am Strand schwimmen?',
      'Who would like to swim at the beach?',
      'Wer = who. möchte + infinitive at the end.'
    ],
    [
      'Ich packe den Koffer und nehme warme Kleidung mit.',
      'I pack the suitcase and take warm clothes with me.',
      'mitnehmen separates: nehme ... mit.'
    ],
    [
      'Das Wetter ist schlecht, denn es regnet den ganzen Tag.',
      'The weather is bad because it rains all day.',
      'denn = because. den ganzen Tag = Akkusativ (time).'
    ],
    [
      'Wir fahren mit dem Zug nach München und dann ans Meer.',
      'We go by train to Munich and then to the sea.',
      'mit + Dativ: dem Zug. nach + city. ans = an + das.'
    ],
    [
      'Man muss die Fahrkarte vor der Reise kaufen.',
      'One must buy the ticket before the trip.',
      'man + 3rd person. vor + Dativ: der Reise.'
    ],
    [
      'Im Urlaub fotografiere ich gern Städte und Landschaften.',
      'On holiday I like photographing cities and landscapes.',
      'fotografieren: no ge- in Partizip. gern after verb.'
    ],
    [
      'Wen besuchst du im Urlaub in der Schweiz?',
      'Who are you visiting on holiday in Switzerland?',
      'Wen = whom (Akk). in + Dativ: der Schweiz.'
    ],
    [
      'Es ist windig und regnerisch, denn es ist Herbst.',
      'It is windy and rainy because it is autumn.',
      'denn = because. Weather vocabulary.'
    ],
    [
      'Wem gehört dieser Koffer am Bahnhof?',
      'Who does this suitcase at the station belong to?',
      'Wem = to whom (Dativ). gehören + Dativ.'
    ],
    [
      'Ich packe warme Kleidung, denn es wird kalt.',
      'I pack warm clothes because it will be cold.',
      'denn = because. werden: es wird (future).'
    ],
    [
      'Wir übernachten in einem Hotel auf der Insel.',
      'We stay overnight in a hotel on the island.',
      'in + Dativ: einem Hotel. auf + Dativ: der Insel.'
    ],
    [
      'Man kann am See wandern und im Meer schwimmen.',
      'One can hike at the lake and swim in the sea.',
      'am = an + dem. im = in + dem.'
    ],
    [
      'Wohin fliegt ihr im Sommer, ans Meer oder in die Berge?',
      'Where do you fly in summer, to the sea or to the mountains?',
      'Wohin = where to. ans = an + das. in + Akk.'
    ]
  ]
};

/* ================================================================
   GRAMMAR POOL — shared exercises for konjugation, dativ, praeposition
   Each category has 55+ exercises, mix of quick (multiple choice) and
   strong (typed). Used across all chapters for grammar drilling.
   ================================================================ */
const GRAMMAR_POOL = {
  konjugation: [
    // === Present tense: sein ===
    {
      type: 'fill_blank',
      prompt_de: 'Ich ___ müde.',
      prompt_en: 'Fill in the blank',
      correct: 'bin',
      wrong: ['bist', 'ist'],
      attack: 'quick',
      expl: 'sein: ich bin.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Du ___ sehr nett.',
      prompt_en: 'Fill in the blank',
      correct: 'bist',
      wrong: ['bin', 'ist'],
      attack: 'quick',
      expl: 'sein: du bist.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Er ___ Student.',
      prompt_en: 'Fill in the blank',
      correct: 'ist',
      wrong: ['bin', 'bist'],
      attack: 'quick',
      expl: 'sein: er ist.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Wir ___ aus Deutschland.',
      prompt_en: 'Fill in the blank',
      correct: 'sind',
      wrong: ['seid', 'ist'],
      attack: 'quick',
      expl: 'sein: wir sind.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ihr ___ sehr freundlich.',
      prompt_en: 'Fill in the blank',
      correct: 'seid',
      wrong: ['sind', 'bist'],
      attack: 'quick',
      expl: 'sein: ihr seid.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Sie ___ Lehrerinnen.',
      prompt_en: 'Fill in the blank',
      correct: 'sind',
      wrong: ['seid', 'ist'],
      attack: 'quick',
      expl: 'sein: sie (plural) sind.'
    },
    // === Present tense: haben ===
    {
      type: 'fill_blank',
      prompt_de: 'Ich ___ einen Hund.',
      prompt_en: 'Fill in the blank',
      correct: 'habe',
      wrong: ['hast', 'hat'],
      attack: 'quick',
      expl: 'haben: ich habe.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Du ___ viel Zeit.',
      prompt_en: 'Fill in the blank',
      correct: 'hast',
      wrong: ['habe', 'hat'],
      attack: 'quick',
      expl: 'haben: du hast.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Sie ___ zwei Kinder.',
      prompt_en: 'Fill in the blank (she)',
      correct: 'hat',
      wrong: ['habe', 'haben'],
      attack: 'quick',
      expl: 'haben: sie hat.'
    },
    // === Present tense: werden ===
    {
      type: 'fill_blank',
      prompt_de: 'Ich ___ bald 30 Jahre alt.',
      prompt_en: 'Fill in the blank',
      correct: 'werde',
      wrong: ['wirst', 'wird'],
      attack: 'quick',
      expl: 'werden: ich werde.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Du ___ nächstes Jahr Vater.',
      prompt_en: 'Fill in the blank',
      correct: 'wirst',
      wrong: ['werde', 'wird'],
      attack: 'quick',
      expl: 'werden: du wirst.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Es ___ kalt draußen.',
      prompt_en: 'Fill in the blank',
      correct: 'wird',
      wrong: ['werde', 'wirst'],
      attack: 'quick',
      expl: 'werden: es wird.'
    },
    // === Present tense: können ===
    {
      type: 'fill_blank',
      prompt_de: 'Ich ___ gut schwimmen.',
      prompt_en: 'Fill in the blank',
      correct: 'kann',
      wrong: ['kannst', 'können'],
      attack: 'quick',
      expl: 'können: ich kann.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Du ___ sehr gut Deutsch.',
      prompt_en: 'Fill in the blank',
      correct: 'kannst',
      wrong: ['kann', 'können'],
      attack: 'quick',
      expl: 'können: du kannst.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Wir ___ morgen kommen.',
      prompt_en: 'Fill in the blank',
      correct: 'können',
      wrong: ['kann', 'könnt'],
      attack: 'quick',
      expl: 'können: wir können.'
    },
    // === Present tense: müssen ===
    {
      type: 'fill_blank',
      prompt_de: 'Ich ___ heute arbeiten.',
      prompt_en: 'Fill in the blank',
      correct: 'muss',
      wrong: ['musst', 'müssen'],
      attack: 'quick',
      expl: 'müssen: ich muss.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ihr ___ leise sein.',
      prompt_en: 'Fill in the blank',
      correct: 'müsst',
      wrong: ['müssen', 'muss'],
      attack: 'quick',
      expl: 'müssen: ihr müsst.'
    },
    // === Present tense: dürfen ===
    {
      type: 'fill_blank',
      prompt_de: 'Ich ___ hier nicht parken.',
      prompt_en: 'Fill in the blank',
      correct: 'darf',
      wrong: ['darfst', 'dürfen'],
      attack: 'quick',
      expl: 'dürfen: ich darf.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Du ___ heute länger schlafen.',
      prompt_en: 'Fill in the blank',
      correct: 'darfst',
      wrong: ['darf', 'dürfen'],
      attack: 'quick',
      expl: 'dürfen: du darfst.'
    },
    // === Present tense: sollen ===
    {
      type: 'fill_blank',
      prompt_de: 'Du ___ mehr Wasser trinken.',
      prompt_en: 'Fill in the blank',
      correct: 'sollst',
      wrong: ['soll', 'sollen'],
      attack: 'quick',
      expl: 'sollen: du sollst.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Wir ___ um 9 Uhr da sein.',
      prompt_en: 'Fill in the blank',
      correct: 'sollen',
      wrong: ['soll', 'sollt'],
      attack: 'quick',
      expl: 'sollen: wir sollen.'
    },
    // === Present tense: wollen ===
    {
      type: 'fill_blank',
      prompt_de: 'Ich ___ ein Eis essen.',
      prompt_en: 'Fill in the blank',
      correct: 'will',
      wrong: ['willst', 'wollen'],
      attack: 'quick',
      expl: 'wollen: ich will.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Du ___ nach Berlin fahren.',
      prompt_en: 'Fill in the blank',
      correct: 'willst',
      wrong: ['will', 'wollen'],
      attack: 'quick',
      expl: 'wollen: du willst.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ihr ___ ins Kino gehen.',
      prompt_en: 'Fill in the blank',
      correct: 'wollt',
      wrong: ['wollen', 'will'],
      attack: 'quick',
      expl: 'wollen: ihr wollt.'
    },
    // === Irregular present: stem-change verbs ===
    {
      type: 'fill_blank',
      prompt_de: 'Er ___ sehr gut Deutsch. (sprechen)',
      prompt_en: 'Fill in the blank',
      correct: 'spricht',
      wrong: ['sprecht', 'spreche'],
      attack: 'quick',
      expl: 'sprechen: er spricht (e→i).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Sie ___ ein Buch. (lesen)',
      prompt_en: 'Fill in the blank (she)',
      correct: 'liest',
      wrong: ['lest', 'lese'],
      attack: 'quick',
      expl: 'lesen: sie liest (e→ie).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Er ___ mit dem Auto. (fahren)',
      prompt_en: 'Fill in the blank',
      correct: 'fährt',
      wrong: ['fahrt', 'fahre'],
      attack: 'quick',
      expl: 'fahren: er fährt (a→ä).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Sie ___ den Bus. (nehmen)',
      prompt_en: 'Fill in the blank (she)',
      correct: 'nimmt',
      wrong: ['nehmt', 'nehme'],
      attack: 'quick',
      expl: 'nehmen: sie nimmt (e→i).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Er ___ mir ein Geschenk. (geben)',
      prompt_en: 'Fill in the blank',
      correct: 'gibt',
      wrong: ['gebt', 'gebe'],
      attack: 'quick',
      expl: 'geben: er gibt (e→i).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Sie ___ gern Pizza. (essen)',
      prompt_en: 'Fill in the blank (she)',
      correct: 'isst',
      wrong: ['esst', 'esse'],
      attack: 'quick',
      expl: 'essen: sie isst (e→i).'
    },
    // === Strong: conjugation typed ===
    {
      type: 'fill_blank',
      prompt_de: 'Wir ___ drei Kinder. (haben)',
      prompt_en: 'Fill in the blank',
      correct: 'haben',
      wrong: [],
      attack: 'strong',
      expl: 'haben: wir haben.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ihr ___ sehr laut. (sein)',
      prompt_en: 'Fill in the blank',
      correct: 'seid',
      wrong: [],
      attack: 'strong',
      expl: 'sein: ihr seid.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Sie ___ Ärztin. (werden)',
      prompt_en: 'Fill in the blank (she)',
      correct: 'wird',
      wrong: [],
      attack: 'strong',
      expl: 'werden: sie wird.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ihr ___ heute nicht kommen. (können)',
      prompt_en: 'Fill in the blank',
      correct: 'könnt',
      wrong: [],
      attack: 'strong',
      expl: 'können: ihr könnt.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Sie ___ den ganzen Tag lernen. (müssen)',
      prompt_en: 'Fill in the blank (she)',
      correct: 'muss',
      wrong: [],
      attack: 'strong',
      expl: 'müssen: sie muss.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Er ___ hier nicht rauchen. (dürfen)',
      prompt_en: 'Fill in the blank',
      correct: 'darf',
      wrong: [],
      attack: 'strong',
      expl: 'dürfen: er darf.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ihr ___ die Hausaufgaben machen. (sollen)',
      prompt_en: 'Fill in the blank',
      correct: 'sollt',
      wrong: [],
      attack: 'strong',
      expl: 'sollen: ihr sollt.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Sie ___ ein neues Auto kaufen. (wollen, plural)',
      prompt_en: 'Fill in the blank',
      correct: 'wollen',
      wrong: [],
      attack: 'strong',
      expl: 'wollen: sie (plural) wollen.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Du ___ sehr schnell. (laufen)',
      prompt_en: 'Fill in the blank',
      correct: 'läufst',
      wrong: [],
      attack: 'strong',
      expl: 'laufen: du läufst (au→äu).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Er ___ den ganzen Tag. (schlafen)',
      prompt_en: 'Fill in the blank',
      correct: 'schläft',
      wrong: [],
      attack: 'strong',
      expl: 'schlafen: er schläft (a→ä).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Sie ___ ein rotes Kleid. (tragen)',
      prompt_en: 'Fill in the blank (she)',
      correct: 'trägt',
      wrong: [],
      attack: 'strong',
      expl: 'tragen: sie trägt (a→ä).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Er ___ den Film nicht. (sehen)',
      prompt_en: 'Fill in the blank',
      correct: 'sieht',
      wrong: [],
      attack: 'strong',
      expl: 'sehen: er sieht (e→ie).'
    },
    // === Partizip II: regular ===
    {
      type: 'fill_blank',
      prompt_de: 'Ich habe Fußball ___. (spielen)',
      prompt_en: 'Fill in the blank',
      correct: 'gespielt',
      wrong: ['gespielen', 'gespielet'],
      attack: 'quick',
      expl: 'spielen → gespielt (regular: ge- + spiel + -t).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Wir haben Deutsch ___. (lernen)',
      prompt_en: 'Fill in the blank',
      correct: 'gelernt',
      wrong: ['gelernen', 'gelerntet'],
      attack: 'quick',
      expl: 'lernen → gelernt (regular: ge- + lern + -t).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Sie hat das Essen ___. (kochen)',
      prompt_en: 'Fill in the blank',
      correct: 'gekocht',
      wrong: ['gekochen', 'gekochet'],
      attack: 'quick',
      expl: 'kochen → gekocht (regular: ge- + koch + -t).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Er hat viel ___. (arbeiten)',
      prompt_en: 'Fill in the blank',
      correct: 'gearbeitet',
      wrong: ['gearbeitt', 'gearbeit'],
      attack: 'quick',
      expl: 'arbeiten → gearbeitet (stem in -t: ge- + arbeit + -et).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich habe ein Buch ___. (kaufen)',
      prompt_en: 'Fill in the blank',
      correct: 'gekauft',
      wrong: ['gekaufen', 'gekaufet'],
      attack: 'quick',
      expl: 'kaufen → gekauft (regular: ge- + kauf + -t).'
    },
    // === Partizip II: irregular ===
    {
      type: 'fill_blank',
      prompt_de: 'Sie ist nach Hause ___. (gehen)',
      prompt_en: 'Fill in the blank',
      correct: 'gegangen',
      wrong: ['gegeht', 'gegangt'],
      attack: 'quick',
      expl: 'gehen → gegangen (irregular).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Er hat den Brief ___. (schreiben)',
      prompt_en: 'Fill in the blank',
      correct: 'geschrieben',
      wrong: ['geschreibt', 'geschreiben'],
      attack: 'quick',
      expl: 'schreiben → geschrieben (irregular).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Wir haben Pizza ___. (essen)',
      prompt_en: 'Fill in the blank',
      correct: 'gegessen',
      wrong: ['geesst', 'geesset'],
      attack: 'quick',
      expl: 'essen → gegessen (irregular).'
    },
    // === Strong: Partizip II typed ===
    {
      type: 'fill_blank',
      prompt_de: 'Er hat das Buch ___. (lesen)',
      prompt_en: 'Fill in the blank',
      correct: 'gelesen',
      wrong: [],
      attack: 'strong',
      expl: 'lesen → gelesen (irregular).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Wir sind nach Berlin ___. (fahren)',
      prompt_en: 'Fill in the blank',
      correct: 'gefahren',
      wrong: [],
      attack: 'strong',
      expl: 'fahren → gefahren (irregular, with sein).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Sie ist um 7 Uhr ___. (kommen)',
      prompt_en: 'Fill in the blank',
      correct: 'gekommen',
      wrong: [],
      attack: 'strong',
      expl: 'kommen → gekommen (irregular, with sein).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich habe Milch ___. (trinken)',
      prompt_en: 'Fill in the blank',
      correct: 'getrunken',
      wrong: [],
      attack: 'strong',
      expl: 'trinken → getrunken (irregular).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Er hat den Film ___. (sehen)',
      prompt_en: 'Fill in the blank',
      correct: 'gesehen',
      wrong: [],
      attack: 'strong',
      expl: 'sehen → gesehen (irregular).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich habe gut ___. (schlafen)',
      prompt_en: 'Fill in the blank',
      correct: 'geschlafen',
      wrong: [],
      attack: 'strong',
      expl: 'schlafen → geschlafen (irregular).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Wir haben Deutsch ___. (sprechen)',
      prompt_en: 'Fill in the blank',
      correct: 'gesprochen',
      wrong: [],
      attack: 'strong',
      expl: 'sprechen → gesprochen (irregular).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Er hat das Geld ___. (nehmen)',
      prompt_en: 'Fill in the blank',
      correct: 'genommen',
      wrong: [],
      attack: 'strong',
      expl: 'nehmen → genommen (irregular).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Sie hat mir die Antwort ___. (geben)',
      prompt_en: 'Fill in the blank',
      correct: 'gegeben',
      wrong: [],
      attack: 'strong',
      expl: 'geben → gegeben (irregular).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich habe meinen Schlüssel ___. (finden)',
      prompt_en: 'Fill in the blank',
      correct: 'gefunden',
      wrong: [],
      attack: 'strong',
      expl: 'finden → gefunden (irregular).'
    },
    // === Partizip II: trennbar ===
    {
      type: 'fill_blank',
      prompt_de: 'Ich bin früh ___. (aufstehen)',
      prompt_en: 'Fill in the blank',
      correct: 'aufgestanden',
      wrong: [],
      attack: 'strong',
      expl: 'aufstehen → aufgestanden (trennbar: auf-ge-standen).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Wir haben am Samstag ___. (einkaufen)',
      prompt_en: 'Fill in the blank',
      correct: 'eingekauft',
      wrong: [],
      attack: 'strong',
      expl: 'einkaufen → eingekauft (trennbar: ein-ge-kauft).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Er hat mich gestern ___. (anrufen)',
      prompt_en: 'Fill in the blank',
      correct: 'angerufen',
      wrong: [],
      attack: 'strong',
      expl: 'anrufen → angerufen (trennbar: an-ge-rufen).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Sie hat Kuchen ___. (mitbringen)',
      prompt_en: 'Fill in the blank',
      correct: 'mitgebracht',
      wrong: [],
      attack: 'strong',
      expl: 'mitbringen → mitgebracht (trennbar: mit-ge-bracht).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich habe die Tür ___. (aufmachen)',
      prompt_en: 'Fill in the blank',
      correct: 'aufgemacht',
      wrong: [],
      attack: 'strong',
      expl: 'aufmachen → aufgemacht (trennbar: auf-ge-macht).'
    },
    // === Partizip II: -ieren (no ge-) ===
    {
      type: 'fill_blank',
      prompt_de: 'Sie hat in Berlin ___. (studieren)',
      prompt_en: 'Fill in the blank',
      correct: 'studiert',
      wrong: ['gestudiert', 'studieret'],
      attack: 'quick',
      expl: 'studieren → studiert (-ieren verbs have no ge-).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich habe gestern lange ___. (telefonieren)',
      prompt_en: 'Fill in the blank',
      correct: 'telefoniert',
      wrong: ['getelefoniert', 'telefonieret'],
      attack: 'quick',
      expl: 'telefonieren → telefoniert (-ieren verbs have no ge-).'
    }
  ],
  dativ: [
    // === Dativ prepositions: mit ===
    {
      type: 'fill_blank',
      prompt_de: 'Ich fahre mit ___ Bus.',
      prompt_en: 'Fill in the blank',
      correct: 'dem',
      wrong: ['den', 'der'],
      attack: 'quick',
      expl: 'mit + Dativ: der Bus → dem Bus.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Sie fährt mit ___ U-Bahn.',
      prompt_en: 'Fill in the blank',
      correct: 'der',
      wrong: ['die', 'dem'],
      attack: 'quick',
      expl: 'mit + Dativ: die U-Bahn → der U-Bahn.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Er kommt mit ___ Auto.',
      prompt_en: 'Fill in the blank',
      correct: 'dem',
      wrong: ['das', 'den'],
      attack: 'quick',
      expl: 'mit + Dativ: das Auto → dem Auto.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Wir fahren mit ___ Zug.',
      prompt_en: 'Fill in the blank',
      correct: 'dem',
      wrong: ['den', 'der'],
      attack: 'quick',
      expl: 'mit + Dativ: der Zug → dem Zug.'
    },
    // === Dativ prepositions: von ===
    {
      type: 'fill_blank',
      prompt_de: 'Sie kommt von ___ Arbeit.',
      prompt_en: 'Fill in the blank',
      correct: 'der',
      wrong: ['die', 'dem'],
      attack: 'quick',
      expl: 'von + Dativ: die Arbeit → der Arbeit.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich komme gerade ___ Arzt.',
      prompt_en: 'Fill in the blank',
      correct: 'vom',
      wrong: ['von dem', 'von der'],
      attack: 'quick',
      expl: 'von + dem = vom (der Arzt → dem Arzt).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Das Geschenk ist von ___ Mutter.',
      prompt_en: 'Fill in the blank',
      correct: 'meiner',
      wrong: ['meine', 'meinem'],
      attack: 'quick',
      expl: 'von + Dativ: die Mutter → meiner Mutter.'
    },
    // === Dativ prepositions: zu ===
    {
      type: 'fill_blank',
      prompt_de: 'Ich gehe ___ Arzt.',
      prompt_en: 'Fill in the blank',
      correct: 'zum',
      wrong: ['zur', 'zu dem'],
      attack: 'quick',
      expl: 'zu + dem = zum (der Arzt → dem Arzt).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Sie geht ___ Schule.',
      prompt_en: 'Fill in the blank',
      correct: 'zur',
      wrong: ['zum', 'zu der'],
      attack: 'quick',
      expl: 'zu + der = zur (die Schule → der Schule).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Wir gehen ___ Bahnhof.',
      prompt_en: 'Fill in the blank',
      correct: 'zum',
      wrong: ['zur', 'bei dem'],
      attack: 'quick',
      expl: 'zu + dem = zum (der Bahnhof → dem Bahnhof).'
    },
    // === Dativ prepositions: bei ===
    {
      type: 'fill_blank',
      prompt_de: 'Sie wohnt ___ ihren Eltern.',
      prompt_en: 'Fill in the blank',
      correct: 'bei',
      wrong: ['mit', 'von'],
      attack: 'quick',
      expl: "bei + Dativ: at someone's place."
    },
    {
      type: 'fill_blank',
      prompt_de: 'Er arbeitet ___ Siemens.',
      prompt_en: 'Fill in the blank',
      correct: 'bei',
      wrong: ['mit', 'von'],
      attack: 'quick',
      expl: 'bei + company name: bei Siemens.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich bin ___ der Arbeit.',
      prompt_en: 'Fill in the blank',
      correct: 'bei',
      wrong: ['an', 'in'],
      attack: 'quick',
      expl: 'bei + Dativ: at work = bei der Arbeit.'
    },
    // === Dativ prepositions: aus ===
    {
      type: 'fill_blank',
      prompt_de: 'Er kommt ___ dem Büro.',
      prompt_en: 'Fill in the blank',
      correct: 'aus',
      wrong: ['von', 'mit'],
      attack: 'quick',
      expl: 'aus + Dativ: out of a place.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Sie kommt ___ der Schweiz.',
      prompt_en: 'Fill in the blank',
      correct: 'aus',
      wrong: ['von', 'nach'],
      attack: 'quick',
      expl: 'aus + Dativ: origin (country with article).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Die Kinder kommen ___ dem Haus.',
      prompt_en: 'Fill in the blank',
      correct: 'aus',
      wrong: ['von', 'mit'],
      attack: 'quick',
      expl: 'aus + Dativ: out of the house.'
    },
    // === Dativ prepositions: nach ===
    {
      type: 'fill_blank',
      prompt_de: 'Ich gehe ___ dem Essen spazieren.',
      prompt_en: 'Fill in the blank',
      correct: 'nach',
      wrong: ['vor', 'seit'],
      attack: 'quick',
      expl: 'nach + Dativ: after the meal.'
    },
    {
      type: 'fill_blank',
      prompt_de: '___ der Arbeit bin ich müde.',
      prompt_en: 'Fill in the blank',
      correct: 'Nach',
      wrong: ['Vor', 'Seit'],
      attack: 'quick',
      expl: 'nach + Dativ: after work.'
    },
    // === Dativ prepositions: seit ===
    {
      type: 'fill_blank',
      prompt_de: 'Ich lerne ___ einem Jahr Deutsch.',
      prompt_en: 'Fill in the blank',
      correct: 'seit',
      wrong: ['vor', 'nach'],
      attack: 'quick',
      expl: 'seit + Dativ: since/for (ongoing action).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Er wohnt ___ drei Tagen hier.',
      prompt_en: 'Fill in the blank',
      correct: 'seit',
      wrong: ['vor', 'nach'],
      attack: 'quick',
      expl: 'seit + Dativ: for three days (still ongoing).'
    },
    // === Dativ articles: choosing dem/der/den ===
    {
      type: 'fill_blank',
      prompt_de: 'Ich helfe ___ Mann. (der)',
      prompt_en: 'Fill in the blank',
      correct: 'dem',
      wrong: ['den', 'der'],
      attack: 'quick',
      expl: 'Dativ maskulin: der → dem.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich helfe ___ Frau. (die)',
      prompt_en: 'Fill in the blank',
      correct: 'der',
      wrong: ['die', 'dem'],
      attack: 'quick',
      expl: 'Dativ feminin: die → der.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich helfe ___ Kind. (das)',
      prompt_en: 'Fill in the blank',
      correct: 'dem',
      wrong: ['das', 'den'],
      attack: 'quick',
      expl: 'Dativ neutrum: das → dem.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich helfe ___ Kindern. (Plural)',
      prompt_en: 'Fill in the blank',
      correct: 'den',
      wrong: ['dem', 'die'],
      attack: 'quick',
      expl: 'Dativ Plural: die → den + n (Kindern).'
    },
    // === Dativ pronouns: mir/dir/ihm/ihr/uns/euch/ihnen ===
    {
      type: 'fill_blank',
      prompt_de: 'Kannst du ___ helfen? (ich)',
      prompt_en: 'Fill in the blank',
      correct: 'mir',
      wrong: ['mich', 'ich'],
      attack: 'quick',
      expl: 'helfen + Dativ: ich → mir.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich helfe ___ gern. (du)',
      prompt_en: 'Fill in the blank',
      correct: 'dir',
      wrong: ['dich', 'du'],
      attack: 'quick',
      expl: 'helfen + Dativ: du → dir.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Die Pizza schmeckt ___ sehr gut. (er)',
      prompt_en: 'Fill in the blank',
      correct: 'ihm',
      wrong: ['ihn', 'er'],
      attack: 'quick',
      expl: 'schmecken + Dativ: er → ihm.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Das Kleid gefällt ___. (sie/she)',
      prompt_en: 'Fill in the blank',
      correct: 'ihr',
      wrong: ['sie', 'ihre'],
      attack: 'quick',
      expl: 'gefallen + Dativ: sie → ihr.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Gehört das Buch ___? (wir)',
      prompt_en: 'Fill in the blank',
      correct: 'uns',
      wrong: ['wir', 'unser'],
      attack: 'quick',
      expl: 'gehören + Dativ: wir → uns.'
    },
    // === Strong: Dativ exercises typed ===
    {
      type: 'fill_blank',
      prompt_de: 'Ich fahre mit ___ Fahrrad zur Arbeit.',
      prompt_en: 'Fill in the blank',
      correct: 'dem',
      wrong: [],
      attack: 'strong',
      expl: 'mit + Dativ: das Fahrrad → dem Fahrrad.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Sie geht ___ Supermarkt.',
      prompt_en: 'Fill in the blank',
      correct: 'zum',
      wrong: [],
      attack: 'strong',
      expl: 'zu + dem = zum (der Supermarkt → dem Supermarkt).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich wohne ___ dem Morgen hier.',
      prompt_en: 'Fill in the blank',
      correct: 'seit',
      wrong: [],
      attack: 'strong',
      expl: 'seit + Dativ: since this morning.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Er kommt ___ dem Krankenhaus.',
      prompt_en: 'Fill in the blank',
      correct: 'aus',
      wrong: [],
      attack: 'strong',
      expl: 'aus + Dativ: out of the hospital.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Die Jacke gehört ___ Bruder. (mein)',
      prompt_en: 'Fill in the blank',
      correct: 'meinem',
      wrong: [],
      attack: 'strong',
      expl: 'gehören + Dativ: mein Bruder → meinem Bruder.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich danke ___ für die Hilfe. (du)',
      prompt_en: 'Fill in the blank',
      correct: 'dir',
      wrong: [],
      attack: 'strong',
      expl: 'danken + Dativ: du → dir.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Die Lehrerin antwortet ___ Schülern.',
      prompt_en: 'Fill in the blank',
      correct: 'den',
      wrong: [],
      attack: 'strong',
      expl: 'antworten + Dativ Plural: die → den + n.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Die Schuhe passen ___ nicht. (ich)',
      prompt_en: 'Fill in the blank',
      correct: 'mir',
      wrong: [],
      attack: 'strong',
      expl: 'passen + Dativ: ich → mir.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Das Essen schmeckt ___ Kindern gut.',
      prompt_en: 'Fill in the blank',
      correct: 'den',
      wrong: [],
      attack: 'strong',
      expl: 'schmecken + Dativ Plural: die Kinder → den Kindern.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Sie geht ___ Bäckerei.',
      prompt_en: 'Fill in the blank',
      correct: 'zur',
      wrong: [],
      attack: 'strong',
      expl: 'zu + der = zur (die Bäckerei → der Bäckerei).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich komme ___ der Schule.',
      prompt_en: 'Fill in the blank',
      correct: 'von',
      wrong: [],
      attack: 'strong',
      expl: 'von + Dativ: from school.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Er wohnt ___ seiner Freundin.',
      prompt_en: 'Fill in the blank',
      correct: 'bei',
      wrong: [],
      attack: 'strong',
      expl: "bei + Dativ: at his girlfriend's place."
    },
    {
      type: 'fill_blank',
      prompt_de: '___ dem Kurs gehen wir essen.',
      prompt_en: 'Fill in the blank',
      correct: 'Nach',
      wrong: [],
      attack: 'strong',
      expl: 'nach + Dativ: after the course.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Sie lernt ___ zwei Jahren Deutsch.',
      prompt_en: 'Fill in the blank',
      correct: 'seit',
      wrong: [],
      attack: 'strong',
      expl: 'seit + Dativ: for two years (still ongoing).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Gehört das Auto ___? (sie/she)',
      prompt_en: 'Fill in the blank',
      correct: 'ihr',
      wrong: [],
      attack: 'strong',
      expl: 'gehören + Dativ: sie → ihr.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Die Hose passt ___ gut. (er)',
      prompt_en: 'Fill in the blank',
      correct: 'ihm',
      wrong: [],
      attack: 'strong',
      expl: 'passen + Dativ: er → ihm.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich gebe ___ das Geld zurück. (ihr/plural)',
      prompt_en: 'Fill in the blank',
      correct: 'euch',
      wrong: [],
      attack: 'strong',
      expl: 'geben + Dativ: ihr → euch.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Können Sie ___ bitte helfen? (wir)',
      prompt_en: 'Fill in the blank',
      correct: 'uns',
      wrong: [],
      attack: 'strong',
      expl: 'helfen + Dativ: wir → uns.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich bringe ___ Freunden Geschenke mit.',
      prompt_en: 'Fill in the blank',
      correct: 'meinen',
      wrong: [],
      attack: 'strong',
      expl: 'Dativ Plural: meine Freunde → meinen Freunden.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Sie schreibt ___ eine Nachricht. (er)',
      prompt_en: 'Fill in the blank',
      correct: 'ihm',
      wrong: [],
      attack: 'strong',
      expl: 'schreiben + Dativ (person): er → ihm.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Die Kinder danken ___ Eltern.',
      prompt_en: 'Fill in the blank',
      correct: 'den',
      wrong: [],
      attack: 'strong',
      expl: 'danken + Dativ Plural: die Eltern → den Eltern.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Er fährt mit ___ Straßenbahn.',
      prompt_en: 'Fill in the blank',
      correct: 'der',
      wrong: [],
      attack: 'strong',
      expl: 'mit + Dativ: die Straßenbahn → der Straßenbahn.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich gehe ___ Zahnarzt.',
      prompt_en: 'Fill in the blank',
      correct: 'zum',
      wrong: [],
      attack: 'strong',
      expl: 'zu + dem = zum (der Zahnarzt → dem Zahnarzt).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Das Buch gehört ___ Lehrerin.',
      prompt_en: 'Fill in the blank',
      correct: 'der',
      wrong: [],
      attack: 'strong',
      expl: 'gehören + Dativ: die Lehrerin → der Lehrerin.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich gebe ___ Kindern Schokolade.',
      prompt_en: 'Fill in the blank',
      correct: 'den',
      wrong: [],
      attack: 'strong',
      expl: 'geben + Dativ Plural: die Kinder → den Kindern.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Wie geht es ___? (sie/plural)',
      prompt_en: 'Fill in the blank',
      correct: 'ihnen',
      wrong: [],
      attack: 'strong',
      expl: 'gehen + Dativ: sie (Plural) → ihnen.'
    }
  ],
  praeposition: [
    // === Wechselpräpositionen: Wo? + Dativ ===
    {
      type: 'fill_blank',
      prompt_de: 'Das Buch liegt auf ___ Tisch.',
      prompt_en: 'Fill in the blank',
      correct: 'dem',
      wrong: ['den', 'der'],
      attack: 'quick',
      expl: 'Wo? auf + Dativ: der Tisch → dem Tisch.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Das Bild hängt an ___ Wand.',
      prompt_en: 'Fill in the blank',
      correct: 'der',
      wrong: ['die', 'dem'],
      attack: 'quick',
      expl: 'Wo? an + Dativ: die Wand → der Wand.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Die Milch steht ___ Kühlschrank.',
      prompt_en: 'Fill in the blank',
      correct: 'im',
      wrong: ['ins', 'in dem'],
      attack: 'quick',
      expl: 'Wo? in + dem = im Kühlschrank.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Die Katze schläft unter ___ Bett.',
      prompt_en: 'Fill in the blank',
      correct: 'dem',
      wrong: ['das', 'den'],
      attack: 'quick',
      expl: 'Wo? unter + Dativ: das Bett → dem Bett.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Der Stuhl steht neben ___ Sofa.',
      prompt_en: 'Fill in the blank',
      correct: 'dem',
      wrong: ['das', 'den'],
      attack: 'quick',
      expl: 'Wo? neben + Dativ: das Sofa → dem Sofa.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Er wartet vor ___ Tür.',
      prompt_en: 'Fill in the blank',
      correct: 'der',
      wrong: ['die', 'dem'],
      attack: 'quick',
      expl: 'Wo? vor + Dativ: die Tür → der Tür.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Der Garten ist hinter ___ Haus.',
      prompt_en: 'Fill in the blank',
      correct: 'dem',
      wrong: ['das', 'den'],
      attack: 'quick',
      expl: 'Wo? hinter + Dativ: das Haus → dem Haus.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Die Lampe hängt über ___ Tisch.',
      prompt_en: 'Fill in the blank',
      correct: 'dem',
      wrong: ['den', 'der'],
      attack: 'quick',
      expl: 'Wo? über + Dativ: der Tisch → dem Tisch.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Das Café ist zwischen ___ Büchern.',
      prompt_en: 'Fill in the blank',
      correct: 'den',
      wrong: ['dem', 'die'],
      attack: 'quick',
      expl: 'Wo? zwischen + Dativ Plural: die Bücher → den Büchern.'
    },
    // === Wechselpräpositionen: Wohin? + Akkusativ ===
    {
      type: 'fill_blank',
      prompt_de: 'Ich lege das Buch auf ___ Tisch.',
      prompt_en: 'Fill in the blank',
      correct: 'den',
      wrong: ['dem', 'der'],
      attack: 'quick',
      expl: 'Wohin? auf + Akkusativ: der Tisch → den Tisch.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Sie hängt das Bild an ___ Wand.',
      prompt_en: 'Fill in the blank',
      correct: 'die',
      wrong: ['der', 'dem'],
      attack: 'quick',
      expl: 'Wohin? an + Akkusativ: die Wand → die Wand (unchanged).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich stelle die Milch ___ Kühlschrank.',
      prompt_en: 'Fill in the blank',
      correct: 'in den',
      wrong: ['im', 'ins'],
      attack: 'quick',
      expl: 'Wohin? in + Akkusativ: der Kühlschrank → in den Kühlschrank.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Die Katze läuft unter ___ Bett.',
      prompt_en: 'Fill in the blank',
      correct: 'das',
      wrong: ['dem', 'den'],
      attack: 'quick',
      expl: 'Wohin? unter + Akkusativ: das Bett → das Bett (unchanged).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich stelle den Stuhl neben ___ Sofa.',
      prompt_en: 'Fill in the blank',
      correct: 'das',
      wrong: ['dem', 'den'],
      attack: 'quick',
      expl: 'Wohin? neben + Akkusativ: das Sofa → das Sofa (unchanged).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Er stellt den Koffer vor ___ Tür.',
      prompt_en: 'Fill in the blank',
      correct: 'die',
      wrong: ['der', 'dem'],
      attack: 'quick',
      expl: 'Wohin? vor + Akkusativ: die Tür → die Tür (unchanged).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Sie stellt das Auto hinter ___ Haus.',
      prompt_en: 'Fill in the blank',
      correct: 'das',
      wrong: ['dem', 'den'],
      attack: 'quick',
      expl: 'Wohin? hinter + Akkusativ: das Haus → das Haus (unchanged).'
    },
    // === stellen/stehen, legen/liegen ===
    {
      type: 'fill_blank',
      prompt_de: 'Die Vase ___ auf dem Regal.',
      prompt_en: 'Fill in the blank',
      correct: 'steht',
      wrong: ['stellt', 'liegt'],
      attack: 'quick',
      expl: 'stehen = position (Wo? + Dativ). The vase is there.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich ___ die Vase auf das Regal.',
      prompt_en: 'Fill in the blank',
      correct: 'stelle',
      wrong: ['stehe', 'lege'],
      attack: 'quick',
      expl: 'stellen = action (Wohin? + Akkusativ). I put it there.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Das Kind ___ im Bett.',
      prompt_en: 'Fill in the blank',
      correct: 'liegt',
      wrong: ['legt', 'steht'],
      attack: 'quick',
      expl: 'liegen = position (Wo? + Dativ). The child is lying there.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich ___ das Kind ins Bett.',
      prompt_en: 'Fill in the blank',
      correct: 'lege',
      wrong: ['liege', 'stelle'],
      attack: 'quick',
      expl: 'legen = action (Wohin? + Akkusativ). I put the child to bed.'
    },
    // === Contractions ===
    {
      type: 'fill_blank',
      prompt_de: 'Wir gehen ___ Kino.',
      prompt_en: 'Fill in the blank',
      correct: 'ins',
      wrong: ['im', 'in das'],
      attack: 'quick',
      expl: 'Wohin? in + das = ins Kino.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Wir sind ___ Kino.',
      prompt_en: 'Fill in the blank',
      correct: 'im',
      wrong: ['ins', 'in dem'],
      attack: 'quick',
      expl: 'Wo? in + dem = im Kino.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich gehe ___ Meer.',
      prompt_en: 'Fill in the blank',
      correct: 'ans',
      wrong: ['am', 'an das'],
      attack: 'quick',
      expl: 'Wohin? an + das = ans Meer.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Wir stehen ___ Meer.',
      prompt_en: 'Fill in the blank',
      correct: 'am',
      wrong: ['ans', 'an dem'],
      attack: 'quick',
      expl: 'Wo? an + dem = am Meer.'
    },
    // === Strong: Wechselpräpositionen typed ===
    {
      type: 'fill_blank',
      prompt_de: 'Die Jacke hängt ___ Schrank. (in + Dativ)',
      prompt_en: 'Fill in the blank',
      correct: 'im',
      wrong: [],
      attack: 'strong',
      expl: 'Wo? in + dem = im Schrank.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich hänge die Jacke ___ Schrank. (in + Akk)',
      prompt_en: 'Fill in the blank',
      correct: 'in den',
      wrong: [],
      attack: 'strong',
      expl: 'Wohin? in + den Schrank.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Das Poster hängt ___ der Tür. (neben)',
      prompt_en: 'Fill in the blank',
      correct: 'neben',
      wrong: [],
      attack: 'strong',
      expl: 'Wo? neben + Dativ: neben der Tür.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Sie ___ die Tasche auf den Stuhl. (put, action)',
      prompt_en: 'Fill in the blank',
      correct: 'legt',
      wrong: [],
      attack: 'strong',
      expl: 'legen = put flat (action + Akkusativ).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Die Tasche ___ auf dem Stuhl. (position)',
      prompt_en: 'Fill in the blank',
      correct: 'liegt',
      wrong: [],
      attack: 'strong',
      expl: 'liegen = position (Wo? + Dativ).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Er ___ sich auf das Sofa. (sit down)',
      prompt_en: 'Fill in the blank',
      correct: 'setzt',
      wrong: [],
      attack: 'strong',
      expl: 'setzen = sit down (action + Akkusativ): Er setzt sich.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Sie ___ auf dem Sofa. (is sitting)',
      prompt_en: 'Fill in the blank',
      correct: 'sitzt',
      wrong: [],
      attack: 'strong',
      expl: 'sitzen = is sitting (position + Dativ).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Die Kinder spielen ___ den Bäumen. (between)',
      prompt_en: 'Fill in the blank',
      correct: 'zwischen',
      wrong: [],
      attack: 'strong',
      expl: 'Wo? zwischen + Dativ: zwischen den Bäumen.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Er stellt den Schirm ___ die Tür. (behind)',
      prompt_en: 'Fill in the blank',
      correct: 'hinter',
      wrong: [],
      attack: 'strong',
      expl: 'Wohin? hinter + Akkusativ: hinter die Tür.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Die Brille liegt ___ dem Buch. (under)',
      prompt_en: 'Fill in the blank',
      correct: 'unter',
      wrong: [],
      attack: 'strong',
      expl: 'Wo? unter + Dativ: unter dem Buch.'
    },
    // === Fixed verb + preposition ===
    {
      type: 'fill_blank',
      prompt_de: 'Ich warte ___ den Bus.',
      prompt_en: 'Fill in the blank',
      correct: 'auf',
      wrong: ['für', 'an'],
      attack: 'quick',
      expl: 'warten auf + Akkusativ: auf den Bus.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Sie freut sich ___ die Party.',
      prompt_en: 'Fill in the blank',
      correct: 'auf',
      wrong: ['über', 'für'],
      attack: 'quick',
      expl: 'sich freuen auf + Akkusativ: looking forward to.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Er freut sich ___ das Geschenk.',
      prompt_en: 'Fill in the blank',
      correct: 'über',
      wrong: ['auf', 'für'],
      attack: 'quick',
      expl: 'sich freuen über + Akkusativ: happy about (already received).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich denke ___ meine Familie.',
      prompt_en: 'Fill in the blank',
      correct: 'an',
      wrong: ['auf', 'über'],
      attack: 'quick',
      expl: 'denken an + Akkusativ: think about.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Sie interessiert sich ___ Kunst.',
      prompt_en: 'Fill in the blank',
      correct: 'für',
      wrong: ['an', 'auf'],
      attack: 'quick',
      expl: 'sich interessieren für + Akkusativ: interested in.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Er hat Angst ___ Hunden.',
      prompt_en: 'Fill in the blank',
      correct: 'vor',
      wrong: ['von', 'für'],
      attack: 'quick',
      expl: 'Angst haben vor + Dativ: afraid of.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Sie kümmert sich ___ die Kinder.',
      prompt_en: 'Fill in the blank',
      correct: 'um',
      wrong: ['für', 'über'],
      attack: 'quick',
      expl: 'sich kümmern um + Akkusativ: take care of.'
    },
    // === Strong: verb + preposition typed ===
    {
      type: 'fill_blank',
      prompt_de: 'Wir warten ___ das Taxi.',
      prompt_en: 'Fill in the blank',
      correct: 'auf',
      wrong: [],
      attack: 'strong',
      expl: 'warten auf + Akkusativ: waiting for.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Denkst du oft ___ deine Heimat?',
      prompt_en: 'Fill in the blank',
      correct: 'an',
      wrong: [],
      attack: 'strong',
      expl: 'denken an + Akkusativ: think about.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich freue mich ___ das Wochenende.',
      prompt_en: 'Fill in the blank',
      correct: 'auf',
      wrong: [],
      attack: 'strong',
      expl: 'sich freuen auf + Akkusativ: looking forward to.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Sie freuen sich ___ den Besuch.',
      prompt_en: 'Fill in the blank (happy about)',
      correct: 'über',
      wrong: [],
      attack: 'strong',
      expl: 'sich freuen über + Akkusativ: happy about (already happened).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Er interessiert sich ___ Fußball.',
      prompt_en: 'Fill in the blank',
      correct: 'für',
      wrong: [],
      attack: 'strong',
      expl: 'sich interessieren für + Akkusativ: interested in.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Sie hat Angst ___ der Prüfung.',
      prompt_en: 'Fill in the blank',
      correct: 'vor',
      wrong: [],
      attack: 'strong',
      expl: 'Angst haben vor + Dativ: afraid of.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Wer kümmert sich ___ den Hund?',
      prompt_en: 'Fill in the blank',
      correct: 'um',
      wrong: [],
      attack: 'strong',
      expl: 'sich kümmern um + Akkusativ: take care of.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Die Kinder ___ auf dem Spielplatz. (play, position)',
      prompt_en: 'Fill in the blank',
      correct: 'spielen',
      wrong: [],
      attack: 'strong',
      expl: 'Wo? auf + Dativ: auf dem Spielplatz (location).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Ich ___ den Teller auf den Tisch. (put, action)',
      prompt_en: 'Fill in the blank',
      correct: 'stelle',
      wrong: [],
      attack: 'strong',
      expl: 'stellen = put upright (Wohin? + Akkusativ).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Die Schuhe stehen ___ der Tür. (in front of)',
      prompt_en: 'Fill in the blank',
      correct: 'vor',
      wrong: [],
      attack: 'strong',
      expl: 'Wo? vor + Dativ: vor der Tür.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Er hängt das Foto ___ die Wand. (onto)',
      prompt_en: 'Fill in the blank',
      correct: 'an',
      wrong: [],
      attack: 'strong',
      expl: 'Wohin? an + Akkusativ: an die Wand (vertical surface).'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Die Blumen stehen ___ dem Fenster. (in front of)',
      prompt_en: 'Fill in the blank',
      correct: 'vor',
      wrong: [],
      attack: 'strong',
      expl: 'Wo? vor + Dativ: vor dem Fenster.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Sie legt das Handy ___ den Tisch. (onto)',
      prompt_en: 'Fill in the blank',
      correct: 'auf',
      wrong: [],
      attack: 'strong',
      expl: 'Wohin? auf + Akkusativ: auf den Tisch.'
    },
    {
      type: 'fill_blank',
      prompt_de: 'Die Kinder sitzen ___ dem Tisch. (at)',
      prompt_en: 'Fill in the blank',
      correct: 'an',
      wrong: [],
      attack: 'strong',
      expl: 'Wo? an + Dativ: an dem Tisch (sitting at the table).'
    }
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
  for (const t of [
    'grammar_pool',
    'kapitel_sentences',
    'kapitel_exercises',
    'kapitel_words',
    'kapitel',
    'xp_levels'
  ]) {
    try {
      await db.from(t).delete().neq('id', '___impossible___');
    } catch {}
    try {
      await db.from(t).delete().gte('id', -999999);
    } catch {}
    try {
      await db.from(t).delete().gte('level', -999999);
    } catch {}
  }

  // Kapitel definitions
  await insert(
    'kapitel',
    KAPITEL.map((k, i) => ({
      id: k.id,
      cefr_level: 'A1',
      number: k.number,
      title_de: k.title_de,
      title_en: k.title_en,
      wortschatz: k.wortschatz,
      grammatik: k.grammatik,
      area: k.area,
      sort_order: i
    }))
  );

  // Kapitel words
  const wordRows = [];
  for (const [kid, words] of Object.entries(WORDS)) {
    for (const w of words) {
      wordRows.push({
        kapitel_id: kid,
        art: w[0],
        de: w[1],
        en: w[2],
        pl: w[3],
        kind: w[4] || 'n',
        difficulty: 1,
        example_de: '',
        example_en: ''
      });
    }
  }
  await insert('kapitel_words', wordRows);

  // Kapitel exercises
  const exRows = [];
  for (const [kid, exercises] of Object.entries(EXERCISES)) {
    for (const e of exercises) {
      exRows.push({
        kapitel_id: kid,
        exercise_type: e.type,
        prompt_de: e.prompt_de,
        prompt_en: e.prompt_en || '',
        correct_answer: e.correct,
        wrong_answers: e.wrong || [],
        hint: e.hint || '',
        explanation: e.expl || '',
        difficulty: e.difficulty || 1,
        attack_type: e.attack
      });
    }
  }
  await insert('kapitel_exercises', exRows);

  // Kapitel sentences
  const sentRows = [];
  for (const [kid, sents] of Object.entries(SENTENCES)) {
    for (const s of sents) {
      sentRows.push({
        kapitel_id: kid,
        de: s[0],
        en: s[1],
        tip: s[2],
        difficulty: 1
      });
    }
  }
  await insert('kapitel_sentences', sentRows);

  // Grammar pool
  const gpRows = [];
  for (const [cat, exercises] of Object.entries(GRAMMAR_POOL)) {
    for (const e of exercises) {
      gpRows.push({
        category: cat,
        exercise_type: e.type,
        prompt_de: e.prompt_de,
        prompt_en: e.prompt_en || '',
        correct_answer: e.correct,
        wrong_answers: e.wrong || [],
        hint: e.hint || '',
        explanation: e.expl || '',
        difficulty: e.difficulty || 1,
        attack_type: e.attack
      });
    }
  }
  try {
    await insert('grammar_pool', gpRows);
  } catch (e) {
    console.warn('  grammar_pool: skipped (table may not exist yet — create it via Supabase SQL editor)');
    console.warn('  Run this SQL: CREATE TABLE grammar_pool (id SERIAL PRIMARY KEY, category TEXT NOT NULL, exercise_type TEXT NOT NULL, prompt_de TEXT NOT NULL, prompt_en TEXT NOT NULL DEFAULT \'\', correct_answer TEXT NOT NULL, wrong_answers JSONB NOT NULL DEFAULT \'[]\', hint TEXT NOT NULL DEFAULT \'\', explanation TEXT NOT NULL DEFAULT \'\', difficulty INT NOT NULL DEFAULT 1, attack_type TEXT NOT NULL DEFAULT \'quick\'); ALTER TABLE grammar_pool ENABLE ROW LEVEL SECURITY; CREATE POLICY "Public read" ON grammar_pool FOR SELECT USING (true);');
  }

  // XP levels
  await insert('xp_levels', XP_LEVELS);

  console.log('\nDone! Kapitel data seeded.');
}

seed().catch(e => {
  console.error('Seed failed:', e);
  process.exit(1);
});
