// Son yayin tetikleme: 7. sinif unite 6-7 ve 8. sinif unite 7 kayitlari.
import unit51 from "@/content/maarif/5-unite-1.json";
import unit52 from "@/content/maarif/5-unite-2.json";
import unit53 from "@/content/maarif/5-unite-3.json";
import unit54 from "@/content/maarif/5-unite-4.json";
import unit55 from "@/content/maarif/5-unite-5.json";
import unit56 from "@/content/maarif/5-unite-6.json";
import unit57 from "@/content/maarif/5-unite-7.json";
import unit61 from "@/content/maarif/6-unite-1.json";
import unit62 from "@/content/maarif/6-unite-2.json";
import unit63 from "@/content/maarif/6-unite-3.json";
import unit64 from "@/content/maarif/6-unite-4.json";
import unit65 from "@/content/maarif/6-unite-5.json";
import unit66 from "@/content/maarif/6-unite-6.json";
import unit67 from "@/content/maarif/6-unite-7.json";
import unit71 from "@/content/maarif/7-unite-1.json";
import unit72 from "@/content/maarif/7-unite-2.json";
import unit73 from "@/content/maarif/7-unite-3.json";
import unit74 from "@/content/maarif/7-unite-4.json";
// 7. sinif 5. unite: Maddenin Dogasina Yolculuk
import unit75 from "@/content/maarif/7-unite-5.json";
import unit77 from "@/content/maarif/7-unite-7.json";
import unit87 from "@/content/maarif/8-unite-7.json";
import unit76 from "@/content/maarif/7-unite-6.json";
// 9. sinif Fizik 1. unite
import unit91 from "@/content/maarif/9-fizik-unite-1.json";
// 9. sinif Fizik 2. unite
import unit92 from "@/content/maarif/9-fizik-unite-2.json";
// 9. sinif Fizik 3. unite
import unit93 from "@/content/maarif/9-fizik-unite-3.json";
// 9. sinif Fizik 4. unite
import unit94 from "@/content/maarif/9-fizik-unite-4.json";
// 9. sinif Biyoloji 1. unite
import biyoloji91 from "@/content/maarif/9-biyoloji-unite-1.json";
// 9. sinif Biyoloji 2. unite
import biyoloji92 from "@/content/maarif/9-biyoloji-unite-2.json";
// 9. sinif Kimya 1. unite
import kimya91 from "@/content/maarif/9-kimya-unite-1.json";
// 9. sinif Kimya 2. unite
import kimya92 from "@/content/maarif/9-kimya-unite-2.json";
// 9. sinif Kimya 3. unite
import kimya93 from "@/content/maarif/9-kimya-unite-3.json";

export type StaticSection = {
  type: "EXPLANATION" | "IMPORTANT_INFO" | "DAILY_LIFE";
  title: string;
  bodyHtml: string;
};

export type StaticQuizQuestion = {
  body: string;
  options: string[];
  answer: number;
  explanation: string;
  difficulty: "EASY" | "MEDIUM" | "HARD";
};

export type StaticTopic = {
  slug: string;
  title: string;
  summary: string;
  outcome: { code: string; description: string; details?: string[] };
  skills: string[];
  sections: StaticSection[];
  glossary: { term: string; definition: string }[];
  activity: { title: string; materials: string; steps: string; safetyNotes: string };
  quiz: StaticQuizQuestion[];
  links: { label: string; href: string }[];
};

export type StaticUnit = {
  classLevel: number;
  /** Yalnız 9. sınıfta: belirtilmezse Fizik. */
  subject?: string;
  code: string;
  hours?: number;
  title: string;
  slug: string;
  description: string;
  source: string;
  topics: StaticTopic[];
};

/** Türkiye Yüzyılı Maarif Modeli'ne göre hazırlanmış, kodla yönetilen üniteler. */
export const STATIC_UNITS: StaticUnit[] = [unit51 as StaticUnit, unit52 as unknown as StaticUnit, unit53 as StaticUnit, unit54 as StaticUnit, unit55 as StaticUnit, unit56 as StaticUnit, unit57 as StaticUnit, unit61 as StaticUnit, unit62 as StaticUnit, unit63 as StaticUnit, unit64 as StaticUnit, unit65 as StaticUnit, unit66 as StaticUnit, unit67 as StaticUnit, unit71 as StaticUnit, unit72 as StaticUnit, unit73 as StaticUnit, unit74 as StaticUnit, unit75 as StaticUnit, unit76 as StaticUnit, unit77 as StaticUnit, unit87 as StaticUnit, unit91 as StaticUnit, unit92 as StaticUnit, unit93 as StaticUnit, unit94 as StaticUnit, kimya91 as StaticUnit,
  kimya92 as StaticUnit, kimya93 as StaticUnit, biyoloji91 as StaticUnit, biyoloji92 as StaticUnit];

export function getStaticUnit(level: number, unitSlug: string): StaticUnit | undefined {
  let slug = unitSlug;
  try { slug = decodeURIComponent(unitSlug); } catch {}
  return STATIC_UNITS.find((u) => u.classLevel === level && u.slug === slug);
}

export function getStaticUnitsForLevel(level: number): StaticUnit[] {
  return STATIC_UNITS.filter((u) => u.classLevel === level);
}
