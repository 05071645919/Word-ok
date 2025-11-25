// Word Realms main game logic

const LANGS = [
  "tr", "en", "ru", "ar", "de", "es", "fr", "it", "pt",
  "az", "kk", "uk", "ja", "ko", "hi", "fa", "id", "ms", "nl", "pl"
];

const UI_TEXT = {
  tr: {
    nativeName: "Türkçe",
    loadingText: "Yükleniyor...",
    levelLabel: "Bölüm",
    continue: "Devam Et",
    foundMeaningTitle: "Bulunan kelimenin anlamı",
    submitWord: "Onayla",
    clearWord: "Sil",
    extraWordsBtn: "Bulunan Kelimeler",
    extraWordsTitle: "Bulunan Ekstra Kelimeler",
    settingsTitle: "Ayarlar",
    music: "Müzik",
    sound: "Ses Efektleri",
    vibration: "Titreşim",
    language: "Dil",
    saveProgress: "İlerlemeni Kaydet",
    noExtraWords: "Henüz ekstra kelime yok.",
    toastAlreadyFound: "Bu kelimeyi zaten buldun.",
    toastInvalid: "Geçersiz kelime.",
    toastExtraWord: "Ekstra kelime:",
    congratsMessages: ["Harikasın!", "Süpersin!", "Çok İyisin!", "Tebrikler!", "Mükemmel!"],
  },
  en: {
    nativeName: "English",
    loadingText: "Loading...",
    levelLabel: "Level",
    continue: "Continue",
    foundMeaningTitle: "Meaning of the found word",
    submitWord: "Submit",
    clearWord: "Clear",
    extraWordsBtn: "Found Words",
    extraWordsTitle: "Extra Words",
    settingsTitle: "Settings",
    music: "Music",
    sound: "Sound Effects",
    vibration: "Vibration",
    language: "Language",
    saveProgress: "Save Progress",
    noExtraWords: "No extra words yet.",
    toastAlreadyFound: "You already found this word.",
    toastInvalid: "Not a valid word.",
    toastExtraWord: "Extra word:",
    congratsMessages: ["Great!", "Awesome!", "Well done!", "Excellent!", "Brilliant!"],
  },
  ru: {
    nativeName: "Русский",
    loadingText: "Загрузка...",
    levelLabel: "Уровень",
    continue: "Продолжить",
    foundMeaningTitle: "Значение найденного слова",
    submitWord: "Готово",
    clearWord: "Очистить",
    extraWordsBtn: "Найденные слова",
    extraWordsTitle: "Дополнительные слова",
    settingsTitle: "Настройки",
    music: "Музыка",
    sound: "Звуки",
    vibration: "Вибрация",
    language: "Язык",
    saveProgress: "Сохранить прогресс",
    noExtraWords: "Пока нет дополнительных слов.",
    toastAlreadyFound: "Ты уже нашёл это слово.",
    toastInvalid: "Неверное слово.",
    toastExtraWord: "Доп. слово:",
    congratsMessages: ["Отлично!", "Супер!", "Молодец!", "Превосходно!", "Круто!"],
  },
  ar: {
    nativeName: "العربية",
    loadingText: "جارٍ التحميل...",
    levelLabel: "المستوى",
    continue: "متابعة",
    foundMeaningTitle: "معنى الكلمة المكتشفة",
    submitWord: "تأكيد",
    clearWord: "مسح",
    extraWordsBtn: "الكلمات المكتشفة",
    extraWordsTitle: "كلمات إضافية",
    settingsTitle: "الإعدادات",
    music: "الموسيقى",
    sound: "المؤثرات الصوتية",
    vibration: "الاهتزاز",
    language: "اللغة",
    saveProgress: "حفظ التقدم",
    noExtraWords: "لا توجد كلمات إضافية بعد.",
    toastAlreadyFound: "لقد وجدت هذه الكلمة من قبل.",
    toastInvalid: "كلمة غير صحيحة.",
    toastExtraWord: "كلمة إضافية:",
    congratsMessages: ["رائع!", "ممتاز!", "أحسنت!", "جميل!", "مذهل!"],
  },
  de: {
    nativeName: "Deutsch",
    loadingText: "Wird geladen...",
    levelLabel: "Level",
    continue: "Weiter",
    foundMeaningTitle: "Bedeutung des gefundenen Wortes",
    submitWord: "Bestätigen",
    clearWord: "Löschen",
    extraWordsBtn: "Gefundene Wörter",
    extraWordsTitle: "Extra-Wörter",
    settingsTitle: "Einstellungen",
    music: "Musik",
    sound: "Soundeffekte",
    vibration: "Vibration",
    language: "Sprache",
    saveProgress: "Fortschritt speichern",
    noExtraWords: "Noch keine extra Wörter.",
    toastAlreadyFound: "Dieses Wort hast du schon gefunden.",
    toastInvalid: "Ungültiges Wort.",
    toastExtraWord: "Extra-Wort:",
    congratsMessages: ["Super!", "Toll!", "Klasse!", "Großartig!", "Genial!"],
  },
  es: {
    nativeName: "Español",
    loadingText: "Cargando...",
    levelLabel: "Nivel",
    continue: "Continuar",
    foundMeaningTitle: "Significado de la palabra encontrada",
    submitWord: "Aceptar",
    clearWord: "Borrar",
    extraWordsBtn: "Palabras encontradas",
    extraWordsTitle: "Palabras extra",
    settingsTitle: "Ajustes",
    music: "Música",
    sound: "Efectos de sonido",
    vibration: "Vibración",
    language: "Idioma",
    saveProgress: "Guardar progreso",
    noExtraWords: "Todavía no hay palabras extra.",
    toastAlreadyFound: "Ya encontraste esta palabra.",
    toastInvalid: "Palabra no válida.",
    toastExtraWord: "Palabra extra:",
    congratsMessages: ["¡Genial!", "¡Excelente!", "¡Muy bien!", "¡Perfecto!", "¡Brillante!"],
  },
};

