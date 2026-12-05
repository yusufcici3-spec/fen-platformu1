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
};
