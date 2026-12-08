/* =========================================================
   Minik Adımlar 1. Sınıf — Başlangıç Müfredat ve Etkinlik Verisi
   Not: İçerik Yayınla panelinden "data.js Olarak İndir" diyerek
   kendi eklediğiniz derslerle bu dosyayı güncelleyebilirsiniz.
   ========================================================= */

window.SUBJECT_META = {
  turkce: { label: 'Türkçe', emoji: '📖', badgeClass: 'badge-turkce' },
  matematik: { label: 'Matematik', emoji: '🔢', badgeClass: 'badge-matematik' },
  hayat: { label: 'Hayat Bilgisi', emoji: '🌱', badgeClass: 'badge-hayat' }
};

/* MEB Türkiye Yüzyılı Maarif Modeli 1. Sınıf Ses Grupları */
window.LETTER_GROUPS = [
  {
    name: '1. Grup',
    letters: [
      { upper: 'A', lower: 'a', word: 'Arı', emoji: '🐝', syllables: ['A', 'rı'] },
      { upper: 'N', lower: 'n', word: 'Nar', emoji: '🍎', syllables: ['Nar'] },
      { upper: 'E', lower: 'e', word: 'Elma', emoji: '🍏', syllables: ['El', 'ma'] },
      { upper: 'T', lower: 't', word: 'Top', emoji: '⚽', syllables: ['Top'] },
      { upper: 'İ', lower: 'i', word: 'İnek', emoji: '🐄', syllables: ['İ', 'nek'] },
      { upper: 'L', lower: 'l', word: 'Lale', emoji: '🌷', syllables: ['La', 'le'] }
    ]
  },
  {
    name: '2. Grup',
    letters: [
      { upper: 'O', lower: 'o', word: 'Okul', emoji: '🏫', syllables: ['O', 'kul'] },
      { upper: 'K', lower: 'k', word: 'Kalem', emoji: '✏️', syllables: ['Ka', 'lem'] },
      { upper: 'U', lower: 'u', word: 'Uçak', emoji: '✈️', syllables: ['U', 'çak'] },
      { upper: 'R', lower: 'r', word: 'Roket', emoji: '🚀', syllables: ['Ro', 'ket'] },
      { upper: 'I', lower: 'ı', word: 'Işık', emoji: '💡', syllables: ['I', 'şık'] },
      { upper: 'M', lower: 'm', word: 'Masa', emoji: '🪑', syllables: ['Ma', 'sa'] }
    ]
  },
  {
    name: '3. Grup',
    letters: [
      { upper: 'Ü', lower: 'ü', word: 'Üzüm', emoji: '🍇', syllables: ['Ü', 'züm'] },
      { upper: 'S', lower: 's', word: 'Saat', emoji: '⏰', syllables: ['Sa', 'at'] },
      { upper: 'Ö', lower: 'ö', word: 'Ördek', emoji: '🦆', syllables: ['Ör', 'dek'] },
      { upper: 'Y', lower: 'y', word: 'Yıldız', emoji: '⭐', syllables: ['Yıl', 'dız'] },
      { upper: 'D', lower: 'd', word: 'Defter', emoji: '📓', syllables: ['Def', 'ter'] },
      { upper: 'Z', lower: 'z', word: 'Zebra', emoji: '🦓', syllables: ['Zeb', 'ra'] }
    ]
  },
  {
    name: '4. Grup',
    letters: [
      { upper: 'Ç', lower: 'ç', word: 'Çiçek', emoji: '🌸', syllables: ['Çi', 'çek'] },
      { upper: 'B', lower: 'b', word: 'Balık', emoji: '🐟', syllables: ['Ba', 'lık'] },
      { upper: 'G', lower: 'g', word: 'Güneş', emoji: '☀️', syllables: ['Gü', 'neş'] },
      { upper: 'C', lower: 'c', word: 'Civciv', emoji: '🐥', syllables: ['Civ', 'civ'] },
      { upper: 'Ş', lower: 'ş', word: 'Şemsiye', emoji: '☂️', syllables: ['Şem', 'si', 'ye'] }
    ]
  },
  {
    name: '5. Grup',
    letters: [
      { upper: 'P', lower: 'p', word: 'Penguen', emoji: '🐧', syllables: ['Pen', 'gu', 'en'] },
      { upper: 'H', lower: 'h', word: 'Havuç', emoji: '🥕', syllables: ['Ha', 'vuç'] },
      { upper: 'V', lower: 'v', word: 'Vazo', emoji: '🏺', syllables: ['Va', 'zo'] },
      { upper: 'Ğ', lower: 'ğ', word: 'Ağaç', emoji: '🌳', syllables: ['A', 'ğaç'] },
      { upper: 'F', lower: 'f', word: 'Fil', emoji: '🐘', syllables: ['Fil'] },
      { upper: 'J', lower: 'j', word: 'Jelibon', emoji: '🍬', syllables: ['Je', 'li', 'bon'] }
    ]
  }
];

