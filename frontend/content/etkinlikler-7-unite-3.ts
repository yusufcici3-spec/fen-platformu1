export type Etkinlik = {
  bosluk: { kelimeler: string[]; cumleler: { once: string; sonra: string; cevap: string; ipucu: string }[] };
  dogruYanlis: { ifade: string; dogru: boolean; aciklama: string }[];
  eslestirme: { sol: string; sag: string }[];
  acikUclu: { soru: string; ornek: string }[];
};

export const ETKINLIKLER: Record<string, Etkinlik> = {
  "dolasim-sistemi": {
    bosluk: {
      kelimeler: ["kalp", "damar", "kan", "büyük", "küçük", "atardamar"],
      cumleler: [
        { once: "Kanın vücutta dolaşmasını sağlayan, pompa görevi gören organ", sonra: "olarak adlandırılır.", cevap: "kalp", ipucu: "Göğüs boşluğundaki kaslı pompayı düşün." },
        { once: "Kan, vücutta", sonra: "içinde dolaşır.", cevap: "damar", ipucu: "Kanın izlediği borulara ne denir?" },
        { once: "Akciğerlere giden ve akciğerlerden kalbe dönen kanın izlediği yola", sonra: "kan dolaşımı denir.", cevap: "küçük", ipucu: "Yalnızca kalp ile akciğer arasındaki kısa yol." },
        { once: "Vücudun tümüne kan götürüp tekrar kalbe getiren dolaşıma", sonra: "kan dolaşımı denir.", cevap: "büyük", ipucu: "Tüm vücudu kapsayan uzun yol." },
        { once: "Kalpten çıkan kanı vücuda taşıyan damarlara", sonra: "denir.", cevap: "atardamar", ipucu: "Kanı kalpten uzaklaştıran damar çeşidi." },
        { once: "Oksijen, besin ve atık maddelerin taşınmasında görev yapan sıvıya", sonra: "denir.", cevap: "kan", ipucu: "Damarların içindeki kırmızı sıvı." },
      ],
    },
    dogruYanlis: [
      { ifade: "Kalp, istemsiz çalışan kaslı bir organdır.", dogru: true, aciklama: "Kalp biz istemeden kasılıp gevşer." },
      { ifade: "Atardamarlar, kanı kalbe getiren damarlardır.", dogru: false, aciklama: "Atardamarlar kanı kalpten uzaklaştırır; kalbe getirenler toplardamarlardır." },
      { ifade: "Küçük kan dolaşımı kalp ile akciğerler arasında gerçekleşir.", dogru: true, aciklama: "Kan sağ karıncıktan akciğere gider, sol kulakçığa döner." },
      { ifade: "Büyük kan dolaşımı vücudun tüm organlarına kan götürür.", dogru: true, aciklama: "Sol karıncıktan çıkan kan tüm vücuda dağılır." },
      { ifade: "Kanın yapısında alyuvar, akyuvar, kan pulcukları ve plazma bulunur.", dogru: true, aciklama: "Plazma sıvı kısımdır; diğerleri kan hücreleri ve pulcuklarıdır." },
    ],
    eslestirme: [
      { sol: "Alyuvar", sag: "Oksijen ve karbondioksit taşır." },
      { sol: "Akyuvar", sag: "Vücudu mikroplara karşı savunur." },
      { sol: "Kan pulcuğu", sag: "Kanın pıhtılaşmasını sağlar." },
      { sol: "Plazma", sag: "Kanın sıvı kısmıdır." },
    ],
    acikUclu: [
      { soru: "Büyük ve küçük kan dolaşımının izlediği yolu, kalp ve akciğerleri de kullanarak maddeler hâlinde açıklayınız.", ornek: "Küçük dolaşım: Sağ karıncık → akciğer atardamarı → akciğerler → akciğer toplardamarı → sol kulakçık. Büyük dolaşım: Sol karıncık → aort → vücut → ana toplardamarlar → sağ kulakçık." },
      { soru: "Düzenli egzersiz yapmanın kalp ve dolaşım sistemine sağladığı en az iki faydayı yazınız.", ornek: "Kalp kasını güçlendirir, kan dolaşımını destekler, damar sağlığını korumaya yardımcı olur." },
      { soru: "Uzun süre hareketsiz kalan bir kişinin dolaşım sisteminde hangi sorunlar oluşabilir?", ornek: "Kan dolaşımı yavaşlayabilir, bacaklarda pıhtı oluşma riski artabilir, kalp ve damar hastalıkları riski yükselebilir." },
    ],
  },
  "sindirim-sistemi": {
    bosluk: {
      kelimeler: ["mide", "anüs", "sindirim", "ince", "diş ve tükürük"],
      cumleler: [
        { once: "Besinlerin kana geçebilecek kadar küçük parçalara ayrılmasına", sonra: "denir.", cevap: "sindirim", ipucu: "Sistemin adını düşün." },
        { once: "Ağızda besinlerin hem mekanik hem de kimyasal sindirimi", sonra: "ile başlar.", cevap: "diş ve tükürük", ipucu: "Biri parçalar, diğeri enzim içerir." },
        { once: "Proteinlerin kimyasal sindiriminin başladığı organ:", sonra: ".", cevap: "mide", ipucu: "Besinleri çalkalayan torba biçimli organ." },
        { once: "Sindirilmiş besinlerin kana geçtiği bölüm", sonra: "bağırsaktır.", cevap: "ince", ipucu: "Villusların bulunduğu bağırsak." },
        { once: "Sindirim atıklarının vücuttan atıldığı yapı:", sonra: ".", cevap: "anüs", ipucu: "Sindirim kanalının son yapısı." },
      ],
    },
    dogruYanlis: [
      { ifade: "Ağızda yalnızca mekanik sindirim gerçekleşir.", dogru: false, aciklama: "Ağızda tükürükle karbonhidratların kimyasal sindirimi de başlar." },
      { ifade: "Mide, besinlerin geçici olarak depolandığı organdır.", dogru: true, aciklama: "Mide besinleri bir süre tutar, çalkalar ve sindirir." },
      { ifade: "İnce bağırsakta sindirilmiş besinler kana emilir.", dogru: true, aciklama: "Villuslar emilim yüzeyini artırır." },
      { ifade: "Kalın bağırsakta su ve minerallerin emilimi gerçekleşir.", dogru: true, aciklama: "Kalan artıklar dışkıya dönüşür." },
      { ifade: "Karaciğer, pankreas ve safra kesesi sindirime yardımcı yapılardır.", dogru: true, aciklama: "Besin bu yapıların içinden geçmez." },
    ],
    eslestirme: [
      { sol: "Ağız", sag: "Besinlerin kimyasal sindirimine başlar." },
      { sol: "Mide", sag: "Besinleri çalkalayarak sindirir." },
      { sol: "İnce bağırsak", sag: "Sindirilmiş besinleri kana geçirir." },
      { sol: "Kalın bağırsak", sag: "Su ve minerallerin emilimini sağlar." },
      { sol: "Karaciğer", sag: "Safra üretir." },
    ],
    acikUclu: [
      { soru: "🍔 Bir besinin sindirim yolculuğunda uğradığı organları sırayla yazınız.", ornek: "Ağız → yutak → yemek borusu → mide → ince bağırsak → kalın bağırsak → anüs." },
      { soru: "Bir öğrenci yediği besinlerin enerjisinden yeterince faydalanamadığını fark ediyor. Olası nedenlerini sindirim sistemiyle ilişkilendirerek açıklayınız.", ornek: "Besinleri iyi çiğnememesi, enzimlerin yeterince çalışmaması veya ince bağırsaktaki villusların zarar görmesi sindirimi ve emilimi azaltabilir." },
      { soru: "Tavuk eti ile nohuttan hangisinin sindirimi daha kolaydır? İçerik ve organlar açısından açıklayınız.", ornek: "Genellikle tavuk eti daha kolay sindirilir: ağırlıklı olarak proteindir, kimyasal sindirimi midede başlar. Nohut protein yanında karbonhidrat (sindirimi ağızda başlar) ve bol lif içerir; lif sindirilmez." },
    ],
  },
  "bosaltim-sistemi": {
    bosluk: {
      kelimeler: ["üretra", "üre", "boşaltım", "mineral tuzları", "böbrek", "üreter"],
      cumleler: [
        { once: "Vücudumuzda oluşan atık maddelerin vücuttan uzaklaştırılmasına", sonra: "denir.", cevap: "boşaltım", ipucu: "Sistemin adını düşün." },
        { once: "Boşaltım sisteminin temel organı", sonra: "olarak bilinir.", cevap: "böbrek", ipucu: "Kanı süzen fasulye biçimli organ." },
        { once: "Böbreklerde oluşan idrar", sonra: "ile mesaneye taşınır.", cevap: "üreter", ipucu: "Böbrek ile mesane arasındaki kanal." },
        { once: "İdrarın vücut dışına atılmasını sağlayan yapı", sonra: "olarak adlandırılır.", cevap: "üretra", ipucu: "Mesaneden dışarı açılan yol." },
        { once: "Sağlıklı bir insanın idrarında sudan başka, azotlu bir atık olan", sonra: "bulunur.", cevap: "üre", ipucu: "Kandan süzülen azotlu atık." },
        { once: "İdrarda su ve üre dışında sodyum, klor gibi", sonra: "da bulunur.", cevap: "mineral tuzları", ipucu: "Na⁺ ve Cl⁻ bu gruptandır." },
      ],
    },
    dogruYanlis: [
      { ifade: "Böbrekler, kandaki atık maddeleri süzerek idrarı oluşturur.", dogru: true, aciklama: "Süzülme nefronlarda gerçekleşir." },
      { ifade: "İdrar, böbrekten mesaneye üreterlerle taşınır.", dogru: true, aciklama: "Her böbrekten bir üreter çıkar." },
      { ifade: "İdrar vücutta geçici olarak üreterlerde depolanır.", dogru: false, aciklama: "İdrar mesanede (idrar kesesi) depolanır." },
      { ifade: "Vücutta su dengesinin sağlanmasında boşaltım sistemi görev alır.", dogru: true, aciklama: "Böbrekler atılacak su miktarını ayarlar." },
      { ifade: "Sağlıklı bir insanın idrarında normalde şeker ve protein bulunmaz.", dogru: true, aciklama: "Glikoz geri emilir; büyük proteinler süzülmez." },
    ],
    eslestirme: [
      { sol: "Böbrek", sag: "Kanı süzerek atık maddeleri uzaklaştırır." },
      { sol: "Üreter", sag: "İdrarı böbrekten mesaneye taşır." },
      { sol: "Mesane", sag: "İdrarı geçici olarak depolar." },
      { sol: "Üretra", sag: "İdrarın vücut dışına atılmasını sağlar." },
    ],
    acikUclu: [
      { soru: "A kişisi günde 2,5 L su içip 6–8 kez, B kişisi 0,5 L su içip 2–3 kez idrara çıkıyor. Hangisinin boşaltım sistemi için daha sağlıklı koşullar var? Neden?", ornek: "A kişisi. Yeterli su, atıkların idrarla uzaklaştırılmasını kolaylaştırır. B kişisi az su içtiği için idrarı az ve yoğundur. Yalnız bu bilgilerle hastalık tanısı konamaz." },
      { soru: "Uzun süre tuzlu beslenen bir kişide böbreklerin daha fazla çalışması neden beklenir?", ornek: "Kandaki fazla tuzun böbreklerle uzaklaştırılması gerekir; bu da böbreklerin yükünü artırır." },
      { soru: "İdrarda şeker veya protein bulunması hangi durumların belirtisi olabilir? Ne yapılmalıdır?", ornek: "Şeker, şeker hastalığının; protein, böbreklerin süzme yapısındaki bir sorunun belirtisi olabilir. Doktora başvurulmalıdır." },
    ],
  },
  "solunum-sistemi": {
    bosluk: {
      kelimeler: ["bronşçuk", "daralır", "oksijen", "alveoller", "diyafram", "soluk borusu", "gevşer", "karbondioksit", "genişler"],
      cumleler: [
        { once: "Solunumla vücuda alınan gaz", sonra: "olarak bilinir.", cevap: "oksijen", ipucu: "Hücrelerin enerji için kullandığı gaz." },
        { once: "Vücuttan dışarı verilen atık gaz", sonra: "olarak bilinir.", cevap: "karbondioksit", ipucu: "Hücrelerde oluşan atık gaz." },
        { once: "Havanın yolu: burun → yutak → gırtlak →", sonra: "→ bronş.", cevap: "soluk borusu", ipucu: "Kıkırdak halkalı boru." },
        { once: "Havanın yolu: bronş →", sonra: "→ alveol.", cevap: "bronşçuk", ipucu: "Bronşların ince dalları." },
        { once: "Akciğerlerde gaz alışverişinin gerçekleştiği yapılar", sonra: "olarak adlandırılır.", cevap: "alveoller", ipucu: "Küçük hava kesecikleri." },
        { once: "Soluk alma sırasında", sonra: "kası kasılır.", cevap: "diyafram", ipucu: "Göğüs ile karın boşluğu arasındaki kas." },
        { once: "Soluk alırken göğüs kafesi", sonra: ".", cevap: "genişler", ipucu: "İçeri hava girmesi için hacim artmalı." },
        { once: "Soluk verme sırasında diyafram kası", sonra: ".", cevap: "gevşer", ipucu: "Kasılmanın tersi." },
        { once: "Soluk verirken göğüs kafesi", sonra: ".", cevap: "daralır", ipucu: "Hacim azalır." },
      ],
    },
    dogruYanlis: [
      { ifade: "Gaz alışverişi alveollerde gerçekleşir.", dogru: true, aciklama: "Alveoller kılcal damarlarla çevrilidir." },
      { ifade: "Solunum sadece akciğerlerde gerçekleşir.", dogru: false, aciklama: "Hücresel solunum hücrelerde gerçekleşir." },
      { ifade: "Diyafram kası soluk almada kasılır, soluk vermede gevşer.", dogru: true, aciklama: "Kasılınca aşağı iner, gevşeyince yukarı çıkar." },
      { ifade: "Havanın vücuda ilk girdiği organ yutaktır.", dogru: false, aciklama: "Hava önce burundan girer." },
      { ifade: "Sigara ve zararlı gazlar akciğer sağlığını olumsuz etkiler.", dogru: true, aciklama: "Dumandan uzak durmak gerekir." },
    ],
    eslestirme: [
      { sol: "Burun", sag: "Havayı süzer, ısıtır ve nemlendirir." },
      { sol: "Gırtlak", sag: "Sesin oluşmasını sağlar." },
      { sol: "Soluk borusu", sag: "Havayı akciğerlere doğru iletir." },
      { sol: "Akciğer", sag: "Bronşçukları ve alveolleri içinde bulunduran organdır." },
      { sol: "Alveol", sag: "Kan ile hava arasındaki gaz değişimini sağlar." },
    ],
    acikUclu: [
      { soru: "Bir kişi dinlenirken dakikada 12, koşarken 28 kez soluk alıp veriyor. a) Sayı neden artar? b) Solunum sistemi vücudumuz için neden önemlidir?", ornek: "a) Koşarken kasların enerji ihtiyacı artar; daha çok oksijen alınmalı ve daha çok karbondioksit atılmalıdır. b) Hücrelere gereken oksijeni sağlar, karbondioksiti uzaklaştırır." },
      { soru: "Yüksek bir dağdaki kişi neden daha hızlı soluk alıp verir?", ornek: "Yükseklerde hava basıncı düşüktür ve her solukta daha az oksijen alınır. Vücut bunu daha hızlı soluyarak karşılamaya çalışır." },
      { soru: "Balonlu akciğer modelinde I. durumda lastik zar serbest, II. durumda aşağı çekilmiştir. a) Durumları açıklayınız. b) Balonlar neyi modeller? c) Lastik zar hangi yapının görevini yapar?", ornek: "a) I: Balonlar daha az şişkindir. II: Zar aşağı çekilince hacim artar, iç basınç azalır, hava girer ve balonlar şişer. b) Akciğerleri. c) Diyaframı." },
    ],
  },
};
