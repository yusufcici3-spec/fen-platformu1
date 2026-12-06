import type { Etkinlik } from "@/content/etkinlikler-7-unite-3";

// 6. sınıf Ünite 3 – Canlılarda Sistemler: Sinir Sistemi etkinlikleri
export const SINIR_SISTEMI_ETKINLIK: Etkinlik = {
  bosluk: {
    kelimeler: ["nöron", "sinaps", "merkezi", "çevresel", "büyük beyin", "beyincik", "omurilik soğanı", "refleks"],
    cumleler: [
      { once: "Sinir sisteminin temel birimi", sonra: "dur.", cevap: "nöron", ipucu: "Sinir hücresinin adı." },
      { once: "İki nöron arasındaki bağlantı bölgesine", sonra: "denir.", cevap: "sinaps", ipucu: "Bilgi bu bölgeden bir nörondan diğerine geçer." },
      { once: "Beyin ve omurilikten oluşan kısma", sonra: "sinir sistemi denir.", cevap: "merkezi", ipucu: "“Merkez” kelimesiyle ilgili." },
      { once: "Vücudun her yerine uzanan sinirlerden oluşan kısma", sonra: "sinir sistemi denir.", cevap: "çevresel", ipucu: "Merkezin çevresine yayılan sinirler." },
      { once: "Düşünme, öğrenme ve hafızadan", sonra: "sorumludur.", cevap: "büyük beyin", ipucu: "Beynin en büyük bölümü." },
      { once: "Denge ve koordinasyonu sağlayan beyin bölümü", sonra: "tir.", cevap: "beyincik", ipucu: "Bisiklette düşmemeni sağlar." },
      { once: "Solunum ve kalp atımı gibi yaşamsal olayları yöneten kısım", sonra: "dır.", cevap: "omurilik soğanı", ipucu: "Sen düşünmeden çalışan, beyin ile omurilik arasındaki bölüm." },
      { once: "Ani, hızlı ve istemsiz tepkilere", sonra: "denir.", cevap: "refleks", ipucu: "Sıcak bir şeye dokununca elini çekmen gibi." },
    ],
  },
  dogruYanlis: [
    { ifade: "Nöronlar, sinir sisteminin temel hücreleridir.", dogru: true, aciklama: "Nöron = sinir hücresi." },
    { ifade: "Beyincik, öğrenme ve hafızadan sorumludur.", dogru: false, aciklama: "Öğrenme ve hafıza büyük beynin görevidir; beyincik denge ve koordinasyonu sağlar." },
    { ifade: "Omurilik soğanı, hayati olayları yönetir.", dogru: true, aciklama: "Solunum ve kalp atışı omurilik soğanı tarafından yönetilir." },
    { ifade: "Refleksler, doğuştan ya da sonradan kazanılabilir.", dogru: true, aciklama: "Emme doğuştan, bisiklet sürme sonradan kazanılan örnektir." },
    { ifade: "Çevresel sinir sistemi, beyin ve omurilikten oluşur.", dogru: false, aciklama: "Beyin ve omurilik merkezi sinir sistemini oluşturur; çevresel sinir sistemi vücuda uzanan sinirlerdir." },
    { ifade: "Sinaps, iki nöron arasındaki iletişim bölgesidir.", dogru: true, aciklama: "Bilgi sinapslar üzerinden aktarılır." },
  ],
  eslestirme: [
    { sol: "Büyük beyin", sag: "Düşünme, öğrenme ve hafızayı sağlar." },
    { sol: "Beyincik", sag: "Denge ve koordinasyonu sağlar." },
    { sol: "Omurilik soğanı", sag: "Solunum ve kalp atımını yönetir." },
    { sol: "Omurilik", sag: "Beyin ile vücut arasında bilgi taşır, refleks merkezidir." },
    { sol: "Merkezi sinir sistemi", sag: "Beyin ve omurilikten oluşur." },
    { sol: "Çevresel sinir sistemi", sag: "Vücudun her yerine uzanan sinirlerden oluşur." },
    { sol: "Doğuştan refleks", sag: "Emme, hapşırma gibi öğrenmeye gerek olmayan tepkiler." },
    { sol: "Sonradan kazanılan refleks", sag: "Bisiklet sürme, klavye kullanma gibi tekrarla öğrenilen beceriler." },
  ],
  acikUclu: [
    { soru: "Sıcak bir tencereye yanlışlıkla dokunan bir kişi, elini hemen geri çekiyor. a) Bu tepkinin adı nedir? b) Tepkinin gerçekleşmesinde hangi sinir sistemi bölümleri görev alır? Sırasıyla yazınız.", ornek: "a) Refleks. b) Deri (duyu reseptörü) → çevresel sinir sistemi (duyu nöronu) → merkezi sinir sistemi (omurilik) → çevresel sinir sistemi (motor nöron) → kas (elin çekilmesi)." },
    { soru: "Bir öğrenci, uzun süre bilgisayar başında çalıştıktan sonra baş ağrısı ve dikkat dağınıklığı yaşıyor. a) Bu durumun beynin hangi bölümüyle ilişkili olabileceğini yazınız. b) Bu olumsuzluğu azaltmak için neler yapılabilir? İki öneri yazınız.", ornek: "a) Büyük beyin (dikkat, düşünme ve algılama merkezi). b) Düzenli aralıklarla ekrandan mola vermek, yeterli ve düzenli uyumak (ayrıca bol su içmek, açık havada vakit geçirmek)." },
  ],
};
