// Yeni içerik eklediğinde bu listenin BAŞINA bir satır ekle (en yeni üstte).
// Ana sayfadaki "Son Eklenenler" bölümü bunu otomatik gösterir.
export type SonEklenen = {
  id: string;
  title: string;
  type: "Konu" | "Soru" | "Oyun" | "PDF" | "Video" | "Deneme";
  label: string;
  createdAt: string; // YYYY-MM-DD
  href: string;
  classLevel?: number;
};

export const SON_EKLENENLER: SonEklenen[] = [
  { id: "fas-7-sindirim-dolasim", title: "7. Sınıf Sindirim ve Dolaşım Sistemi Çalışma Kâğıdı", type: "PDF", label: "Fasikül", createdAt: "2026-12-21", href: "/fasikuller?sinif=7", classLevel: 7 },
  { id: "deneme-7-sistemler", title: "7. Sınıf Sindirim–Solunum–Dolaşım Denemesi (20 görselli soru)", type: "Deneme", label: "Deneme", createdAt: "2026-12-19", href: "/denemeler/yeni-nesil/7-sinif-sindirim-solunum-dolasim-deneme", classLevel: 7 },
  { id: "deneme-6-bursluluk", title: "6. Sınıf Bursluluk Denemesi: 1–5. Üniteler (20 görselli soru)", type: "Deneme", label: "Deneme", createdAt: "2026-12-19", href: "/denemeler/yeni-nesil/6-sinif-bursluluk-1-5-unite-gorselli-deneme", classLevel: 6 },
  { id: "deneme-5-bursluluk", title: "5. Sınıf Bursluluk Denemesi: 1–5. Üniteler (20 görselli ve öncüllü soru)", type: "Deneme", label: "Deneme", createdAt: "2026-12-19", href: "/denemeler/yeni-nesil/5-sinif-bursluluk-1-5-unite-gorselli-oncullu-deneme", classLevel: 5 },
  { id: "deneme-5-unite-5-zor", title: "5. Sınıf 5. Ünite Maddenin Doğası Zor Denemesi (20 soru)", type: "Deneme", label: "Deneme", createdAt: "2026-12-19", href: "/denemeler/yeni-nesil/5-sinif-unite-5-maddenin-dogasi-zor-deneme", classLevel: 5 },
  { id: "deneme-5-unite-4-zor", title: "5. Sınıf 4. Ünite Işığın Dünyası Zor Denemesi (20 soru)", type: "Deneme", label: "Deneme", createdAt: "2026-12-19", href: "/denemeler/yeni-nesil/5-sinif-unite-4-isigin-dunyasi-zor-deneme", classLevel: 5 },
  { id: "deneme-5-unite-3-zor", title: "5. Sınıf 3. Ünite Canlıların Yapısına Yolculuk Zor Denemesi (20 soru)", type: "Deneme", label: "Deneme", createdAt: "2026-12-18", href: "/denemeler/yeni-nesil/5-sinif-unite-3-canlilarin-yapisina-yolculuk-zor-deneme", classLevel: 5 },
  { id: "deneme-5-unite-2-zor", title: "5. Sınıf 2. Ünite Kuvveti Tanıyalım Zor Denemesi (20 soru)", type: "Deneme", label: "Deneme", createdAt: "2026-12-18", href: "/denemeler/yeni-nesil/5-sinif-unite-2-kuvveti-taniyalim-zor-deneme", classLevel: 5 },
  { id: "deneme-5-gorselli", title: "5. Sınıf Görselli Değerlendirme Denemesi (20 soru)", type: "Deneme", label: "Deneme", createdAt: "2026-12-18", href: "/denemeler/yeni-nesil/5-sinif-fen-gorselli-deneme", classLevel: 5 },
  { id: "soru-9-biyoloji-1", title: "9. Sınıf Biyoloji 1. Ünite: 50 Görselli Yeni Nesil Soru", type: "Soru", label: "Soru Çöz", createdAt: "2026-12-18", href: "/sinif/9/yasam/soru-coz", classLevel: 9 },
  { id: "konu-9-biyoloji-2", title: "9. Sınıf Biyoloji 2. Ünite: Organizasyon", type: "Konu", label: "Konu Anlatımı", createdAt: "2026-12-17", href: "/sinif/9/organizasyon", classLevel: 9 },
  { id: "konu-9-biyoloji-1", title: "9. Sınıf Biyoloji 1. Ünite: Yaşam", type: "Konu", label: "Konu Anlatımı", createdAt: "2026-12-17", href: "/sinif/9/yasam", classLevel: 9 },
  { id: "anim-9-atom-modelleri", title: "9. Sınıf Kimya: Geçmişten Günümüze Atom Modelleri Animasyonu", type: "Konu", label: "Animasyon", createdAt: "2026-12-16", href: "/animasyonlar/9/atom-modelleri", classLevel: 9 },
  { id: "fas-8-madde-endustri", title: "8. Sınıf 4. Ünite: Madde ve Endüstri Fasikülü", type: "PDF", label: "Fasikül", createdAt: "2026-12-16", href: "/fasikuller?sinif=8", classLevel: 8 },
  { id: "konu-9-kimya-3", title: "9. Sınıf Kimya 3. Ünite: Sürdürülebilirlik", type: "Konu", label: "Konu Anlatımı", createdAt: "2026-12-14", href: "/sinif/9/surdurulebilirlik", classLevel: 9 },
  { id: "deneme-7-unite-1-3", title: "7. Sınıf 1-3. Ünite Denemesi (20 görselli soru)", type: "Deneme", label: "Deneme", createdAt: "2026-12-13", href: "/denemeler/yeni-nesil/7-sinif-unite-1-3-deneme", classLevel: 7 },
  { id: "deneme-8-mevsim-dna-basinc-2", title: "8. Sınıf Mevsimler ve İklim, DNA ve Genetik Kod, Basınç Denemesi 2 (20 görselli soru)", type: "Deneme", label: "Deneme", createdAt: "2026-12-13", href: "/denemeler/yeni-nesil/mevsim-iklim-dna-basinc-deneme-2", classLevel: 8 },
  { id: "deneme-8-mevsim-dna-basinc", title: "8. Sınıf Mevsimler ve İklim, DNA ve Genetik Kod, Basınç Denemesi (20 görselli soru)", type: "Deneme", label: "Deneme", createdAt: "2026-12-12", href: "/denemeler/yeni-nesil/mevsim-iklim-dna-basinc-deneme", classLevel: 8 },
  { id: "fas-6-canlilarda-sistemler", title: "6. Sınıf 3. Ünite: Canlılarda Sistemler Fasikülü", type: "PDF", label: "Fasikül", createdAt: "2026-12-06", href: "/fasikuller?sinif=6", classLevel: 6 },
  { id: "fas-5-kutle-agirlik", title: "5. Sınıf 2. Ünite: Kütle ve Ağırlık Fasikülü", type: "PDF", label: "Fasikül", createdAt: "2026-12-05", href: "/fasikuller?sinif=5", classLevel: 5 },
  { id: "oyun-5-kemik", title: "Kemiği Bil Oyunu", type: "Oyun", label: "Oyun", createdAt: "2026-12-04", href: "/animasyonlar/5/iskelet-oyunu", classLevel: 5 },
  { id: "fas-7-vucut-sistemleri", title: "Vücut Sistemleri Fasikülü", type: "PDF", label: "Fasikül", createdAt: "2026-12-04", href: "/fasikuller?sinif=7", classLevel: 7 },
  { id: "soru-9-kimya-2", title: "9. Sınıf Kimya 2. Ünite: 50 Görselli Yeni Nesil Soru", type: "Soru", label: "Soru Çöz", createdAt: "2026-12-05", href: "/sinif/9/etkilesimler/soru-coz", classLevel: 9 },
  { id: "konu-9-kimya-2", title: "9. Sınıf Kimya 2. Ünite: Etkileşimler", type: "Konu", label: "Konu Anlatımı", createdAt: "2026-12-02", href: "/sinif/9/etkilesimler", classLevel: 9 },
  { id: "soru-9-kimya-1", title: "9. Sınıf Kimya 1. Ünite: 50 Görselli Yeni Nesil Soru", type: "Soru", label: "Soru Çöz", createdAt: "2026-12-01", href: "/sinif/9/etkilesim/soru-coz", classLevel: 9 },
  { id: "konu-9-kimya-1", title: "9. Sınıf Kimya 1. Ünite: Etkileşim", type: "Konu", label: "Konu Anlatımı", createdAt: "2026-12-01", href: "/sinif/9/etkilesim", classLevel: 9 },
  { id: "anim-5-iskelet", title: "İskelet Sistemi Animasyonu", type: "Konu", label: "Animasyon", createdAt: "2026-11-30", href: "/animasyonlar/5/iskelet-sistemi", classLevel: 5 },
  { id: "fas-9-2", title: "9. Sınıf Fizik 2. Ünite Fasikülü", type: "PDF", label: "Fasikül", createdAt: "2026-11-30", href: "/fasikuller?sinif=9", classLevel: 9 },
  { id: "soru-9-4", title: "9. Sınıf Fizik 4. Ünite: 50 Görselli Yeni Nesil Soru", type: "Soru", label: "Soru Çöz", createdAt: "2026-11-29", href: "/sinif/9/enerji/soru-coz", classLevel: 9 },
  { id: "konu-9-4", title: "9. Sınıf Fizik: Enerji", type: "Konu", label: "Konu Anlatımı", createdAt: "2026-11-29", href: "/sinif/9/enerji", classLevel: 9 },
  { id: "soru-9-3", title: "9. Sınıf Fizik 3. Ünite: 50 Görselli Yeni Nesil Soru", type: "Soru", label: "Soru Çöz", createdAt: "2026-11-29", href: "/sinif/9/akiskanlar/soru-coz", classLevel: 9 },
  { id: "konu-9-3", title: "9. Sınıf Fizik: Akışkanlar", type: "Konu", label: "Konu Anlatımı", createdAt: "2026-11-29", href: "/sinif/9/akiskanlar", classLevel: 9 },
  { id: "soru-9-2", title: "9. Sınıf Fizik 2. Ünite: 50 Görselli Yeni Nesil Soru", type: "Soru", label: "Soru Çöz", createdAt: "2026-11-29", href: "/sinif/9/kuvvet-ve-hareket/soru-coz", classLevel: 9 },
  { id: "konu-9-2", title: "9. Sınıf Fizik: Kuvvet ve Hareket", type: "Konu", label: "Konu Anlatımı", createdAt: "2026-11-29", href: "/sinif/9/kuvvet-ve-hareket", classLevel: 9 },
  { id: "fas-9-1", title: "9. Sınıf Fizik 1. Ünite Fasikülü", type: "PDF", label: "Fasikül", createdAt: "2026-11-28", href: "/fasikuller?sinif=9", classLevel: 9 },
  { id: "soru-9-1", title: "9. Sınıf Fizik: 50 Görselli Yeni Nesil Soru", type: "Soru", label: "Soru Çöz", createdAt: "2026-11-28", href: "/sinif/9/fizik-bilimi-ve-kariyer-kesfi/soru-coz", classLevel: 9 },
  { id: "konu-9-1", title: "9. Sınıf Fizik 1. Ünite: Fizik Bilimi ve Kariyer Keşfi", type: "Konu", label: "Görselli konu anlatımı", createdAt: "2026-11-28", href: "/sinif/9", classLevel: 9 },
  { id: "fas-8-basinc", title: "Basınç Fasikülü", type: "PDF", label: "Fasikül", createdAt: "2026-11-28", href: "/fasikuller", classLevel: 8 },
  { id: "fas-8-dna", title: "DNA - Gen - Kromozom - Nükleotid Fasikülü", type: "PDF", label: "Fasikül", createdAt: "2026-11-26", href: "/fasikuller", classLevel: 8 },
  { id: "vid-8-6", title: "Enerji Dönüşümleri ve Çevre Bilimi Konu Anlatım Videosu", type: "Video", label: "Konu anlatımı", createdAt: "2026-11-26", href: "/videolar", classLevel: 8 },
  { id: "konu-6-3", title: "6. Sınıf 3. Ünite: Detaylı Görselli Konu Anlatımı", type: "Konu", label: "Üreme, büyüme ve denetleyici sistemler", createdAt: "2026-11-25", href: "/sinif/6", classLevel: 6 },
  { id: "oyun-passa", title: "Passafenola: Ünite Seçimli 8. Sınıf Oyunu", type: "Oyun", label: "Birden çok ünite seçilebilir", createdAt: "2026-11-24", href: "/animasyonlar/8/passafenola", classLevel: 8 },
  { id: "vid-8-5", title: "Basit Makineler Konu Anlatım Videosu", type: "Video", label: "Konu anlatımı", createdAt: "2026-11-23", href: "/videolar", classLevel: 8 },
  { id: "fas-5-7", title: "5, 6 ve 7. Sınıf Çalışma Kâğıtları", type: "PDF", label: "Fasikül", createdAt: "2026-11-22", href: "/fasikuller" },
  { id: "soru-8-400", title: "400 Görselli Yeni Nesil Soru (8.1–8.5)", type: "Soru", label: "Soru Çöz", createdAt: "2026-11-21", href: "/sinif/8", classLevel: 8 },
];
