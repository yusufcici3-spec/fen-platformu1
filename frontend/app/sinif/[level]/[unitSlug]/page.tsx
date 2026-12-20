import { notFound } from "next/navigation";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { EmptyPanelState } from "@/components/ui/EmptyPanelState";
import { TopicListWithProgress } from "@/components/topic/TopicListWithProgress";
import { apiFetch } from "@/lib/api";
import { UnitSummary, TopicSummary } from "@/types/curriculum";
import { getStaticUnit } from "@/lib/maarifContent";
import { MaddeEndustriNotes } from "@/components/topic/MaddeEndustriNotes";
import { TopicActivities } from "@/components/topic/TopicActivities";
import { BASINC_ETKINLIK } from "@/content/etkinlikler-8-basinc";
import { BasincNotes } from "@/components/topic/BasincNotes";
import { DnaGenetikNotes } from "@/components/topic/DnaGenetikNotes";
import { MevsimIklimNotes } from "@/components/topic/MevsimIklimNotes";
import { BesinZinciriNotes } from "@/components/topic/BesinZinciriNotes";
import { UnitTopicImages } from "@/components/topic/UnitTopicImages";
import { UnitActivities } from "@/components/topic/UnitActivities";
import { TopicVideoCard } from "@/components/topic/TopicVideoCard";
import { getTopicVideo } from "@/content/topic-videos";

export const dynamic = "force-dynamic";

interface ClassDetail {
  id: string;
  level: number;
  name: string;
  units: (UnitSummary & { topics: TopicSummary[] })[];
}

export async function generateMetadata({ params }: { params: { level: string; unitSlug: string } }) {
  return { title: `${params.level}. Sınıf Ünite İçeriği` };
}

