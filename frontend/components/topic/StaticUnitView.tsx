import { notFound } from "next/navigation";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { StaticUnitTopics } from "@/components/topic/StaticUnitTopics";
import { TopicVideoCard } from "@/components/topic/TopicVideoCard";
import { getTopicVideo } from "@/content/topic-videos";
import { apiFetch } from "@/lib/api";
import { getStaticUnit } from "@/lib/maarifContent";
import { UnitSummary, TopicSummary } from "@/types/curriculum";

interface ClassDetail {
  units: (UnitSummary & { topics: TopicSummary[] })[];
}

export async function StaticUnitView({ level: LEVEL, unitSlug: UNIT_SLUG }: { level: number; unitSlug: string }) {
  const unit = getStaticUnit(LEVEL, UNIT_SLUG);
  if (!unit) notFound();

  // Ünite veritabanında da varsa "Bu Üniteden Soru Çöz" bağlantısı gösterilir.
  let dbUnitId: string | null = null;
  try {
    const res = await apiFetch<ClassDetail>(`/siniflar/${LEVEL}-sinif`);
    dbUnitId = res.data?.units.find((u) => u.slug === UNIT_SLUG)?.id ?? null;
  } catch {
    dbUnitId = null;
  }

  return (
    <>
      <PageHeader
        eyebrow={`${LEVEL}. Sınıf · Ünite ${unit.code}${unit.hours ? ` · ${unit.hours} ders saati` : ""}`}
        title={unit.title}
        description={unit.description}
      />
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        {(()=>{const v=getTopicVideo(LEVEL,UNIT_SLUG);return v?<div className="mb-8"><TopicVideoCard videoId={v.videoId} note={v.note}/></div>:null;})()}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href={`/sinif/${LEVEL}`} className="text-sm font-semibold text-beaker hover:underline">
            ← Tüm Ünitelere Dön
          </Link>
          {dbUnitId && (
            <Link
              href={`/pratik?unitId=${dbUnitId}&title=${encodeURIComponent(unit.title + " - Soru Çöz")}`}
              className="inline-flex items-center gap-2 rounded-full bg-beaker px-5 py-2.5 text-sm font-semibold text-white hover:bg-beaker-dark"
            >
              📝 Bu Üniteden Soru Çöz
            </Link>
          )}
        </div>

        {LEVEL === 5 && (
          <div className="mt-6 rounded-3xl border-2 border-beaker/40 bg-beaker/10 p-6 shadow-lg">
            <p className="text-sm font-bold uppercase tracking-wider text-beaker">5. Sınıf • Ünite soru bankası</p>
            <h2 className="mt-2 text-2xl font-extrabold text-lab-ink dark:text-lab-paper">Bu üniteden 40 soru çöz</h2>
            <p className="mt-2 text-sm text-lab-inkMuted dark:text-lab-paper/70">Maarif Modeli kazanımlarına uygun 40 yeni nesil soruyla öğrendiklerini pekiştir.</p>
            <Link href={`/sinif/5/${UNIT_SLUG}/soru-coz`} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-beaker px-6 py-4 text-base font-extrabold text-white shadow-md transition hover:bg-beaker-dark sm:w-auto">
              📝 40 Yeni Nesil Soruya Başla <span aria-hidden="true">→</span>
            </Link>
          </div>
        )}

        <div className="mt-6 rounded-card border border-lab-paperLine bg-white p-6 dark:border-white/10 dark:bg-lab-inkSoft">
          <h2 className="flex items-center gap-2 font-display text-lg font-semibold">
            <span>🎯</span> Bu ünitenin öğrenme çıktıları
          </h2>
          <ul className="mt-3 space-y-2">
            {unit.topics.map((t) => (
              <li key={t.slug} className="flex gap-2 text-sm text-lab-inkMuted dark:text-lab-paper/70">
                <span className="mt-0.5 text-leaf">✓</span>
                <span>
                  <span className="mr-1 font-mono text-xs text-beaker-dark dark:text-beaker-light">{t.outcome.code}</span>
                  {t.outcome.description}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8">
          <StaticUnitTopics level={LEVEL} unitSlug={UNIT_SLUG} topics={unit.topics} />
        </div>

        <p className="mt-8 text-xs text-lab-inkMuted dark:text-lab-paper/50">
          Kaynak: {unit.source}.
        </p>
      </section>
    </>
  );
}