/* Harici HTML Oyun & Etkinlik Koleksiyonu */
window.EXTERNAL_GAMES = {
  turkce: [
    {
      id: 'game-ses-bahcesi-anetil',
      title: 'Ses Bahçesi (A-N-E-T-İ-L)',
      tag: '1. Grup Harfler',
      emoji: '🌸',
      description: 'A, N, E, T, İ, L seslerini eğlenceli bahçe etkinlikleriyle tanı, dinle ve pekiştir.',
      url: 'oyunlar/ses-bahcesi-anetil.html'
    },
    {
      id: 'game-ses-bahcesi-okurim',
      title: 'Ses Bahçesi 2 (O-K-U-R-I-M)',
      tag: '2. Grup Harfler',
      emoji: '🌻',
      description: 'O, K, U, R, I, M ses grubuyla yeni heceler ve kelimeler keşfet.',
      url: 'oyunlar/ses-bahcesi-okurim.html'
    },
    {
      id: 'game-lale-oku-yaz',
      title: 'Lila Lale — Oku ve Yaz',
      tag: 'Sesli Yazma Asistanı',
      emoji: '🌷',
      description: 'Sesli yazma asistanı eşliğinde ilk kelimeleri oku ve yazarak pratik yap.',
      url: 'oyunlar/lale-oku-yaz.html'
    },
    {
      id: 'game-lila-lale-dinle-yaz',
      title: 'Lila Lale — Dinle ve Yaz',
      tag: 'Dikte & Dinleme',
      emoji: '🎧',
      description: 'Duyduğun sesleri ve kelimeleri dikkatle dinle, doğru şekilde yaz.',
      url: 'oyunlar/lila-lale-dinle-yaz.html'
    },
    {
      id: 'game-harf-avcilari-2',
      title: 'Harf Avcıları',
      tag: 'Alfabe Oyunu',
      emoji: '🎯',
      description: 'Türkçe alfabedeki harfleri hızla tanı ve yakala! Eğlenceli harf avı oyunu.',
      url: 'oyunlar/harf-avcilari-2.html'
    }
  ],
  matematik: [
    {
      id: 'game-uzay-onluk-birlik',
      title: 'Uzay Kaşifi: Onluk Birlik',
      tag: 'Doğal Sayılar',
      emoji: '🚀',
      description: 'Uzay yolculuğunda sayıları onluk ve birliklerine ayırarak görevleri tamamla.',
      url: 'oyunlar/uzay-onluk-birlik.html'
    },
    {
      id: 'game-geri-sayim-kasifi',
      title: 'Geri Sayım Kaşifi',
      tag: 'Ritmik Sayma',
      emoji: '🧭',
      description: 'Geriye doğru sayma becerini geliştiren eğlenceli keşif ve roket geri sayım oyunu.',
      url: 'oyunlar/geri-sayim-kasifi.html'
    }
  ],
  hayat: []
};

/* Oyun Verileri */
window.GAME_DATA = {
  syllableWords: [
    { emoji: '🌷', word: 'LALE', syllables: ['LA', 'LE'], distractors: ['MA', 'TA'] },
    { emoji: '🍏', word: 'ELMA', syllables: ['EL', 'MA'], distractors: ['AL', 'NE'] },
    { emoji: '🏫', word: 'OKUL', syllables: ['O', 'KUL'], distractors: ['KA', 'LE'] },
    { emoji: '✏️', word: 'KALEM', syllables: ['KA', 'LEM'], distractors: ['EL', 'MA'] },
    { emoji: '🐝', word: 'ARI', syllables: ['A', 'RI'], distractors: ['O', 'LA'] },
    { emoji: '☀️', word: 'GÜNEŞ', syllables: ['GÜ', 'NEŞ'], distractors: ['BA', 'LIK'] },
    { emoji: '🐟', word: 'BALIK', syllables: ['BA', 'LIK'], distractors: ['MA', 'SA'] },
    { emoji: '🌸', word: 'ÇİÇEK', syllables: ['Çİ', 'ÇEK'], distractors: ['YIL', 'DIZ'] },
    { emoji: '⭐', word: 'YILDIZ', syllables: ['YIL', 'DIZ'], distractors: ['DE', 'NİZ'] },
    { emoji: '📓', word: 'DEFTER', syllables: ['DEF', 'TER'], distractors: ['KA', 'PI'] }
  ],
  lifeStatements: [
    {
      emoji: '🚦',
      text: 'Trafik ışığında yayalar için yeşil ışık yandığında karşıya geçeriz.',
      answer: true,
      explanation: 'Doğru! Yayalar yeşil ışık yandığında önce sola, sonra sağa, tekrar sola bakarak karşıya geçer.'
    },
    {
      emoji: '🦷',
      text: 'Dişlerimizi sadece haftada bir kez fırçalamamız yeterlidir.',
      answer: false,
      explanation: 'Yanlış! Sağlıklı dişler için her gün sabah ve akşam olmak üzere günde en az 2 kez fırçalamalıyız.'
    },
    {
      emoji: '🙋',
      text: 'Sınıfta söz almak istediğimizde parmak kaldırırız.',
      answer: true,
      explanation: 'Doğru! Parmak kaldırarak söz istemek hem arkadaşlarımıza hem öğretmenimize saygı gösterir.'
    },
    {
      emoji: '🚰',
      text: 'Dişlerimizi fırçalarken musluğu sonuna kadar açık bırakmalıyız.',
      answer: false,
      explanation: 'Yanlış! Suyumuzu korumak için dişlerimizi fırçalarken musluğu kapatmalıyız.'
    },
    {
      emoji: '📞',
      text: 'Acil bir durumda yardım istemek için 112 Acil Çağrı Merkezini ararız.',
      answer: true,
      explanation: 'Doğru! Ülkemizde tüm acil durumlar için tek numara 112’dir.'
    },
    {
      emoji: '🥗',
      text: 'Her öğünde sadece şekerli ve paketli yiyecekler yemek bizi güçlü yapar.',
      answer: false,
      explanation: 'Yanlış! Büyümek ve güçlü olmak için sebze, meyve, süt ve dengeli besinler tüketmeliyiz.'
    },
    {
      emoji: '🌳',
      text: 'Ağaçların dallarını kırmamak ve çöpleri çöp kutusuna atmak doğayı korur.',
      answer: true,
      explanation: 'Doğru! Temiz ve yeşil bir çevre hepimizin ortak sorumluluğudur.'
    }
  ]
};

