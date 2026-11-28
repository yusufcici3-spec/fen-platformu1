import { STATIC_EXAMS } from "@/lib/staticExams";
import { STATIC_UNITS } from "@/lib/maarifContent";

/** Ödeve eklenebilen site içeriği. Bağlantı, veritabanı değişmesin diye ödev açıklamasının sonunda saklanır. */
export type OdevIcerik = { href: string; title: string; group: string; classLevel: number };

const BANKS: [number, string, string?][] = [
  [6, "/sinif/6/gunes-sistemi-ve-tutulmalar/30-yeni-nesil-soru"],
  [6, "/sinif/6/kuvvetin-etkisinde-hareket/soru-coz"],
  [6, "/sinif/6/canlilarda-sistemler/30-yeni-nesil-soru"],
  [6, "/sinif/6/isigin-yansimasi-ve-renkler/soru-coz"],
  [6, "/sinif/6/maddenin-ayirt-edici-ozellikleri/soru-coz"],
  [6, "/sinif/6/elektrigin-iletimi-ve-direnc/soru-coz"],
  [6, "/sinif/6/surdurulebilir-yasam-ve-etkilesim/soru-coz"],
  [7, "/sinif/7/kuvvet-ve-enerjiyi-kesfedelim/30-yeni-nesil-soru"],
  [7, "/sinif/7/vucudumuzdaki-sistemler/30-yeni-nesil-soru"],
  [7, "/sinif/7/isigin-kirilmasi-ve-mercekler/soru-coz"],
  [7, "/sinif/7/maddenin-dogasina-yolculuk/soru-coz"],
  [7, "/sinif/7/elektriklenme/soru-coz"],
  [7, "/sinif/7/surdurulebilir-yasam-ve-geri-donusum/soru-coz"],
  [8, "/sinif/8/mevsimler-ve-iklim/soru-coz", "Mevsimler ve İklim"],
  [8, "/sinif/8/dna-ve-genetik-kod/soru-coz", "DNA ve Genetik Kod"],
  [8, "/sinif/8/basinc/soru-coz", "Basınç"],
  [8, "/sinif/8/madde-ve-endustri/soru-coz", "Madde ve Endüstri"],
  [8, "/sinif/8/basit-makineler/soru-coz", "Basit Makineler"],
  [8, "/sinif/8/enerji-donusumleri-ve-cevre-bilimi/soru-coz", "Enerji Dönüşümleri ve Çevre Bilimi"],
  [8, "/sinif/8/elektrik-yukleri-ve-elektrik-enerjisi/soru-coz", "Elektrik Yükleri ve Elektrik Enerjisi"],
];

const unitTitle = (level: number, slug: string) => STATIC_UNITS.find((u) => u.classLevel === level && u.slug === slug)?.title ?? slug.replace(/-/g, " ");

export const ODEV_ICERIKLERI: OdevIcerik[] = [
  ...STATIC_EXAMS.map((e) => {
    const tarama = e.category === "konu-tarama";
    return { href: `/${tarama ? "konu-tarama" : "denemeler/yeni-nesil"}/${e.slug}`, title: e.title, group: tarama ? "Konu Tarama Testleri" : "Denemeler", classLevel: e.classLevel };
  }),
  ...STATIC_UNITS.filter((u) => u.classLevel === 5).map((u) => ({ href: `/sinif/5/${u.slug}/soru-coz`, title: `${u.title} – Soru Çöz`, group: "Ünite Soruları", classLevel: 5 })),
  ...BANKS.map(([level, href, title]) => ({ href, title: `${title ?? unitTitle(level, href.split("/")[3])} – Soru Çöz`, group: "Ünite Soruları", classLevel: level })),
  ...STATIC_UNITS.filter((u) => u.classLevel <= 8).map((u) => ({ href: `/sinif/${u.classLevel}/${u.slug}`, title: u.title, group: "Konu Anlatımı", classLevel: u.classLevel })),
];

/** Yapıştırılan adresi site içi yola çevirir; site dışı adresleri reddeder. */
export function siteYolu(input: string): string | null {
  const path = input.trim().replace(/^(https?:\/\/)?(www\.)?fenvebilimkulubu\.com(?=\/)/i, "");
  return /^\/(?![\/\\])[^\s\]|]+$/.test(path) ? path : null;
}

const MARK = /\n?\[\[icerik:([^|\]]+)\|([^\]]*)\]\]\s*$/;

export function icerikEkle(description: string, href: string, title: string) {
  return `${description.trim()}\n[[icerik:${href}|${title.replace(/[\[\]|]/g, " ")}]]`;
}

export function icerikAyir(description: string | null) {
  const match = description?.match(MARK);
  const href = match ? siteYolu(match[1]) : null;
  return { text: (description ?? "").replace(MARK, "").trim(), link: match && href ? { href, title: match[2] } : null };
}