function cloneLang(code, baseCode, nativeName) {
  UI_TEXT[code] = Object.assign({}, UI_TEXT[baseCode]);
  UI_TEXT[code].nativeName = nativeName;
}

cloneLang("fr", "en", "Français");
cloneLang("it", "en", "Italiano");
cloneLang("pt", "en", "Português");
cloneLang("az", "tr", "Azərbaycanca");
cloneLang("kk", "tr", "Қазақша");
cloneLang("uk", "ru", "Українська");
cloneLang("ja", "en", "日本語");
cloneLang("ko", "en", "한국어");
cloneLang("hi", "en", "हिन्दी");
cloneLang("fa", "ar", "فارسی");
cloneLang("id", "en", "Bahasa Indonesia");
cloneLang("ms", "en", "Bahasa Melayu");
cloneLang("nl", "de", "Nederlands");
cloneLang("pl", "de", "Polski");

// Words and meanings (TR source)
const RAW_WORDS = `
Görevli=Bir işi yapmakla yükümlü kılınmış kişi, memur.
İşveren=Çalışan kişileri ücret karşılığında çalıştıran kişi veya kuruluş.
Kurgucu=Hikaye film veya metinlerin olay örgüsünü düzenleyen kişi.
Meclis=Yasama veya yönetim yetkisi olan kurul, toplantı yeri.
Merdiven=Basamaklardan oluşan, aşağı yukarı inip çıkmaya yarayan yapı.
Planlama=Bir amaca ulaşmak için atılacak adımların önceden düzenlenmesi.
Şiddetle=Güçlü bir şekilde, sert bir biçimde.
Toplumsal=Toplumu ilgilendiren, topluma ait olan, sosyal.
Ulaşım=Bir yerden başka bir yere gitme, erişim.
Kar=Beyaz, hafif buz kristalleri şeklinde yağış.
Kuş=Tüylü, kanatlı, yumurtlayan omurgalı hayvan.
Lal=Dili tutulmuş, konuşamayan.
Nar=Kırmızı taneli, kabuklu bir meyve.
Oda=Bir binanın içindeki ayrılmış bölümlerden her biri.
Pil=Kimyasal enerjiyi elektriğe çeviren aygıt.
Ray=Trenlerin üzerinde gittiği demir yol.
Saç=Baş derisini kaplayan kıllar.
Şal=Omuzlara atılan geniş örtü.
Taş=Katı ve sert madde.
Un=Tahılların öğütülmesiyle elde edilen toz.
Var=Mevcut (yok karşıtı).
Gemi=Su üzerinde yüzen büyük taşıt.
Hava=Dünyayı kuşatan gaz tabakası; atmosfer.
Işık=Cisimleri görmeyi sağlayan fiziksel enerji.
İlgi=Yakınlık duyma, önem verme.
Kale=Savunma amacıyla yapılan kalın duvarlı yapı.
Lale=Soğanlı, güzel çiçekli bir süs bitkisi.
Masa=Ayaklar üzerinde duran, tablası olan mobilya.
Neşe=Sevinç, keyif, mutluluk hali.
Ocak=Ateş yakılan yer, yılın ilk ayı.
Öykü=Hikaye, kurgusal anlatı.
Para=Mübadele aracı, nakit.
Yol=Karadan veya sudan gidiş hattı, yöntem.
Zan=Sanı, şüphe, tahmin.
Zil=Ses çıkarmaya yarayan araç.
Abla=Kız kardeş (büyük).
Bina=Yapı, inşaat.
Cuma=Perşembe ile cumartesi arasındaki gün.
Deri=Vücudun dış yüzeyini kaplayan doku.
Ekim=Toprağa tohum atma işi, yılın 10. ayı.
Fare=Kemirgen, küçük bir memeli hayvan.
Adalet=Hak ve hukuka uygunluk.
Balkon=Bir binanın duvarından dışarı çıkmış bölüm.
Cüzdan=Para veya belge taşımaya yarayan küçük kap.
Çeyrek=Bir bütünün dörtte biri.
Doktor=Hekim, tıp eğitimi almış kişi.
Fıstık=Sert kabuklu, yağlı bir yemiş.
Gözlük=Görme bozukluğunu gidermek için takılan araç.
Hediye=Birine karşılıksız verilen şey, armağan.
Bahçe=Çiçek veya ağaç yetiştirilen toprak alanı.
Ceket=Vücudun üst kısmına giyilen kollu giysi.
Çilek=Kırmızı renkli, hoş kokulu bir meyve.
Deniz=Yer kabuğunun çukur bölümlerini kaplayan tuzlu su.
Dünya=Üzerinde yaşadığımız gezegen.
Fular=Boyuna bağlanan ince kumaş örtü.
Güneş=Isı ve ışık kaynağımız olan yıldız.
Hayat=Yaşam, canlılık süreci.
İnsan=Düşünen, konuşan, toplumsal canlı.
Kağıt=Yazı yazmaya veya baskı yapmaya yarayan madde.
Limon=Sarı renkli, ekşi sulu narenciye.
Müzik=Seslerin ritmik ve estetik dizilimi.
Renk=Işığın gözde oluşturduğu duyum.
Soru=Cevap aramak için yöneltilen söz.
Şaka=Güldürmek amacıyla yapılan eylem veya söz.
Tane=Adet, sayı, küçük parça.
Uçak=Havada uçan motorlu taşıt.
Ümit=Umut, bekleme duygusu.
Vazo=Çiçek koymaya yarayan kap.
Yurt=Bir halkın üzerinde yaşadığı toprak parçası, vatan.
Adres=Bir kimsenin bulunduğu yerin tarifi.
Nefes=Solunum havası.
Orman=Ağaçlarla kaplı geniş alan.
Özgür=Hür, kısıtlanmamış olan.
Resim=Çizgi ve renklerle yapılan betimleme.
Sabah=Günün başlangıç vakti.
Şehir=Nüfusu kalabalık yerleşim merkezi, kent.
Tablo=Yapılan resim, çizelge.
Uygur=Orta Asya'da yaşayan bir Türk boyu.
Vapur=Su buharı gücüyle veya motorla işleyen gemi.
Yarın=Bugünden sonraki gün.
Zaman=Olayların geçtiği süre, vakit.
Armut=Alt kısmı geniş, üstü dar bir meyve.
Biber=Yemeklere tat veren acı veya tatlı sebze.
Ceviz=Sert kabuklu, içi yenen yağlı yemiş.
Çorba=Sebze, tahıl veya etle yapılan sulu yemek.
Daire=Çemberin iç alanı, apartman katındaki konut.
Elmas=Çok sert, değerli ve parlak taş.
Fener=Işık kaynağı, camlı aydınlatma aracı.
Giyim=Giyinme işi, giysi, kılık kıyafet.
Haber=Bir olay veya durum hakkındaki bilgi.
İklim=Bir bölgenin uzun süreli hava durumu ortalaması.
Bayrak=Bir milletin veya kurumun simgesi.
Cetvel=Düz çizgi çizmeye yarayan ölçü aleti.
Çarşaf=Yatağa serilen geniş bez örtü.
Defter=Yazı yazmak için bir araya getirilmiş kağıtlar.
Eczane=İlaçların hazırlandığı ve satıldığı dükkan.
Fincan=Genellikle kahve veya çay içilen kulplu kap.
Gömlek=Vücudun üst kısmına giyilen yakalı giysi.
Heykel=Taş, tunç vb. maddelerden yontulan sanat eseri.
İkamet=Bir yerde oturma, yerleşme.
Jaguar=Güney Amerika'da yaşayan büyük benekli kedi.
Jilet=İnce, keskin tıraş bıçağı.
Kaşık=Yemek yemeye yarayan saplı mutfak aracı.
Liman=Gemilerin yük alıp boşalttığı sığınak.
Makas=Kumaş, kağıt vb. kesmeye yarayan alet.
Nokta=Kalemin bıraktığı küçük iz, cümle sonu işareti.
Ortam=Bir kimsenin içinde bulunduğu çevre, atmosfer.
Önlük=İş yaparken giysiyi korumak için takılan örtü.
Paket=Sarılıp bağlanmış, ambalajlanmış nesne.
Radyo=Ses dalgaları ile yayın yapan cihaz.
Sakal=Erkeklerde çene ve yanaklarda çıkan kıllar.
Şeker=Çay, kahve ve tatlılarda kullanılan tatlı madde.
Tarih=Geçmiş olayları inceleyen bilim, takvim günü.
Uzman=Bir işte belli bir seviyede bilgi ve becerisi olan.
Vişne=Kiraza benzeyen, tadı ekşimsi kırmızı meyve.
Yanak=Yüzün iki yanında, burun ve kulak arasındaki kısım.
Akşam=Güneşin battığı, günün bittiği vakit.
Ahu=Ceylan, güzel gözlü sevgili.
Baz=Temel, esas, kimyada bir madde grubu.
Cem=Toplanma, bir araya gelme.
Çim=Bahçeleri yeşillendiren küçük bitkiler.
Dut=Beyaz veya kara meyveleri olan bir ağaç.
Efe=Batı Anadolu köy yiğidi, ağabey.
Fes=Kırmızı, püsküllü tarihi bir başlık.
Gol=Futbolda topun kale çizgisini geçmesi.
Hak=Adalet, birine düşen pay.
İma=Dolaylı, üstü kapalı anlatma.
İskele=Kıyıdan denize doğru uzanan yapı.
Jelatin=Parlak, şeffaf madde.
Karpuz=İçi kırmızı, sulu, büyük bir meyve.
Lastik=Esnek kauçuk madde.
Mektup=Haberleşmek için yazılan kağıt.
Numara=Sayı, rakam, ölçü.
Otobüs=Çok sayıda yolcu taşıyan büyük taşıt.
Peynir=Sütten yapılan bir besin maddesi.
Rüzgar=Havanın yer değiştirmesiyle oluşan esinti.
Sincap=Ağaçlarda yaşayan kemirgen hayvan.
Şemsiye=Yağmurdan veya güneşten koruyan eşya.
Toprak=Yer kabuğunun üst katmanı.
Vilayet=İl, valilik.
Yaprak=Bitkilerin solunum yapan yeşil uzantısı.
Zengin=Parası veya malı çok olan.
Zürafa=Çok uzun boyunlu, otçul bir hayvan.
Elma=Kırmızı, sarı veya yeşil kabuklu meyve.
Fuar=Ticari ürünlerin sergilendiği büyük pazar.
Gıda=Yiyecek, besin maddesi.
Halı=Yere serilen, genellikle yünden dokuma eşya.
İnat=Bir konuda direnme, fikrini değiştirmeme.
Jüri=Bir yarışmada değerlendirme yapan seçici kurul.
Kutu=İçine eşya koyulan kapaklı nesne.
Leke=Bir yüzeydeki kirlilik izi.
Mavi=Gökyüzü ve denizin rengi.
Nota=Müzik seslerini gösteren işaret.
Otel=Ücret karşılığı konaklanan tesis.
Örtü=Bir şeyin üzerini kapatan nesne.
Peki=Tamam, olur anlamındaki onay sözü.
Jet=Tepkili motorla çalışan hızlı uçak.
Kel=Saçı dökülmüş veya olmayan.
Laf=Söz, konuşma, lakırtı.
Mat=Parlak olmayan, donuk; satrançta yenilgi.
Nem=Havada bulunan su buharı, rutubet.
Oya=İğne veya tığ ile yapılan dantel süsleme.
Pas=Metal­deki oksitlenme; topu takım arkadaşına atma.
Ruh=Canlılık ilkesi, bedenin manevi özü.
Sır=Kimseye söylenmemesi gereken gizli şey.
Şok=Ani ve sarsıcı değişim, şaşkınlık.
Tel=Metalden çekilmiş ince uzun nesne.
Ulu=Yüce, erdemli, çok büyük.
Yat=Gezi veya spor amacıyla kullanılan lüks tekne.
Yaz=En sıcak mevsim.
Zar=İnce deri tabakası, küp şeklinde oyun aracı.
Açık=Kapalı olmayan, rengi koyu olmayan.
Boru=İçi boş silindir şeklinde nesne.
Ceza=Suç işleyenlere uygulanan yaptırım.
Çatı=Bir binanın üzerini örten kısım.
Dolu=İçi boş olmayan; buz taneleri şeklinde yağış.
Rüya=Uykuda görülen hayal, düş.
Sayı=Miktar bildiren birim, rakam.
Şato=Kuleleri olan büyük, görkemli konak.
Tapu=Bir mülkün kime ait olduğunu gösteren belge.
Usta=Bir zanaatı tam olarak öğrenmiş kimse.
Vida=Döndürülerek takılan yivli çivi.
Akıntı=Suyun bir yöne doğru sürekli hareket etmesi.
Çevik=Hızlı ve esnek hareket edebilen, atik.
Gizem=Sırrı çözülmemiş, anlaşılması zor olan durum.
Hayvan=Canlılar âleminden, hareket edebilen, duyarlı varlık.
Katman=Üst üste duran tabakalardan her biri.
Kitap=Ciltlenmiş sayfalar bütünü, basılı veya yazılı eser.
Köylü=Köyde yaşayan, geçimini genellikle tarım ve hayvancılıktan sağlayan kişi.
Kaide=Temel, kural, esas.
Kural=Bir işin veya eylemin nasıl yapılacağını belirleyen ilke.
Merak=Bir şeyi öğrenme isteği, ilgi.
Metin=Yazı, basılı veya el yazısıyla oluşturulmuş eser.
Nane=Keskin kokulu, baharat olarak kullanılan bitki.
Sözcü=Birinin ya da bir grubun adına konuşan temsilci.
Şeffaf=Saydam, ışığı geçiren.
Ücret=Yapılan bir işin karşılığı olarak ödenen para.
Yorum=Bir metni veya olayı açıklayarak değerlendirme.
Öfke=Şiddetli kızgınlık, hiddet.
Puan=Değerlendirme birimi, skor.
Rulo=Silindir şeklinde sarılmış şey.
Sema=Gökyüzü, feza.
Sevi=Aşk, sevgi.
Ajans=Haber toplama ve yayma kurumu.
Apart=Apartman dairesi, özellikle tatil amaçlı kiralanan.
Borç=Geri ödenmek veya yerine getirilmek zorunda olunan şey.
Çekiş=Birbiri ile anlaşamama, mücadele.
Eşarp=Başörtüsü, fular.
Hukuk=Toplumsal ilişkileri düzenleyen kurallar bütünü.
Ambar=Tahıl, eşya vb. şeylerin saklandığı büyük depo.
Beşik=Bebeklerin yattığı, sallanabilen küçük yatak.
Çeviri=Bir dildeki metni başka bir dile aktarma, tercüme.
Dehşet=Çok büyük korku, müthiş.
Evren=Var olan her şeyin tümü, kainat.
Gümüş=Parlak, beyaz renkli, değerli bir metal.
İhtira=Yeni bir şey bulma, icat.
Köprü=İki yakayı veya engeli birbirine bağlayan yapı.
Makine=Enerji türlerini başka bir enerjiye çeviren veya iş yapan araç.
Merkez=Orta yer, odak noktası, yönetim yeri.
Hesap=Sayısal işlem, borç–alacak durumu.
Kabus=Korku veren rüya, karabasan.
Kadın=Yetişkin dişi insan.
Lamba=Işık vermeye yarayan araç.
Mesaj=Bir yerden bir yere gönderilen bilgi, haber.
Nakit=Peşin para, hazır ödeme.
Otlak=Hayvanların otladığı, çayır alan.
Pazar=Ticaretin yapıldığı alan, haftanın bir günü.
Sünni=İslamın Ehl-i Sünnet mezhebine bağlı olan.
Teker=Taşıtların dönerek hareket etmesine sağlayan dairesel parça.
Reçete=Doktorun ilaçları yazdığı kağıt.
Slogan=Kısa, akılda kalıcı söz veya motto.
Şöhret=Herkesçe tanınma durumu, ün.
Terzi=Giysi diken veya onaran kişi.
Timsah=Suda veya karada yaşayan büyük sürüngen.
Varlık=Mevcut olma durumu; zenginlik, mal mülk.
Yastık=Başın altına koyulan içi yumuşak eşya.
Ziyaret=Birini veya bir yeri görmeye gitme.
`;

