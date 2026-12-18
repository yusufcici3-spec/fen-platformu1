"use client";
import Link from "next/link";
import { useState } from "react";
import { recordAnswers } from "@/lib/recordAnswers";
import bank1 from "@/content/konu-sorulari/9-sinif-fizik-1-unite.json";
import bank2 from "@/content/konu-sorulari/9-sinif-fizik-2-unite.json";
import bank3 from "@/content/konu-sorulari/9-sinif-fizik-3-unite.json";
import bank4 from "@/content/konu-sorulari/9-sinif-fizik-4-unite.json";
import kimya1 from "@/content/konu-sorulari/9-sinif-kimya-1-unite.json";
import kimya2 from "@/content/konu-sorulari/9-sinif-kimya-2-unite.json";

import biyo1 from "@/content/konu-sorulari/9-sinif-biyoloji-1-unite.json";

const BANKS = [bank1, bank2, bank3, bank4, kimya1, kimya2, biyo1];

export default function Grade9QuizPage({ params }: { params: { unitSlug: string } }) {
  const found = BANKS.find((b) => b.slug === params.unitSlug);
  const bank = found ?? bank1;
  const total = bank.questions.length;
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() => Array(total).fill(null));
  const [finished, setFinished] = useState(false);
  if (!found)
    return <main className="mx-auto max-w-3xl p-8"><h1 className="text-2xl font-bold">Soru bankası bulunamadı</h1><Link href="/sinif/9">9. sınıf ünitelerine dön</Link></main>;
  const ders: string = (bank as { subject?: string }).subject ?? "Fizik";
  const q = bank.questions[index];
  const selected = answers[index];
  const score = answers.reduce<number>((n, a, i) => (a === bank.questions[i].answer ? n + 1 : n), 0);
  const choose = (n: number) => {
    if (selected !== null) return;
    recordAnswers(`9. Sınıf ${ders}: ${bank.title}`, [{ question: `${q.scenario}\n${q.question}`, options: q.options, selected: n, answer: q.answer }]);
    setAnswers((old) => old.map((v, i) => (i === index ? n : v)));
  };
  const restart = () => { setIndex(0); setAnswers(Array(total).fill(null)); setFinished(false); };
  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <Link href={`/sinif/9/${bank.slug}`} className="text-sm font-semibold text-beaker hover:underline">← Ünite içeriğine dön</Link>
      <header className="mt-5 rounded-3xl bg-gradient-to-br from-indigo-950 via-blue-900 to-cyan-800 p-6 text-white">
        <p className="text-sm font-bold text-cyan-200">9. SINIF {ders.toLocaleUpperCase("tr-TR")} · {bank.unit}. ÜNİTE</p>
        <h1 className="mt-2 text-2xl font-extrabold">{bank.title}</h1>
        <p className="mt-2 text-white/80">{total} görselli, senaryolu yeni nesil soru</p>
      </header>
      {finished ? (
        <section className="mt-6 rounded-2xl border border-beaker/30 bg-white p-7 text-center shadow-sm dark:bg-lab-inkSoft">
          <div className="text-5xl">🏆</div>
          <h2 className="mt-3 text-2xl font-bold">Test tamamlandı!</h2>
          <p className="mt-2 text-lg">{total} soruda <b>{score}</b> doğru yaptın.</p>
          <p className="mt-1 text-sm">Başarı oranı: %{Math.round((score / total) * 100)}</p>
          <button onClick={restart} className="mt-5 rounded-full bg-beaker px-6 py-3 font-bold text-white">Yeniden çöz</button>
        </section>
      ) : (
        <section className="mt-6 rounded-2xl border border-lab-paperLine bg-white p-5 shadow-sm dark:border-white/10 dark:bg-lab-inkSoft sm:p-7">
          <div className="flex items-center justify-between text-sm"><b className="text-beaker">Soru {index + 1} / {total}</b><span>Doğru: {score}</span></div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-lab-paperLine dark:bg-white/10"><div className="h-full rounded-full bg-beaker transition-all" style={{ width: `${((index + 1) / total) * 100}%` }} /></div>
          <p className="mt-4 text-xs font-bold uppercase tracking-wide text-beaker">{q.code} · {q.topic}</p>
          <p className="mt-2 leading-7">{q.scenario}</p>
          <img src={q.image} alt={q.alt} className="mx-auto mt-4 w-full max-w-md rounded-2xl border border-lab-paperLine" />
          <h2 className="mt-5 whitespace-pre-line text-base font-bold leading-7">{q.question.replace(/ {2}(?=I+\. )/g, "\n")}</h2>
          <div className="mt-4 grid gap-3">
            {q.options.map((o, i) => {
              let cls = "border-lab-paperLine hover:border-beaker dark:border-white/10";
              if (selected !== null && i === q.answer) cls = "border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-100";
              else if (selected === i) cls = "border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-100";
              return (
                <button key={`${q.id}-${i}`} onClick={() => choose(i)} disabled={selected !== null} className={`rounded-xl border p-4 text-left text-sm font-medium transition ${cls}`}>
                  <b className="mr-3">{String.fromCharCode(65 + i)})</b>{o}
                </button>
              );
            })}
          </div>
          {selected !== null && (
            <div className="mt-5 rounded-xl bg-sky-50 p-4 text-sm leading-6 text-sky-950 dark:bg-sky-950/40 dark:text-sky-100">
              <b>{selected === q.answer ? "Doğru cevap!" : "Doğru cevap: " + String.fromCharCode(65 + q.answer)}</b>
              <p className="mt-1">{q.explanation}</p>
            </div>
          )}
          <div className="mt-6 flex justify-between gap-3">
            <button onClick={() => setIndex(index - 1)} disabled={index === 0} className="rounded-full border px-5 py-3 text-sm font-semibold disabled:opacity-40">← Önceki</button>
            <button onClick={() => (index === total - 1 ? setFinished(true) : setIndex(index + 1))} disabled={selected === null} className="rounded-full bg-beaker px-6 py-3 text-sm font-bold text-white disabled:opacity-40">
              {index === total - 1 ? "Testi bitir" : "Sonraki soru →"}
            </button>
          </div>
        </section>
      )}
    </main>
  );
}
