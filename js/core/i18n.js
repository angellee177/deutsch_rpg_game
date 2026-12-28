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
