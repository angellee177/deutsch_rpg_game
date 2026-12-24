/* ---------- Who has which voice ----------
   model: the speaker. thorsten reads the narrator, words and grammar, and has recordings only.
   eva and karlsson can also say new sentences: their files are in voices/ (see js/core/live-voice.js).
   pitch: above 1 is higher and younger, below 1 is deeper and older.
   After a change here, run tools/record_voice.py. */
const VOICES = {
  thorsten: { model: 'thorsten', pitch: 1 },
  woman: { model: 'eva', pitch: 1 },
  girl: { model: 'eva', pitch: 1.1 },
  lady: { model: 'eva', pitch: 0.9 },
  child: { model: 'eva', pitch: 1.24 },
  man: { model: 'karlsson', pitch: 1 },
  boy: { model: 'karlsson', pitch: 1.12 },
  grandpa: { model: 'karlsson', pitch: 0.89 },
  bird: { model: 'eva', pitch: 1.32 },
  owl: { model: 'eva', pitch: 0.78 },
  monster: { model: 'karlsson', pitch: 0.76 }
};
/* Everyone by name. Women whose name says so (Köchin, Touristin …) need no entry; everybody else is a man. */
const VOICE_CAST = {
  thorsten: ['Herr Komma', 'Herr Komma, grammar teacher'],
  woman: ['Nina vom Support', 'Kuh Berta', 'Ärztin Dr. Wimmer', 'Psychologin Dr. Freund'],
  girl: [
    'Lena',
    'Emma',
    'Fee Linde',
    'Prinzessin Ida',
    'Verkäuferin Nele',
    'Musikerin Swantje',
    'Studentin Lale',
    'Kellnerin Lotta',
    'Kellnerin Frida',
    'Austauschschülerin Noor',
    'Surferin Kira',
    'Bergsteigerin Annina',
    'Zwillingsschwester Pia',
    'Reporterin Mia'
  ],
  lady: [
    'Oma Greta',
    'Königin Silbe',
    'Professorin Stein',
    'Richterin Adler',
    'Rentnerin Antje',
    'Domführerin Agnes',
    'Zeitzeugin Brigitte',
    'Wirtin Zenzi',
    'Dirigentin Elfriede',
    'Bäuerin Hanna',
    'Schmiedin Brunhilde',
    'Bibliothekarin Ottilie'
  ],
  child: ['Schüler Jannis', 'Kind Mats'],
  boy: [
    'Matrose Finn',
    'Student Mehdi',
    'Radfahrer Toni',
    'Seeretter Nino',
    'Musiker Leon',
    'Gaukler Fips',
    'Verkäufer Leo',
    'Barkeeper Milo'
  ],
  grandpa: [
    'Jäger Otto',
    'Uhrmacher Viktor',
    'Einsiedler Bruno',
    'Schmied Hagen',
    'Philosoph Elias',
    'Kapitän Fiete',
    'Rentner Jupp',
    'Bootsführer Willi',
    'Gärtner Alois',
    'Historiker Nepomuk',
    'Fiakerfahrer Poldi',
    'Opa Heinz',
    'Anton'
  ],
  bird: ['Piep'],
  owl: ['Eulenkönigin'],
  monster: [
    'Stimme aus den Wolken',
    'Der Wortkaiser',
    'König Schleim',
    'Der Wortfresser',
    'Der Krake',
    'Der Uhrwerkriese',
    'Der Yeti',
    'Das verfluchte Buch',
    'Der Lavagolem'
  ]
};
const voiceOfName = new Map(),
  /* Signs, monsters without a name and everything that is not a person: the narrator */
  voiceOf = name => voiceOfName.get(name) || 'thorsten',
  WOMAN = /^\S+in\b/;
for (const name of [
  ...CHARACTERS.map(c => c.n),
  ...Object.values(SHOPS).map(s => s.k),
  ...Object.values(CAST).map(c => c.n),
  'Jonas'
])
  if (name) voiceOfName.set(name, WOMAN.test(name) ? 'woman' : 'man');
for (const [voice, names] of Object.entries(VOICE_CAST)) for (const n of names) voiceOfName.set(n, voice);
/* In the houses: customers and patients talk, or the person who works there */
const CUSTOMER_HOUSES = ['bank', 'arzt'];
function houseVoice(id, de) {
  if (id == 'rathaus')
    return CITIZENS.some(c => c.woman && de.includes(`${c.first} ${c.last}`)) ? 'woman' : 'man';
  return CUSTOMER_HOUSES.includes(id) || de.includes('Ich hätte gern') ? 'thorsten' : voiceOf(SHOPS[id].k);
}