const WORD_DEFINITIONS = {};
RAW_WORDS.split("\n").forEach(line => {
  line = line.trim();
  if (!line) return;
  const idx = line.indexOf("=");
  if (idx === -1) return;
  const base = line.slice(0, idx).trim();
  const meaning = line.slice(idx + 1).trim();
  const key = base.toLowerCase();
  WORD_DEFINITIONS[key] = { base, defs: { tr: meaning } };
});

const ALL_WORD_KEYS = Object.keys(WORD_DEFINITIONS);

const STORAGE_KEYS = {
  state: "wr_state_v1",
  settings: "wr_settings_v1",
};

let gameState = {
  currentLevel: 1,
  levelWords: [],
  foundWords: [],
  extraWords: [],
};

let settings = {
  language: "tr",
  music: true,
  sound: true,
  vibration: true,
};

let currentInputLetters = [];

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEYS.state, JSON.stringify(gameState));
  } catch (e) {}
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.state);
    if (!raw) return;
    const d = JSON.parse(raw);
    if (typeof d.currentLevel === "number") gameState.currentLevel = d.currentLevel;
    if (Array.isArray(d.extraWords)) gameState.extraWords = d.extraWords;
  } catch (e) {}
}

function saveSettings() {
  try {
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
  } catch (e) {}
}

function loadSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.settings);
    if (!raw) return;
    const d = JSON.parse(raw);
    settings = { ...settings, ...d };
  } catch (e) {}
}

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function normalizeWord(str) {
  if (!str) return "";
  return str.trim().toLowerCase();
}

function getUIText(key) {
  const lang = UI_TEXT[settings.language] || UI_TEXT.tr;
  return lang[key] || UI_TEXT.tr[key] || "";
}

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(el => el.classList.remove("screen--active"));
  const el = document.getElementById(id);
  if (el) el.classList.add("screen--active");
}

function applyLanguageToUI() {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    const txt = getUIText(key);
    if (txt) el.textContent = txt;
  });

  const sel = document.getElementById("select-language");
  if (sel && !sel.dataset.filled) {
    LANGS.forEach(code => {
      const opt = document.createElement("option");
      opt.value = code;
      opt.textContent = (UI_TEXT[code] && UI_TEXT[code].nativeName) || code;
      sel.appendChild(opt);
    });
    sel.dataset.filled = "1";
  }
  if (sel) sel.value = settings.language;
}

function generateLevelWords(levelNumber) {
  const wordCount = 3 + ((levelNumber - 1) % 4);
  const shuffled = shuffleArray(ALL_WORD_KEYS);
  return shuffled.slice(0, wordCount);
}