/* Varsayılan 1. Sınıf Ders İçerikleri */
window.INITIAL_LESSONS = [
  /* ===================== TÜRKÇE ===================== */
  {
    id: 'tr-1-grup-harfler',
    subject: 'turkce',
    unit: '1. Grup Harfler (A-N-E-T-İ-L)',
    title: 'İlk Harflerimiz: A, N, E, T, İ, L',
    type: 'Konu Anlatımı',
    emoji: '🔤',
    summary: 'İlk ses grubundaki 6 harfi tanıyalım, seslerini birleştirip ilk hece ve kelimelerimizi okuyalım.',
    objectives: [
      'A, N, E, T, İ, L harflerini tanır ve doğru yönde yazar.',
      'Öğrendiği seslerle açık ve kapalı heceler oluşturur.',
      'Oluşturduğu hecelerden anlamlı kelimeler ve kısa cümleler okur.'
    ],
    sections: [
      {
        heading: '1. Sesleri Tanıyalım',
        body: 'Okuma yolculuğumuzun ilk durağında 6 harika harfimiz var: A, N, E, T, İ ve L. Her harfin bir sesi vardır. Bu sesleri yan yana getirdiğimizde heceler, heceleri birleştirdiğimizde ise kelimeler oluşur!',
        examples: ['A - a (Arı)', 'N - n (Nar)', 'E - e (Elma)', 'T - t (Top)', 'İ - i (İnek)', 'L - l (Lale)']
      },
      {
        heading: '2. İlk Heceler ve Kelimeler',
        body: 'Şimdi sesleri birbirine bağlayalım. Yüksek sesle ve tane tane okuyalım:',
        examples: ['an - en - in', 'el - al - il', 'la - le - li', 'na - ne - ni', 'ta - te - ti']
      },
      {
        heading: '3. İlk Cümlelerimiz',
        body: 'Artık kendi cümlelerimizi okuyabiliriz! Her cümleden sonra kısa bir nefes alalım:',
        examples: ['Ela lale al.', 'Ali nane tat.', 'Anne, atı tanı.', 'Nil, el ele tut.']
      }
    ],
    worksheet: [
      'Defterine birer satır büyük ve küçük A, N, E, T, İ, L harflerini yaz.',
      'Aşağıdaki kelimeleri 2 kez oku ve yanına yaz: anne, lale, nane, ata, ali.',
      '“Ela lale al.” cümlesini güzel yazınla defterine geçir ve yanına bir lale çiz.'
    ],
    quiz: [
      {
        question: '“La” ve “le” hecelerini birleştirirsek hangi kelime oluşur?',
        options: ['Nane', 'Lale', 'Anne'],
        correct: 1
      },
      {
        question: 'Aşağıdaki kelimelerden hangisi “A” sesi ile başlar?',
        options: ['Lale', 'Tel', 'Anne'],
        correct: 2
      },
      {
        question: '“E - la” kelimesinde kaç hece vardır?',
        options: ['1 hece', '2 hece', '3 hece'],
        correct: 1
      }
    ],
    videoUrl: '',
    createdAt: '2026-09-15'
  },
  {
    id: 'tr-2-grup-harfler',
    subject: 'turkce',
    unit: '2. Grup Harfler (O-K-U-R-I-M)',
    title: 'Yeni Sesler: O, K, U, R, I, M',
    type: 'Konu Anlatımı',
    emoji: '✏️',
    summary: 'İkinci ses grubu ile okul, kalem, masa, arı gibi günlük hayatta çok kullandığımız kelimeleri öğrenelim.',
    objectives: [
      'O, K, U, R, I, M harflerini görsel ve işitsel olarak ayırt eder.',
      'Yeni öğrendiği seslerle 2 ve 3 heceli kelimeler okur.'
    ],
    sections: [
      {
        heading: '1. Yeni Arkadaşlarımız',
        body: 'İkinci grupta O, K, U, R, I ve M harfleri var. Özellikle “I” ve “İ” harflerine dikkat edelim: “I” harfinin noktası yoktur, “İ” harfinin ise üstünde minik bir noktası vardır.',
        examples: ['O - Okul', 'K - Kalem', 'U - Uçak', 'R - Roket', 'I - Işık', 'M - Masa']
      },
      {
        heading: '2. Hızlı Okuma Kelimeleri',
        body: 'Kelimeleri önce heceleyerek, sonra bir çırpıda okuyalım:',
        examples: ['o-kul (okul)', 'ka-lem (kalem)', 'ma-sa (masa)', 'a-rı (arı)', 'or-man (orman)', 'ku-tu (kutu)']
      }
    ],
    worksheet: [
      '“okul, kalem, masa, arı” kelimelerini hecelerine ayırarak yaz.',
      'İçinde “K” harfi geçen 3 eşya adı söyle ve defterine yaz.',
      '“Kerem okula kalem al.” cümlesini sesli oku.'
    ],
    quiz: [
      {
        question: 'Hangi kelimenin ilk harfi “M” sesidir?',
        options: ['Okul', 'Masa', 'Kalem'],
        correct: 1
      },
      {
        question: 'Noktasız olan harf aşağıdakilerden hangisidir?',
        options: ['İ', 'I', 'E'],
        correct: 1
      }
    ],
    videoUrl: '',
    createdAt: '2026-09-28'
  },
  {
    id: 'tr-okuma-metni-sincap',
    subject: 'turkce',
    unit: 'Okuduğunu Anlama',
    title: 'Okuma Metni: Minik Sincap Fındık',
    type: 'Okuma Metni',
    emoji: '🐿️',
    summary: 'Kısa ve akıcı bir 1. sınıf hikâyesi okuyalım, ardından metinle ilgili soruları cevaplayalım.',
    objectives: [
      'Kısa bir metni noktalama işaretlerine dikkat ederek okur.',
      'Okuduğu metinle ilgili “Kim, nerede, ne yaptı?” sorularını yanıtlar.'
    ],
    sections: [
      {
        heading: 'Minik Sincap Fındık',
        body: 'Yeşil ormanda Fındık adında sevimli bir sincap yaşardı. Fındık her sabah erkenden uyanır, ağaçların dallarında zıplardı. Bir gün yerde parlayan kırmızı bir elma buldu.',
        examples: []
      },
      {
        heading: 'Paylaşmanın Mutluluğu',
        body: 'Fındık elmayı tek başına yemek istemedi. Hemen en yakın arkadaşı Tavşan Pamuk’un yanına koştu. Elmayı ikiye bölüp birlikte yediler. İkisi de çok mutlu oldu.',
        examples: ['Ana Fikir: Paylaşmak bizi mutlu eder!']
      }
    ],
    worksheet: [
      'Hikâyedeki minik sincabın adı nedir?',
      'Fındık ormanda ne buldu?',
      'Fındık elmayı kiminle paylaştı?'
    ],
    quiz: [
      {
        question: 'Minik sincabın adı nedir?',
        options: ['Pamuk', 'Fındık', 'Maviş'],
        correct: 1
      },
      {
        question: 'Sincap Fındık yerde ne buldu?',
        options: ['Kırmızı bir elma', 'Sarı bir muz', 'Mavi bir top'],
        correct: 0
      },
      {
        question: 'Fındık elmayı kiminle paylaştı?',
        options: ['Kuş Cikcik ile', 'Tavşan Pamuk ile', 'Kedi Tekir ile'],
        correct: 1
      }
    ],
    videoUrl: '',
    createdAt: '2026-10-10'
  },
  {
    id: 'tr-noktalama',
    subject: 'turkce',
    unit: 'Dil Bilgisi ve Yazım',
    title: 'Büyük Harf, Nokta (.) ve Soru İşareti (?)',
    type: 'Çalışma Kağıdı',
    emoji: '❓',
    summary: 'Cümlelere neden büyük harfle başlarız? Cümlenin sonuna ne zaman nokta, ne zaman soru işareti koyarız?',
    objectives: [
      'Cümle başlarında ve özel adlarda büyük harf kullanır.',
      'Düz cümlelerin sonuna nokta (.), soru cümlelerinin sonuna soru işareti (?) koyar.'
    ],
    sections: [
      {
        heading: 'Nokta (.) Ne Zaman Kullanılır?',
        body: 'Bize bir bilgi veren, tamamlanmış cümlelerin sonuna nokta koyarız. Ayrıca cümlenin ilk harfini her zaman BÜYÜK yazarız.',
        examples: ['Bugün hava çok güzel.', 'Ali kitap okuyor.']
      },
      {
        heading: 'Soru İşareti (?) Ne Zaman Kullanılır?',
        body: 'Karşımızdakine bir şey sorduğumuzda, cevap beklediğimizde cümlenin sonuna soru işareti koyarız.',
        examples: ['Ödevini yaptın mı?', 'En sevdiğin renk hangisi?']
      }
    ],
    worksheet: [
      'Aşağıdaki cümlelerin sonuna (.) veya (?) koy:  1) Okula geldin mi ( )',
      '2) Bahçede oyun oynadık ( )',
      '3) Kalemin nerede ( )',
      '4) Annem bana kek yaptı ( )'
    ],
    quiz: [
      {
        question: '“Senin adın ne” cümlesinin sonuna hangi işaret gelmelidir?',
        options: ['Nokta (.)', 'Soru İşareti (?)', 'Virgül (,)'],
        correct: 1
      },
      {
        question: 'Aşağıdaki cümlelerden hangisi doğru yazılmıştır?',
        options: ['elif top oynuyor.', 'Elif top oynuyor.', 'Elif top oynuyor?'],
        correct: 1
      }
    ],
    videoUrl: '',
    createdAt: '2026-10-18'
  },

  /* ===================== MATEMATİK ===================== */
  {
    id: 'mat-rakamlar',
    subject: 'matematik',
    unit: 'Doğal Sayılar',
    title: 'Rakamları Tanıyalım (0’dan 9’a)',
    type: 'Konu Anlatımı',
    emoji: '🔢',
    summary: 'Sayıları yazmamızı sağlayan 10 tane rakam vardır. Nesneleri sayalım ve rakamlarla eşleştirelim.',
    objectives: [
      '0’dan 9’a kadar olan rakamları tanır, okur ve yazar.',
      'Verilen nesne sayısını uygun rakamla eşleştirir.'
    ],
    sections: [
      {
        heading: 'Rakamlar Nelerdir?',
        body: 'Matematikte tüm sayıları yazmak için kullandığımız 10 özel işaret vardır. Bunlara rakam denir. Sıfır (0) hiç nesne olmadığını gösterir.',
        examples: ['0 (Hiç)', '1 🍎', '2 🍎🍎', '3 🍎🍎🍎', '4 ⭐⭐⭐⭐', '5 🖐️']
      },
      {
        heading: '6’dan 9’a Kadar Devam Edelim',
        body: 'Parmaklarımızla sayarak 9’a kadar ulaşalım. Her adımda 1 tane ekliyoruz!',
        examples: ['6 (Altı)', '7 (Yedi)', '8 (Sekiz)', '9 (Dokuz)']
      }
    ],
    worksheet: [
      '0’dan 9’a kadar rakamları sırayla bir satır boyunca yaz.',
      'Evindeki masanın kaç ayağı olduğunu say ve rakamla yaz.',
      'Defterine 7 tane yıldız çiz ve yanına 7 rakamını yaz.'
    ],
    quiz: [
      {
        question: '🍎🍎🍎🍎🍎  Resimde kaç tane elma vardır?',
        options: ['4', '5', '6'],
        correct: 1
      },
      {
        question: 'Hiç nesne olmadığını hangi rakam gösterir?',
        options: ['0', '1', '9'],
        correct: 0
      },
      {
        question: '6 sayısından hemen sonra gelen rakam hangisidir?',
        options: ['5', '7', '8'],
        correct: 1
      }
    ],
    videoUrl: '',
    createdAt: '2026-09-18'
  },
  {
    id: 'mat-onluk-birlik',
    subject: 'matematik',
    unit: 'Doğal Sayılar',
    title: 'Onluk ve Birlik Kavramı (1–20)',
    type: 'Etkinlik',
    emoji: '🧱',
    summary: '10 tane birlik bir araya gelince 1 onluk olur! 20’ye kadar olan sayıları onluk ve birliklerine ayıralım.',
    objectives: [
      '10 nesnelik grubun 1 onluk oluşturduğunu kavrar.',
      '11 ile 20 arasındaki sayıları onluk ve birlik olarak ifade eder.'
    ],
    sections: [
      {
        heading: '1 Onluk Kaç Eder?',
        body: '10 tane kalemi lastikle bir demet yaptığımızda buna “1 Onluk” deriz. Dışarıda kalan tek kalemlere ise “Birlik” deriz.',
        examples: ['10 = 1 Onluk + 0 Birlik', '12 = 1 Onluk + 2 Birlik', '15 = 1 Onluk + 5 Birlik', '20 = 2 Onluk + 0 Birlik']
      }
    ],
    worksheet: [
      '14 sayısında kaç onluk ve kaç birlik vardır?',
      '1 onluk ve 7 birlikten oluşan sayı kaçtır?',
      'Evdeki 13 fasulyeyi 10’luk bir grup ve tekler hâlinde ayır.'
    ],
    quiz: [
      {
        question: '1 onluk ve 3 birlik hangi sayıyı oluşturur?',
        options: ['31', '13', '4'],
        correct: 1
      },
      {
        question: '18 sayısında kaç tane birlik vardır?',
        options: ['1', '8', '10'],
        correct: 1
      }
    ],
    videoUrl: '',
    createdAt: '2026-10-03'
  },
  {
    id: 'mat-toplama',
    subject: 'matematik',
    unit: 'Toplama İşlemi',
    title: 'Toplama İşlemi: Ekleme ve Artırma (+)',
    type: 'Konu Anlatımı',
    emoji: '➕',
    summary: 'Nesneleri bir araya getirmeye toplama denir. Artı (+) ve eşittir (=) işaretlerini kullanarak toplama yapalım.',
    objectives: [
      'Toplama işleminin çoğalma ve ekleme anlamına geldiğini kavrar.',
      'Toplamı 20’ye kadar olan doğal sayılarla toplama işlemi yapar.'
    ],
    sections: [
      {
        heading: 'Toplama Nedir?',
        body: 'Elimizde 3 balon varken arkadaşımız bize 2 balon daha verirse balonlarımız çoğalır. İşte bu bir araya getirme işlemine TOPLAMA denir! Toplama yaparken artı (+) işaretini kullanırız.',
        examples: ['🎈🎈🎈 + 🎈🎈 = 5', '3 + 2 = 5', '4 + 4 = 8', '6 + 3 = 9']
      },
      {
        heading: 'Üzerine Sayma İpucu',
        body: 'Büyük sayıyı aklımızda tutarız, küçük sayıyı parmaklarımızla üzerine sayarız. Örneğin 7 + 3 için aklımızda 7 tutarız: 8, 9, 10!',
        examples: ['7 + 3 = 10', '8 + 4 = 12', '9 + 2 = 11']
      }
    ],
    worksheet: [
      'İşlemleri yap:  4 + 3 = ___ ,  5 + 2 = ___ ,  6 + 4 = ___',
      'Sepette 5 çilek vardı. 4 çilek daha koyduk. Sepette kaç çilek oldu?',
      '8 + 0 işleminin sonucu kaçtır? Neden?'
    ],
    quiz: [
      {
        question: '4 + 5 işleminin sonucu kaçtır?',
        options: ['8', '9', '10'],
        correct: 1
      },
      {
        question: 'Ali’nin 6 kalemi vardı. Babası 3 kalem daha aldı. Ali’nin kaç kalemi oldu?',
        options: ['8', '9', '10'],
        correct: 1
      },
      {
        question: 'Toplama işleminde hangi işareti kullanırız?',
        options: ['-', '+', '?'],
        correct: 1
      }
    ],
    videoUrl: '',
    createdAt: '2026-10-15'
  },
  {
    id: 'mat-cikarma',
    subject: 'matematik',
    unit: 'Çıkarma İşlemi',
    title: 'Çıkarma İşlemi: Azaltma ve Eksiltme (−)',
    type: 'Çalışma Kağıdı',
    emoji: '➖',
    summary: 'Bir gruptan nesne ayırdığımızda veya eksilttiğimizde çıkarma işlemi yaparız. Geriye sayarak kolayca bulalım.',
    objectives: [
      'Çıkarma işleminin eksilme, azalma ve geriye sayma olduğunu anlar.',
      '20’ye kadar olan sayılarda çıkarma işlemi yapar.'
    ],
    sections: [
      {
        heading: 'Çıkarma İşlemi Nasıl Yapılır?',
        body: 'Tabakta 6 kurabiye vardı. 2 tanesini yedik! Kurabiyelerimiz azaldı. Kalanı bulmak için 6’dan geriye doğru 2 sayarız: 5, 4! Yani 6 − 2 = 4.',
        examples: ['🍪🍪🍪🍪🍪🍪 − 🍪🍪 = 4', '7 − 3 = 4', '9 − 4 = 5', '10 − 5 = 5']
      }
    ],
    worksheet: [
      'İşlemleri yap:  8 − 2 = ___ ,  9 − 5 = ___ ,  10 − 3 = ___',
      'Ağaçta 7 kuş vardı. 3 kuş uçtu. Ağaçta kaç kuş kaldı?',
      '12’den geriye doğru 4 sayarak 12 − 4 sonucunu bul.'
    ],
    quiz: [
      {
        question: '9 − 4 işleminin sonucu kaçtır?',
        options: ['4', '5', '6'],
        correct: 1
      },
      {
        question: 'Dalda 8 kuş vardı, 2 kuş uçtu. Dalda kaç kuş kaldı?',
        options: ['5', '6', '10'],
        correct: 1
      }
    ],
    videoUrl: '',
    createdAt: '2026-10-22'
  },
  {
    id: 'mat-geometrik-sekiller',
    subject: 'matematik',
    unit: 'Geometri',
    title: 'Geometrik Şekiller: Üçgen, Kare, Dikdörtgen, Çember',
    type: 'Etkinlik',
    emoji: '🔺',
    summary: 'Çevremizdeki eşyalar hangi geometrik şekillere benziyor? Kenar ve köşe sayılarını keşfedelim.',
    objectives: [
      'Üçgen, kare, dikdörtgen ve çemberi kenar ve köşe özelliklerine göre tanır.',
      'Günlük hayattaki nesneleri geometrik şekillerle ilişkilendirir.'
    ],
    sections: [
      {
        heading: 'Şekillerin Özellikleri',
        body: 'Her geometrik şeklin kendine özgü kenar ve köşe sayısı vardır:',
        examples: [
          '🔺 Üçgen: 3 kenar, 3 köşe',
          '🟦 Kare: 4 eşit kenar, 4 köşe',
          '▭ Dikdörtgen: 2 uzun 2 kısa kenar, 4 köşe',
          '⭕ Çember: Kenarı ve köşesi yoktur!'
        ]
      }
    ],
    worksheet: [
      'Sınıfında veya odanda kareye benzeyen 2 eşya bul ve yaz.',
      'Hangi geometrik şeklin hiç köşesi yoktur?',
      'Defterine bir ev çiz: çatısı üçgen, duvarı kare, kapısı dikdörtgen, güneşi çember olsun!'
    ],
    quiz: [
      {
        question: 'Hangi şeklin 3 kenarı ve 3 köşesi vardır?',
        options: ['Kare', 'Üçgen', 'Çember'],
        correct: 1
      },
      {
        question: 'Kenarı ve köşesi olmayan geometrik şekil hangisidir?',
        options: ['Çember', 'Dikdörtgen', 'Kare'],
        correct: 0
      }
    ],
    videoUrl: '',
    createdAt: '2026-11-02'
  },

  /* ===================== HAYAT BİLGİSİ ===================== */
  {
    id: 'hb-okulumuz',
    subject: 'hayat',
    unit: 'Okulumuzda Hayat',
    title: 'Okulumuzu, Sınıfımızı ve Kurallarımızı Tanıyalım',
    type: 'Konu Anlatımı',
    emoji: '🏫',
    summary: 'Sınıfta mutlu ve düzenli öğrenmek için uyduğumuz kuralları, okul çalışanlarını ve nezaket ifadelerini öğrenelim.',
    objectives: [
      'Sınıf ve okul kurallarına uymanın önemini kavrar.',
      'Arkadaşlarıyla iletişimde nezaket ifadelerini kullanır.'
    ],
    sections: [
      {
        heading: 'Sınıf Kurallarımız Neden Önemli?',
        body: 'Kurallar sınıfımızın huzurlu, güvenli ve eğlenceli olmasını sağlar. Söz alırken parmak kaldırmak, ders araçlarımızı düzenli tutmak ve arkadaşlarımızı dinlemek temel sınıf kurallarımızdır.',
        examples: ['✋ Parmak kaldırarak konuşurum', '🤝 Arkadaşlarımı dinlerim', '🧹 Sınıfımı temiz tutarım']
      },
      {
        heading: 'Sihirli Nezaket Sözcükleri',
        body: 'İnsanlarla konuşurken nazik sözcükler kullanmak herkesin yüzünü güldürür:',
        examples: ['Günaydın', 'Lütfen', 'Teşekkür ederim', 'Özür dilerim', 'Rica ederim']
      }
    ],
    worksheet: [
      'Sınıfında uyman gereken 3 kuralı yaz veya resimle anlat.',
      'Arkadaşından kalemini ödünç isterken hangi nezaket sözcüğünü kullanırsın?',
      'Okul çantanı her akşam nasıl hazırlıyorsun?'
    ],
    quiz: [
      {
        question: 'Ders sırasında konuşmak istediğimizde ne yapmalıyız?',
        options: ['Yüksek sesle bağırmalıyız', 'Parmak kaldırıp söz istemeliyiz', 'Sıramızdan kalkmalıyız'],
        correct: 1
      },
      {
        question: 'Bir arkadaşımız bize yardım ettiğinde ne söylemeliyiz?',
        options: ['Teşekkür ederim', 'Hoşça kal', 'İyi geceler'],
        correct: 0
      }
    ],
    videoUrl: '',
    createdAt: '2026-09-20'
  },
  {
    id: 'hb-saglikli-hayat',
    subject: 'hayat',
    unit: 'Sağlıklı Hayat',
    title: 'Kişisel Bakım ve Sağlıklı Beslenme',
    type: 'Konu Anlatımı',
    emoji: '🥦',
    summary: 'Hastalıklardan korunmak ve güçlü büyümek için el yıkama, diş fırçalama ve dengeli beslenme alışkanlıkları.',
    objectives: [
      'Kişisel bakım ve temizlik alışkanlıklarını düzenli uygular.',
      'Sağlıklı büyüme için dengeli beslenmenin önemini açıklar.'
    ],
    sections: [
      {
        heading: 'Temizlik Sağlık Demektir',
        body: 'Yemeklerden önce ve sonra, tuvaletten çıkınca ve dışarıdan eve gelince ellerimizi en az 20 saniye sabunla yıkamalıyız. Dişlerimizi sabah ve akşam fırçalamayı unutmamalıyız.',
        examples: ['🧼 20 saniye el yıkama', '🦷 Günde 2 kez diş fırçalama', '😴 Düzenli uyku']
      },
      {
        heading: 'Güçlü Büyüten Besinler',
        body: 'Kahvaltı günün en önemli öğünüdür! Süt, yumurta, peynir, taze sebze ve meyveler büyümemize ve enerjik olmamıza yardımcı olur.',
        examples: ['🥛 Süt ve yoğurt', '🍎 Mevsim meyveleri', '🥦 Taze sebzeler', '💧 Bol su']
      }
    ],
    worksheet: [
      'Sabah kahvaltısında neler yediğini yaz veya çiz.',
      'Ellerimizi ne zaman yıkamalıyız? 3 örnek ver.',
      'Sağlıklı bir beslenme çantasında neler olmalı?'
    ],
    quiz: [
      {
        question: 'Ellerimizi sabunla en az kaç saniye yıkamalıyız?',
        options: ['3 saniye', '20 saniye', '1 saniye'],
        correct: 1
      },
      {
        question: 'Günün en önemli öğünü hangisidir?',
        options: ['Kahvaltı', 'Gece atıştırması', 'Şekerleme'],
        correct: 0
      }
    ],
    videoUrl: '',
    createdAt: '2026-10-08'
  },
  {
    id: 'hb-guvenli-hayat',
    subject: 'hayat',
    unit: 'Güvenli Hayat',
    title: 'Trafik Kuralları ve 112 Acil Çağrı',
    type: 'Etkinlik',
    emoji: '🚦',
    summary: 'Yaya geçidini, trafik ışıklarının anlamlarını ve acil durumlarda kime başvuracağımızı öğrenelim.',
    objectives: [
      'Trafik ışıklarının renklerini ve anlamlarını bilir.',
      'Güvenli geçiş yerlerini (yaya geçidi, alt/üst geçit) kullanır.',
      'Acil durumlarda 112 Acil Çağrı Merkezini araması gerektiğini bilir.'
    ],
    sections: [
      {
        heading: 'Trafik Işıkları Bize Ne Söyler?',
        body: 'Yollarda güvenliğimiz için trafik işaretlerine mutlaka uymalıyız:',
        examples: ['🔴 Kırmızı: Dur!', '🟡 Sarı: Hazırlan!', '🟢 Yeşil: Geç!']
      },
      {
        heading: 'Karşıdan Karşıya Güvenli Geçiş',
        body: 'Karşıya geçerken mutlaka yaya geçidini, okul geçidini veya alt/üst geçitleri kullanırız. Adım atmadan önce SOLA, sonra SAĞA, tekrar SOLA bakarız.',
        examples: ['🚶 Yaya geçidi kullan', '👀 Sol - Sağ - Sol kontrolü', '📞 Acil durum numarası: 112']
      }
    ],
    worksheet: [
      'Trafik lambası çiz ve kırmızı, sarı, yeşil renklerin anlamlarını yanına yaz.',
      'Acil durumlarda aranan tek numara nedir?',
      'Okula gelirken hangi trafik kurallarına dikkat ediyorsun?'
    ],
    quiz: [
      {
        question: 'Trafik ışığında KIRMIZI ışık ne anlama gelir?',
        options: ['Koş', 'Dur', 'Geç'],
        correct: 1
      },
      {
        question: 'Acil bir durumda yardım istemek için hangi numarayı ararız?',
        options: ['112', '500', '999'],
        correct: 0
      }
    ],
    videoUrl: '',
    createdAt: '2026-10-25'
  },
  {
    id: 'hb-mevsimler-doga',
    subject: 'hayat',
    unit: 'Doğada Hayat',
    title: 'Dört Mevsim ve Doğayı Koruma',
    type: 'Konu Anlatımı',
    emoji: '🌦️',
    summary: 'Bir yılda 4 mevsim vardır: İlkbahar, Yaz, Sonbahar ve Kış. Mevsimlere göre giyinmeyi ve doğayı sevmeyi öğrenelim.',
    objectives: [
      'Dört mevsimin özelliklerini ve mevsime uygun giysileri tanır.',
      'Bitkileri, hayvanları ve çevreyi korumaya özen gösterir.'
    ],
    sections: [
      {
        heading: 'Bir Yıldaki 4 Mevsim',
        body: 'Her mevsimin havası, doğadaki renkleri ve giydiğimiz kıyafetler farklıdır:',
        examples: [
          '🌸 İlkbahar: Çiçekler açar, havalar ısınmaya başlar.',
          '☀️ Yaz: Havalar çok sıcaktır, ince kıyafetler giyeriz.',
          '🍂 Sonbahar: Yapraklar sararır ve dökülür, yağmur yağar.',
          '❄️ Kış: Havalar soğur, kar yağar; mont, atkı, bere giyeriz.'
        ]
      }
    ],
    worksheet: [
      'En sevdiğin mevsim hangisi? Nedenini bir cümleyle yaz.',
      'Kış mevsiminde giydiğimiz 3 kıyafeti yaz.',
      'Doğayı korumak için bugün yapabileceğin bir davranış söyle.'
    ],
    quiz: [
      {
        question: 'Ağaçların yapraklarının sararıp döküldüğü mevsim hangisidir?',
        options: ['Yaz', 'Sonbahar', 'İlkbahar'],
        correct: 1
      },
      {
        question: 'Atkı, bere ve kalın montu en çok hangi mevsimde giyeriz?',
        options: ['Kış', 'Yaz', 'İlkbahar'],
        correct: 0
      }
    ],
    videoUrl: '',
    createdAt: '2026-11-05'
  }
];
