import examFizKim1 from "@/content/denemeler/konu-tarama-fiziksel-kimyasal-1.json";
import examMevsimDna from "@/content/denemeler/8-sinif-yeni-nesil-mevsim-dna.json";
import examLgs2 from "@/content/denemeler/8-sinif-lgs-denemesi-2.json";
import examIlkUcUnite from "@/content/denemeler/8-sinif-ilk-3-unite-genel-deneme.json";
import examKatiBasinci1 from "@/content/denemeler/konu-tarama-kati-basinci-1.json";
import examSiviBasinci1 from "@/content/denemeler/konu-tarama-sivi-basinci-1.json";
import examAcikHava1 from "@/content/denemeler/konu-tarama-acik-hava-basinci-1.json";
import examPeriyodik1 from "@/content/denemeler/konu-tarama-periyodik-sistem-1.json";
import examFenBilimKulubu3 from "@/content/denemeler/8-sinif-fenvebilimkulubu-1-2-unite-deneme-3.json";
import examLgs1 from "@/content/denemeler/8-sinif-lgs-denemesi-1.json";
import examLgs3 from "@/content/denemeler/8-sinif-lgs-denemesi-3.json";
import examMevsimDnaBasinc from "@/content/denemeler/8-sinif-mevsim-iklim-dna-basinc-deneme.json";
import examMevsimDnaBasinc2 from "@/content/denemeler/8-sinif-mevsim-iklim-dna-basinc-deneme-2.json";
import exam7Unite13 from "@/content/denemeler/7-sinif-unite-1-3-deneme.json";
import exam5Gorselli from "@/content/denemeler/5-sinif-fen-gorselli-deneme.json";
import exam5Unite2 from "@/content/denemeler/5-sinif-unite-2-kuvveti-taniyalim-zor-deneme.json";
import exam5Unite3 from "@/content/denemeler/5-sinif-unite-3-canlilarin-yapisina-yolculuk-zor-deneme.json";
import exam5Unite4 from "@/content/denemeler/5-sinif-unite-4-isigin-dunyasi-zor-deneme.json";
import exam5Unite5 from "@/content/denemeler/5-sinif-unite-5-maddenin-dogasi-zor-deneme.json";
import exam6Bursluluk from "@/content/denemeler/6-sinif-bursluluk-1-5-unite-gorselli-deneme.json";
import exam7Sistemler from "@/content/denemeler/7-sinif-sindirim-solunum-dolasim-deneme.json";
import exam5Bursluluk from "@/content/denemeler/5-sinif-bursluluk-1-5-unite-gorselli-oncullu-deneme.json";

export interface StaticExamQuestion {
  no: number;
  unit: string;
  outcome: string;
  skill: string;
  scenario: string;
  image: string;
  imageAlt: string;
  stem: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface StaticExam {
  id: string;
  slug: string;
  title: string;
  description: string;
  classLevel: number;
  durationMin: number;
  units: string[];
  source: string;
  /** "konu-tarama" ise ayrı "Konu Tarama Testleri" (/konu-tarama) sayfasında listelenir. */
  category?: string;
  /** Konu tarama testlerinde konu başlığı (ör. "Katı Basıncı"). */
  topic?: string;
  questions: StaticExamQuestion[];
}

// Yayındaki denemeler ve konu tarama testleri. Denemeler her sınıfta ayrı ayrı Deneme 1, Deneme 2... diye numaralanır;
// konu tarama testleri kendi başlığını korur.
const ACTIVE_EXAMS: StaticExam[] = [
  examFenBilimKulubu3 as unknown as StaticExam,
  examKatiBasinci1 as unknown as StaticExam,
  examSiviBasinci1 as unknown as StaticExam,
  examAcikHava1 as unknown as StaticExam,
  examPeriyodik1 as unknown as StaticExam,
  examFizKim1 as unknown as StaticExam,
  examMevsimDna as unknown as StaticExam,
  examIlkUcUnite as unknown as StaticExam,
  examLgs2 as unknown as StaticExam,
  examLgs1 as unknown as StaticExam,
  examLgs3 as unknown as StaticExam,
  examMevsimDnaBasinc as unknown as StaticExam,
  examMevsimDnaBasinc2 as unknown as StaticExam,
  exam7Unite13 as unknown as StaticExam,
  exam5Gorselli as unknown as StaticExam,
  exam5Unite2 as unknown as StaticExam,
  exam5Unite3 as unknown as StaticExam,
  exam5Unite4 as unknown as StaticExam,
  exam5Unite5 as unknown as StaticExam,
  exam5Bursluluk as unknown as StaticExam,
  exam6Bursluluk as unknown as StaticExam,
  exam7Sistemler as unknown as StaticExam,
];

export const KONU_TARAMA_EXAMS: StaticExam[] = ACTIVE_EXAMS.filter((e) => e.category === "konu-tarama");

export const DENEME_EXAMS: StaticExam[] = ACTIVE_EXAMS.filter((e) => e.category !== "konu-tarama").map(
  (exam, _index, all) => ({
    ...exam,
    title: `Deneme ${all.filter((e) => e.classLevel === exam.classLevel).indexOf(exam) + 1}`,
  })
);

export const STATIC_EXAMS: StaticExam[] = [...DENEME_EXAMS, ...KONU_TARAMA_EXAMS];

export function getStaticExam(slug: string): StaticExam | undefined {
  return STATIC_EXAMS.find((e) => e.slug === slug);
}