function buildBoardGrid() {
  const board = document.getElementById("board-grid");
  board.innerHTML = "";
  gameState.levelWords.forEach(key => {
    const def = WORD_DEFINITIONS[key];
    const word = def?.base || key;
    const row = document.createElement("div");
    row.className = "board-row";
    for (const ch of word) {
      const tile = document.createElement("div");
      tile.className = "board-tile";
      tile.textContent = ch.toUpperCase();
      row.appendChild(tile);
    }
    board.appendChild(row);
  });
}

function buildWheelLetters() {
  const wheel = document.getElementById("letter-wheel");
  wheel.innerHTML = "";
  const lettersSet = new Set();
  gameState.levelWords.forEach(key => {
    const base = WORD_DEFINITIONS[key]?.base || key;
    for (const ch of normalizeWord(base)) {
      if (/[a-zçğıöşü]/.test(ch)) lettersSet.add(ch);
    }
  });
  const letters = shuffleArray(Array.from(lettersSet));
  const radius = 80, cx = 110, cy = 110;
  letters.forEach((ch, idx) => {
    const angle = (2 * Math.PI * idx) / letters.length - Math.PI / 2;
    const x = cx + radius * Math.cos(angle);
    const y = cy + radius * Math.sin(angle);
    const btn = document.createElement("button");
    btn.className = "letter-btn";
    btn.textContent = ch.toUpperCase();
    btn.style.left = (x - 26) + "px";
    btn.style.top = (y - 26) + "px";
    btn.dataset.letter = ch;
    btn.addEventListener("click", () => onLetterClick(ch, btn));
    wheel.appendChild(btn);
  });
  currentInputLetters = [];
  updateCurrentWordDisplay();
}

