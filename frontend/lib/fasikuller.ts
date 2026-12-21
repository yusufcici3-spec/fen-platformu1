export type Fasikul = { title: string; file: string };
export const FASIKUL_GRADES = [5, 6, 7, 8, 9] as const;
const data: Record<number, Fasikul[]> = {
  5: [{ title: "Güneş ve Ay Çalışma Kâğıdı", file: "Güneş ve Ay Çalışma Kâğıdı.pdf" },
    { title: "2. Ünite: Kütle ve Ağırlık Fasikülü", file: "Kütle ve Ağırlık Fasikülü.pdf" }],
  6: [{ title: "Güneş Sistemi Çalışma Kâğıdı", file: "Güneş Sistemi Çalışma Kâğıdı.pdf" },
    { title: "3. Ünite: Canlılarda Sistemler Fasikülü", file: "Canlılarda Sistemler Fasikülü.pdf" }],
  7: [{ title: "Uzay Araştırmaları ve Kuvvet Enerji Çalışma Kâğıdı", file: "Uzay Araştırmaları ve Teknolojiler Çalışma Kâğıdı.pdf" },
    { title: "Vücut Sistemleri Fasikülü", file: "Vücut Sistemleri Fasikülü.pdf" },
    { title: "Sindirim ve Dolaşım Sistemi Çalışma Kâğıdı", file: "Sindirim ve Dolaşım Sistemi Çalışma Kâğıdı.pdf" }],
  8: [{ title: "Mevsimler ve İklim Fasikülü", file: "Mevsimler ve İklim Fasikülü.pdf" },
    { title: "DNA - Gen - Kromozom - Nükleotid Fasikülü", file: "DNA - Gen - Kromozom - Nükleotid Fasikülü.pdf" },
    { title: "Basınç Fasikülü", file: "Basınç Fasikülü.pdf" },
    { title: "4. Ünite: Madde ve Endüstri Fasikülü", file: "Madde ve Endüstri Fasikülü.pdf" }],
  9: [{ title: "Fizik 1. Ünite: Fizik Bilimi ve Kariyer Keşfi Fasikülü", file: "Fizik 1. Ünite Fizik Bilimi ve Kariyer Keşfi Fasikülü.pdf" },
    { title: "Fizik 2. Ünite: Kuvvet ve Hareket Fasikülü", file: "Fizik 2. Ünite Kuvvet ve Hareket Fasikülü.pdf" }],
};
export function getFasikuller(grade: number) {
  return (data[grade] ?? []).map((f) => ({ ...f, url: `/fasikuller/${grade}/${encodeURIComponent(f.file)}` }));
}
