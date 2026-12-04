// Dijital kalem sayfasında sürüklenebilen boşluk doldurma kelimeleri (dosya adına göre).
export type KelimeGrubu = { baslik: string; sayfa: number; kelimeler: string[] };

export const FASIKUL_KELIMELERI: Record<string, KelimeGrubu[]> = {
  "Vücut Sistemleri Fasikülü.pdf": [
    { baslik: "Sindirim", sayfa: 2, kelimeler: ["enzim", "fiziksel", "kimyasal", "safra", "ince bağırsak", "mide", "tükürük", "pankreas"] },
    { baslik: "Dolaşım", sayfa: 4, kelimeler: ["kalp", "akciğer", "alyuvar", "akyuvar", "kan pulcukları", "küçük", "büyük", "plazma"] },
    { baslik: "Solunum", sayfa: 6, kelimeler: ["solunum", "akciğer", "alveol", "diyafram", "bronş", "soluk borusu", "yutak", "burun"] },
    { baslik: "Boşaltım", sayfa: 8, kelimeler: ["böbrek", "üreter", "idrar kesesi", "üretra", "idrar", "boşaltım"] },
  ],
};
