import type { Metadata } from "next";
import Link from "next/link";
import { GRADE_EXAMS } from "./exams";

export const metadata: Metadata = { title: "Online Deneme" };

export default function OnlineExamPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-4 px-4 py-8">
      <h1 className="font-display text-2xl font-bold">Saatli Online Deneme</h1>
      <p className="text-sm">3 Ocak Pazar 19.00 · 20 soru · 30 dakika. Sınıfını seç, adını soyadını yaz ve katıl.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {GRADE_EXAMS.map((exam) => (
          <Link key={exam.slug} href={`/online-deneme/${exam.slug}`} className="block rounded-card border-2 border-beaker bg-beaker/10 p-5 transition hover:shadow-md">
            <span className="rounded-full bg-beaker px-2.5 py-1 text-xs font-semibold text-white">{exam.grade}. Sınıf</span>
            <h2 className="mt-2 font-display text-xl font-bold">{exam.title}</h2>
            <p className="mt-1 text-sm">{exam.topics} →</p>
          </Link>
        ))}
      </div>
      <Link href="/online-deneme/deneme-1" className="block text-center text-sm font-semibold text-beaker underline">
        27 Aralık 8. sınıf denemesinin sonuçları
      </Link>
    </div>
  );
}