function onLetterClick(ch, btn) {
  if (btn.classList.contains("letter-btn--active")) {
    btn.classList.remove("letter-btn--active");
    const idx = currentInputLetters.indexOf(ch);
    if (idx >= 0) currentInputLetters.splice(idx, 1);
  } else {
    btn.classList.add("letter-btn--active");
    currentInputLetters.push(ch);
  }
  updateCurrentWordDisplay();
}

function updateCurrentWordDisplay() {
  document.getElementById("current-word").textContent = currentInputLetters.join("").toUpperCase();
}

function clearCurrentWord() {
  currentInputLetters = [];
  document.querySelectorAll(".letter-btn--active").forEach(b => b.classList.remove("letter-btn--active"));
  updateCurrentWordDisplay();
}

function handleSubmitWord() {
  const raw = currentInputLetters.join("");
  const word = normalizeWord(raw);
  if (!word || word.length < 2) return;

  const keysForWord = Object.keys(WORD_DEFINITIONS).filter(k => {
    const base = normalizeWord(WORD_DEFINITIONS[k].base);
    return base === word;
  });

  const box = document.getElementById("definition-box");

  if (gameState.foundWords.includes(word) || gameState.extraWords.includes(word)) {
    box.textContent = getUIText("toastAlreadyFound");
    clearCurrentWord();
    return;
  }

  const matchKey = gameState.levelWords.find(k => {
    const base = normalizeWord(WORD_DEFINITIONS[k].base);
    return base === word;
  });

  if (matchKey) {
    gameState.foundWords.push(word);
    const defObj = WORD_DEFINITIONS[matchKey];
    const defText = defObj?.defs?.tr || "";
    box.textContent = defText || getUIText("foundMeaningTitle");
    saveState();
    checkLevelComplete();
    clearCurrentWord();
    return;
  }

  if (keysForWord.length) {
    gameState.extraWords.push(word);
    saveState();
    box.textContent = getUIText("toastExtraWord") + " " + raw.toUpperCase();
    clearCurrentWord();
    return;
  }

  box.textContent = getUIText("toastInvalid");
  clearCurrentWord();
}

