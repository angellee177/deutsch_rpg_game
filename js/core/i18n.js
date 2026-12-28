/* ---------- Localization: UI strings in 6 languages ----------
   t('key') returns the string in the current language.
   t('key', {n: 5}) replaces {n} with 5.
   Default: English. Set state.lang to switch. */

const LANG_NAMES = {
  en: 'English',
  tr: 'Türkçe',
  ar: 'العربية',
  uk: 'Українська',
  es: 'Español',
  id: 'Bahasa Indonesia'
};
const LANG_DIR = { ar: 'rtl' };

const L10N = {
  /* ---- HUD & navigation ---- */
  worldMap: {
    en: 'World map',
    tr: 'Dünya haritası',
    ar: 'خريطة العالم',
    uk: 'Карта світу',
    es: 'Mapa',
    id: 'Peta dunia'
  },
  map: { en: 'Map', tr: 'Harita', ar: 'خريطة', uk: 'Карта', es: 'Mapa', id: 'Peta' },
  daily: { en: 'Daily', tr: 'Günlük', ar: 'يومي', uk: 'Щодня', es: 'Diario', id: 'Harian' },
  dailyDone: {
    en: 'Daily done',
    tr: 'Günlük tamam',
    ar: 'تم اليومي',
    uk: 'Готово',
    es: 'Hecho',
    id: 'Selesai'
  },
  book: { en: 'Book', tr: 'Kitap', ar: 'كتاب', uk: 'Книга', es: 'Libro', id: 'Buku' },
  speak: { en: 'Speak', tr: 'Konuş', ar: 'تحدث', uk: 'Говори', es: 'Hablar', id: 'Bicara' },
  menu: { en: 'Menu', tr: 'Menü', ar: 'القائمة', uk: 'Меню', es: 'Menú', id: 'Menu' },
  level: { en: 'Level', tr: 'Seviye', ar: 'مستوى', uk: 'Рівень', es: 'Nivel', id: 'Level' },
  coins: { en: 'Coins', tr: 'Altın', ar: 'عملات', uk: 'Монети', es: 'Monedas', id: 'Koin' },

  /* ---- Battle ---- */
  chooseAttack: {
    en: 'Choose your attack',
    tr: 'Saldırını seç',
    ar: 'اختر هجومك',
    uk: 'Обери атаку',
    es: 'Elige tu ataque',
    id: 'Pilih serangan'
  },
  quick: { en: 'Quick', tr: 'Hızlı', ar: 'سريع', uk: 'Швидка', es: 'Rápido', id: 'Cepat' },
  strong: { en: 'Strong', tr: 'Güçlü', ar: 'قوي', uk: 'Сильна', es: 'Fuerte', id: 'Kuat' },
  special: { en: 'Special', tr: 'Özel', ar: 'خاص', uk: 'Спеціальна', es: 'Especial', id: 'Spesial' },
  blitz: { en: 'Blitz', tr: 'Blitz', ar: 'بليتز', uk: 'Бліц', es: 'Blitz', id: 'Blitz' },
  chooseAnswer: {
    en: 'Choose the answer',
    tr: 'Cevabı seç',
    ar: 'اختر الإجابة',
    uk: 'Обери відповідь',
    es: 'Elige la respuesta',
    id: 'Pilih jawaban'
  },
  writeGerman: {
    en: 'Write in German',
    tr: 'Almanca yaz',
    ar: 'اكتب بالألمانية',
    uk: 'Напиши німецькою',
    es: 'Escribe en alemán',
    id: 'Tulis dalam bahasa Jerman'
  },
  buildSentence: {
    en: 'Build a sentence',
    tr: 'Cümle kur',
    ar: 'ابنِ جملة',
    uk: 'Склади речення',
    es: 'Construye una frase',
    id: 'Susun kalimat'
  },
  rapidFire: {
    en: '3 rapid-fire questions',
    tr: '3 hızlı soru',
    ar: '3 أسئلة سريعة',
    uk: '3 швидких питання',
    es: '3 preguntas rápidas',
    id: '3 pertanyaan cepat'
  },
  correct: { en: 'Correct!', tr: 'Doğru!', ar: 'صحيح!', uk: 'Правильно!', es: '¡Correcto!', id: 'Benar!' },
  notQuite: {
    en: 'Not quite.',
    tr: 'Tam değil.',
    ar: 'ليس تماماً.',
    uk: 'Не зовсім.',
    es: 'No del todo.',
    id: 'Belum tepat.'
  },
  timeUp: {
    en: 'Time is up.',
    tr: 'Süre doldu.',
    ar: 'انتهى الوقت.',
    uk: 'Час вийшов.',
    es: 'Se acabó el tiempo.',
    id: 'Waktu habis.'
  },
  halfHit: {
    en: 'Half a hit.',
    tr: 'Yarım isabet.',
    ar: 'نصف ضربة.',
    uk: 'Половина удару.',
    es: 'Medio golpe.',
    id: 'Setengah serangan.'
  },
  nowYouKnow: {
    en: 'Now you know it.',
    tr: 'Artık biliyorsun.',
    ar: 'الآن تعرفها.',
    uk: 'Тепер знаєш.',
    es: 'Ahora lo sabes.',
    id: 'Sekarang kamu tahu.'
  },
  blocked: {
    en: 'Blocked!',
    tr: 'Engellendi!',
    ar: 'تم الصد!',
    uk: 'Заблоковано!',
    es: '¡Bloqueado!',
    id: 'Diblokir!'
  },
  blockedNoDamage: {
    en: 'Blocked! No damage.',
    tr: 'Engellendi! Hasar yok.',
    ar: 'تم الصد! بدون ضرر.',
    uk: 'Заблоковано! Без шкоди.',
    es: '¡Bloqueado! Sin daño.',
    id: 'Diblokir! Tanpa kerusakan.'
  },
  continue_: { en: 'Continue', tr: 'Devam', ar: 'استمر', uk: 'Далі', es: 'Continuar', id: 'Lanjut' },
  attack: { en: 'Attack', tr: 'Saldır', ar: 'هاجم', uk: 'Атака', es: 'Atacar', id: 'Serang' },
  runAway: { en: 'Run away', tr: 'Kaç', ar: 'اهرب', uk: 'Втекти', es: 'Huir', id: 'Kabur' },
  potion: { en: 'Potion', tr: 'İksir', ar: 'جرعة', uk: 'Зілля', es: 'Poción', id: 'Ramuan' },
  magnifyingGlass: {
    en: 'Magnifying glass',
    tr: 'Büyüteç',
    ar: 'عدسة مكبرة',
    uk: 'Лупа',
    es: 'Lupa',
    id: 'Kaca pembesar'
  },
  damage: { en: 'damage', tr: 'hasar', ar: 'ضرر', uk: 'шкода', es: 'daño', id: 'kerusakan' },
  streakGrows: {
    en: '{n} in a row, your attack grows.',
    tr: '{n} üst üste, saldırın güçleniyor.',
    ar: '{n} على التوالي، هجومك يقوى.',
    uk: '{n} поспіль, атака зростає.',
    es: '{n} seguidos, tu ataque crece.',
    id: '{n} berturut-turut, seranganmu bertambah.'
  },
  wordComesBack: {
    en: 'This word will come back.',
    tr: 'Bu kelime geri gelecek.',
    ar: 'ستعود هذه الكلمة.',
    uk: 'Це слово повернеться.',
    es: 'Esta palabra volverá.',
    id: 'Kata ini akan muncul lagi.'
  },
  attacksIn: {
    en: 'Attacks in {n} turn(s)',
    tr: '{n} tur sonra saldırıyor',
    ar: 'يهاجم بعد {n} دور',
    uk: 'Атакує через {n} хід',
    es: 'Ataca en {n} turno(s)',
    id: 'Menyerang dalam {n} giliran'
  },
  attacksNow: {
    en: 'Attacks now!',
    tr: 'Şimdi saldırıyor!',
    ar: 'يهاجم الآن!',
    uk: 'Атакує зараз!',
    es: '¡Ataca ahora!',
    id: 'Menyerang sekarang!'
  },
  defeated: {
    en: '{n} defeated!',
    tr: '{n} yenildi!',
    ar: 'تم هزيمة {n}!',
    uk: '{n} переможено!',
    es: '¡{n} derrotado!',
    id: '{n} dikalahkan!'
  },
  eliteWarning: {
    en: 'An Elite monster! Harder questions, but better rewards.',
    tr: 'Elit canavar! Daha zor sorular ama daha iyi ödüller.',
    ar: 'وحش نخبة! أسئلة أصعب لكن مكافآت أفضل.',
    uk: 'Елітний монстр! Складніші питання, але кращі нагороди.',
    es: '¡Monstruo Élite! Preguntas más difíciles, pero mejores recompensas.',
    id: 'Monster Elite! Pertanyaan lebih sulit, tapi hadiah lebih baik.'
  },

  /* ---- Exploration ---- */
  learnFromVillagers: {
    en: 'Learn from villagers: {done}/{total}. Defeat monsters: {kills}/4.',
    tr: 'Köylülerden öğren: {done}/{total}. Canavarları yen: {kills}/4.',
    ar: 'تعلم من القرويين: {done}/{total}. اهزم الوحوش: {kills}/4.',
    uk: 'Вчись у жителів: {done}/{total}. Переможи монстрів: {kills}/4.',
    es: 'Aprende de aldeanos: {done}/{total}. Derrota monstruos: {kills}/4.',
    id: 'Belajar dari penduduk: {done}/{total}. Kalahkan monster: {kills}/4.'
  },
  bossDefeated: {
    en: 'Boss defeated! The road east is open.',
    tr: 'Patron yenildi! Doğu yolu açık.',
    ar: 'تم هزيمة الرئيس! الطريق شرقاً مفتوح.',
    uk: 'Бос переможений! Дорога на схід відкрита.',
    es: '¡Jefe derrotado! El camino al este está abierto.',
    id: 'Bos dikalahkan! Jalan ke timur terbuka.'
  },
  walkHint: {
    en: 'Walk up to villagers to learn and to monsters to fight.',
    tr: 'Öğrenmek için köylülere, savaşmak için canavarlara yaklaş.',
    ar: 'اقترب من القرويين للتعلم ومن الوحوش للقتال.',
    uk: 'Підійди до жителів щоб вчитися, до монстрів щоб битися.',
    es: 'Acércate a los aldeanos para aprender y a los monstruos para luchar.',
    id: 'Dekati penduduk untuk belajar dan monster untuk bertarung.'
  },
  moveHint: {
    en: 'Move with the arrow keys or WASD, or click the map.',
    tr: 'Ok tuşları, WASD veya haritaya tıklayarak hareket et.',
    ar: 'تحرك بمفاتيح الأسهم أو WASD أو انقر على الخريطة.',
    uk: 'Рухайся стрілками, WASD або клікни на карту.',
    es: 'Muévete con las flechas, WASD o haz clic en el mapa.',
    id: 'Bergerak dengan tombol panah, WASD, atau klik peta.'
  },
  welcomeBack: {
    en: 'Welcome back!',
    tr: 'Tekrar hoş geldin!',
    ar: 'مرحباً بعودتك!',
    uk: 'З поверненням!',
    es: '¡Bienvenido de nuevo!',
    id: 'Selamat datang kembali!'
  },

  /* ---- Menu & settings ---- */
  settings: {
    en: 'Settings',
    tr: 'Ayarlar',
    ar: 'الإعدادات',
    uk: 'Налаштування',
    es: 'Ajustes',
    id: 'Pengaturan'
  },
  sound: { en: 'Sound', tr: 'Ses', ar: 'صوت', uk: 'Звук', es: 'Sonido', id: 'Suara' },
  on: { en: 'on', tr: 'açık', ar: 'تشغيل', uk: 'увімк', es: 'sí', id: 'aktif' },
  off: { en: 'off', tr: 'kapalı', ar: 'إيقاف', uk: 'вимк', es: 'no', id: 'mati' },
  language: { en: 'Language', tr: 'Dil', ar: 'اللغة', uk: 'Мова', es: 'Idioma', id: 'Bahasa' },
  battleTimeLimits: {
    en: 'Battle time limits',
    tr: 'Savaş süre sınırı',
    ar: 'حدود وقت المعركة',
    uk: 'Ліміт часу бою',
    es: 'Límite de tiempo',
    id: 'Batas waktu pertempuran'
  },
  arrowButtons: {
    en: 'Arrow buttons',
    tr: 'Ok düğmeleri',
    ar: 'أزرار الأسهم',
    uk: 'Кнопки стрілок',
    es: 'Botones de flechas',
    id: 'Tombol panah'
  },
  yourProgress: {
    en: 'Your progress',
    tr: 'İlerlemeniz',
    ar: 'تقدمك',
    uk: 'Ваш прогрес',
    es: 'Tu progreso',
    id: 'Progresmu'
  },
  saveAndQuit: {
    en: 'Save and go to the main menu',
    tr: 'Kaydet ve ana menüye dön',
    ar: 'حفظ والعودة للقائمة',
    uk: 'Зберегти і вийти',
    es: 'Guardar y salir',
    id: 'Simpan dan keluar'
  },
  startOver: {
    en: 'Start over',
    tr: 'Baştan başla',
    ar: 'ابدأ من جديد',
    uk: 'Почати спочатку',
    es: 'Empezar de nuevo',
    id: 'Mulai ulang'
  },

  /* ---- Daily review ---- */
  dailyReview: {
    en: 'Daily review',
    tr: 'Günlük tekrar',
    ar: 'المراجعة اليومية',
    uk: 'Щоденний огляд',
    es: 'Repaso diario',
    id: 'Ulasan harian'
  },
  wordsDueToday: {
    en: '{n} words due today',
    tr: 'Bugün {n} kelime',
    ar: '{n} كلمة مستحقة اليوم',
    uk: '{n} слів на сьогодні',
    es: '{n} palabras hoy',
    id: '{n} kata hari ini'
  },
  daysInARow: {
    en: '{n} days in a row',
    tr: '{n} gün üst üste',
    ar: '{n} أيام متتالية',
    uk: '{n} днів поспіль',
    es: '{n} días seguidos',
    id: '{n} hari berturut-turut'
  },
  wordsLearned: {
    en: '{n} words learned',
    tr: '{n} kelime öğrenildi',
    ar: 'تعلمت {n} كلمة',
    uk: '{n} слів вивчено',
    es: '{n} palabras aprendidas',
    id: '{n} kata dipelajari'
  },
  start: { en: 'Start', tr: 'Başla', ar: 'ابدأ', uk: 'Почати', es: 'Empezar', id: 'Mulai' },

  /* ---- Daily quests ---- */
  dailyQuests: {
    en: 'Daily Quests',
    tr: 'Günlük Görevler',
    ar: 'المهام اليومية',
    uk: 'Щоденні завдання',
    es: 'Misiones diarias',
    id: 'Misi Harian'
  },
  streak: {
    en: 'Streak: {n} day(s)',
    tr: 'Seri: {n} gün',
    ar: 'سلسلة: {n} يوم',
    uk: 'Серія: {n} день',
    es: 'Racha: {n} día(s)',
    id: 'Streak: {n} hari'
  },
  allQuestsDone: {
    en: 'All done! Come back tomorrow.',
    tr: 'Hepsi tamam! Yarın gel.',
    ar: 'تم الكل! عد غداً.',
    uk: 'Все готово! Повертайся завтра.',
    es: '¡Todo hecho! Vuelve mañana.',
    id: 'Semua selesai! Kembali besok.'
  },
  defeat3: {
    en: 'Defeat 3 monsters',
    tr: '3 canavar yen',
    ar: 'اهزم 3 وحوش',
    uk: 'Переможи 3 монстрів',
    es: 'Derrota 3 monstruos',
    id: 'Kalahkan 3 monster'
  },
  defeat5: {
    en: 'Defeat 5 monsters',
    tr: '5 canavar yen',
    ar: 'اهزم 5 وحوش',
    uk: 'Переможи 5 монстрів',
    es: 'Derrota 5 monstruos',
    id: 'Kalahkan 5 monster'
  },
  winStrong3: {
    en: 'Win 3 Strong attacks',
    tr: '3 Güçlü saldırı kazan',
    ar: 'فز بـ3 هجمات قوية',
    uk: 'Виграй 3 Сильних атаки',
    es: 'Gana 3 ataques Fuertes',
    id: 'Menangkan 3 serangan Kuat'
  },
  winQuick5: {
    en: 'Win 5 Quick attacks',
    tr: '5 Hızlı saldırı kazan',
    ar: 'فز بـ5 هجمات سريعة',
    uk: 'Виграй 5 Швидких атак',
    es: 'Gana 5 ataques Rápidos',
    id: 'Menangkan 5 serangan Cepat'
  },
  getStreak3: {
    en: 'Get a 3-hit streak',
    tr: '3 üst üste isabet yap',
    ar: 'احصل على سلسلة 3',
    uk: 'Набери серію з 3',
    es: 'Consigue racha de 3',
    id: 'Dapatkan streak 3 hit'
  },
  useBlitz: {
    en: 'Use Blitz once',
    tr: 'Blitz kullan',
    ar: 'استخدم بليتز مرة',
    uk: 'Використай Бліц',
    es: 'Usa Blitz una vez',
    id: 'Gunakan Blitz sekali'
  },
  talkNpcs: {
    en: 'Talk to 2 NPCs',
    tr: '2 kişiyle konuş',
    ar: 'تحدث مع 2 شخصيات',
    uk: 'Поговори з 2 НПС',
    es: 'Habla con 2 NPCs',
    id: 'Bicara dengan 2 NPC'
  },
  learnWords: {
    en: 'Learn 5 new words',
    tr: '5 yeni kelime öğren',
    ar: 'تعلم 5 كلمات جديدة',
    uk: 'Вивчи 5 нових слів',
    es: 'Aprende 5 palabras',
    id: 'Pelajari 5 kata baru'
  },
  buildSentences: {
    en: 'Build 2 sentences',
    tr: '2 cümle kur',
    ar: 'ابنِ جملتين',
    uk: 'Склади 2 речення',
    es: 'Construye 2 frases',
    id: 'Susun 2 kalimat'
  },
  defeatElite: {
    en: 'Defeat an Elite monster',
    tr: 'Elit canavarı yen',
    ar: 'اهزم وحش نخبة',
    uk: 'Переможи Елітного',
    es: 'Derrota un Élite',
    id: 'Kalahkan monster Elite'
  },
  earnCoins: {
    en: 'Earn 30 coins',
    tr: '30 altın kazan',
    ar: 'اكسب 30 عملة',
    uk: 'Заробi 30 монет',
    es: 'Gana 30 monedas',
    id: 'Dapatkan 30 koin'
  },

  /* ---- Ground items ---- */
  foundCoins: {
    en: 'Found {n} coins!',
    tr: '{n} altın bulundu!',
    ar: 'وجدت {n} عملة!',
    uk: 'Знайдено {n} монет!',
    es: '¡Encontraste {n} monedas!',
    id: 'Menemukan {n} koin!'
  },
  foundHerb: {
    en: 'Found a healing herb! +1 potion.',
    tr: 'Şifalı ot bulundu! +1 iksir.',
    ar: 'وجدت عشبة شفاء! +1 جرعة.',
    uk: 'Знайдено зілля! +1 зілля.',
    es: '¡Hierba curativa! +1 poción.',
    id: 'Menemukan ramuan! +1 ramuan.'
  },
  foundWord: {
    en: 'Found a lost word: {word}. Added to your word book!',
    tr: 'Kayıp kelime bulundu: {word}. Kelime kitabına eklendi!',
    ar: 'وجدت كلمة ضائعة: {word}. أضيفت إلى دفتر الكلمات!',
    uk: 'Знайдено загублене слово: {word}. Додано до словника!',
    es: '¡Palabra perdida: {word}. ¡Añadida al libro!',
    id: 'Menemukan kata hilang: {word}. Ditambahkan ke buku kata!'
  },

  /* ---- Grammar school ---- */
  grammarSchool: {
    en: 'Grammar school',
    tr: 'Gramer okulu',
    ar: 'مدرسة القواعد',
    uk: 'Школа граматики',
    es: 'Escuela de gramática',
    id: 'Sekolah tata bahasa'
  },
  topicsToPass: {
    en: 'Topics still to pass',
    tr: 'Hâlâ geçilecek konular',
    ar: 'مواضيع لم تُجتز بعد',
    uk: 'Теми для здачі',
    es: 'Temas por aprobar',
    id: 'Topik yang perlu diselesaikan'
  },
  notPractised: {
    en: 'Not practised yet',
    tr: 'Henüz pratik yapılmadı',
    ar: 'لم يتم التدريب بعد',
    uk: 'Ще не практикувалось',
    es: 'Sin practicar',
    id: 'Belum berlatih'
  },
  topicsPassed: {
    en: '{passed} of {total} topics passed',
    tr: '{passed}/{total} konu geçildi',
    ar: 'اجتزت {passed} من {total}',
    uk: '{passed} з {total} тем здано',
    es: '{passed} de {total} aprobados',
    id: '{passed} dari {total} topik lulus'
  },

  /* ---- Word book ---- */
  wordBook: {
    en: 'Word book',
    tr: 'Kelime kitabı',
    ar: 'دفتر الكلمات',
    uk: 'Словник',
    es: 'Libro de palabras',
    id: 'Buku kata'
  },
  close: { en: 'Close', tr: 'Kapat', ar: 'إغلاق', uk: 'Закрити', es: 'Cerrar', id: 'Tutup' },
  story: { en: 'Story', tr: 'Hikâye', ar: 'قصة', uk: 'Історія', es: 'Historia', id: 'Cerita' },
  examPractice: {
    en: 'Exam practice',
    tr: 'Sınav pratiği',
    ar: 'تدريب الامتحان',
    uk: 'Підготовка до іспиту',
    es: 'Práctica de examen',
    id: 'Latihan ujian'
  },
  quizMe: {
    en: 'Quiz me!',
    tr: 'Beni sına!',
    ar: 'اختبرني!',
    uk: 'Запитай мене!',
    es: '¡Pregúntame!',
    id: 'Kuis aku!'
  },
  repeatLesson: {
    en: 'Repeat the lesson',
    tr: 'Dersi tekrarla',
    ar: 'أعد الدرس',
    uk: 'Повторити урок',
    es: 'Repetir la lección',
    id: 'Ulangi pelajaran'
  },
  startLearning: {
    en: 'Start learning',
    tr: 'Öğrenmeye başla',
    ar: 'ابدأ التعلم',
    uk: 'Почати вчитися',
    es: 'Empezar a aprender',
    id: 'Mulai belajar'
  },
  continueAdventure: {
    en: 'Continue the adventure',
    tr: 'Maceraya devam',
    ar: 'استمر في المغامرة',
    uk: 'Продовжити пригоду',
    es: 'Continuar la aventura',
    id: 'Lanjutkan petualangan'
  },
  fight: { en: 'Fight!', tr: 'Savaş!', ar: 'قاتل!', uk: 'Бій!', es: '¡Pelea!', id: 'Bertarung!' },
  stepBack: {
    en: 'Step back',
    tr: 'Geri çekil',
    ar: 'تراجع',
    uk: 'Відступити',
    es: 'Retroceder',
    id: 'Mundur'
  },
  listen: { en: 'Listen', tr: 'Dinle', ar: 'استمع', uk: 'Слухати', es: 'Escuchar', id: 'Dengarkan' },
  playAgain: {
    en: 'Play again',
    tr: 'Tekrar çal',
    ar: 'شغّل مرة أخرى',
    uk: 'Відтворити знову',
    es: 'Reproducir de nuevo',
    id: 'Putar lagi'
  },

  /* ---- Monster rule tips ---- */
  'tip.shroom': {
    en: 'Poison: a wrong answer costs you extra HP for 2 turns.',
    tr: 'Zehir: yanlış cevap 2 tur boyunca ekstra HP kaybettirir.',
    ar: 'سم: إجابة خاطئة تكلفك نقاط صحة إضافية لمدة دورتين.',
    uk: 'Отрута: неправильна відповідь коштує додаткових HP протягом 2 ходів.',
    es: 'Veneno: una respuesta incorrecta te cuesta HP extra por 2 turnos.',
    id: 'Racun: jawaban salah membuatmu kehilangan HP ekstra selama 2 giliran.'
  },
  'tip.bat': {
    en: 'Fast: it attacks every 2 turns.',
    tr: 'Hızlı: her 2 turda saldırır.',
    ar: 'سريع: يهاجم كل دورتين.',
    uk: 'Швидкий: атакує кожні 2 ходи.',
    es: 'Rápido: ataca cada 2 turnos.',
    id: 'Cepat: menyerang setiap 2 giliran.'
  },
  'tip.ghost': {
    en: 'Hard to touch: quick hits do half damage. Strong hits work well.',
    tr: 'Dokunması zor: hızlı vuruşlar yarım hasar verir. Güçlü vuruşlar etkili.',
    ar: 'صعب اللمس: الضربات السريعة تسبب نصف الضرر. الضربات القوية فعّالة.',
    uk: 'Важко вдарити: швидкі удари завдають половину шкоди. Сильні удари діють добре.',
    es: 'Difícil de tocar: los golpes rápidos hacen la mitad de daño. Los fuertes funcionan bien.',
    id: 'Sulit disentuh: serangan cepat hanya setengah kerusakan. Serangan kuat lebih efektif.'
  },
  'tip.crab': {
    en: 'Shell: it takes half damage until you block an attack. Specials go through.',
    tr: 'Kabuk: saldırı engelleyene kadar yarım hasar alır. Özel saldırılar geçer.',
    ar: 'صدفة: يتلقى نصف الضرر حتى تصد هجوماً. الهجمات الخاصة تخترقها.',
    uk: 'Панцир: отримує половину шкоди, поки ви не заблокуєте атаку. Спеціальні проходять.',
    es: 'Caparazón: recibe la mitad del daño hasta que bloquees. Los especiales lo atraviesan.',
    id: 'Cangkang: menerima setengah kerusakan sampai kamu memblokir. Serangan spesial menembus.'
  },
  'tip.book': {
    en: 'It loves rules: quick hits are grammar questions.',
    tr: 'Kuralları sever: hızlı vuruşlar gramer sorusudur.',
    ar: 'يحب القواعد: الضربات السريعة أسئلة نحوية.',
    uk: 'Любить правила: швидкі удари — це граматичні питання.',
    es: 'Le encantan las reglas: los golpes rápidos son preguntas de gramática.',
    id: 'Pecinta aturan: serangan cepat berupa soal tata bahasa.'
  },

  /* ---- Boss rule tips ---- */
  'tip.king': {
    en: 'He splits in two at half health, and then attacks more often.',
    tr: 'Yarı canda ikiye bölünür ve daha sık saldırır.',
    ar: 'ينقسم إلى اثنين عند نصف الصحة، ثم يهاجم أكثر.',
    uk: "Він розділяється навпіл при половині здоров'я і атакує частіше.",
    es: 'Se divide en dos a la mitad de la vida y ataca más a menudo.',
    id: 'Terbelah dua saat setengah nyawa, lalu menyerang lebih sering.'
  },
  'tip.owl': {
    en: 'She eats letters: some are missing in the German words.',
    tr: 'Harfleri yer: Almanca kelimelerde bazıları eksiktir.',
    ar: 'تأكل الحروف: بعضها مفقود في الكلمات الألمانية.',
    uk: 'Вона їсть літери: деякі пропущені в німецьких словах.',
    es: 'Come letras: algunas faltan en las palabras alemanas.',
    id: 'Memakan huruf: beberapa huruf hilang dari kata-kata Jerman.'
  },
  'tip.dragon': {
    en: 'He eats your mistakes: every wrong answer heals him.',
    tr: 'Hatalarınızı yer: her yanlış cevap onu iyileştirir.',
    ar: 'يتغذى على أخطائك: كل إجابة خاطئة تشفيه.',
    uk: 'Він поїдає ваші помилки: кожна неправильна відповідь зцілює його.',
    es: 'Se alimenta de tus errores: cada respuesta incorrecta lo cura.',
    id: 'Memakan kesalahanmu: setiap jawaban salah menyembuhkannya.'
  },
  'tip.kraken': {
    en: 'It holds your last attack: change your attack every turn.',
    tr: 'Son saldırını tutar: her turda saldırını değiştir.',
    ar: 'يحتجز هجومك الأخير: غيّر هجومك كل دور.',
    uk: 'Він тримає вашу останню атаку: змінюйте атаку кожен хід.',
    es: 'Retiene tu último ataque: cambia tu ataque cada turno.',
    id: 'Menahan serangan terakhirmu: ubah serangan setiap giliran.'
  },
  'tip.clock': {
    en: 'His clock is ticking: every question has a time limit.',
    tr: 'Saati işliyor: her sorunun süre sınırı var.',
    ar: 'ساعته تدق: كل سؤال له حد زمني.',
    uk: 'Його годинник цокає: кожне питання має обмеження часу.',
    es: 'Su reloj corre: cada pregunta tiene un límite de tiempo.',
    id: 'Jamnya berdetak: setiap pertanyaan punya batas waktu.'
  },
  'tip.yeti': {
    en: 'A wrong answer freezes your strong attacks for 2 turns.',
    tr: 'Yanlış cevap güçlü saldırıları 2 tur dondurur.',
    ar: 'إجابة خاطئة تجمّد هجماتك القوية لمدة دورتين.',
    uk: 'Неправильна відповідь заморожує сильні атаки на 2 ходи.',
    es: 'Una respuesta incorrecta congela tus ataques fuertes por 2 turnos.',
    id: 'Jawaban salah membekukan serangan kuatmu selama 2 giliran.'
  },
  'tip.tome': {
    en: 'A grammar curse: quick hits and blocks are grammar questions.',
    tr: 'Gramer laneti: hızlı vuruşlar ve savunmalar gramer sorusudur.',
    ar: 'لعنة نحوية: الضربات السريعة والصد أسئلة نحوية.',
    uk: 'Граматичне прокляття: швидкі удари та блоки — граматичні питання.',
    es: 'Maldición gramatical: los golpes rápidos y bloqueos son preguntas de gramática.',
    id: 'Kutukan tata bahasa: serangan cepat dan blokir berupa soal tata bahasa.'
  },
  'tip.golem': {
    en: 'Rock armour: half damage. Block an attack to break it for 2 turns.',
    tr: 'Kaya zırhı: yarım hasar. Saldırı engelleyerek 2 tur kır.',
    ar: 'درع صخري: نصف الضرر. اصد هجوماً لكسره لمدة دورتين.',
    uk: "Кам'яна броня: половина шкоди. Заблокуйте атаку, щоб зламати її на 2 ходи.",
    es: 'Armadura de roca: la mitad del daño. Bloquea para romperla por 2 turnos.',
    id: 'Baju besi batu: setengah kerusakan. Blokir serangan untuk menghancurkannya selama 2 giliran.'
  },
  'tip.emperor': {
    en: 'He steals articles: type them, or your hit does nothing. At half health he gets faster.',
    tr: 'Artikelleri çalar: yaz, yoksa vuruşun işe yaramaz. Yarı canda hızlanır.',
    ar: 'يسرق أدوات التعريف: اكتبها وإلا ضربتك بلا فائدة. عند نصف الصحة يصبح أسرع.',
    uk: "Він краде артиклі: пишіть їх, інакше удар не діє. При половині здоров'я стає швидшим.",
    es: 'Roba artículos: escríbelos o tu golpe no hará nada. A la mitad de la vida es más rápido.',
    id: 'Mencuri artikel: ketik artikel, atau seranganmu tidak berefek. Saat setengah nyawa, dia lebih cepat.'
  },

  /* ---- Time limits labels ---- */
  'time.normal': {
    en: 'normal',
    tr: 'normal',
    ar: 'عادي',
    uk: 'звичайний',
    es: 'normal',
    id: 'normal'
  },
  'time.long': {
    en: 'long',
    tr: 'uzun',
    ar: 'طويل',
    uk: 'довгий',
    es: 'largo',
    id: 'lama'
  },
  'time.off': {
    en: 'off',
    tr: 'kapalı',
    ar: 'إيقاف',
    uk: 'вимк',
    es: 'no',
    id: 'mati'
  },

  /* ---- Attack names and descriptions ---- */
  'atk.quick.name': {
    en: 'Quick',
    tr: 'Hızlı',
    ar: 'سريع',
    uk: 'Швидка',
    es: 'Rápido',
    id: 'Cepat'
  },
  'atk.quick.how': {
    en: 'Choose the answer',
    tr: 'Cevabı seç',
    ar: 'اختر الإجابة',
    uk: 'Обери відповідь',
    es: 'Elige la respuesta',
    id: 'Pilih jawaban'
  },
  'atk.strong.name': {
    en: 'Strong',
    tr: 'Güçlü',
    ar: 'قوي',
    uk: 'Сильна',
    es: 'Fuerte',
    id: 'Kuat'
  },
  'atk.strong.how': {
    en: 'Write in German',
    tr: 'Almanca yaz',
    ar: 'اكتب بالألمانية',
    uk: 'Напиши німецькою',
    es: 'Escribe en alemán',
    id: 'Tulis dalam bahasa Jerman'
  },
  'atk.special.name': {
    en: 'Special',
    tr: 'Özel',
    ar: 'خاص',
    uk: 'Спеціальна',
    es: 'Especial',
    id: 'Spesial'
  },
  'atk.special.how': {
    en: 'Build a sentence',
    tr: 'Cümle kur',
    ar: 'ابنِ جملة',
    uk: 'Склади речення',
    es: 'Construye una frase',
    id: 'Susun kalimat'
  },
  'atk.blitz.name': {
    en: 'Blitz',
    tr: 'Blitz',
    ar: 'بليتز',
    uk: 'Бліц',
    es: 'Blitz',
    id: 'Blitz'
  },
  'atk.blitz.how': {
    en: '3 rapid-fire questions',
    tr: '3 hızlı soru',
    ar: '3 أسئلة سريعة',
    uk: '3 швидких питання',
    es: '3 preguntas rápidas',
    id: '3 pertanyaan cepat'
  },

  /* ---- Battle messages ---- */
  faintMsg: {
    en: 'You fainted and woke up at the entrance with full HP.',
    tr: 'Bayıldın ve tam HP ile girişte uyandın.',
    ar: 'أُغمي عليك واستيقظت عند المدخل بصحة كاملة.',
    uk: 'Ви знепритомніли і прокинулися біля входу з повним HP.',
    es: 'Te desmayaste y despertaste en la entrada con HP lleno.',
    id: 'Kamu pingsan dan bangun di pintu masuk dengan HP penuh.'
  },
  faintMissedWords: {
    en: 'You fainted and woke up at the entrance with full HP. Words you missed will appear more often.',
    tr: 'Bayıldın ve tam HP ile girişte uyandın. Kaçırdığın kelimeler daha sık çıkacak.',
    ar: 'أُغمي عليك واستيقظت عند المدخل بصحة كاملة. الكلمات التي أخطأت فيها ستظهر أكثر.',
    uk: "Ви знепритомніли і прокинулися біля входу з повним HP. Пропущені слова з'являтимуться частіше.",
    es: 'Te desmayaste y despertaste en la entrada con HP lleno. Las palabras que fallaste aparecerán más.',
    id: 'Kamu pingsan dan bangun di pintu masuk dengan HP penuh. Kata yang salah akan muncul lebih sering.'
  },
  faintOffice: {
    en: 'You fainted and woke up at the entrance with full HP. Have a coffee first.',
    tr: 'Bayıldın ve tam HP ile girişte uyandın. Önce bir kahve iç.',
    ar: 'أُغمي عليك واستيقظت عند المدخل بصحة كاملة. اشرب قهوة أولاً.',
    uk: 'Ви знепритомніли і прокинулися біля входу з повним HP. Спочатку випийте каву.',
    es: 'Te desmayaste y despertaste en la entrada con HP lleno. Tómate un café primero.',
    id: 'Kamu pingsan dan bangun di pintu masuk dengan HP penuh. Minum kopi dulu.'
  },
  faintJungle: {
    en: 'You fainted, and Rangerin Luisa brought you back to the campfire. Your HP is full.',
    tr: "Bayıldın ve Rangerin Luisa seni kamp ateşine geri getirdi. HP'n tam.",
    ar: 'أُغمي عليك وأعادتك الحارسة لويزا إلى نار المخيم. صحتك كاملة.',
    uk: 'Ви знепритомніли, і рейнджерка Луїза повернула вас до вогнища. HP повний.',
    es: 'Te desmayaste y la ranger Luisa te llevó a la fogata. Tu HP está lleno.',
    id: 'Kamu pingsan dan Ranger Luisa membawamu ke api unggun. HP-mu penuh.'
  },
  faintCave: {
    en: 'You fainted in the cave and woke up in front of your house with full HP. You kept your coins.',
    tr: 'Mağarada bayıldın ve evin önünde tam HP ile uyandın. Altınların sende.',
    ar: 'أُغمي عليك في الكهف واستيقظت أمام منزلك بصحة كاملة. احتفظت بعملاتك.',
    uk: 'Ви знепритомніли в печері та прокинулися перед будинком з повним HP. Монети залишилися.',
    es: 'Te desmayaste en la cueva y despertaste frente a tu casa con HP lleno. Conservaste tus monedas.',
    id: 'Kamu pingsan di gua dan bangun di depan rumahmu dengan HP penuh. Koinmu tetap aman.'
  },
  winXpCoins: {
    en: '+{g} XP, +{au} coins.',
    tr: '+{g} XP, +{au} altın.',
    ar: '+{g} خبرة، +{au} عملة.',
    uk: '+{g} досвіду, +{au} монет.',
    es: '+{g} XP, +{au} monedas.',
    id: '+{g} XP, +{au} koin.'
  },
  droppedItem: {
    en: 'It dropped: {item}.',
    tr: 'Düşürdüğü: {item}.',
    ar: 'أسقطت: {item}.',
    uk: 'Випало: {item}.',
    es: 'Soltó: {item}.',
    id: 'Menjatuhkan: {item}.'
  },
  reachedLevel: {
    en: 'You reached level {lv}, HP restored, +1 skill point! The next level needs {xp} XP.',
    tr: 'Seviye {lv}! HP yenilendi, +1 yetenek puanı! Sonraki seviye {xp} XP gerektirir.',
    ar: 'وصلت للمستوى {lv}، تم استعادة HP، +1 نقطة مهارة! المستوى التالي يحتاج {xp} خبرة.',
    uk: 'Ви досягли рівня {lv}, HP відновлено, +1 очко навичок! Наступний рівень потребує {xp} досвіду.',
    es: '¡Alcanzaste el nivel {lv}, HP restaurado, +1 punto! El siguiente nivel necesita {xp} XP.',
    id: 'Mencapai level {lv}, HP dipulihkan, +1 poin skill! Level berikutnya butuh {xp} XP.'
  },
  blockedArmour: {
    en: 'Blocked, and the armour breaks! Now hit hard.',
    tr: 'Engellendi ve zırh kırıldı! Şimdi sert vur.',
    ar: 'تم الصد وتحطم الدرع! اضرب بقوة الآن.',
    uk: 'Заблоковано, і броня зламалася! Тепер бий сильно.',
    es: '¡Bloqueado y la armadura se rompe! Ahora golpea fuerte.',
    id: 'Diblokir dan baju besinya pecah! Sekarang serang keras.'
  },
  blockedCounter: {
    en: 'Blocked, and you hit back!',
    tr: 'Engellendi ve sen de vurdun!',
    ar: 'تم الصد وضربت بالمقابل!',
    uk: 'Заблоковано, і ви вдарили у відповідь!',
    es: '¡Bloqueado y contraatacas!',
    id: 'Diblokir dan kamu membalas!'
  },
  poisonMsg: {
    en: 'The poison costs you {d} HP.',
    tr: 'Zehir sana {d} HP kaybettirdi.',
    ar: 'السم كلفك {d} نقطة صحة.',
    uk: 'Отрута коштувала вам {d} HP.',
    es: 'El veneno te cuesta {d} HP.',
    id: 'Racun membuatmu kehilangan {d} HP.'
  },
  noWordsYet: {
    en: 'You have no words to fight with yet. Learn from a villager with an exclamation mark first.',
    tr: 'Henüz savaşacak kelimelerin yok. Önce ünlem işaretli bir köylüden öğren.',
    ar: 'ليس لديك كلمات للقتال بعد. تعلم من قروي بعلامة تعجب أولاً.',
    uk: 'У вас ще немає слів для бою. Спершу вчіться у жителя зі знаком оклику.',
    es: 'Aún no tienes palabras para luchar. Aprende primero de un aldeano con signo de exclamación.',
    id: 'Kamu belum punya kata untuk bertarung. Belajar dari penduduk dengan tanda seru dulu.'
  },
  frozenTurns: {
    en: 'Frozen for {n} turn(s)',
    tr: '{n} tur donduruldu',
    ar: 'مجمّد لمدة {n} دور',
    uk: 'Заморожено на {n} хід',
    es: 'Congelado por {n} turno(s)',
    id: 'Beku selama {n} giliran'
  },
  chargeCount: {
    en: 'Charge: {n} of {need}',
    tr: 'Şarj: {n}/{need}',
    ar: 'شحن: {n} من {need}',
    uk: 'Заряд: {n} з {need}',
    es: 'Carga: {n} de {need}',
    id: 'Isi: {n} dari {need}'
  },
  streakCount: {
    en: 'Streak: {n} of {need}',
    tr: 'Seri: {n}/{need}',
    ar: 'سلسلة: {n} من {need}',
    uk: 'Серія: {n} з {need}',
    es: 'Racha: {n} de {need}',
    id: 'Streak: {n} dari {need}'
  },
  firstQuickHit: {
    en: 'First get one quick hit right',
    tr: 'Önce bir hızlı vuruş doğru yap',
    ar: 'أولاً أصب ضربة سريعة واحدة',
    uk: 'Спершу влучіть одним швидким ударом',
    es: 'Primero acierta un golpe rápido',
    id: 'Dapatkan satu serangan cepat yang benar dulu'
  },
  finishLessons: {
    en: 'Finish the lessons here first',
    tr: 'Önce buradaki dersleri bitir',
    ar: 'أنهِ الدروس هنا أولاً',
    uk: 'Спершу закінчіть уроки тут',
    es: 'Termina las lecciones aquí primero',
    id: 'Selesaikan pelajaran di sini dulu'
  },
  heldThisTurn: {
    en: 'Held this turn',
    tr: 'Bu tur tutuldu',
    ar: 'محتجز هذا الدور',
    uk: 'Утримано цей хід',
    es: 'Retenido este turno',
    id: 'Ditahan giliran ini'
  },
  gotAway: {
    en: 'You got away.',
    tr: 'Kaçtın.',
    ar: 'هربت.',
    uk: 'Ви втекли.',
    es: 'Escapaste.',
    id: 'Kamu kabur.'
  },
  helperWeakened: {
    en: 'Your {f} already weakened him.',
    tr: '{f} onu zaten zayıflattı.',
    ar: '{f} أضعفه بالفعل.',
    uk: 'Ваш {f} вже послабив його.',
    es: 'Tu {f} ya lo debilitó.',
    id: '{f} sudah melemahkannya.'
  },
  friendHas: {
    en: 'friend has',
    tr: 'arkadaşın',
    ar: 'صديقك',
    uk: 'друг',
    es: 'amigo ha',
    id: 'temanmu telah'
  },
  friendsHave: {
    en: 'friends have',
    tr: 'arkadaşların',
    ar: 'أصدقاؤك',
    uk: 'друзі',
    es: 'amigos han',
    id: 'teman-temanmu telah'
  },
  tutorialHint: {
    en: 'Choose the right answer to attack. A wrong answer costs HP.',
    tr: 'Saldırmak için doğru cevabı seç. Yanlış cevap HP kaybettirir.',
    ar: 'اختر الإجابة الصحيحة للهجوم. إجابة خاطئة تكلفك HP.',
    uk: 'Обери правильну відповідь для атаки. Неправильна відповідь коштує HP.',
    es: 'Elige la respuesta correcta para atacar. Una respuesta incorrecta cuesta HP.',
    id: 'Pilih jawaban yang benar untuk menyerang. Jawaban salah mengurangi HP.'
  },
  correctStreak: {
    en: 'Correct! {n} in a row, your attack grows.',
    tr: 'Doğru! {n} üst üste, saldırın güçleniyor.',
    ar: 'صحيح! {n} على التوالي، هجومك يقوى.',
    uk: 'Правильно! {n} поспіль, атака зростає.',
    es: '¡Correcto! {n} seguidos, tu ataque crece.',
    id: 'Benar! {n} berturut-turut, seranganmu bertambah.'
  },
  ateYourMistake: {
    en: '{n} ate your mistake and won back some HP.',
    tr: '{n} hatanı yedi ve biraz HP geri kazandı.',
    ar: '{n} أكل خطأك واستعاد بعض الصحة.',
    uk: "{n} з'їв вашу помилку і відновив трохи HP.",
    es: '{n} se comió tu error y recuperó algo de HP.',
    id: '{n} memakan kesalahanmu dan mendapatkan kembali HP.'
  },
  splitTwo: {
    en: '{n} splits in two! Now they attack every 2 turns.',
    tr: '{n} ikiye bölündü! Artık her 2 turda saldırıyorlar.',
    ar: '{n} انقسم إلى اثنين! الآن يهاجمون كل دورتين.',
    uk: '{n} розділився навпіл! Тепер атакують кожні 2 ходи.',
    es: '¡{n} se divide en dos! Ahora atacan cada 2 turnos.',
    id: '{n} terbelah dua! Sekarang menyerang setiap 2 giliran.'
  },
  furious: {
    en: '{n} is furious! Now he attacks every 2 turns.',
    tr: '{n} öfkeli! Artık her 2 turda saldırıyor.',
    ar: '{n} غاضب! الآن يهاجم كل دورتين.',
    uk: '{n} у люті! Тепер він атакує кожні 2 ходи.',
    es: '¡{n} está furioso! Ahora ataca cada 2 turnos.',
    id: '{n} marah besar! Sekarang menyerang setiap 2 giliran.'
  },
  armourClosed: {
    en: 'The armour has closed again.',
    tr: 'Zırh tekrar kapandı.',
    ar: 'الدرع أُغلق مجدداً.',
    uk: 'Броня знову закрилася.',
    es: 'La armadura se ha cerrado de nuevo.',
    id: 'Baju besinya menutup lagi.'
  },
  rescued: {
    en: 'Rescued!',
    tr: 'Kurtarıldı!',
    ar: 'تم الإنقاذ!',
    uk: 'Врятовано!',
    es: '¡Rescatado!',
    id: 'Diselamatkan!'
  },
  foundPotion: {
    en: 'You found a potion.',
    tr: 'Bir iksir buldun.',
    ar: 'وجدت جرعة.',
    uk: 'Ви знайшли зілля.',
    es: 'Encontraste una poción.',
    id: 'Kamu menemukan ramuan.'
  },
  foundGlass: {
    en: 'You found a magnifying glass.',
    tr: 'Bir büyüteç buldun.',
    ar: 'وجدت عدسة مكبرة.',
    uk: 'Ви знайшли лупу.',
    es: 'Encontraste una lupa.',
    id: 'Kamu menemukan kaca pembesar.'
  },
  gotPotionsGlasses: {
    en: 'You got 2 potions and 2 magnifying glasses.',
    tr: '2 iksir ve 2 büyüteç kazandın.',
    ar: 'حصلت على جرعتين وعدستين مكبرتين.',
    uk: 'Ви отримали 2 зілля та 2 лупи.',
    es: 'Obtuviste 2 pociones y 2 lupas.',
    id: 'Kamu mendapat 2 ramuan dan 2 kaca pembesar.'
  },
  levelComplete: {
    en: '{level} complete!',
    tr: '{level} tamamlandı!',
    ar: 'اكتمل {level}!',
    uk: '{level} завершено!',
    es: '¡{level} completado!',
    id: '{level} selesai!'
  },
  welcomeTown: {
    en: 'Welcome to the market town. Go into a shop through its door.',
    tr: 'Çarşıya hoş geldin. Kapısından bir dükkâna gir.',
    ar: 'مرحباً في بلدة السوق. ادخل متجراً من بابه.',
    uk: 'Ласкаво просимо до міста. Зайдіть у крамницю через двері.',
    es: 'Bienvenido al pueblo. Entra en una tienda por su puerta.',
    id: 'Selamat datang di kota pasar. Masuk toko melalui pintunya.'
  },
  arrivedArea: {
    en: 'You have arrived in {area}. Level {level}.',
    tr: '{area} bölgesine vardın. Seviye {level}.',
    ar: 'وصلت إلى {area}. المستوى {level}.',
    uk: 'Ви прибули в {area}. Рівень {level}.',
    es: 'Has llegado a {area}. Nivel {level}.',
    id: 'Kamu tiba di {area}. Level {level}.'
  },
  blitzResult: {
    en: 'Blitz: {h} of {total} correct.',
    tr: 'Blitz: {h}/{total} doğru.',
    ar: 'بليتز: {h} من {total} صحيح.',
    uk: 'Бліц: {h} з {total} правильних.',
    es: 'Blitz: {h} de {total} correctos.',
    id: 'Blitz: {h} dari {total} benar.'
  },
  perfectBlitz: {
    en: 'Perfect blitz!',
    tr: 'Mükemmel blitz!',
    ar: 'بليتز مثالي!',
    uk: 'Ідеальний бліц!',
    es: '¡Blitz perfecto!',
    id: 'Blitz sempurna!'
  },
  blitzProgress: {
    en: 'Blitz {round}/{total}',
    tr: 'Blitz {round}/{total}',
    ar: 'بليتز {round}/{total}',
    uk: 'Бліц {round}/{total}',
    es: 'Blitz {round}/{total}',
    id: 'Blitz {round}/{total}'
  },
  next: {
    en: 'Next!',
    tr: 'Sonraki!',
    ar: 'التالي!',
    uk: 'Далі!',
    es: '¡Siguiente!',
    id: 'Berikutnya!'
  },

  /* ---- Questions / block ---- */
  monsterAttacks: {
    en: '{n} attacks! Answer to block.',
    tr: '{n} saldırıyor! Engellemek için cevapla.',
    ar: '{n} يهاجم! أجب للصد.',
    uk: '{n} атакує! Відповідай, щоб заблокувати.',
    es: '¡{n} ataca! Responde para bloquear.',
    id: '{n} menyerang! Jawab untuk memblokir.'
  },
  potionCount: {
    en: 'Potion ({n})',
    tr: 'İksir ({n})',
    ar: 'جرعة ({n})',
    uk: 'Зілля ({n})',
    es: 'Poción ({n})',
    id: 'Ramuan ({n})'
  },
  glassCount: {
    en: 'Magnifying glass ({n})',
    tr: 'Büyüteç ({n})',
    ar: 'عدسة مكبرة ({n})',
    uk: 'Лупа ({n})',
    es: 'Lupa ({n})',
    id: 'Kaca pembesar ({n})'
  },

  /* ---- Quest completion ---- */
  allQuestsComplete: {
    en: 'All daily quests complete! +{bonus} coins. Streak: {streak} days!',
    tr: 'Tüm günlük görevler tamamlandı! +{bonus} altın. Seri: {streak} gün!',
    ar: 'اكتملت جميع المهام اليومية! +{bonus} عملة. سلسلة: {streak} يوم!',
    uk: 'Усі щоденні завдання виконано! +{bonus} монет. Серія: {streak} днів!',
    es: '¡Todas las misiones diarias completadas! +{bonus} monedas. Racha: {streak} días!',
    id: 'Semua misi harian selesai! +{bonus} koin. Streak: {streak} hari!'
  },

  /* ---- Writing kinds ---- */
  'write.form': {
    en: 'Write the verb in the right form',
    tr: 'Fiili doğru biçimde yaz',
    ar: 'اكتب الفعل بالشكل الصحيح',
    uk: 'Напишіть дієслово у правильній формі',
    es: 'Escribe el verbo en la forma correcta',
    id: 'Tulis kata kerja dalam bentuk yang benar'
  },
  'write.ending': {
    en: 'Complete the word in brackets with the right ending',
    tr: 'Parantez içindeki kelimeyi doğru sonekle tamamla',
    ar: 'أكمل الكلمة بين الأقواس بالنهاية الصحيحة',
    uk: 'Доповніть слово в дужках правильним закінченням',
    es: 'Completa la palabra entre paréntesis con la terminación correcta',
    id: 'Lengkapi kata dalam kurung dengan akhiran yang benar'
  },
  'write.prep': {
    en: 'Write the missing preposition',
    tr: 'Eksik edatı yaz',
    ar: 'اكتب حرف الجر المفقود',
    uk: 'Напишіть відсутній прийменник',
    es: 'Escribe la preposición que falta',
    id: 'Tulis kata depan yang hilang'
  },
  'write.join': {
    en: 'Join the sentences with the word in brackets',
    tr: 'Cümleleri parantez içindeki kelimeyle birleştir',
    ar: 'اربط الجمل بالكلمة بين الأقواس',
    uk: "З'єднайте речення словом у дужках",
    es: 'Une las frases con la palabra entre paréntesis',
    id: 'Gabungkan kalimat dengan kata dalam kurung'
  },
  'write.change': {
    en: 'Rewrite the sentence',
    tr: 'Cümleyi yeniden yaz',
    ar: 'أعد كتابة الجملة',
    uk: 'Перепишіть речення',
    es: 'Reescribe la frase',
    id: 'Tulis ulang kalimat'
  },
  'write.fix': {
    en: 'Find the mistake and write the whole sentence correctly',
    tr: 'Hatayı bul ve tüm cümleyi doğru yaz',
    ar: 'جد الخطأ واكتب الجملة كاملة بشكل صحيح',
    uk: 'Знайдіть помилку і напишіть все речення правильно',
    es: 'Encuentra el error y escribe la frase completa correctamente',
    id: 'Temukan kesalahan dan tulis seluruh kalimat dengan benar'
  },
  'write.opposite': {
    en: 'Write the opposite',
    tr: 'Zıttını yaz',
    ar: 'اكتب العكس',
    uk: 'Напишіть протилежне',
    es: 'Escribe lo opuesto',
    id: 'Tulis kebalikannya'
  },
  'write.word': {
    en: 'Which word is it? Write nouns with der, die or das',
    tr: 'Hangi kelime? İsimleri der, die veya das ile yaz',
    ar: 'أي كلمة؟ اكتب الأسماء مع der أو die أو das',
    uk: 'Яке це слово? Пишіть іменники з der, die або das',
    es: '¿Qué palabra es? Escribe sustantivos con der, die o das',
    id: 'Kata apa? Tulis kata benda dengan der, die atau das'
  },

  /* ---- Boost descriptions ---- */
  'boost.a': {
    en: 'attack +25%',
    tr: 'saldırı +%25',
    ar: 'هجوم +25%',
    uk: 'атака +25%',
    es: 'ataque +25%',
    id: 'serangan +25%'
  },
  'boost.b': {
    en: 'attack +50%',
    tr: 'saldırı +%50',
    ar: 'هجوم +50%',
    uk: 'атака +50%',
    es: 'ataque +50%',
    id: 'serangan +50%'
  },
  'boost.c': {
    en: 'coins +50%',
    tr: 'altın +%50',
    ar: 'عملات +50%',
    uk: 'монети +50%',
    es: 'monedas +50%',
    id: 'koin +50%'
  },
  'boost.h': {
    en: '5 HP per right answer',
    tr: 'doğru cevap başına 5 HP',
    ar: '5 نقاط صحة لكل إجابة صحيحة',
    uk: '5 HP за правильну відповідь',
    es: '5 HP por respuesta correcta',
    id: '5 HP per jawaban benar'
  },
  'boost.x': {
    en: 'XP +50%',
    tr: 'XP +%50',
    ar: 'خبرة +50%',
    uk: 'досвід +50%',
    es: 'XP +50%',
    id: 'XP +50%'
  },
  'boost.s': {
    en: 'first mistake blocked',
    tr: 'ilk hata engellenir',
    ar: 'الخطأ الأول محجوب',
    uk: 'перша помилка заблокована',
    es: 'primer error bloqueado',
    id: 'kesalahan pertama diblokir'
  },
  'boost.k': {
    en: 'double streak bonus',
    tr: 'çift seri bonusu',
    ar: 'مضاعفة مكافأة السلسلة',
    uk: 'подвійний бонус серії',
    es: 'bono de racha doble',
    id: 'bonus streak ganda'
  },
  'boost.d': {
    en: 'damage taken -30%',
    tr: 'alınan hasar -%30',
    ar: 'الضرر المتلقى -30%',
    uk: 'отримана шкода -30%',
    es: 'daño recibido -30%',
    id: 'kerusakan diterima -30%'
  },
  'boost.g': {
    en: 'grammar attacks +50%',
    tr: 'gramer saldırıları +%50',
    ar: 'هجمات القواعد +50%',
    uk: 'граматичні атаки +50%',
    es: 'ataques de gramática +50%',
    id: 'serangan tata bahasa +50%'
  },
  'boost.w': {
    en: 'word attacks +50%',
    tr: 'kelime saldırıları +%50',
    ar: 'هجمات الكلمات +50%',
    uk: 'словникові атаки +50%',
    es: 'ataques de vocabulario +50%',
    id: 'serangan kata +50%'
  },
  'boost.m': {
    en: 'max HP +30',
    tr: 'maks HP +30',
    ar: 'الصحة القصوى +30',
    uk: 'макс HP +30',
    es: 'HP máximo +30',
    id: 'HP maks +30'
  },
  'boost.r': {
    en: '12 HP after each win',
    tr: 'her galibiyetten sonra 12 HP',
    ar: '12 نقطة صحة بعد كل فوز',
    uk: '12 HP після кожної перемоги',
    es: '12 HP tras cada victoria',
    id: '12 HP setelah setiap kemenangan'
  },
  'boost.e': {
    en: 'monsters start with 15% less HP',
    tr: 'canavarlar %15 daha az HP ile başlar',
    ar: 'الوحوش تبدأ بـ15% صحة أقل',
    uk: 'монстри починають з на 15% менше HP',
    es: 'los monstruos empiezan con 15% menos HP',
    id: 'monster mulai dengan 15% lebih sedikit HP'
  },
  'boost.l': {
    en: 'monsters always drop an item',
    tr: 'canavarlar her zaman eşya düşürür',
    ar: 'الوحوش تُسقط دائماً غنيمة',
    uk: 'монстри завжди скидають предмет',
    es: 'los monstruos siempre sueltan un objeto',
    id: 'monster selalu menjatuhkan barang'
  },
  'boost.o': {
    en: 'one wrong answer removed',
    tr: 'bir yanlış cevap kaldırıldı',
    ar: 'إزالة إجابة خاطئة واحدة',
    uk: 'одну неправильну відповідь прибрано',
    es: 'una respuesta incorrecta eliminada',
    id: 'satu jawaban salah dihapus'
  },
  'boost.v': {
    en: 'one rescue from fainting',
    tr: 'bayılmaktan bir kurtarma',
    ar: 'إنقاذ واحد من الإغماء',
    uk: 'одне порятунок від знепритомнення',
    es: 'un rescate al desmayarte',
    id: 'satu penyelamatan dari pingsan'
  },

  /* ---- Item names ---- */
  'item.perl': {
    en: 'slime pearl',
    tr: 'balçık incisi',
    ar: 'لؤلؤة الوحل',
    uk: 'слизова перлина',
    es: 'perla de baba',
    id: 'mutiara lendir'
  },
  'item.pilz': {
    en: 'mushroom',
    tr: 'mantar',
    ar: 'فطر',
    uk: 'гриб',
    es: 'champiñón',
    id: 'jamur'
  },
  'item.kral': {
    en: 'claw',
    tr: 'pençe',
    ar: 'مخلب',
    uk: 'кіготь',
    es: 'garra',
    id: 'cakar'
  },
  'item.late': {
    en: 'ghost lantern',
    tr: 'hayalet feneri',
    ar: 'فانوس الأشباح',
    uk: 'примарний ліхтар',
    es: 'linterna fantasma',
    id: 'lentera hantu'
  },
  'item.musc': {
    en: 'shell',
    tr: 'deniz kabuğu',
    ar: 'صدفة',
    uk: 'мушля',
    es: 'concha',
    id: 'kerang'
  },
  'item.seit': {
    en: 'magic page',
    tr: 'sihirli sayfa',
    ar: 'صفحة سحرية',
    uk: 'чарівна сторінка',
    es: 'página mágica',
    id: 'halaman ajaib'
  },
  'item.edel': {
    en: 'gemstone',
    tr: 'değerli taş',
    ar: 'حجر كريم',
    uk: 'дорогоцінний камінь',
    es: 'piedra preciosa',
    id: 'batu permata'
  },
  'item.ei': {
    en: 'egg',
    tr: 'yumurta',
    ar: 'بيضة',
    uk: 'яйце',
    es: 'huevo',
    id: 'telur'
  },
  'item.woll': {
    en: 'sack of wool',
    tr: 'yün çuvalı',
    ar: 'كيس صوف',
    uk: 'мішок вовни',
    es: 'saco de lana',
    id: 'karung wol'
  },
  'item.milc': {
    en: 'bottle of milk',
    tr: 'süt şişesi',
    ar: 'زجاجة حليب',
    uk: 'пляшка молока',
    es: 'botella de leche',
    id: 'botol susu'
  },
  'item.pot': {
    en: 'potion',
    tr: 'iksir',
    ar: 'جرعة',
    uk: 'зілля',
    es: 'poción',
    id: 'ramuan'
  },
  'item.lup': {
    en: 'magnifying glass',
    tr: 'büyüteç',
    ar: 'عدسة مكبرة',
    uk: 'лупа',
    es: 'lupa',
    id: 'kaca pembesar'
  },

  /* ---- Writing level toast ---- */
  writingLevelUp: {
    en: 'Your writing is now {level}. The tasks get harder.',
    tr: 'Yazma seviyen artık {level}. Görevler zorlaşıyor.',
    ar: 'مستوى كتابتك الآن {level}. المهام تصبح أصعب.',
    uk: 'Ваш рівень письма тепер {level}. Завдання стають складнішими.',
    es: 'Tu escritura es ahora {level}. Las tareas se ponen más difíciles.',
    id: 'Tingkat menulismu sekarang {level}. Tugas menjadi lebih sulit.'
  },

  /* ---- Lock / travel messages ---- */
  placeLocked: {
    en: 'That place is still locked.',
    tr: 'O yer hâlâ kilitli.',
    ar: 'هذا المكان لا يزال مغلقاً.',
    uk: 'Це місце ще заблоковано.',
    es: 'Ese lugar aún está bloqueado.',
    id: 'Tempat itu masih terkunci.'
  },
  lockMarkt: {
    en: 'Finish the first steps with the people of Das Dorf.',
    tr: 'Das Dorf halkıyla ilk adımları tamamla.',
    ar: 'أكمل الخطوات الأولى مع أهل Das Dorf.',
    uk: 'Завершіть перші кроки з людьми Das Dorf.',
    es: 'Completa los primeros pasos con la gente de Das Dorf.',
    id: 'Selesaikan langkah pertama dengan penduduk Das Dorf.'
  },
  lockDschungel: {
    en: 'Beat the boss of Das Dorf and enter Der Wald.',
    tr: "Das Dorf bosunu yen ve Der Wald'a gir.",
    ar: 'اهزم رئيس Das Dorf وادخل Der Wald.',
    uk: 'Переможіть боса Das Dorf і увійдіть у Der Wald.',
    es: 'Derrota al jefe de Das Dorf y entra a Der Wald.',
    id: 'Kalahkan bos Das Dorf dan masuk ke Der Wald.'
  },
  lockCity: {
    en: 'Beat the boss of Der Wald and enter Die Burg.',
    tr: "Der Wald bosunu yen ve Die Burg'a gir.",
    ar: 'اهزم رئيس Der Wald وادخل Die Burg.',
    uk: 'Переможіть боса Der Wald і увійдіть у Die Burg.',
    es: 'Derrota al jefe de Der Wald y entra a Die Burg.',
    id: 'Kalahkan bos Der Wald dan masuk ke Die Burg.'
  },
  lockBuero: {
    en: 'Beat the boss of Die Burg and reach level A2.',
    tr: 'Die Burg bosunu yen ve A2 seviyesine ulaş.',
    ar: 'اهزم رئيس Die Burg وصل إلى المستوى A2.',
    uk: 'Переможіть боса Die Burg і досягніть рівня A2.',
    es: 'Derrota al jefe de Die Burg y alcanza el nivel A2.',
    id: 'Kalahkan bos Die Burg dan capai level A2.'
  },

  /* ---- Tutorial ---- */
  newsMarkt: {
    en: 'Die Marktstadt is open! Walk west out of Das Dorf, or use the World map.',
    tr: "Die Marktstadt açıldı! Das Dorf'tan batıya yürü veya Dünya haritasını kullan.",
    ar: 'Die Marktstadt مفتوحة! امشِ غرباً أو استخدم خريطة العالم.',
    uk: 'Die Marktstadt відкрито! Йди на захід або скористайся картою світу.',
    es: '¡Die Marktstadt está abierta! Camina al oeste o usa el mapa.',
    id: 'Die Marktstadt terbuka! Jalan ke barat atau gunakan Peta dunia.'
  },
  newsDschungel: {
    en: 'Der Dschungel is open! Find it on the World map.',
    tr: 'Der Dschungel açıldı! Dünya haritasında bul.',
    ar: 'Der Dschungel مفتوح! جده على خريطة العالم.',
    uk: 'Der Dschungel відкрито! Знайди на карті світу.',
    es: '¡Der Dschungel está abierto! Encuéntralo en el mapa.',
    id: 'Der Dschungel terbuka! Temukan di Peta dunia.'
  },
  newsCity: {
    en: 'Six real cities are open! Travel there by train from the World map.',
    tr: 'Altı gerçek şehir açıldı! Dünya haritasından trenle git.',
    ar: 'ست مدن حقيقية مفتوحة! سافر بالقطار من خريطة العالم.',
    uk: 'Шість справжніх міст відкрито! Дістанься потягом з карти світу.',
    es: '¡Seis ciudades reales están abiertas! Viaja en tren desde el mapa.',
    id: 'Enam kota nyata terbuka! Pergi dengan kereta dari Peta dunia.'
  },
  newsSpeak: {
    en: 'The speaking exam hall is open! Use the Speak button at the top.',
    tr: 'Konuşma sınav salonu açıldı! Üstteki Konuş düğmesini kullan.',
    ar: 'قاعة اختبار المحادثة مفتوحة! استخدم زر تحدث في الأعلى.',
    uk: 'Зал усного іспиту відкрито! Натисни кнопку Говори вгорі.',
    es: '¡La sala del examen oral está abierta! Usa el botón Hablar arriba.',
    id: 'Aula ujian bicara terbuka! Gunakan tombol Bicara di atas.'
  },
  newsBuero: {
    en: 'Das Büro is open! Learn work words there. Find it on the World map.',
    tr: 'Das Büro açıldı! Orada iş kelimelerini öğren. Dünya haritasında bul.',
    ar: 'Das Büro مفتوح! تعلّم كلمات العمل هناك. جده على خريطة العالم.',
    uk: 'Das Büro відкрито! Вивчай робочі слова. Знайди на карті світу.',
    es: '¡Das Büro está abierto! Aprende palabras de trabajo. Encuéntralo en el mapa.',
    id: 'Das Büro terbuka! Pelajari kata kerja di sana. Temukan di Peta dunia.'
  },
  tutorialDone: {
    en: 'Well done, you know the basics! You got 10 coins. The yellow arrow always shows your next goal.',
    tr: 'Aferin, temelleri biliyorsun! 10 altın kazandın. Sarı ok her zaman hedefini gösterir.',
    ar: 'أحسنت! حصلت على 10 عملات. السهم الأصفر يشير دائماً لهدفك التالي.',
    uk: 'Молодець! Ти отримав 10 монет. Жовта стрілка завжди показує наступну ціль.',
    es: '¡Bien hecho! Conseguiste 10 monedas. La flecha amarilla muestra tu próximo objetivo.',
    id: 'Bagus! Dapat 10 koin. Panah kuning selalu menunjukkan tujuan berikutnya.'
  },
  tutorialSkipped: {
    en: 'Tutorial skipped. The yellow arrow always shows your next goal.',
    tr: 'Eğitim atlandı. Sarı ok her zaman hedefini gösterir.',
    ar: 'تم تخطي البرنامج التعليمي. السهم الأصفر يشير دائماً لهدفك.',
    uk: 'Навчання пропущено. Жовта стрілка завжди показує наступну ціль.',
    es: 'Tutorial saltado. La flecha amarilla muestra tu próximo objetivo.',
    id: 'Tutorial dilewati. Panah kuning selalu menunjukkan tujuan berikutnya.'
  },
  walkAround: {
    en: 'Walk around',
    tr: 'Etrafta dolaş',
    ar: 'تجوّل',
    uk: 'Прогуляйся',
    es: 'Camina',
    id: 'Jalan-jalan'
  },
  dragOrArrow: {
    en: 'Drag on the map or hold an arrow button.',
    tr: 'Haritada sürükle veya ok düğmesine bas.',
    ar: 'اسحب على الخريطة أو اضغط زر سهم.',
    uk: 'Проведи по карті або тримай кнопку стрілки.',
    es: 'Arrastra en el mapa o mantén un botón de flecha.',
    id: 'Geser di peta atau tahan tombol panah.'
  },
  useArrowsOrClick: {
    en: 'Use the arrow keys or WASD, or click a place on the map.',
    tr: 'Ok tuşları, WASD veya haritadaki bir yere tıkla.',
    ar: 'استخدم مفاتيح الأسهم أو WASD أو انقر على الخريطة.',
    uk: 'Використовуй стрілки, WASD або клікни на карті.',
    es: 'Usa las flechas, WASD o haz clic en el mapa.',
    id: 'Gunakan tombol panah, WASD, atau klik peta.'
  },
  learnFirstWords: {
    en: 'Learn your first words',
    tr: 'İlk kelimelerini öğren',
    ar: 'تعلّم كلماتك الأولى',
    uk: 'Вивчи перші слова',
    es: 'Aprende tus primeras palabras',
    id: 'Pelajari kata pertamamu'
  },
  followArrowTo: {
    en: 'Follow the yellow arrow and walk up to {name}.',
    tr: 'Sarı oku takip et ve {name} kişisine yaklaş.',
    ar: 'اتبع السهم الأصفر وامشِ إلى {name}.',
    uk: 'Слідуй за жовтою стрілкою і підійди до {name}.',
    es: 'Sigue la flecha amarilla y acércate a {name}.',
    id: 'Ikuti panah kuning dan dekati {name}.'
  },
  fightAMonster: {
    en: 'Fight a monster',
    tr: 'Bir canavarla savaş',
    ar: 'قاتل وحشاً',
    uk: 'Бийся з монстром',
    es: 'Lucha contra un monstruo',
    id: 'Lawan monster'
  },
  walkUpToMonster: {
    en: 'Walk up to the monster under the arrow. Right answers attack it.',
    tr: 'Okun altındaki canavara yaklaş. Doğru cevaplar saldırır.',
    ar: 'امشِ إلى الوحش تحت السهم. الإجابات الصحيحة تهاجمه.',
    uk: 'Підійди до монстра під стрілкою. Правильні відповіді атакують.',
    es: 'Acércate al monstruo bajo la flecha. Las respuestas correctas lo atacan.',
    id: 'Dekati monster di bawah panah. Jawaban benar menyerangnya.'
  },
  lookAtWords: {
    en: 'Look at your words',
    tr: 'Kelimelerine bak',
    ar: 'انظر إلى كلماتك',
    uk: 'Переглянь свої слова',
    es: 'Mira tus palabras',
    id: 'Lihat kata-katamu'
  },
  pressBook: {
    en: 'Press Book at the top to see everything you have learned.',
    tr: 'Öğrendiklerini görmek için üstteki Kitap düğmesine bas.',
    ar: 'اضغط على كتاب في الأعلى لرؤية كل ما تعلمته.',
    uk: 'Натисни Книга вгорі, щоб побачити все, що вивчив.',
    es: 'Pulsa Libro arriba para ver todo lo que has aprendido.',
    id: 'Tekan Buku di atas untuk melihat yang sudah dipelajari.'
  },
  stepNofM: {
    en: 'Step {n} of {m}',
    tr: 'Adım {n} / {m}',
    ar: 'الخطوة {n} من {m}',
    uk: 'Крок {n} з {m}',
    es: 'Paso {n} de {m}',
    id: 'Langkah {n} dari {m}'
  },
  skipTutorial: {
    en: 'Skip the tutorial',
    tr: 'Eğitimi atla',
    ar: 'تخطّ البرنامج التعليمي',
    uk: 'Пропустити навчання',
    es: 'Saltar el tutorial',
    id: 'Lewati tutorial'
  },
  drankPotion: {
    en: 'You drank a potion and recovered HP.',
    tr: 'İksir içtin ve HP kazandın.',
    ar: 'شربت جرعة واستعدت نقاط الصحة.',
    uk: "Ти випив зілля і відновив здоров'я.",
    es: 'Bebiste una poción y recuperaste HP.',
    id: 'Kamu minum ramuan dan memulihkan HP.'
  },
  hintOffice: {
    en: 'Talk to colleagues, fix bugs, and open the ticket board at the top.',
    tr: 'İş arkadaşlarınla konuş, hataları düzelt ve üstteki bilet panosunu aç.',
    ar: 'تحدث مع الزملاء، أصلح الأخطاء، وافتح لوحة التذاكر.',
    uk: 'Поговори з колегами, виправ помилки і відкрий дошку завдань.',
    es: 'Habla con colegas, arregla errores y abre el panel de tickets.',
    id: 'Bicara dengan rekan kerja, perbaiki bug, dan buka papan tiket.'
  },
  hintJungle: {
    en: 'Walk into things to use them: bushes, fruit trees, animals. Fish with the round button next to the river.',
    tr: 'Kullanmak için üzerlerine yürü: çalılar, meyve ağaçları, hayvanlar. Nehir kenarındaki düğmeyle balık tut.',
    ar: 'امشِ نحو الأشياء لاستخدامها: الشجيرات، الأشجار، الحيوانات. اصطد السمك بالزر بجانب النهر.',
    uk: "Підходь до об'єктів: кущі, дерева, тварини. Лови рибу кнопкою біля річки.",
    es: 'Camina hacia las cosas para usarlas: arbustos, árboles, animales. Pesca con el botón junto al río.',
    id: 'Jalan ke benda untuk menggunakannya: semak, pohon buah, hewan. Pancing dengan tombol di dekat sungai.'
  },
  hintTown: {
    en: 'Walk up to people to chat, or through a door to go in.',
    tr: 'İnsanlarla konuşmak için yaklaş veya kapıdan geç.',
    ar: 'اقترب من الناس للدردشة أو ادخل من الباب.',
    uk: 'Підійди до людей або увійди через двері.',
    es: 'Acércate a la gente para charlar, o pasa por una puerta.',
    id: 'Dekati orang untuk mengobrol, atau lewati pintu untuk masuk.'
  },
  drinkPotion: {
    en: 'Drink potion',
    tr: 'İksir iç',
    ar: 'اشرب جرعة',
    uk: 'Випити зілля',
    es: 'Beber poción',
    id: 'Minum ramuan'
  },
  welcomeGrammarSchool: {
    en: 'Welcome to the grammar school! Here you can practise every topic on the way to B2.',
    tr: "Gramer okuluna hoş geldin! Burada B2'ye kadar her konuyu çalışabilirsin.",
    ar: 'مرحباً في مدرسة القواعد! هنا يمكنك التدرب على كل موضوع حتى B2.',
    uk: 'Ласкаво просимо до школи граматики! Тут можна практикувати кожну тему до B2.',
    es: '¡Bienvenido a la escuela de gramática! Practica cada tema camino al B2.',
    id: 'Selamat datang di sekolah tata bahasa! Berlatih setiap topik menuju B2.'
  },
  openGrammarSchool: {
    en: 'Open the grammar school',
    tr: 'Gramer okulunu aç',
    ar: 'افتح مدرسة القواعد',
    uk: 'Відкрити школу граматики',
    es: 'Abrir la escuela de gramática',
    id: 'Buka sekolah tata bahasa'
  },
  notNow: {
    en: 'Not now',
    tr: 'Şimdi değil',
    ar: 'ليس الآن',
    uk: 'Не зараз',
    es: 'Ahora no',
    id: 'Tidak sekarang'
  },
  chatInGerman: {
    en: 'Chat in German',
    tr: 'Almanca sohbet et',
    ar: 'تحدث بالألمانية',
    uk: 'Спілкуйся німецькою',
    es: 'Charla en alemán',
    id: 'Ngobrol dalam bahasa Jerman'
  },
  practiseLesenHoeren: {
    en: 'Practise Lesen and Hören',
    tr: 'Lesen ve Hören çalış',
    ar: 'تدرّب على القراءة والاستماع',
    uk: 'Практикуй Lesen і Hören',
    es: 'Practicar Lesen y Hören',
    id: 'Latihan Lesen dan Hören'
  },
  wordNofM: {
    en: '{name}, word {n} of {m}',
    tr: '{name}, kelime {n} / {m}',
    ar: '{name}، كلمة {n} من {m}',
    uk: '{name}, слово {n} з {m}',
    es: '{name}, palabra {n} de {m}',
    id: '{name}, kata {n} dari {m}'
  },
  pluralDie: {
    en: 'Plural: die {pl}',
    tr: 'Çoğul: die {pl}',
    ar: 'الجمع: die {pl}',
    uk: 'Множина: die {pl}',
    es: 'Plural: die {pl}',
    id: 'Jamak: die {pl}'
  },
  noPlural: {
    en: 'Not usually used in the plural',
    tr: 'Genellikle çoğul kullanılmaz',
    ar: 'لا يُستخدم عادة في الجمع',
    uk: 'Зазвичай не вживається у множині',
    es: 'No se usa normalmente en plural',
    id: 'Biasanya tidak digunakan dalam bentuk jamak'
  },
  learnWithArticle: {
    en: '. Learn it together with its article.',
    tr: '. Artikelle birlikte öğren.',
    ar: '. تعلّمها مع أداة التعريف.',
    uk: '. Вивчай разом із артиклем.',
    es: '. Apréndelo junto con su artículo.',
    id: '. Pelajari bersama artikelnya.'
  },
  verbInfinitive: {
    en: 'Verb, infinitive form.',
    tr: 'Fiil, mastar hali.',
    ar: 'فعل، صيغة المصدر.',
    uk: 'Дієслово, інфінітив.',
    es: 'Verbo, forma infinitiva.',
    id: 'Kata kerja, bentuk infinitif.'
  },
  adjective_: {
    en: 'Adjective.',
    tr: 'Sıfat.',
    ar: 'صفة.',
    uk: 'Прикметник.',
    es: 'Adjetivo.',
    id: 'Kata sifat.'
  },
  phraseOrFunction: {
    en: 'Phrase or function word.',
    tr: 'Deyim veya işlev sözcüğü.',
    ar: 'عبارة أو كلمة وظيفية.',
    uk: 'Фраза або службове слово.',
    es: 'Frase o palabra funcional.',
    id: 'Frasa atau kata fungsi.'
  },
  nextWord: {
    en: 'Next word',
    tr: 'Sonraki kelime',
    ar: 'الكلمة التالية',
    uk: 'Наступне слово',
    es: 'Siguiente palabra',
    id: 'Kata berikutnya'
  },
  done_: { en: 'Done', tr: 'Tamam', ar: 'تم', uk: 'Готово', es: 'Hecho', id: 'Selesai' },
  back_: { en: 'Back', tr: 'Geri', ar: 'رجوع', uk: 'Назад', es: 'Atrás', id: 'Kembali' },
  newWordsAdded: {
    en: '{n} new words added to your book. Now test them by fighting monsters!',
    tr: '{n} yeni kelime kitabına eklendi. Canavarlarla savaşarak test et!',
    ar: 'تمت إضافة {n} كلمة جديدة. اختبرها بقتال الوحوش!',
    uk: '{n} нових слів додано до книги. Перевір їх у бою з монстрами!',
    es: '¡{n} palabras añadidas! Pruébalas luchando contra monstruos!',
    id: '{n} kata baru ditambahkan. Uji dengan melawan monster!'
  },
  lessonRepeated: {
    en: 'Lesson repeated.',
    tr: 'Ders tekrarlandı.',
    ar: 'تمت إعادة الدرس.',
    uk: 'Урок повторено.',
    es: 'Lección repetida.',
    id: 'Pelajaran diulang.'
  },
  grammarLevelNofM: {
    en: 'Grammar {level}, {n} of {m}',
    tr: 'Gramer {level}, {n} / {m}',
    ar: 'قواعد {level}، {n} من {m}',
    uk: 'Граматика {level}, {n} з {m}',
    es: 'Gramática {level}, {n} de {m}',
    id: 'Tata bahasa {level}, {n} dari {m}'
  },
  nextTopic: {
    en: 'Next topic',
    tr: 'Sonraki konu',
    ar: 'الموضوع التالي',
    uk: 'Наступна тема',
    es: 'Siguiente tema',
    id: 'Topik berikutnya'
  },
  grammarInBattle: {
    en: 'Grammar questions now appear in battle. You can reread the explanations in the Book.',
    tr: "Gramer soruları artık savaşta çıkıyor. Kitap'ta tekrar okuyabilirsin.",
    ar: 'أسئلة القواعد تظهر الآن في المعركة. أعد قراءة الشروحات في الكتاب.',
    uk: "Граматичні питання тепер з'являються в бою. Пояснення можна перечитати в Книзі.",
    es: 'Las preguntas de gramática ahora aparecen en batalla. Relee las explicaciones en el Libro.',
    id: 'Pertanyaan tata bahasa sekarang muncul di pertempuran. Baca ulang penjelasan di Buku.'
  },
  aVillager: {
    en: 'a villager',
    tr: 'bir köylü',
    ar: 'أحد القرويين',
    uk: 'мешканець',
    es: 'un aldeano',
    id: 'seorang penduduk'
  },

  /* ---- Saving / menu ---- */
  browserNotSaving: {
    en: 'Your browser is not saving progress. Open the Menu and make a backup code.',
    tr: 'Tarayıcın ilerlemeyi kaydetmiyor. Menüyü aç ve yedek kodu al.',
    ar: 'متصفحك لا يحفظ التقدم. افتح القائمة واصنع رمز نسخ احتياطي.',
    uk: 'Браузер не зберігає прогрес. Відкрий Меню і зроби код.',
    es: 'Tu navegador no guarda el progreso. Abre el Menú y crea un código.',
    id: 'Browser tidak menyimpan progres. Buka Menu dan buat kode cadangan.'
  },
  whichProgress: {
    en: 'Which progress do you want to keep?',
    tr: 'Hangi ilerlemeyi saklamak istiyorsun?',
    ar: 'أي تقدم تريد الاحتفاظ به؟',
    uk: 'Який прогрес хочеш зберегти?',
    es: '¿Qué progreso quieres conservar?',
    id: 'Progres mana yang ingin kamu simpan?'
  },
  differentSaves: {
    en: 'This device and the cloud have different saves, probably because you played on another device.',
    tr: 'Bu cihaz ve bulut farklı kayıtlara sahip, muhtemelen başka bir cihazda oynadın.',
    ar: 'هذا الجهاز والسحابة لديهما حفظ مختلف. ربما لعبت على جهاز آخر.',
    uk: 'Цей пристрій і хмара мають різні збереження. Мабуть, ти грав на іншому пристрої.',
    es: 'Este dispositivo y la nube tienen guardados diferentes.',
    id: 'Perangkat ini dan cloud memiliki simpanan berbeda.'
  },
  thisDevice: {
    en: 'This device',
    tr: 'Bu cihaz',
    ar: 'هذا الجهاز',
    uk: 'Цей пристрій',
    es: 'Este dispositivo',
    id: 'Perangkat ini'
  },
  cloud_: { en: 'Cloud', tr: 'Bulut', ar: 'السحابة', uk: 'Хмара', es: 'Nube', id: 'Cloud' },
  otherReplaced: {
    en: 'The other one will be replaced. If you are not sure, close this, open the Menu and make a backup code first.',
    tr: 'Diğeri değiştirilecek. Emin değilsen Menüyü aç ve yedek kodu al.',
    ar: 'سيتم استبدال الآخر. إن لم تكن متأكداً اصنع نسخة احتياطية أولاً.',
    uk: 'Інше буде замінено. Якщо не впевнений, спочатку зроби код.',
    es: 'El otro será reemplazado. Si no estás seguro, crea un código primero.',
    id: 'Yang lain akan diganti. Jika tidak yakin, buat kode cadangan dulu.'
  },
  decideLater: {
    en: 'Decide later',
    tr: 'Sonra karar ver',
    ar: 'قرر لاحقاً',
    uk: 'Вирішити пізніше',
    es: 'Decidir después',
    id: 'Putuskan nanti'
  },
  copied: { en: 'Copied', tr: 'Kopyalandı', ar: 'تم النسخ', uk: 'Скопійовано', es: 'Copiado', id: 'Disalin' },
  selectedNowCopy: {
    en: 'Selected: now copy it',
    tr: 'Seçildi: şimdi kopyala',
    ar: 'تم التحديد: الآن انسخه',
    uk: 'Вибрано: тепер скопіюй',
    es: 'Seleccionado: ahora cópialo',
    id: 'Dipilih: sekarang salin'
  },
  backupExplain: {
    en: 'Copy this code to move your progress to another device or browser, or to keep it safe.',
    tr: 'İlerlemeyi taşımak için bu kodu kopyala.',
    ar: 'انسخ هذا الرمز لنقل تقدمك أو للحفاظ عليه.',
    uk: 'Скопіюй код, щоб перенести прогрес.',
    es: 'Copia este código para mover tu progreso.',
    id: 'Salin kode ini untuk memindahkan progres.'
  },
  makeBackup: {
    en: 'Make a backup code',
    tr: 'Yedek kodu oluştur',
    ar: 'اصنع رمز نسخ احتياطي',
    uk: 'Створити код',
    es: 'Crear código de respaldo',
    id: 'Buat kode cadangan'
  },
  copyCode: {
    en: 'Copy the code',
    tr: 'Kodu kopyala',
    ar: 'انسخ الرمز',
    uk: 'Скопіювати код',
    es: 'Copiar el código',
    id: 'Salin kode'
  },
  restoreProgress: {
    en: 'Restore progress',
    tr: 'İlerlemeyi geri yükle',
    ar: 'استعادة التقدم',
    uk: 'Відновити прогрес',
    es: 'Restaurar progreso',
    id: 'Pulihkan progres'
  },
  pasteBackup: {
    en: 'Paste a backup code here.',
    tr: 'Yedek kodunu buraya yapıştır.',
    ar: 'ألصق رمز النسخ الاحتياطي هنا.',
    uk: 'Встав код тут.',
    es: 'Pega un código de respaldo aquí.',
    id: 'Tempel kode cadangan di sini.'
  },
  replacesProgress: {
    en: ' It replaces the progress on this device.',
    tr: ' Bu cihazdaki ilerlemenin yerini alır.',
    ar: ' سيحل محل التقدم على هذا الجهاز.',
    uk: ' Він замінить прогрес на цьому пристрої.',
    es: ' Reemplaza el progreso en este dispositivo.',
    id: ' Ini menggantikan progres di perangkat ini.'
  },
  restore_: {
    en: 'Restore',
    tr: 'Geri yükle',
    ar: 'استعادة',
    uk: 'Відновити',
    es: 'Restaurar',
    id: 'Pulihkan'
  },
  codeNotValid: {
    en: 'This code is not complete or not valid. Copy the whole code and try again.',
    tr: 'Bu kod eksik veya geçersiz. Tüm kodu kopyala ve tekrar dene.',
    ar: 'هذا الرمز غير مكتمل أو غير صالح. انسخ الرمز بالكامل وحاول مرة أخرى.',
    uk: 'Цей код неповний або недійсний. Скопіюй весь код і спробуй.',
    es: 'Este código no es válido. Copia todo el código e inténtalo de nuevo.',
    id: 'Kode ini tidak lengkap atau tidak valid. Salin seluruh kode dan coba lagi.'
  },
  replaceMyProgress: {
    en: 'Replace my progress?',
    tr: 'İlerlememin yerini alsın mı?',
    ar: 'استبدال تقدمي؟',
    uk: 'Замінити прогрес?',
    es: '¿Reemplazar mi progreso?',
    id: 'Ganti progresku?'
  },
  codeContains: {
    en: 'The code contains level {lv} with {n} words.',
    tr: 'Kod {n} kelime ile seviye {lv} içeriyor.',
    ar: 'الرمز يحتوي على المستوى {lv} مع {n} كلمة.',
    uk: 'Код містить рівень {lv} з {n} словами.',
    es: 'El código contiene nivel {lv} con {n} palabras.',
    id: 'Kode berisi level {lv} dengan {n} kata.'
  },
  progressRestored: {
    en: 'Progress restored.',
    tr: 'İlerleme geri yüklendi.',
    ar: 'تم استعادة التقدم.',
    uk: 'Прогрес відновлено.',
    es: 'Progreso restaurado.',
    id: 'Progres dipulihkan.'
  },
  takeTest: {
    en: 'Take the placement test',
    tr: 'Seviye testi yap',
    ar: 'خذ اختبار تحديد المستوى',
    uk: 'Пройти тест на рівень',
    es: 'Hacer la prueba de nivel',
    id: 'Ikuti tes penempatan'
  },
  testingGame: {
    en: 'Testing the game?',
    tr: 'Oyunu test mi ediyorsun?',
    ar: 'هل تختبر اللعبة؟',
    uk: 'Тестуєш гру?',
    es: '¿Probando el juego?',
    id: 'Menguji permainan?'
  },
  testReport: {
    en: 'Describe the problem, then send this report to the person who shared the game with you.',
    tr: 'Sorunu tanımla, sonra bu raporu paylaşan kişiye gönder.',
    ar: 'صف المشكلة ثم أرسل هذا التقرير.',
    uk: 'Опиши проблему, потім надішли цей звіт.',
    es: 'Describe el problema y envía este informe.',
    id: 'Jelaskan masalahnya, lalu kirim laporan ini.'
  },
  copyReport: {
    en: 'Copy the report',
    tr: 'Raporu kopyala',
    ar: 'انسخ التقرير',
    uk: 'Скопіювати звіт',
    es: 'Copiar el informe',
    id: 'Salin laporan'
  },
  leaveGame: {
    en: 'Leave the game',
    tr: 'Oyundan çık',
    ar: 'مغادرة اللعبة',
    uk: 'Залишити гру',
    es: 'Salir del juego',
    id: 'Keluar dari permainan'
  },
  eraseExplain: {
    en: 'All progress on this device will be erased, and in the cloud too if you use it.',
    tr: 'Bu cihazdaki tüm ilerleme silinecek, bulut kullanıyorsan orada da.',
    ar: 'سيتم محو كل التقدم على هذا الجهاز وفي السحابة أيضاً.',
    uk: 'Весь прогрес буде стерто, і в хмарі теж.',
    es: 'Todo el progreso será borrado, y en la nube también.',
    id: 'Semua progres akan dihapus, dan di cloud juga.'
  },
  eraseBtn: {
    en: 'Erase progress',
    tr: 'İlerlemeyi sil',
    ar: 'محو التقدم',
    uk: 'Стерти прогрес',
    es: 'Borrar progreso',
    id: 'Hapus progres'
  },
  areYouSure: {
    en: 'Are you sure? Press again',
    tr: 'Emin misin? Tekrar bas',
    ar: 'هل أنت متأكد؟ اضغط مرة أخرى',
    uk: 'Впевнений? Натисни ще раз',
    es: '¿Estás seguro? Pulsa de nuevo',
    id: 'Yakin? Tekan lagi'
  },
  chooseWhichSave: {
    en: 'Choose which save to keep',
    tr: 'Hangi kaydı tutacağını seç',
    ar: 'اختر أي حفظ تريد الاحتفاظ به',
    uk: 'Обери збереження',
    es: 'Elige qué guardado conservar',
    id: 'Pilih simpanan yang dipertahankan'
  },

  /* ---- Grammar school ---- */
  grammarGateMsg: {
    en: 'Before you can fight this boss, you must master the {level} grammar. Pass each topic with 80% or more in the grammar school.',
    tr: 'Bu patronla savaşmadan önce {level} gramerini öğrenmelisin. Her konuyu %80 veya üstü geç.',
    ar: 'قبل قتال هذا الرئيس يجب إتقان قواعد {level}. اجتز كل موضوع بنسبة 80% أو أكثر.',
    uk: 'Перш ніж битися з босом, опануй граматику {level}. Здай тему на 80% або більше.',
    es: 'Antes de luchar contra este jefe, domina la gramática {level}. Aprueba cada tema con 80%.',
    id: 'Sebelum melawan bos ini, kuasai tata bahasa {level}. Lulus setiap topik dengan 80% atau lebih.'
  },
  nOfMTopicsPassed: {
    en: '{n} of {m} topics passed',
    tr: '{n} / {m} konu geçildi',
    ar: 'اجتزت {n} من {m} موضوع',
    uk: '{n} з {m} тем здано',
    es: '{n} de {m} temas aprobados',
    id: '{n} dari {m} topik lulus'
  },
  kapitelGateMsg: {
    en: 'Before you can fight this boss, you must cover all 12 Netzwerk Neu A1 Kapitel. Fight monsters to practise — every correct answer counts.',
    tr: "Bu patronla savaşmadan önce tüm 12 Kapitel'i bitirmelisin. Canavarlarla savaş.",
    ar: 'قبل قتال هذا الرئيس أكمل جميع فصول A1 الـ 12. قاتل الوحوش للتدرب.',
    uk: 'Перш ніж битися з босом, пройди всі 12 розділів A1. Бийся з монстрами.',
    es: 'Antes de luchar contra este jefe, cubre los 12 Kapitel A1. Lucha contra monstruos.',
    id: 'Sebelum melawan bos ini, selesaikan semua 12 Kapitel A1. Lawan monster untuk berlatih.'
  },
  nOfMKapitel: {
    en: '{n} of {m} Kapitel covered',
    tr: '{n} / {m} Kapitel tamamlandı',
    ar: '{n} من {m} فصل مكتمل',
    uk: '{n} з {m} розділів пройдено',
    es: '{n} de {m} Kapitel cubiertos',
    id: '{n} dari {m} Kapitel tercakup'
  },
  kapitelStillToCover: {
    en: 'Kapitel still to cover',
    tr: 'Hâlâ tamamlanacak Kapitel',
    ar: 'فصول لم تُكمل بعد',
    uk: 'Розділи ще не пройдені',
    es: 'Kapitel por cubrir',
    id: 'Kapitel yang perlu diselesaikan'
  },
  schoolIntro: {
    en: 'A 6-month path from the basics to B2. Pick any topic, read it, then practise. Topics you practise also appear in battles and in your daily review.',
    tr: "Temellerden B2'ye 6 aylık bir yol. Konu seç, oku, çalış.",
    ar: 'مسار 6 أشهر من الأساسيات إلى B2. اختر موضوعاً واقرأه ثم تدرب.',
    uk: '6-місячний шлях від основ до B2. Обери тему, прочитай, практикуй.',
    es: 'Un camino de 6 meses hasta B2. Elige un tema, léelo y practica.',
    id: 'Jalur 6 bulan dari dasar hingga B2. Pilih topik, baca, lalu berlatih.'
  },
  practiceNQuestions: {
    en: 'Practise: {n} questions',
    tr: 'Çalış: {n} soru',
    ar: 'تدرّب: {n} سؤال',
    uk: 'Практика: {n} питань',
    es: 'Practica: {n} preguntas',
    id: 'Latihan: {n} pertanyaan'
  },
  nOfM: {
    en: '{n} of {m}',
    tr: '{n} / {m}',
    ar: '{n} من {m}',
    uk: '{n} з {m}',
    es: '{n} de {m}',
    id: '{n} dari {m}'
  },
  stop_: { en: 'Stop', tr: 'Durdur', ar: 'توقف', uk: 'Зупинити', es: 'Parar', id: 'Berhenti' },
  nOfMRight: {
    en: '{n} of {m} right.',
    tr: '{n} / {m} doğru.',
    ar: '{n} من {m} صحيحة.',
    uk: '{n} з {m} правильно.',
    es: '{n} de {m} correctas.',
    id: '{n} dari {m} benar.'
  },
  passedEarned: {
    en: ' You passed this topic and earned 12 coins!',
    tr: ' Bu konuyu geçtin ve 12 altın kazandın!',
    ar: ' اجتزت هذا الموضوع وكسبت 12 عملة!',
    uk: ' Ти здав цю тему і заробив 12 монет!',
    es: ' ¡Aprobaste y ganaste 12 monedas!',
    id: ' Kamu lulus topik ini dan mendapat 12 koin!'
  },
  readAgainTryAgain: {
    en: 'Read the explanation once more, then try again. This topic comes back tomorrow.',
    tr: 'Açıklamayı bir kez daha oku, sonra tekrar dene. Yarın geri gelecek.',
    ar: 'اقرأ الشرح مرة أخرى ثم حاول. يعود غداً.',
    uk: 'Перечитай пояснення і спробуй. Ця тема повернеться завтра.',
    es: 'Lee la explicación una vez más. Este tema vuelve mañana.',
    id: 'Baca penjelasan lagi, lalu coba. Topik ini kembali besok.'
  },
  chooseAnotherTopic: {
    en: 'Choose another topic',
    tr: 'Başka bir konu seç',
    ar: 'اختر موضوعاً آخر',
    uk: 'Обери іншу тему',
    es: 'Elige otro tema',
    id: 'Pilih topik lain'
  },
  readItAgain: {
    en: 'Read it again',
    tr: 'Tekrar oku',
    ar: 'اقرأه مرة أخرى',
    uk: 'Перечитай',
    es: 'Leer de nuevo',
    id: 'Baca lagi'
  },
  practiseAgain: {
    en: 'Practise again',
    tr: 'Tekrar çalış',
    ar: 'تدرّب مرة أخرى',
    uk: 'Практикуй знову',
    es: 'Practicar de nuevo',
    id: 'Latihan lagi'
  },
  allTopics_: {
    en: 'All topics',
    tr: 'Tüm konular',
    ar: 'جميع المواضيع',
    uk: 'Усі теми',
    es: 'Todos los temas',
    id: 'Semua topik'
  },
  topicComesBack: {
    en: 'This topic comes back in your daily review {when}.',
    tr: 'Bu konu günlük tekrarında {when} geri gelecek.',
    ar: 'سيعود هذا الموضوع في مراجعتك اليومية {when}.',
    uk: 'Ця тема повернеться у щоденному огляді {when}.',
    es: 'Este tema vuelve en tu repaso diario {when}.',
    id: 'Topik ini kembali di ulasan harian {when}.'
  },

  /* ---- Panel / HUD ---- */
  visitShops: {
    en: 'Visit the shops, chat with people, or explore the cave.',
    tr: 'Dükkanları ziyaret et, insanlarla konuş veya mağarayı keşfet.',
    ar: 'زر المحلات أو تحدث مع الناس أو استكشف الكهف.',
    uk: 'Відвідай магазини, поговори з людьми або досліджуй печеру.',
    es: 'Visita las tiendas, charla o explora la cueva.',
    id: 'Kunjungi toko, ngobrol, atau jelajahi gua.'
  },
  learnOffice: {
    en: 'Learn from colleagues: {done}/{total}. Tickets closed: {tickets}/{totalTickets}.',
    tr: 'İş arkadaşlarından öğren: {done}/{total}. Biletler: {tickets}/{totalTickets}.',
    ar: 'تعلّم من الزملاء: {done}/{total}. التذاكر: {tickets}/{totalTickets}.',
    uk: 'Вчись у колег: {done}/{total}. Тікетів: {tickets}/{totalTickets}.',
    es: 'Aprende de colegas: {done}/{total}. Tickets: {tickets}/{totalTickets}.',
    id: 'Belajar dari rekan: {done}/{total}. Tiket: {tickets}/{totalTickets}.'
  },
  meetPeople: {
    en: 'Meet the people of {city}. {left}',
    tr: '{city} halkıyla tanış. {left}',
    ar: 'تعرّف على أهل {city}. {left}',
    uk: 'Познайомся з людьми {city}. {left}',
    es: 'Conoce a la gente de {city}. {left}',
    id: 'Temui orang di {city}. {left}'
  },
  floorFind: {
    en: 'Floor {n}: find the stairs down.',
    tr: 'Kat {n}: aşağı merdiveni bul.',
    ar: 'الطابق {n}: ابحث عن الدرج.',
    uk: 'Поверх {n}: знайди сходи.',
    es: 'Piso {n}: encuentra las escaleras.',
    id: 'Lantai {n}: temukan tangga ke bawah.'
  },
  allWordsBack: {
    en: 'All the words are back. You are free to practise anywhere.',
    tr: 'Tüm kelimeler geri geldi. İstediğin yerde çalışabilirsin.',
    ar: 'كل الكلمات عادت. تدرب في أي مكان.',
    uk: 'Усі слова повернулися. Практикуй будь-де.',
    es: 'Todas las palabras han vuelto. Practica donde quieras.',
    id: 'Semua kata kembali. Berlatih di mana saja.'
  },
  grammarStatus: {
    en: 'Grammar: {passed}/{total} topics passed. Open the grammar school to practise.',
    tr: 'Gramer: {passed}/{total} konu geçildi. Gramer okulunu aç.',
    ar: 'القواعد: {passed}/{total}. افتح مدرسة القواعد.',
    uk: 'Граматика: {passed}/{total} тем здано. Відкрий школу граматики.',
    es: 'Gramática: {passed}/{total} aprobados. Abre la escuela.',
    id: 'Tata bahasa: {passed}/{total} topik lulus. Buka sekolah tata bahasa.'
  },
  fightBoss: {
    en: 'Fight {name} on the road east.',
    tr: 'Doğu yolunda {name} ile savaş.',
    ar: 'قاتل {name} على الطريق الشرقي.',
    uk: 'Бийся з {name} на дорозі на схід.',
    es: 'Lucha contra {name} en el camino al este.',
    id: 'Lawan {name} di jalan ke timur.'
  },

  /* ---- Questions ---- */
  chooseArticleFor: {
    en: 'Choose the article for "{word}"',
    tr: '"{word}" için artikeli seç',
    ar: 'اختر أداة التعريف لـ "{word}"',
    uk: 'Обери артикль для "{word}"',
    es: 'Elige el artículo para "{word}"',
    id: 'Pilih artikel untuk "{word}"'
  },
  whatDoesItMean: {
    en: 'What does it mean?',
    tr: 'Ne anlama geliyor?',
    ar: 'ماذا تعني؟',
    uk: 'Що це означає?',
    es: '¿Qué significa?',
    id: 'Apa artinya?'
  },
  whatIsInGerman: {
    en: 'What is it in German?',
    tr: 'Almanca nedir?',
    ar: 'ما هي بالألمانية؟',
    uk: 'Що це німецькою?',
    es: '¿Qué es en alemán?',
    id: 'Apa dalam bahasa Jerman?'
  },
  listenThenChoose: {
    en: 'Listen, then choose the meaning',
    tr: 'Dinle, sonra anlamı seç',
    ar: 'استمع ثم اختر المعنى',
    uk: 'Послухай, потім обери значення',
    es: 'Escucha y elige el significado',
    id: 'Dengarkan, lalu pilih artinya'
  },
  choosePluralOf: {
    en: 'Choose the plural of "{word}" ({meaning})',
    tr: '"{word}" ({meaning}) çoğulunu seç',
    ar: 'اختر جمع "{word}" ({meaning})',
    uk: 'Обери множину "{word}" ({meaning})',
    es: 'Elige el plural de "{word}" ({meaning})',
    id: 'Pilih jamak dari "{word}" ({meaning})'
  },
  findMistake: {
    en: 'Find the mistake: tap the word that needs a capital letter',
    tr: 'Hatayı bul: büyük harfle yazılması gereken kelimeye dokun',
    ar: 'ابحث عن الخطأ: انقر على الكلمة التي تحتاج حرفاً كبيراً',
    uk: 'Знайди помилку: натисни на слово з великою літерою',
    es: 'Encuentra el error: toca la palabra que necesita mayúscula',
    id: 'Temukan kesalahan: ketuk kata yang perlu huruf kapital'
  },
  nounCapital: {
    en: '{word} is a noun or a name, so it takes a capital.',
    tr: '{word} bir isim veya özel isimdir, büyük harfle yazılır.',
    ar: '{word} اسم لذا يُكتب بحرف كبير.',
    uk: '{word} — іменник, тому з великої літери.',
    es: '{word} es un sustantivo, por eso lleva mayúscula.',
    id: '{word} kata benda atau nama, jadi huruf kapitalnya wajib.'
  },
  newWordTag: {
    en: 'New word',
    tr: 'Yeni kelime',
    ar: 'كلمة جديدة',
    uk: 'Нове слово',
    es: 'Palabra nueva',
    id: 'Kata baru'
  },
  wrongGuessFree: {
    en: 'What could it mean? A wrong guess costs nothing.',
    tr: 'Ne anlama gelebilir? Yanlış tahmin bir şeye mal olmaz.',
    ar: 'ما معناها؟ التخمين الخاطئ لا يكلف شيئاً.',
    uk: 'Що це може означати? Неправильна відповідь нічого не коштує.',
    es: '¿Qué podría significar? No cuesta nada equivocarse.',
    id: 'Apa artinya? Tebakan salah tidak ada biayanya.'
  },
  listenThenAnswer: {
    en: 'Listen, then answer',
    tr: 'Dinle, sonra cevapla',
    ar: 'استمع ثم أجب',
    uk: 'Послухай, потім відповідай',
    es: 'Escucha y responde',
    id: 'Dengarkan, lalu jawab'
  },
  readThenAnswer: {
    en: 'Read, then answer',
    tr: 'Oku, sonra cevapla',
    ar: 'اقرأ ثم أجب',
    uk: 'Прочитай, потім відповідай',
    es: 'Lee y responde',
    id: 'Baca, lalu jawab'
  },
  typePlural: {
    en: 'Type the plural',
    tr: 'Çoğulu yaz',
    ar: 'اكتب الجمع',
    uk: 'Напиши множину',
    es: 'Escribe el plural',
    id: 'Ketik bentuk jamak'
  },
  typeWithDDD: {
    en: 'Type it in German, with der, die or das',
    tr: 'Almanca yaz, der, die veya das ile',
    ar: 'اكتبها بالألمانية مع der أو die أو das',
    uk: 'Напиши німецькою з der, die або das',
    es: 'Escríbelo en alemán con der, die o das',
    id: 'Ketik dalam bahasa Jerman dengan der, die, atau das'
  },
  typeInGerman: {
    en: 'Type it in German',
    tr: 'Almanca yaz',
    ar: 'اكتبها بالألمانية',
    uk: 'Напиши німецькою',
    es: 'Escríbelo en alemán',
    id: 'Ketik dalam bahasa Jerman'
  },
  typeStolenArticle: {
    en: 'Type the stolen article for "{word}"',
    tr: '"{word}" için çalınan artikeli yaz',
    ar: 'اكتب أداة التعريف المسروقة لـ "{word}"',
    uk: 'Напиши вкрадений артикль для "{word}"',
    es: 'Escribe el artículo robado para "{word}"',
    id: 'Ketik artikel yang dicuri untuk "{word}"'
  },
  startsWith: {
    en: 'Starts with {hint}',
    tr: '{hint} ile başlar',
    ar: 'يبدأ بـ {hint}',
    uk: 'Починається з {hint}',
    es: 'Empieza con {hint}',
    id: 'Dimulai dengan {hint}'
  },
  reviewWord: {
    en: 'Review word',
    tr: 'Tekrar kelime',
    ar: 'كلمة مراجعة',
    uk: 'Повторення слова',
    es: 'Palabra de repaso',
    id: 'Kata ulasan'
  },
  reviewQuestion: {
    en: 'Review question',
    tr: 'Tekrar soru',
    ar: 'سؤال مراجعة',
    uk: 'Повторення питання',
    es: 'Pregunta de repaso',
    id: 'Pertanyaan ulasan'
  },
  wordRightButCapital: {
    en: 'The word is right, but a noun needs a capital letter: {full}.',
    tr: 'Kelime doğru ama isimler büyük harfle yazılır: {full}.',
    ar: 'الكلمة صحيحة لكن الاسم يحتاج حرفاً كبيراً: {full}.',
    uk: 'Слово правильне, але іменник потребує великої літери: {full}.',
    es: 'La palabra es correcta, pero un sustantivo necesita mayúscula: {full}.',
    id: 'Kata sudah benar, tapi kata benda perlu huruf kapital: {full}.'
  },
  wordRightButArticleWrong: {
    en: 'The word is right, but the article is not: {full}.',
    tr: 'Kelime doğru ama artikel yanlış: {full}.',
    ar: 'الكلمة صحيحة لكن أداة التعريف خاطئة: {full}.',
    uk: 'Слово правильне, але артикль — ні: {full}.',
    es: 'La palabra es correcta, pero el artículo no: {full}.',
    id: 'Kata benar, tapi artikelnya salah: {full}.'
  },
  wordRightButArticleMissing: {
    en: 'The word is right, but the article is missing: {full}.',
    tr: 'Kelime doğru ama artikel eksik: {full}.',
    ar: 'الكلمة صحيحة لكن أداة التعريف مفقودة: {full}.',
    uk: 'Слово правильне, але артикль відсутній: {full}.',
    es: 'La palabra es correcta, pero falta el artículo: {full}.',
    id: 'Kata benar, tapi artikelnya tidak ada: {full}.'
  },
  wordRightArticleMissingBoss: {
    en: 'The word is right, but the article is missing or wrong: {full}.',
    tr: 'Kelime doğru ama artikel eksik veya yanlış: {full}.',
    ar: 'الكلمة صحيحة لكن أداة التعريف مفقودة أو خاطئة: {full}.',
    uk: 'Слово правильне, але артикль відсутній або неправильний: {full}.',
    es: 'La palabra es correcta, pero el artículo falta o es incorrecto: {full}.',
    id: 'Kata benar, tapi artikelnya tidak ada atau salah: {full}.'
  },
  properSpelling: {
    en: 'The proper spelling is {word}.',
    tr: 'Doğru yazılışı {word}.',
    ar: 'الإملاء الصحيح هو {word}.',
    uk: 'Правильний правопис: {word}.',
    es: 'La ortografía correcta es {word}.',
    id: 'Ejaan yang benar adalah {word}.'
  },
  veryClose: {
    en: 'Very close: only one letter is different.',
    tr: 'Çok yakın: sadece bir harf farklı.',
    ar: 'قريب جداً: حرف واحد فقط مختلف.',
    uk: 'Дуже близько: лише одна літера інша.',
    es: 'Muy cerca: solo una letra es diferente.',
    id: 'Sangat dekat: hanya satu huruf yang berbeda.'
  },
  writeCapital: {
    en: 'Right, but write \u201e{word}\u201c with a capital letter.',
    tr: 'Doğru ama \u201e{word}\u201c büyük harfle yazılır.',
    ar: 'صحيح، لكن اكتب \u201e{word}\u201c بحرف كبير.',
    uk: 'Правильно, але напиши \u201e{word}\u201c з великої літери.',
    es: 'Correcto, pero escribe \u201e{word}\u201c con mayúscula.',
    id: 'Benar, tapi tulis \u201e{word}\u201c dengan huruf kapital.'
  },
  dontForgetComma: {
    en: 'Do not forget the comma.',
    tr: 'Virgülü unutma.',
    ar: 'لا تنسَ الفاصلة.',
    uk: 'Не забудь кому.',
    es: 'No olvides la coma.',
    id: 'Jangan lupa koma.'
  },

  /* ---- Writing tasks ---- */
  writeFormDu: {
    en: 'Write the present form for du',
    tr: 'du için şimdiki zaman biçimini yaz',
    ar: 'اكتب صيغة المضارع لـ du',
    uk: 'Напиши форму для du',
    es: 'Escribe la forma de presente para du',
    id: 'Tulis bentuk sekarang untuk du'
  },
  writeFormPast: {
    en: 'Write the Präteritum for er',
    tr: 'er için Präteritum biçimini yaz',
    ar: 'اكتب Präteritum لـ er',
    uk: 'Напиши Präteritum для er',
    es: 'Escribe el Präteritum para er',
    id: 'Tulis Präteritum untuk er'
  },
  writeFormPerfect: {
    en: 'Write the Perfekt for er, with hat or ist',
    tr: 'er için Perfekt biçimini hat veya ist ile yaz',
    ar: 'اكتب Perfekt لـ er مع hat أو ist',
    uk: 'Напиши Perfekt для er, з hat або ist',
    es: 'Escribe el Perfekt para er, con hat o ist',
    id: 'Tulis Perfekt untuk er, dengan hat atau ist'
  },
  completeFirstLetter: {
    en: 'Complete the word. The first letter is given',
    tr: 'Kelimeyi tamamla. İlk harf verildi',
    ar: 'أكمل الكلمة. الحرف الأول مُعطى',
    uk: 'Доповни слово. Першу літеру дано',
    es: 'Completa la palabra. La primera letra está dada',
    id: 'Lengkapi kata. Huruf pertama sudah diberikan'
  },
  listenAndWrite: {
    en: 'Listen and write the sentence',
    tr: 'Dinle ve cümleyi yaz',
    ar: 'استمع واكتب الجملة',
    uk: 'Послухай і напиши речення',
    es: 'Escucha y escribe la frase',
    id: 'Dengarkan dan tulis kalimatnya'
  },
  bestNofM: {
    en: 'Best: {n} / {m}. {due}',
    tr: 'En iyi: {n}/{m}. {due}',
    ar: 'الأفضل: {n} من {m}. {due}',
    uk: 'Найкраще: {n} з {m}. {due}',
    es: 'Mejor: {n}/{m}. {due}',
    id: 'Terbaik: {n}/{m}. {due}'
  },
  hp_: { en: 'HP', tr: 'HP', ar: 'HP', uk: 'HP', es: 'HP', id: 'HP' },
  lv_: { en: 'Lv', tr: 'Sv', ar: 'مس', uk: 'Рв', es: 'Nv', id: 'Lv' },

  /* ---- Daily review ---- */
  finishedTodayReview: {
    en: 'You have finished today\u2019s review.',
    tr: 'Bugünkü tekrarını tamamladın.',
    ar: 'لقد أكملت مراجعة اليوم.',
    uk: 'Ти завершив сьогоднішній огляд.',
    es: 'Has terminado el repaso de hoy.',
    id: 'Kamu sudah menyelesaikan ulasan hari ini.'
  },
  keepStreak: {
    en: 'Keep your streak going today.',
    tr: 'Bugün serini devam ettir.',
    ar: 'حافظ على سلسلتك اليوم.',
    uk: 'Продовжуй серію сьогодні.',
    es: 'Mantén tu racha hoy.',
    id: 'Lanjutkan streak-mu hari ini.'
  },
  fewMinutes: {
    en: 'A few minutes a day helps words stay in your memory.',
    tr: 'Günde birkaç dakika kelimelerin hafızanda kalmasına yardımcı olur.',
    ar: 'بضع دقائق يومياً تساعد الكلمات على البقاء في ذاكرتك.',
    uk: "Кілька хвилин на день допомагають словам залишатися в пам'яті.",
    es: 'Unos minutos al día ayudan a que las palabras se queden en tu memoria.',
    id: 'Beberapa menit sehari membantu kata-kata tetap di ingatanmu.'
  },
  wordsDue: {
    en: 'words due today',
    tr: 'bugün kelime',
    ar: 'كلمة مستحقة اليوم',
    uk: 'слів на сьогодні',
    es: 'palabras hoy',
    id: 'kata hari ini'
  },
  daysInARowLabel: {
    en: 'days in a row',
    tr: 'gün üst üste',
    ar: 'أيام متتالية',
    uk: 'днів поспіль',
    es: 'días seguidos',
    id: 'hari berturut-turut'
  },
  wordsLearnedLabel: {
    en: 'words learned',
    tr: 'kelime öğrenildi',
    ar: 'كلمة تعلمتها',
    uk: 'слів вивчено',
    es: 'palabras aprendidas',
    id: 'kata dipelajari'
  },
  doAnotherRound: {
    en: 'Do another round',
    tr: 'Bir tur daha yap',
    ar: 'قم بجولة أخرى',
    uk: 'Ще один раунд',
    es: 'Otra ronda',
    id: 'Ronde lagi'
  },
  nothingDue: {
    en: 'Nothing is due today.',
    tr: 'Bugün bekleyen yok.',
    ar: 'لا شيء مستحق اليوم.',
    uk: 'Сьогодні нічого.',
    es: 'No hay nada pendiente hoy.',
    id: 'Tidak ada yang harus diulang hari ini.'
  },
  learnFromVillagerFirst: {
    en: ' Learn some words from a villager first.',
    tr: ' Önce bir köylüden birkaç kelime öğren.',
    ar: ' تعلّم بعض الكلمات من أحد القرويين أولاً.',
    uk: ' Спочатку вивчи кілька слів у мешканця.',
    es: ' Aprende algunas palabras de un aldeano primero.',
    id: ' Pelajari beberapa kata dari penduduk dulu.'
  },
  practiseNAnyway: {
    en: 'Practise {n} words anyway',
    tr: 'Yine de {n} kelime çalış',
    ar: 'تدرّب على {n} كلمة',
    uk: 'Все одно практикуй {n} слів',
    es: 'Practicar {n} palabras',
    id: 'Latihan {n} kata saja'
  },
  dailyGoal: {
    en: 'Your daily goal',
    tr: 'Günlük hedefin',
    ar: 'هدفك اليومي',
    uk: 'Твоя щоденна мета',
    es: 'Tu meta diaria',
    id: 'Target harianmu'
  },
  nWords: {
    en: '{n} words',
    tr: '{n} kelime',
    ar: '{n} كلمة',
    uk: '{n} слів',
    es: '{n} palabras',
    id: '{n} kata'
  },
  grammar_: {
    en: 'Grammar',
    tr: 'Gramer',
    ar: 'القواعد',
    uk: 'Граматика',
    es: 'Gramática',
    id: 'Tata bahasa'
  },
  grammarDailyHint: {
    en: 'Practise the topics on the way to B2, such as two-way prepositions and Präteritum.',
    tr: "B2'ye giden yolda konuları çalış.",
    ar: 'تدرّب على المواضيع في طريقك إلى B2.',
    uk: 'Практикуй теми на шляху до B2.',
    es: 'Practica los temas camino al B2.',
    id: 'Latih topik menuju B2.'
  },
  howItWorks: {
    en: 'How it works',
    tr: 'Nasıl çalışır',
    ar: 'كيف يعمل',
    uk: 'Як це працює',
    es: 'Cómo funciona',
    id: 'Cara kerjanya'
  },
  spacedExplain: {
    en: 'A word you know comes back after 1, 3, 7, 14, 30 and then 60 days. A word you miss comes back tomorrow.',
    tr: 'Bildiğin kelime 1, 3, 7, 14, 30 ve 60 gün sonra gelir. Bilmediğin yarın gelir.',
    ar: 'الكلمة التي تعرفها تعود بعد 1، 3، 7، 14، 30 ثم 60 يوماً. التي تخطئ فيها تعود غداً.',
    uk: 'Слово повернеться через 1, 3, 7, 14, 30 і 60 днів. Яке пропустив — завтра.',
    es: 'Una palabra que sabes vuelve después de 1, 3, 7, 14, 30, 60 días. Una que fallas vuelve mañana.',
    id: 'Kata yang kamu tahu kembali setelah 1, 3, 7, 14, 30, 60 hari. Kata salah kembali besok.'
  },
  youSeeItAgain: {
    en: ' You will see it once more.',
    tr: ' Bir kez daha göreceksin.',
    ar: ' ستراها مرة أخرى.',
    uk: ' Ти побачиш це ще раз.',
    es: ' Lo verás una vez más.',
    id: ' Kamu akan melihatnya sekali lagi.'
  },
  nOfMRightFirstTime: {
    en: '{n} of {m} right the first time.',
    tr: 'İlk denemede {n} / {m} doğru.',
    ar: '{n} من {m} صحيحة من أول مرة.',
    uk: '{n} з {m} правильно з першого разу.',
    es: '{n} de {m} correctas a la primera.',
    id: '{n} dari {m} benar pertama kali.'
  },
  lookAtTheseAgain: {
    en: 'Look at these again',
    tr: 'Bunlara tekrar bak',
    ar: 'انظر إلى هذه مرة أخرى',
    uk: 'Подивись на ці ще раз',
    es: 'Mira estos de nuevo',
    id: 'Lihat ini lagi'
  },
  moreWordsDue: {
    en: '{n} more words are due today if you have time.',
    tr: 'Zamanın varsa bugün {n} kelime daha bekliyor.',
    ar: '{n} كلمة أخرى مستحقة اليوم.',
    uk: 'Ще {n} слів на сьогодні.',
    es: '{n} palabras más pendientes hoy.',
    id: '{n} kata lagi perlu diulang hari ini.'
  },
  nothingElseDue: {
    en: 'Nothing else is due today.',
    tr: 'Bugün başka bekleyen yok.',
    ar: 'لا شيء آخر مستحق اليوم.',
    uk: 'Більше нічого на сьогодні.',
    es: 'No hay nada más pendiente hoy.',
    id: 'Tidak ada lagi yang harus diulang.'
  },
  backToGame: {
    en: 'Back to the game',
    tr: 'Oyuna dön',
    ar: 'العودة إلى اللعبة',
    uk: 'Повернутися до гри',
    es: 'Volver al juego',
    id: 'Kembali ke permainan'
  },
  youEarnCoins: {
    en: 'You earn {n} coins.',
    tr: '{n} altın kazanırsın.',
    ar: 'تكسب {n} عملة.',
    uk: 'Ви отримаєте {n} монет.',
    es: 'Ganarás {n} monedas.',
    id: 'Kamu mendapat {n} koin.'
  },
  earnedCoins: {
    en: 'You earned {n} coins.',
    tr: '{n} altın kazandın.',
    ar: 'كسبت {n} عملة.',
    uk: 'Ви заробили {n} монет.',
    es: 'Ganaste {n} monedas.',
    id: 'Kamu mendapat {n} koin.'
  },
  comeBackTomorrow: {
    en: 'Come back tomorrow to start a streak.',
    tr: 'Seri başlatmak için yarın gel.',
    ar: 'عد غداً لبدء سلسلة.',
    uk: 'Повертайся завтра, щоб почати серію.',
    es: 'Vuelve mañana para iniciar una racha.',
    id: 'Kembali besok untuk memulai streak.'
  },
  rememberCapital: {
    en: 'Remember the capital letter: {word}.',
    tr: 'Büyük harfi unutma: {word}.',
    ar: 'تذكر الحرف الكبير: {word}.',
    uk: "Пам'ятай велику літеру: {word}.",
    es: 'Recuerda la mayúscula: {word}.',
    id: 'Ingat huruf kapital: {word}.'
  },
  reviewToday: {
    en: 'review today',
    tr: 'bugün tekrar',
    ar: 'مراجعة اليوم',
    uk: 'огляд сьогодні',
    es: 'repaso hoy',
    id: 'ulasan hari ini'
  },
  reviewTomorrow: {
    en: 'review tomorrow',
    tr: 'yarın tekrar',
    ar: 'مراجعة غداً',
    uk: 'огляд завтра',
    es: 'repaso mañana',
    id: 'ulasan besok'
  },
  reviewInNDays: {
    en: 'review in {n} days',
    tr: '{n} gün sonra tekrar',
    ar: 'مراجعة بعد {n} يوم',
    uk: 'огляд через {n} днів',
    es: 'repaso en {n} días',
    id: 'ulasan dalam {n} hari'
  },
  tomorrow_: { en: 'tomorrow', tr: 'yarın', ar: 'غداً', uk: 'завтра', es: 'mañana', id: 'besok' },
  inNDays: {
    en: 'in {n} days',
    tr: '{n} gün sonra',
    ar: 'بعد {n} يوم',
    uk: 'через {n} днів',
    es: 'en {n} días',
    id: 'dalam {n} hari'
  },
  notMetYet: {
    en: 'not met yet',
    tr: 'henüz karşılaşılmadı',
    ar: 'لم تُصادف بعد',
    uk: 'ще не зустрічалося',
    es: 'aún no encontrada',
    id: 'belum ditemui'
  },
  addArticle: {
    en: 'Right word. Now add der, die or das in front.',
    tr: 'Doğru kelime. Şimdi önüne der, die veya das ekle.',
    ar: 'كلمة صحيحة. أضف der أو die أو das أمامها.',
    uk: 'Правильне слово. Додай der, die або das спереду.',
    es: 'Palabra correcta. Añade der, die o das delante.',
    id: 'Kata benar. Tambahkan der, die, atau das di depan.'
  },

  /* ---- Chapters ---- */
  chapterIntro: {
    en: '24 chapters that go with an A2 and a B1+ course. Monsters teach you the new words, and their questions also use the grammar and sentences of the chapter. People in the cities talk about the topics, too.',
    tr: 'A2 ve B1+ kursuna eşlik eden 24 bölüm. Canavarlar yeni kelimeleri öğretir.',
    ar: '24 فصلاً يرافق دورة A2 و B1+. الوحوش تعلمك الكلمات الجديدة.',
    uk: '24 розділи для курсу A2 та B1+. Монстри навчають нових слів.',
    es: '24 capítulos de un curso A2 y B1+. Los monstruos enseñan palabras nuevas.',
    id: '24 bab yang mengikuti kursus A2 dan B1+. Monster mengajarkan kata baru.'
  },
  monstersUseChapter: {
    en: 'Monsters everywhere now use {chapter}.',
    tr: 'Artık canavarlar {chapter} kullanıyor.',
    ar: 'الوحوش الآن تستخدم {chapter}.',
    uk: 'Монстри тепер використовують {chapter}.',
    es: 'Los monstruos ahora usan {chapter}.',
    id: 'Monster sekarang menggunakan {chapter}.'
  },
  areaDecides: {
    en: 'The chapter depends on the area: the harbour starts with A2, the academy with B1.',
    tr: 'Bölüm bölgeye bağlı: liman A2, akademi B1.',
    ar: 'الفصل يعتمد على المنطقة.',
    uk: 'Розділ залежить від зони.',
    es: 'El capítulo depende del área.',
    id: 'Bab tergantung area.'
  },
  letAreaDecide: {
    en: 'Let the area decide',
    tr: 'Bölgenin karar vermesine izin ver',
    ar: 'دع المنطقة تقرر',
    uk: 'Нехай вирішує зона',
    es: 'Dejar que el área decida',
    id: 'Biarkan area menentukan'
  },
  nOfMWordsMet: {
    en: '{n} of {m} words met',
    tr: '{n} / {m} kelime karşılaşıldı',
    ar: '{n} من {m} كلمة صودفت',
    uk: '{n} з {m} слів зустрічено',
    es: '{n} de {m} palabras encontradas',
    id: '{n} dari {m} kata ditemui'
  },
  showWords: {
    en: 'Show words',
    tr: 'Kelimeleri göster',
    ar: 'أظهر الكلمات',
    uk: 'Показати слова',
    es: 'Mostrar palabras',
    id: 'Tampilkan kata'
  },
  hideWords: {
    en: 'Hide words',
    tr: 'Kelimeleri gizle',
    ar: 'أخفِ الكلمات',
    uk: 'Сховати слова',
    es: 'Ocultar palabras',
    id: 'Sembunyikan kata'
  },
  chosen_: { en: 'Chosen', tr: 'Seçildi', ar: 'مختار', uk: 'Обрано', es: 'Elegido', id: 'Dipilih' },
  practiseThisChapter: {
    en: 'Practise this chapter',
    tr: 'Bu bölümü çalış',
    ar: 'تدرّب على هذا الفصل',
    uk: 'Практикуй цей розділ',
    es: 'Practicar este capítulo',
    id: 'Latihan bab ini'
  },
  areaDecidesAgain: {
    en: 'The area decides again.',
    tr: 'Bölge tekrar karar veriyor.',
    ar: 'المنطقة تقرر مجدداً.',
    uk: 'Зона знову вирішує.',
    es: 'El área decide de nuevo.',
    id: 'Area menentukan lagi.'
  },

  /* ---- Save status ---- */
  saveStatusNotSaving: {
    en: 'This browser is not saving. Use a backup code to keep your progress.',
    tr: 'Bu tarayıcı kaydetmiyor. Yedek kodu kullan.',
    ar: 'هذا المتصفح لا يحفظ. استخدم رمز النسخ الاحتياطي.',
    uk: 'Цей браузер не зберігає. Використай код.',
    es: 'Este navegador no guarda. Usa un código de respaldo.',
    id: 'Browser ini tidak menyimpan. Gunakan kode cadangan.'
  },
  saveStatusPaused: {
    en: 'Saved on this device. Cloud saving is paused until you choose which save to keep.',
    tr: 'Bu cihazda kaydedildi. Hangi kaydı tutacağını seçene kadar bulut duraklatıldı.',
    ar: 'تم الحفظ. الحفظ السحابي متوقف حتى تختار أي حفظ تريد.',
    uk: 'Збережено. Хмарне збереження призупинено.',
    es: 'Guardado. La nube está pausada hasta que elijas.',
    id: 'Tersimpan. Cloud dijeda sampai kamu memilih.'
  },
  saveStatusChecking: {
    en: 'Saved on this device. Looking for a cloud save...',
    tr: 'Bu cihazda kaydedildi. Bulut kaydı aranıyor...',
    ar: 'تم الحفظ. جاري البحث عن حفظ سحابي...',
    uk: 'Збережено. Шукаю хмарне збереження...',
    es: 'Guardado. Buscando en la nube...',
    id: 'Tersimpan. Mencari simpanan cloud...'
  },
  saveStatusOff: {
    en: 'Saved in this browser only. Use a backup code to move to another device.',
    tr: 'Yalnızca bu tarayıcıda kaydedildi. Taşımak için yedek kodu kullan.',
    ar: 'تم الحفظ في هذا المتصفح فقط. استخدم رمز النسخ الاحتياطي.',
    uk: 'Збережено лише в цьому браузері.',
    es: 'Guardado solo en este navegador.',
    id: 'Tersimpan di browser ini saja.'
  },
  saveStatusOk: {
    en: 'Saved on this device and in the cloud.',
    tr: 'Bu cihazda ve bulutta kaydedildi.',
    ar: 'تم الحفظ على الجهاز وفي السحابة.',
    uk: 'Збережено на пристрої та в хмарі.',
    es: 'Guardado en dispositivo y nube.',
    id: 'Tersimpan di perangkat dan cloud.'
  },
  saveStatusWait: {
    en: 'Saved on this device. The cloud copy follows in a few seconds.',
    tr: 'Bu cihazda kaydedildi. Bulut birkaç saniye içinde güncellenir.',
    ar: 'تم الحفظ. النسخة السحابية تتبع خلال ثوانٍ.',
    uk: 'Збережено. Хмарна копія оновиться за кілька секунд.',
    es: 'Guardado. La nube se actualiza en unos segundos.',
    id: 'Tersimpan. Cloud menyusul dalam beberapa detik.'
  },
  saveStatusErr: {
    en: 'Saved on this device. The cloud could not be reached and will be tried again.',
    tr: 'Bu cihazda kaydedildi. Buluta ulaşılamadı, tekrar denenecek.',
    ar: 'تم الحفظ. تعذر الوصول إلى السحابة.',
    uk: 'Збережено. Хмару не вдалося досягти.',
    es: 'Guardado. No se pudo conectar a la nube.',
    id: 'Tersimpan. Cloud tidak bisa dijangkau.'
  },
  saveStatusBad: {
    en: 'Saved on this device. The cloud save could not be read, so it was left unchanged.',
    tr: 'Bu cihazda kaydedildi. Bulut kaydı okunamadı.',
    ar: 'تم الحفظ. تعذرت قراءة الحفظ السحابي.',
    uk: 'Збережено. Хмарне збереження не вдалося прочитати.',
    es: 'Guardado. El guardado en la nube no se pudo leer.',
    id: 'Tersimpan. Simpanan cloud tidak bisa dibaca.'
  },
  backupCode: {
    en: 'Backup code',
    tr: 'Yedek kodu',
    ar: 'رمز النسخ الاحتياطي',
    uk: 'Код резервної копії',
    es: 'Código de respaldo',
    id: 'Kode cadangan'
  },

  /* ---- Mistake journal ---- */
  mistakeJournal: {
    en: 'Mistake Journal',
    tr: 'Hata Günlüğü',
    ar: 'سجل الأخطاء',
    uk: 'Журнал помилок',
    es: 'Diario de errores',
    id: 'Jurnal Kesalahan'
  },
  mistakes: {
    en: 'Mistakes',
    tr: 'Hatalar',
    ar: 'أخطاء',
    uk: 'Помилки',
    es: 'Errores',
    id: 'Kesalahan'
  },
  noMistakesYet: {
    en: 'No mistakes yet. Keep fighting monsters!',
    tr: 'Henüz hata yok. Canavarlarla savaşmaya devam et!',
    ar: 'لا أخطاء بعد. استمر في محاربة الوحوش!',
    uk: 'Помилок ще немає. Продовжуй битися з монстрами!',
    es: '¡Sin errores aún! ¡Sigue luchando con monstruos!',
    id: 'Belum ada kesalahan. Terus lawan monster!'
  },
  mistakeIntro: {
    en: 'Your last 30 mistakes. Review them before a boss fight!',
    tr: 'Son 30 hatanız. Patron savaşından önce tekrarlayın!',
    ar: 'آخر 30 خطأ. راجعها قبل معركة الرئيس!',
    uk: 'Останні 30 помилок. Переглянь перед боєм з босом!',
    es: 'Tus últimos 30 errores. ¡Repásalos antes del jefe!',
    id: 'Terakhir 30 kesalahan. Tinjau sebelum bertarung bos!'
  },
  yourAnswer: {
    en: 'Your answer',
    tr: 'Cevabın',
    ar: 'إجابتك',
    uk: 'Твоя відповідь',
    es: 'Tu respuesta',
    id: 'Jawabanmu'
  },
  correctAnswer: {
    en: 'Correct',
    tr: 'Doğru',
    ar: 'الصحيح',
    uk: 'Правильна',
    es: 'Correcta',
    id: 'Benar'
  },
  today_: {
    en: 'Today',
    tr: 'Bugün',
    ar: 'اليوم',
    uk: 'Сьогодні',
    es: 'Hoy',
    id: 'Hari ini'
  },
  yesterday_: {
    en: 'Yesterday',
    tr: 'Dün',
    ar: 'أمس',
    uk: 'Вчора',
    es: 'Ayer',
    id: 'Kemarin'
  },
  nDaysAgo: {
    en: '{n} days ago',
    tr: '{n} gün önce',
    ar: 'منذ {n} أيام',
    uk: '{n} днів тому',
    es: 'Hace {n} días',
    id: '{n} hari lalu'
  }
};

/* Translation function */
function t(key, params) {
  const lang = state?.lang || 'en';
  const entry = L10N[key];
  if (!entry) return key;
  let s = entry[lang] || entry.en || key;
  if (params) for (const k in params) s = s.split('{' + k + '}').join(params[k]);
  return s;
}
