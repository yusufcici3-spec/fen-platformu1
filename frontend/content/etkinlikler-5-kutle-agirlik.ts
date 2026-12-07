import type { Etkinlik } from "@/content/etkinlikler-7-unite-3";

export const KUTLE_AGIRLIK_ETKINLIK: Etkinlik = {
  bosluk: {
    kelimeler: ["kütle", "kilogram", "yer çekimi", "Newton", "eşit kollu terazi", "dinamometre", "değişmez"],
    cumleler: [
      { once: "Bir cismi oluşturan madde miktarına", sonra: "denir.", cevap: "kütle", ipucu: "Cismin içindeki madde miktarı." },
      { once: "Kütlenin birimi", sonra: "(kg) ve gramdır.", cevap: "kilogram", ipucu: "Markette ürünleri tartarken bu birimi kullanırız." },
      { once: "Ağırlık, bir gök cisminin cismi merkezine doğru çekme kuvveti olan", sonra: "kuvvetidir.", cevap: "yer çekimi", ipucu: "Elimizdeki cismi bıraktığımızda aşağı düşmesini sağlar." },
      { once: "Ağırlık bir kuvvet olduğu için birimi", sonra: "(N)’dur.", cevap: "Newton", ipucu: "Kuvvetin birimi." },
      { once: "Kütle,", sonra: "ile ölçülür.", cevap: "eşit kollu terazi", ipucu: "İki kefeli alet." },
      { once: "Ağırlık,", sonra: "ile ölçülür.", cevap: "dinamometre", ipucu: "Yaylı kuvvet ölçer." },
      { once: "Bir cismin kütlesi bulunduğu yere göre", sonra: ".", cevap: "değişmez", ipucu: "Dünya’da da Ay’da da aynıdır." },
    ],
  },
  dogruYanlis: [
    { ifade: "Kütle, bir cismi oluşturan madde miktarıdır.", dogru: true, aciklama: "Kütle madde miktarıdır; birimi kg ve g’dır." },
    { ifade: "Ağırlık bir kuvvettir ve birimi Newton’dur.", dogru: true, aciklama: "Ağırlık yer çekimi kuvvetidir, birimi Newton (N)’dur." },
    { ifade: "Kütle dinamometre ile ölçülür.", dogru: false, aciklama: "Kütle eşit kollu terazi ile ölçülür; dinamometre ağırlığı (kuvveti) ölçer." },
    { ifade: "Bir cismin kütlesi Ay’da Dünya’dakinden daha azdır.", dogru: false, aciklama: "Kütle bulunduğu yere göre değişmez; Ay’da da Dünya’daki kadardır." },
    { ifade: "Bir cismin Ay’daki ağırlığı, Dünya’daki ağırlığının yaklaşık altıda biridir.", dogru: true, aciklama: "Ay’ın çekim kuvveti Dünya’nınkinin yaklaşık altıda biridir." },
    { ifade: "Okul düzeyinde, Dünya’da 1 kg kütleli cismin ağırlığı yaklaşık 10 N’dur.", dogru: true, aciklama: "100 g kütleli cismin ağırlığı yaklaşık 1 N’dur." },
    { ifade: "“Ağırlığım 40 kilo” demek bilimsel olarak doğrudur.", dogru: false, aciklama: "Kilo kütle birimidir; doğrusu “kütlem 40 kg”dır." },
    { ifade: "Aynı yerde kütle arttıkça cismin ağırlığı azalır.", dogru: false, aciklama: "Aynı yerde kütle arttıkça ağırlık da artar." },
  ],
  eslestirme: [
    { sol: "Kütle", sag: "Bir cismi oluşturan madde miktarı" },
    { sol: "Ağırlık", sag: "Yer çekiminin cisme uyguladığı kuvvet" },
    { sol: "Kilogram", sag: "Kütlenin birimi" },
    { sol: "Newton", sag: "Ağırlığın (kuvvetin) birimi" },
    { sol: "Eşit kollu terazi", sag: "Kütle ölçmekte kullanılan iki kefeli alet" },
    { sol: "Dinamometre", sag: "Ağırlığı (kuvveti) ölçen alet" },
  ],
  acikUclu: [],
};