function checkLevelComplete() {
  if (gameState.foundWords.length >= gameState.levelWords.length) {
    showLevelCompleteEffect();
  }
}

function showLevelCompleteEffect() {
  const overlay = document.getElementById("level-complete-overlay");
  const textEl = document.getElementById("level-complete-text");
  const msgs = (UI_TEXT[settings.language]?.congratsMessages) || UI_TEXT.tr.congratsMessages;
  textEl.textContent = msgs[Math.floor(Math.random() * msgs.length)];
  overlay.classList.remove("hidden");
  setTimeout(() => {
    overlay.classList.add("hidden");
    if (gameState.currentLevel < 200) gameState.currentLevel += 1;
    startLevelScreen();
    saveState();
  }, 1000);
}

function openExtraPanel() {
  const panel = document.getElementById("panel-extra-words");
  const list = document.getElementById("extra-words-list");
  list.innerHTML = "";
  if (!gameState.extraWords.length) {
    const li = document.createElement("li");
    li.textContent = getUIText("noExtraWords");
    list.appendChild(li);
  } else {
    const sorted = [...gameState.extraWords].sort((a, b) => a.localeCompare(b, "tr"));
    sorted.forEach(w => {
      const li = document.createElement("li");
      li.textContent = w.toUpperCase();
      list.appendChild(li);
    });
  }
  panel.classList.remove("hidden");
}

