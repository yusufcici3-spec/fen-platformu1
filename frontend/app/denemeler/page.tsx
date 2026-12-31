import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { apiFetch } from "@/lib/api";
import { Exam } from "@/types/questions";
import { DENEME_EXAMS } from "@/lib/staticExams";

export const metadata = { title: "Denemeler" };

const TYPE_LABELS: Record<string, string> = {
  TOPIC: "Konu Denemesi",
  UNIT: "Ünite Denemesi",
  GENERAL: "Genel Deneme",
  LGS: "LGS Tarzı Deneme",
};

function isExam(value: unknown): value is Exam {
  if (!value || typeof value !== "object") return false;
  const item = value as Partial<Exam>;
  return (
    typeof item.id === "string" &&
    typeof item.title === "string" &&
    typeof item.type === "string" &&
    typeof item.classLevel === "number" &&
    typeof item.durationMin === "number"
  );
}

function getExamList(value: unknown): Exam[] {
  if (Array.isArray(value)) return value.filter(isExam);

  // Bazı backend sürümleri listeyi { items: [...] } veya { exams: [...] }
  // şeklinde döndürebilir. Bu iki biçimi de güvenle destekle.
  if (value && typeof value === "object") {
    const record = value as { items?: unknown; exams?: unknown };
    if (Array.isArray(record.items)) return record.items.filter(isExam);
    if (Array.isArray(record.exams)) return record.exams.filter(isExam);
  }

  return [];
}

// 8. sınıf (LGS) en üstte, diğer sınıflar altında.
const CLASS_GROUPS = [
  { level: 8, label: "8. Sınıf (LGS)" },
  { level: 7, label: "7. Sınıf" },
  { level: 6, label: "6. Sınıf" },
  { level: 5, label: "5. Sınıf" },
  { level: 9, label: "9. Sınıf" },
];

export default async function ExamsPage() {
  let exams: Exam[] = [];

  try {
    const response = await apiFetch<unknown>("/denemeler");
    exams = getExamList(response?.data);
  } catch {
    // API geçici olarak ulaşılamıyorsa sayfa çökmek yerine güvenli boş durum gösterir.
    exams = [];
  }

  return (
    <>
      <PageHeader
        eyebrow="Denemeler"
        title="Deneme Sınavları"
        description="Konu, ünite, genel veya LGS tarzı denemelerle bilgini ölç."
      />

      <div className="mx-auto max-w-5xl space-y-4 px-4 py-10 sm:px-6 lg:px-8">
        <Link href="/online-deneme" className="block rounded-card border-2 border-beaker bg-beaker/10 p-5 transition hover:shadow-md">
          <span className="rounded-full bg-beaker px-2.5 py-1 text-xs font-semibold text-white">Saatli Online Deneme</span>
          <h2 className="mt-2 font-display text-xl font-bold">5, 6, 7 ve 8. Sınıf Online Deneme</h2>
          <p className="mt-1 text-sm">3 Ocak Pazar 19.00 · 20 soru · 30 dakika. Sınıfını seç, adını soyadını yaz, katıl →</p>
        </Link>
        {CLASS_GROUPS.map(({ level, label }) => {
          const ready = DENEME_EXAMS.filter((exam) => exam.classLevel === level);
          const published = exams.filter((exam) => exam.classLevel === level);
          const count = ready.length + published.length;

          return (
            <details
              key={level}
              className="group rounded-card border border-lab-paperLine bg-white dark:border-white/10 dark:bg-lab-inkSoft"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-5 [&::-webkit-details-marker]:hidden">
                <h2 className="font-display text-xl font-bold">{label}</h2>
                <span className="flex items-center gap-3 text-sm font-semibold text-beaker">
                  {count > 0 ? `${count} deneme` : "Yakında"}
                  <span aria-hidden className="transition-transform group-open:rotate-180">▾</span>
                </span>
              </summary>

              {count === 0 ? (
                <p className="px-5 pb-5 text-sm text-lab-inkMuted dark:text-lab-paper/60">
                  Bu sınıf için henüz deneme eklenmedi.
                </p>
              ) : (
                <div className="grid gap-4 px-5 pb-5 sm:grid-cols-2">
                  {ready.map((exam) => (
            <Link
              key={exam.id}
              href={`/denemeler/yeni-nesil/${exam.slug}`}
              className="rounded-card border border-beaker/40 bg-beaker/5 p-5 transition hover:border-beaker hover:shadow-md"
            >
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-beaker px-2.5 py-1 text-xs font-semibold text-white">Yeni Nesil</span>
                <span className="text-xs text-lab-inkMuted dark:text-lab-paper/50">
                  {exam.classLevel}. Sınıf · {exam.durationMin} dk
                </span>
              </div>
              <h3 className="mt-2 font-display text-lg font-semibold">{exam.title}</h3>
              <p className="mt-2 text-sm text-lab-inkMuted dark:text-lab-paper/60">{exam.description}</p>
              <span className="mt-3 inline-block text-sm font-semibold text-beaker">{exam.questions.length} soru →</span>
            </Link>
                  ))}
                  {published.map((exam) => (
              <Link
                key={exam.id}
                href={`/denemeler/${exam.id}`}
                className="rounded-card border border-lab-paperLine bg-white p-5 transition hover:border-beaker hover:shadow-md dark:border-white/10 dark:bg-lab-inkSoft"
              >
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-beaker/10 px-2.5 py-1 text-xs font-semibold text-beaker-dark dark:text-beaker-light">
                    {TYPE_LABELS[exam.type] ?? "Deneme Sınavı"}
                  </span>
                  <span className="text-xs text-lab-inkMuted dark:text-lab-paper/50">
                    {exam.classLevel}. Sınıf · {exam.durationMin} dk
                  </span>
                </div>

                <h3 className="mt-2 font-display text-lg font-semibold">
                  {exam.title}
                </h3>

                {exam.description && (
                  <p className="mt-2 text-sm text-lab-inkMuted dark:text-lab-paper/60">
                    {exam.description}
                  </p>
                )}

                <span className="mt-3 inline-block text-sm font-semibold text-beaker">
                  {exam._count?.examQuestions ?? 0} soru →
                </span>
              </Link>
                  ))}
                </div>
              )}
            </details>
          );
        })}
      </div>
    </>
  );
}
