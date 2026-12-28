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