export default async function UnitPage({ params }: { params: { level: string; unitSlug: string } }) {
  const level = Number(params.level);
  const staticUnit = getStaticUnit(level, params.unitSlug);

  if (staticUnit) {
    return (
      <>
        <PageHeader eyebrow={`${level}. Sınıf${level === 9 ? ` · ${staticUnit.subject ?? "Fizik"}` : ""} · Ünite ${staticUnit.code}`} title={staticUnit.title} description={staticUnit.description} />
        <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
          {level === 5 && <div className="mb-8 rounded-3xl border-2 border-beaker/40 bg-beaker/10 p-6 shadow-lg"><p className="text-sm font-bold uppercase tracking-wider text-beaker">5. Sınıf • Ünite soru bankası</p><h2 className="mt-2 text-2xl font-extrabold text-lab-ink dark:text-lab-paper">Bu üniteden 40 soru çöz</h2><p className="mt-2 text-sm text-lab-inkMuted dark:text-lab-paper/70">Maarif Modeli kazanımlarına uygun 40 soruyla öğrendiklerini pekiştir.</p><Link href={`/sinif/5/${staticUnit.slug}/soru-coz`} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-beaker px-6 py-4 text-base font-extrabold text-white shadow-md transition hover:bg-beaker-dark sm:w-auto">📝 40 Yeni Nesil Soruya Başla <span aria-hidden="true">→</span></Link></div>}
          {level===6&&["isigin-yansimasi-ve-renkler","maddenin-ayirt-edici-ozellikleri","elektrigin-iletimi-ve-direnc","surdurulebilir-yasam-ve-etkilesim"].includes(staticUnit.slug)&&<div className="mb-6 rounded-3xl border-2 border-beaker/40 bg-beaker/10 p-6 shadow-lg"><p className="text-sm font-bold uppercase tracking-wider text-beaker">6. Sınıf • Ünite soru bankası</p><h2 className="mt-2 text-2xl font-extrabold text-lab-ink dark:text-lab-paper">Bu üniteden 40 soru çöz</h2><p className="mt-2 text-sm text-lab-inkMuted dark:text-lab-paper/70">Maarif Modeli kazanımlarına uygun görsel destekli yeni nesil sorular.</p><Link href={`/sinif/6/${staticUnit.slug}/soru-coz`} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-beaker px-6 py-4 text-base font-extrabold text-white shadow-md transition hover:bg-beaker-dark sm:w-auto">📝 40 Yeni Nesil Soruya Başla →</Link></div>}
          {level === 9 && ["fizik-bilimi-ve-kariyer-kesfi", "kuvvet-ve-hareket", "akiskanlar", "enerji", "etkilesim", "etkilesimler", "yasam"].includes(staticUnit.slug) && <Link href={`/sinif/9/${staticUnit.slug}/soru-coz`} className="mb-6 block rounded-3xl border-2 border-beaker/40 bg-beaker/10 p-6 text-lg font-extrabold text-beaker shadow-lg">📝 50 Görselli Yeni Nesil Soru Çöz →</Link>}
          {level===5&&staticUnit.slug==="isigin-dunyasi"&&<div className="mb-6"><TopicVideoCard videoId="5-sinif-4-unite"/></div>}
          {level===7&&staticUnit.slug==="maddenin-dogasina-yolculuk"&&<div className="mb-6"><TopicVideoCard videoId="7-sinif-5-unite"/></div>}
          {level===8&&staticUnit.slug==="elektrik-yukleri-ve-elektrik-enerjisi"&&<div className="mb-6"><TopicVideoCard videoId="8-sinif-7-unite"/></div>}
          {level===7&&["isigin-kirilmasi-ve-mercekler","maddenin-dogasina-yolculuk","elektriklenme","surdurulebilir-yasam-ve-geri-donusum"].includes(staticUnit.slug)&&<div className="mb-6 rounded-3xl border-2 border-beaker/40 bg-beaker/10 p-6 shadow-lg"><p className="text-sm font-bold uppercase tracking-wider text-beaker">7. Sınıf • Ünite soru bankası</p><h2 className="mt-2 text-2xl font-extrabold text-lab-ink dark:text-lab-paper">Bu üniteden 40 soru çöz</h2><p className="mt-2 text-sm text-lab-inkMuted dark:text-lab-paper/70">Maarif Modeli kazanımlarına uygun, senaryolu ve görsel destekli yeni nesil sorular.</p><Link href={`/sinif/7/${staticUnit.slug}/soru-coz`} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-beaker px-6 py-4 text-base font-extrabold text-white shadow-md transition hover:bg-beaker-dark sm:w-auto">📝 40 Yeni Nesil Soruya Başla →</Link></div>}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link href={level === 9 && staticUnit.subject ? `/sinif/9?ders=${staticUnit.subject.toLocaleLowerCase("en-US")}` : `/sinif/${level}`} className="text-sm font-semibold text-beaker hover:underline">← Tüm Ünitelere Dön</Link>
            {level === 5 && <Link href={`/sinif/5/${staticUnit.slug}/soru-coz`} className="inline-flex items-center gap-2 rounded-full bg-beaker px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-beaker-dark">📝 40 Yeni Nesil Soru Çöz</Link>}
            {level === 6 && staticUnit.slug === "gunes-sistemi-ve-tutulmalar" && <Link href="/sinif/6/gunes-sistemi-ve-tutulmalar/30-yeni-nesil-soru" className="inline-flex items-center gap-2 rounded-full bg-beaker px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-beaker-dark">🚀 40 Yeni Nesil Soru Çöz</Link>}
            {level === 7 && staticUnit.slug === "uzay-cagi" && <Link href="/sinif/7/uzay-cagi/uzay-cagi-yeni-nesil-soru-coz" className="inline-flex items-center gap-2 rounded-full bg-beaker px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-beaker-dark">📝 20 Yeni Nesil Soru Çöz</Link>}{level === 7 && staticUnit.slug === "kuvvet-ve-enerjiyi-kesfedelim" && <Link href="/sinif/7/kuvvet-ve-enerjiyi-kesfedelim/30-yeni-nesil-soru" className="inline-flex items-center gap-2 rounded-full bg-beaker px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-beaker-dark">📝 40 Yeni Nesil Soru Çöz</Link>}{level === 7 && staticUnit.slug === "vucudumuzdaki-sistemler" && <Link href="/sinif/7/vucudumuzdaki-sistemler/30-yeni-nesil-soru" className="inline-flex items-center gap-2 rounded-full bg-beaker px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-beaker-dark">📝 40 Yeni Nesil Soru Çöz</Link>}
          </div>
          {level === 5 && staticUnit.slug === "canlilarin-yapisina-yolculuk" && <Link href="/laboratuvar/destek-hareket" className="mt-5 block rounded-2xl border border-beaker/30 bg-beaker/5 p-5 transition hover:shadow-md"><span className="text-xs font-bold uppercase tracking-wide text-beaker">Etkileşimli Fen Laboratuvarı</span><h2 className="mt-2 text-xl font-bold">🦴 Destek ve Hareket Sistemi: Kemikleri Keşfet</h2><p className="mt-2 text-sm text-lab-inkMuted dark:text-lab-paper/65">İskelet modelinde kemikleri seç; görevlerini, türlerini ve vücuttaki yerlerini incele.</p><span className="mt-3 inline-flex text-sm font-semibold text-beaker">Animasyonu aç →</span></Link>}
          {level === 6 && staticUnit.slug === "kuvvetin-etkisinde-hareket" && <Link href="/sinif/6/kuvvetin-etkisinde-hareket/soru-coz" className="inline-flex items-center gap-2 rounded-full bg-beaker px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-beaker-dark">🧲 40 Yeni Nesil Soru Çöz</Link>}{level === 6 && staticUnit.slug === "canlilarda-sistemler" && <Link href="/sinif/6/canlilarda-sistemler/30-yeni-nesil-soru" className="inline-flex items-center gap-2 rounded-full bg-beaker px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-beaker-dark">🌱 40 Yeni Nesil Soru Çöz</Link>}{level === 8 && (staticUnit.code?.startsWith("F.8.7") || staticUnit.slug === "elektrik-yukleri-ve-elektrik-enerjisi") && <Link href="/sinif/8/elektrik-yukleri-ve-elektrik-enerjisi/soru-coz" className="mt-5 inline-flex items-center gap-2 rounded-full bg-beaker px-5 py-2.5 text-sm font-semibold text-white hover:bg-beaker-dark">⚡ 40 Yeni Nesil Soru Çöz</Link>}
          {level === 8 && (staticUnit.code?.startsWith("F.8.6") || staticUnit.title.toLocaleLowerCase("tr-TR").includes("besin zinciri") || params.unitSlug.includes("besin-zinciri") || params.unitSlug.includes("enerji-donusumleri")) && <Link href="/sinif/8/enerji-donusumleri-ve-cevre-bilimi/soru-coz" className="mt-5 inline-flex items-center gap-2 rounded-full bg-beaker px-5 py-2.5 text-sm font-semibold text-white hover:bg-beaker-dark">📝 Bu Üniteden 100 Soru Çöz</Link>}
          <div className="mt-6 grid gap-4">
            {staticUnit.topics.map((topic, index) => (
              <Link key={topic.slug} href={`/sinif/${level}/${staticUnit.slug}/${topic.slug}`} className="group flex items-center gap-4 rounded-card border border-lab-paperLine bg-white p-5 transition hover:border-beaker hover:shadow-md dark:border-white/10 dark:bg-lab-inkSoft">
                <span className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-full bg-beaker/10 font-mono font-bold text-beaker-dark dark:text-beaker-light">{index + 1}</span>
                <div className="min-w-0 flex-1"><h2 className="font-semibold">{topic.title}</h2><p className="mt-1 text-sm text-lab-inkMuted dark:text-lab-paper/60">{topic.summary}</p><p className="mt-2 text-xs text-beaker">{topic.sections.length} anlatım bölümü · etkinlik · mini test</p></div>
                <span className="text-beaker">→</span>
              </Link>
            ))}
          </div>
        </section>
      </>
    );
  }

  let classData: ClassDetail | null = null;
  try {
    const res = await apiFetch<ClassDetail>(`/siniflar/${level}-sinif`);
    classData = res.data ?? null;
  } catch {
    classData = null;
  }

  const unit = classData?.units.find((u) => u.slug === params.unitSlug);
  if (!unit) notFound();

  return (
    <>
      <PageHeader eyebrow={`${level}. Sınıf${unit.code ? ` · Ünite ${unit.code}` : ""}`} title={unit.title} description={unit.description ?? undefined} />
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href={`/sinif/${level}`} className="text-sm font-semibold text-beaker hover:underline">← Tüm Ünitelere Dön</Link>
          {level === 8 && ["mevsimler-ve-iklim","dna-ve-genetik-kod","basinc","madde-ve-endustri","basit-makineler"].includes(params.unitSlug) ? <Link href={`/sinif/8/${params.unitSlug}/soru-coz`} className="inline-flex items-center gap-2 rounded-full bg-beaker px-5 py-2.5 text-sm font-semibold text-white hover:bg-beaker-dark">📝 Soru Çöz · 80 Görselli Soru</Link> : level === 8 && (unit.code?.startsWith("F.8.6") || unit.title.toLocaleLowerCase("tr-TR").includes("besin zinciri") || params.unitSlug.includes("besin-zinciri") || params.unitSlug.includes("enerji-donusumleri")) ? <Link href="/sinif/8/enerji-donusumleri-ve-cevre-bilimi/soru-coz" className="inline-flex items-center gap-2 rounded-full bg-beaker px-5 py-2.5 text-sm font-semibold text-white hover:bg-beaker-dark">📝 Bu Üniteden 100 Soru Çöz</Link> : unit.topics.length > 0 && <Link href={`/pratik?unitId=${unit.id}&title=${encodeURIComponent(unit.title + " - Soru Çöz")}`} className="inline-flex items-center gap-2 rounded-full border border-beaker px-5 py-2.5 text-sm font-semibold text-beaker">📝 Genel Soru Çöz</Link>}
        </div>
        {(()=>{const v=getTopicVideo(level,params.unitSlug);return v?<div className="mt-8"><TopicVideoCard videoId={v.videoId} note={v.note}/></div>:null;})()}
        {level === 8 && params.unitSlug === "madde-ve-endustri" && <MaddeEndustriNotes />}
        {level === 8 && params.unitSlug === "basinc" && <BasincNotes />}
        {level === 8 && params.unitSlug === "basinc" && <div className="mt-8"><h2 className="mb-4 font-display text-2xl font-bold">🎯 Katı, Sıvı ve Gaz Basıncı Etkinlikleri</h2><TopicActivities data={BASINC_ETKINLIK} title="8. Sınıf Basınç" /></div>}
        {level === 8 && params.unitSlug === "dna-ve-genetik-kod" && <DnaGenetikNotes />}
        {level === 8 && params.unitSlug === "mevsimler-ve-iklim" && <MevsimIklimNotes />}
        {level === 8 && params.unitSlug === "besin-zinciri-ve-enerji-akisi" && <BesinZinciriNotes />}
        {level === 8 && params.unitSlug === "besin-zinciri-ve-enerji-akisi" && <UnitTopicImages unitSlug={params.unitSlug} topics={unit.topics} />}
        {level === 8 && params.unitSlug === "mevsimler-ve-iklim" && <UnitTopicImages unitSlug={params.unitSlug} topics={unit.topics} />}
        {level === 8 && params.unitSlug === "dna-ve-genetik-kod" && <UnitTopicImages unitSlug={params.unitSlug} topics={unit.topics} />}
        {level === 8 && params.unitSlug === "basinc" && <UnitTopicImages unitSlug={params.unitSlug} topics={unit.topics} />}
        {level === 8 && params.unitSlug === "madde-ve-endustri" && <UnitTopicImages unitSlug={params.unitSlug} topics={unit.topics} />}
        {level === 8 && params.unitSlug !== "basit-makineler" && <UnitActivities unitSlug={params.unitSlug} />}
        <div className="mt-8" />
        {params.unitSlug === "madde-ve-endustri" || params.unitSlug === "basinc" || params.unitSlug === "dna-ve-genetik-kod" || params.unitSlug === "mevsimler-ve-iklim" || params.unitSlug === "besin-zinciri-ve-enerji-akisi" ? null : unit.topics.length === 0 ? <div className="mt-6"><EmptyPanelState title="Bu ünite için henüz konu eklenmedi" description="Konular yönetim panelinden eklendikçe burada listelenecek." /></div> : <div className="mt-6"><TopicListWithProgress topics={unit.topics} level={level} unitSlug={unit.slug} /></div>}
      </section>
    </>
  );
}
