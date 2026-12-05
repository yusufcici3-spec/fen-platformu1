import type { Etkinlik } from "@/content/etkinlikler-7-unite-3";

export const BASINC_ETKINLIK: Etkinlik = {
  bosluk: {
    kelimeler: ["derinlik", "azalır", "her yöne", "artar", "yüzey alanı"],
    cumleler: [
      { once: "Katı basıncı, cisme uygulanan kuvvet arttıkça", sonra: ".", cevap: "artar", ipucu: "Yüzey aynıyken daha çok bastırırsan ne olur?" },
      { once: "Aynı ağırlıktaki cisimlerde zemine değen yüzey büyüdükçe basınç", sonra: ".", cevap: "azalır", ipucu: "Kar ayakkabısını düşün." },
      { once: "Sıvı basıncı, sıvının", sonra: "değeri arttıkça artar.", cevap: "derinlik", ipucu: "Dalgıç aşağı indikçe ne artar?" },
      { once: "Gazlar, bulundukları kabın iç yüzeyine", sonra: "basınç uygular.", cevap: "her yöne", ipucu: "Balon her tarafa doğru şişer." },
      { once: "Katı basıncını etkileyen iki etken kuvvet ve", sonra: "büyüklüğüdür.", cevap: "yüzey alanı", ipucu: "Cismin zemine değen kısmı." },
    ],
  },
  dogruYanlis: [
    { ifade: "Kuvvet aynıyken yüzey alanı arttıkça katı basıncı azalır.", dogru: true, aciklama: "Basınç yüzey alanı ile ters orantılıdır." },
    { ifade: "Sıvı basıncı, kabın şekline göre değişir.", dogru: false, aciklama: "Sıvı basıncı derinliğe ve sıvının yoğunluğuna bağlıdır; kabın şekline bağlı değildir." },
    { ifade: "Gazlar, bulundukları kabın her noktasına basınç uygular.", dogru: true, aciklama: "Gaz tanecikleri kabın her yerine çarpar." },
    { ifade: "Suyun derinliği arttıkça sıvı basıncı azalır.", dogru: false, aciklama: "Derinlik arttıkça sıvı basıncı artar." },
    { ifade: "Çivinin sivri ucunun yüzey alanı küçük olduğu için uyguladığı basınç büyüktür.", dogru: true, aciklama: "Küçük yüzey, büyük basınç demektir." },
  ],
  eslestirme: [
    { sol: "👠 İnce topuklu ayakkabı giymek", sag: "Katı basıncını artırır." },
    { sol: "❄️ Kar ayakkabısı kullanmak", sag: "Katı basıncını azaltır." },
    { sol: "🤿 Denizde derine inmek", sag: "Dalgıca etki eden sıvı basıncını artırır." },
    { sol: "💉 Ucu kapalı enjektörün pistonunu itmek", sag: "Gaz basıncını artırır." },
    { sol: "🛞 Lastiğin havasını indirmek", sag: "Gaz basıncını azaltır." },
  ],
  acikUclu: [
    { soru: "Aynı ağırlıktaki iki özdeş tuğladan A yatay, B dik konulmuştur. a) Hangisinde zemine uygulanan basınç fazladır? Neden? b) Basıncı azaltmak için ne yapılabilir?", ornek: "a) B; ağırlıklar aynı, zemine değen yüzey alanı daha küçüktür. b) Tuğla en geniş yüzeyi üzerine yatırılabilir." },
    { soru: "Su dolu kapta K noktası yüzeye yakın, L noktası dibe yakındır. a) Hangisinde sıvı basıncı büyüktür? Neden? b) Su seviyesi artırılırsa basınçlar nasıl değişir?", ornek: "a) L; derinliği daha fazladır. b) İki noktanın da derinliği arttığı için ikisinde de basınç artar." },
    { soru: "Şişirilmiş balon yüksek bir dağa çıkarılınca hacmi artıyor. a) Nedeni nedir? b) Balonun içindeki gaz basıncı nasıl değişir?", ornek: "a) Yükseğe çıkıldıkça açık hava basıncı azalır, içerideki gaz balonu genişletir. b) Sıcaklık değişmiyorsa hacim arttığı için iç gaz basıncı azalır." },
  ],
};
