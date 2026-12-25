"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { apiFetch } from "@/lib/api";
import { StudentExamResult, ExamQuestion } from "@/types/questions";

interface FullResult extends StudentExamResult {
  exam: StudentExamResult["exam"] & { examQuestions: ExamQuestion[] };
  user?: { firstName: string; lastName: string };
  rank?: number | null;
  participantCount?: number;
}

type TopicStat = { title: string; total: number; correct: number; wrong: number; blank: number; rate: number };

export default function ExamResultPage({ params }: { params: { examId: string; resultId: string } }) {
  const { accessToken } = useAuth();
  const [result, setResult] = useState<FullResult | null>(null);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    apiFetch<FullResult>(`/deneme-oturumlari/${params.resultId}`, { token: accessToken ?? undefined })
      .then((res) => setResult(res.data ?? null))
      .catch(() => setLoadError(true));
  }, [params.resultId, accessToken]);

  const topics = useMemo<TopicStat[]>(() => {
    if (!result) return [];
    const stats = new Map<string, TopicStat>();
    result.exam.examQuestions?.forEach((eq) => {
      const title = eq.question.topic?.title ?? "Diğer";
      const stat = stats.get(title) ?? { title, total: 0, correct: 0, wrong: 0, blank: 0, rate: 0 };
      stat.total += 1;
      const answer = result.answers?.find((item) => item.questionId === eq.question.id);
      if (answer?.isCorrect === true) stat.correct += 1;
      else if (answer?.isCorrect === false) stat.wrong += 1;
      else stat.blank += 1;
      stats.set(title, stat);
    });
    return Array.from(stats.values()).map((item) => ({
      ...item,
      rate: item.total ? Math.round((item.correct / item.total) * 100) : 0,
    })).sort((a, b) => a.rate - b.rate);
  }, [result]);

  if (!result) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <p className="text-lg font-bold">{loadError ? "Karne yüklenemedi" : "Dijital karnen hazırlanıyor..."}</p>
        {loadError && <p className="mt-2 text-sm text-slate-500">Lütfen sayfayı yenileyip tekrar dene.</p>}
      </div>
    );
  }

  const questions = result.exam.examQuestions ?? [];
  const totalQuestions = questions.length;
  const maxPoints = questions.reduce((sum, item) => sum + (item.question.points || 0), 0);
  const examScore = maxPoints > 0 ? (result.totalScore / maxPoints) * 100 : result.successPercent;
  const net = result.correctCount - result.wrongCount / 3;
  const studentName = [result.user?.firstName, result.user?.lastName].filter(Boolean).join(" ") || "Öğrenci";
  const examDate = result.finishedAt ?? result.startedAt;
  const formattedDate = new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long", year: "numeric" }).format(new Date(examDate));
  const recommendation = topics.length && topics[0].rate < 100
    ? `${topics[0].title} konusunu tekrar et; ardından bu konudan konu tarama testi çöz.`
    : "Harika ilerleme! Öğrendiklerini pekiştirmek için farklı soru tipleri çözmeye devam et.";

  return (
    <div className="karne-page mx-auto max-w-5xl px-3 py-6 sm:px-6 sm:py-10">
      <div className="karne-sheet overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-xl">
        <header className="border-b border-slate-100 bg-white px-5 py-5 sm:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <img src="/karne-logo.webp" alt="Fen ve Bilim Kulübü" className="h-16 w-16 rounded-full object-contain sm:h-20 sm:w-20" />
            <div className="min-w-0 flex-1">
              <p className="text-xl font-black tracking-tight text-slate-900 sm:text-3xl">fenvebilim<span className="text-teal-600">kulübü</span></p>
              <p className="text-xs font-semibold tracking-wide text-slate-500 sm:text-sm">fenvebilimkulubu.com</p>
            </div>
          </div>
        </header>

        <section className="bg-gradient-to-r from-[#07366c] via-[#08477f] to-[#06315f] px-5 py-6 text-center text-white sm:px-8">
          <span className="inline-flex rounded-full bg-sky-100 px-5 py-1.5 text-sm font-extrabold tracking-wide text-[#07366c]">LGS FEN BİLİMLERİ</span>
          <h1 className="mt-3 text-2xl font-black tracking-tight sm:text-4xl">DİJİTAL DENEME KARNESİ</h1>
        </section>

        <section className="grid gap-3 border-b border-slate-100 bg-slate-50 p-4 sm:grid-cols-3 sm:p-5">
          <Info label="Öğrenci Adı Soyadı" value={studentName} icon="🎓" />
          <Info label="Sınav" value={result.exam?.title ?? "Fen Bilimleri Denemesi"} icon="📝" />
          <Info label="Sınav Tarihi" value={formattedDate} icon="📅" />
        </section>

        <section className="grid gap-5 p-4 sm:grid-cols-[0.9fr_1.6fr] sm:p-6">
          <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-100 bg-slate-50 p-5">
            <div className="relative grid h-44 w-44 place-items-center rounded-full" style={{ background: `conic-gradient(#0b9b75 ${Math.max(0, Math.min(100, result.successPercent))}%, #dbe5ef 0)` }}>
              <div className="grid h-36 w-36 place-items-center rounded-full bg-white text-center">
                <div>
                  <p className="text-4xl font-black tracking-tight text-slate-900">%{Math.round(result.successPercent)}</p>
                  <p className="text-sm font-bold leading-tight text-slate-600">Başarı<br />Oranı</p>
                </div>
              </div>
            </div>
            <p className="mt-3 text-sm font-bold text-slate-500">🏆 Deneme performansı</p>
          </div>

          <div className="flex flex-col justify-center gap-3">
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              <CountCard label="DOĞRU" value={result.correctCount} tone="green" icon="✓" />
              <CountCard label="YANLIŞ" value={result.wrongCount} tone="red" icon="×" />
              <CountCard label="BOŞ" value={result.blankCount} tone="slate" icon="–" />
            </div>
            <div className="rounded-2xl bg-sky-100 px-4 py-4 text-center text-[#082e5b]">
              <p className="text-xs font-bold uppercase tracking-wider text-sky-800">Net</p>
              <p className="text-3xl font-black sm:text-4xl">{net.toLocaleString("tr-TR", { maximumFractionDigits: 2 })} / {totalQuestions}</p>
            </div>
          </div>
        </section>

        <section className="grid gap-3 px-4 pb-5 sm:grid-cols-2 sm:px-6">
          <div className="overflow-hidden rounded-2xl border border-slate-200">
            <div className="bg-[#07366c] px-4 py-3 text-lg font-extrabold text-white">🏅 Genel Sıralama</div>
            <div className="bg-amber-50 px-4 py-5 text-center">
              <p className="text-sm font-semibold text-amber-900">{result.participantCount ?? 0} kişi arasında</p>
              <p className="text-3xl font-black text-amber-900 sm:text-4xl">{result.rank ? `${result.rank}. Sıra` : "Hesaplanıyor"}</p>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-slate-200">
            <div className="bg-[#07366c] px-4 py-3 text-lg font-extrabold text-white">🎯 Sınav Puanı</div>
            <div className="bg-blue-50 px-4 py-5 text-center">
              <p className="text-3xl font-black text-[#082e5b] sm:text-4xl">{examScore.toLocaleString("tr-TR", { maximumFractionDigits: 1 })} / 100</p>
              <p className="mt-1 text-xs text-slate-500">Sınavın toplam puanına göre</p>
            </div>
          </div>
        </section>

        <section className="px-4 pb-5 sm:px-6">
          <div className="overflow-hidden rounded-2xl border border-slate-200">
            <div className="bg-[#07366c] px-4 py-3 text-lg font-extrabold text-white">📊 KONU ANALİZİ</div>
            <div className="space-y-4 bg-white p-4 sm:p-5">
              {topics.map((topic) => (
                <div key={topic.title}>
                  <div className="mb-1.5 flex items-center justify-between gap-3 text-sm font-bold text-slate-800">
                    <span className="min-w-0">{topic.title}</span>
                    <span className="shrink-0">%{topic.rate}</span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-slate-200">
                    <div className={`h-full rounded-full ${topic.rate >= 75 ? "bg-emerald-600" : topic.rate >= 45 ? "bg-amber-500" : "bg-rose-600"}`} style={{ width: `${topic.rate}%` }} />
                  </div>
                  <p className="mt-1 text-xs text-slate-500">{topic.correct} doğru · {topic.wrong} yanlış · {topic.blank} boş</p>
                </div>
              ))}
              {!topics.length && <p className="text-sm text-slate-500">Bu deneme için konu analizi bulunamadı.</p>}
            </div>
          </div>
        </section>

        <section className="mx-4 mb-5 flex gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 sm:mx-6 sm:p-5">
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-emerald-100 text-2xl">🎯</div>
          <div>
            <h2 className="text-lg font-black text-slate-900">Öğretmeninden Öneri</h2>
            <p className="mt-1 text-sm font-medium leading-relaxed text-slate-700">{recommendation}</p>
          </div>
        </section>

        <footer className="grid gap-2 border-t border-slate-100 bg-slate-50 p-4 sm:grid-cols-3 sm:p-5">
          <button onClick={() => window.print()} className="rounded-xl bg-emerald-600 px-4 py-3 text-sm font-extrabold text-white transition hover:bg-emerald-700">⬇ PDF Olarak İndir</button>
          <button onClick={() => window.print()} className="rounded-xl bg-[#07366c] px-4 py-3 text-sm font-extrabold text-white transition hover:bg-blue-900">▤ Karnemi Yazdır</button>
          <Link href="/ogrenci/yanlislarim" className="rounded-xl border-2 border-[#0b5797] bg-white px-4 py-3 text-center text-sm font-extrabold text-[#07366c] transition hover:bg-blue-50">☷ Yanlışlarımı İncele</Link>
        </footer>
      </div>
      <p className="mt-4 text-center text-xs text-slate-500">Fen ve Bilim Kulübü · Dijital Deneme Karnesi</p>
      <style jsx global>{`
        @media print {
          @page { size: A4 portrait; margin: 8mm; }
          html, body { background: #fff !important; print-color-adjust: exact; -webkit-print-color-adjust: exact; }
          body > div { background: #fff !important; }
          header, footer, nav { position: static !important; }
          .karne-page { max-width: none !important; padding: 0 !important; }
          .karne-sheet { border: 0 !important; border-radius: 0 !important; box-shadow: none !important; }
          .karne-page button, .karne-page a { display: none !important; }
          .karne-page { break-inside: avoid; }
        }
      `}</style>
    </div>
  );
}

function Info({ label, value, icon }: { label: string; value: string; icon: string }) {
  return (
    <div className="flex min-w-0 items-center gap-3 rounded-xl bg-white p-3 shadow-sm">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-sky-100 text-2xl">{icon}</span>
      <div className="min-w-0">
        <p className="text-xs font-semibold text-slate-500">{label}</p>
        <p className="truncate text-sm font-extrabold text-slate-900">{value}</p>
      </div>
    </div>
  );
}

function CountCard({ label, value, tone, icon }: { label: string; value: number; tone: "green" | "red" | "slate"; icon: string }) {
  const styles = {
    green: "border-emerald-200 bg-emerald-50 text-emerald-800",
    red: "border-rose-200 bg-rose-50 text-rose-800",
    slate: "border-slate-200 bg-slate-100 text-slate-800",
  };
  return (
    <div className={`rounded-2xl border p-3 text-center sm:p-4 ${styles[tone]}`}>
      <span className="mx-auto grid h-8 w-8 place-items-center rounded-full bg-white text-xl font-black shadow-sm">{icon}</span>
      <p className="mt-2 text-3xl font-black sm:text-4xl">{value}</p>
      <p className="text-xs font-extrabold sm:text-sm">{label}</p>
    </div>
  );
}