function closeExtraPanel() {
  document.getElementById("panel-extra-words").classList.add("hidden");
}

function applySettingsToUI() {
  const musicBtn = document.getElementById("toggle-music");
  const soundBtn = document.getElementById("toggle-sound");
  const vibBtn = document.getElementById("toggle-vibration");
  musicBtn.classList.toggle("toggle-pill--on", settings.music);
  soundBtn.classList.toggle("toggle-pill--on", settings.sound);
  vibBtn.classList.toggle("toggle-pill--on", settings.vibration);
}

function toggleSetting(key) {
  settings[key] = !settings[key];
  saveSettings();
  applySettingsToUI();
}

function openSettingsPanel() {
  document.getElementById("panel-settings").classList.remove("hidden");
}

function closeSettingsPanel() {
  document.getElementById("panel-settings").classList.add("hidden");
}

function startLevelScreen() {
  showScreen("screen-level");
  document.getElementById("level-number").textContent = gameState.currentLevel;
  const stone = document.getElementById("level-stone");
  stone.onmousedown = () => { stone.style.transform = "translateY(4px)"; };
  stone.onmouseup = stone.onmouseleave = () => { stone.style.transform = "translateY(0)"; };
}

function startGameScreen() {
  gameState.levelWords = generateLevelWords(gameState.currentLevel);
  gameState.foundWords = [];
  showScreen("screen-game");
  buildBoardGrid();
  buildWheelLetters();
  document.getElementById("definition-box").textContent = "";
}

function init() {
  loadSettings();
  loadState();
  applyLanguageToUI();
  applySettingsToUI();

  // Splash auto transition
  setTimeout(() => {
    startLevelScreen();
  }, 2500);

  document.getElementById("btn-level-continue").addEventListener("click", startGameScreen);
  document.getElementById("btn-back-to-level").addEventListener("click", () => startLevelScreen());

  document.getElementById("btn-submit-word").addEventListener("click", handleSubmitWord);
  document.getElementById("btn-clear-word").addEventListener("click", clearCurrentWord);

  document.getElementById("btn-extra-words").addEventListener("click", openExtraPanel);
  document.getElementById("btn-extra-close").addEventListener("click", closeExtraPanel);

  document.getElementById("btn-settings").addEventListener("click", openSettingsPanel);
  document.getElementById("btn-settings-game").addEventListener("click", openSettingsPanel);
  document.getElementById("btn-settings-close").addEventListener("click", closeSettingsPanel);

  document.getElementById("toggle-music").addEventListener("click", () => toggleSetting("music"));
  document.getElementById("toggle-sound").addEventListener("click", () => toggleSetting("sound"));
  document.getElementById("toggle-vibration").addEventListener("click", () => toggleSetting("vibration"));

  const selLang = document.getElementById("select-language");
  selLang.addEventListener("change", e => {
    settings.language = e.target.value;
    saveSettings();
    applyLanguageToUI();
  });

  document.getElementById("btn-save-progress").addEventListener("click", () => {
    saveState();
    alert("İlerlemen kaydedildi.");
  });

  // Register service worker if supported
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("service-worker.js").catch(() => {});
  }
}

document.addEventListener("DOMContentLoaded", init);
