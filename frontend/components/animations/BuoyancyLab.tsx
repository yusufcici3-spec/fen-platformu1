"use client";

import { useMemo, useState } from "react";

type State = "sinks" | "floats" | "suspended";

export default function BuoyancyLab() {
  const [objectDensity, setObjectDensity] = useState(1.4);
  const [liquidDensity, setLiquidDensity] = useState(1.0);

  const state = useMemo<State>(() => {
    if (objectDensity > liquidDensity + 0.001) return "sinks";
    if (objectDensity < liquidDensity - 0.001) return "floats";
    return "suspended";
  }, [objectDensity, liquidDensity]);

  const details = {
    sinks: {
      title: "BATAR",
      color: "text-rose-700",
      panel: "border-rose-200 bg-rose-50 dark:border-rose-900 dark:bg-rose-950/40",
      explanation: "Cismin yoğunluğu sıvının yoğunluğundan büyüktür. Cisim dibe doğru hareket eder.",
      relation: "G > Fₖ",
      top: "68%",
    },
    floats: {
      title: "YÜZER",
      color: "text-emerald-700",
      panel: "border-emerald-200 bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950/40",
      explanation: "Cismin yoğunluğu sıvının yoğunluğundan küçüktür. Cisim sıvı yüzeyinde kısmen batmış hâlde dengede kalır.",
      relation: "G = Fₖ",
      top: "-3%",
    },
    suspended: {
      title: "ASKIDA KALIR",
      color: "text-blue-700",
      panel: "border-blue-200 bg-blue-50 dark:border-blue-900 dark:bg-blue-950/40",
      explanation: "Cismin yoğunluğu sıvının yoğunluğuna eşittir. Cisim sıvı içinde, dibe batmadan ve yüzeye çıkmadan dengede kalır.",
      relation: "G = Fₖ",
      top: "43%",
    },
  }[state];

  return (
    <main className="min-h-screen bg-gradient-to-b from-sky-50 via-white to-blue-50 px-4 py-8 text-slate-900 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 dark:text-white sm:py-12">
      <div className="mx-auto max-w-5xl">
        <div className="mb-7">
          <span className="text-xs font-black tracking-[.18em] text-blue-700 dark:text-blue-300">FEN VE BİLİM KULÜBÜ · 8. SINIF</span>
          <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">Sıvıların Kaldırma Kuvveti</h1>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600 dark:text-slate-300">Yoğunlukları değiştirerek bir cismin sıvıda batma, yüzme veya askıda kalma durumunu keşfet.</p>
        </div>

        <section className="grid gap-5 lg:grid-cols-[1.1fr_.9fr]">
          <div className="rounded-3xl border border-sky-100 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:p-6">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-extrabold">Etkileşimli sıvı kabı</h2>
              <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-800 dark:bg-sky-950 dark:text-sky-200">Canlı simülasyon</span>
            </div>
            <div className="relative mx-auto h-[390px] max-w-[430px] overflow-hidden rounded-b-[2rem] border-x-[10px] border-b-[12px] border-slate-300 bg-slate-100 dark:border-slate-600 dark:bg-slate-800">
              <div className="absolute inset-x-0 bottom-0 h-[76%] border-t-4 border-sky-300 bg-gradient-to-b from-sky-300/65 to-blue-600/75 dark:from-sky-500/35 dark:to-blue-900/80">
                <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 34px, rgba(255,255,255,.45) 35px, transparent 37px)" }} />
                <span className="absolute right-3 top-3 text-xs font-bold text-blue-950 dark:text-sky-100">SIVI</span>
              </div>
              <div className="absolute left-1/2 z-10 flex -translate-x-1/2 flex-col items-center transition-all duration-1000 ease-in-out" style={{ top: details.top }}>
                <div className="mb-1 flex flex-col items-center gap-0.5 text-[11px] font-black text-rose-700 dark:text-rose-300">
                  <span>↑ Fₖ</span><span className="h-8 w-1 rounded-full bg-rose-500" />
                </div>
                <div className="h-20 w-24 rounded-xl border-4 border-amber-700 shadow-xl" style={{ background: state === "floats" ? "linear-gradient(to bottom, #fbbf24 0%, #fb923c 49%, rgba(30, 100, 160, .78) 50%, rgba(30, 100, 160, .78) 100%)" : "linear-gradient(135deg, #fcd34d, #fb923c 55%, #d97706)" }} />
                <div className="mt-1 flex flex-col items-center gap-0.5 text-[11px] font-black text-slate-800 dark:text-white">
                  <span className="h-8 w-1 rounded-full bg-slate-700 dark:bg-white" /><span>↓ G</span>
                </div>
              </div>
              <div className="absolute bottom-3 left-3 rounded-lg bg-white/80 px-2 py-1 text-[10px] font-bold text-slate-700">Kap tabanı</div>
            </div>
            <p className="mt-3 text-center text-xs text-slate-500 dark:text-slate-400">Oklar: Fₖ kaldırma kuvveti · G cismin ağırlığı</p>
          </div>

          <div className="space-y-5">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
              <h2 className="mb-5 font-extrabold">Yoğunluk ayarları</h2>
              <label className="mb-2 flex items-center justify-between text-sm font-bold">
                <span>Cismin yoğunluğu</span><span className="tabular-nums text-amber-700 dark:text-amber-300">{objectDensity.toFixed(1)} g/cm³</span>
              </label>
              <input aria-label="Cismin yoğunluğu" type="range" min="0.5" max="2.5" step="0.1" value={objectDensity} onChange={(e) => setObjectDensity(Number(e.target.value))} className="mb-6 w-full accent-amber-600" />
              <label className="mb-2 flex items-center justify-between text-sm font-bold">
                <span>Sıvının yoğunluğu</span><span className="tabular-nums text-blue-700 dark:text-blue-300">{liquidDensity.toFixed(1)} g/cm³</span>
              </label>
              <input aria-label="Sıvının yoğunluğu" type="range" min="0.5" max="2.5" step="0.1" value={liquidDensity} onChange={(e) => setLiquidDensity(Number(e.target.value))} className="mb-5 w-full accent-blue-600" />
              <div className="flex flex-wrap gap-2">
                <button onClick={() => { setObjectDensity(1.5); setLiquidDensity(1.0); }} className="rounded-xl bg-rose-100 px-3 py-2 text-xs font-bold text-rose-800 hover:bg-rose-200 dark:bg-rose-950 dark:text-rose-200">Batma örneği</button>
                <button onClick={() => { setObjectDensity(0.6); setLiquidDensity(1.0); }} className="rounded-xl bg-emerald-100 px-3 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-200 dark:bg-emerald-950 dark:text-emerald-200">Yüzme örneği</button>
                <button onClick={() => { setObjectDensity(1.0); setLiquidDensity(1.0); }} className="rounded-xl bg-blue-100 px-3 py-2 text-xs font-bold text-blue-800 hover:bg-blue-200 dark:bg-blue-950 dark:text-blue-200">Askıda kalma</button>
              </div>
            </div>

            <div aria-live="polite" className={`rounded-3xl border p-5 shadow-sm ${details.panel}`}>
              <div className="flex items-center justify-between gap-3">
                <h2 className={`text-2xl font-black ${details.color}`}>{details.title}</h2>
                <span className="rounded-full bg-white/80 px-3 py-1 text-sm font-black text-slate-800 dark:bg-slate-900 dark:text-white">{details.relation}</span>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-700 dark:text-slate-200">{details.explanation}</p>
              <p className="mt-3 text-xs font-bold text-slate-600 dark:text-slate-300">Yoğunluk karşılaştırması: {objectDensity.toFixed(1)} {state === "sinks" ? ">" : state === "floats" ? "<" : "="} {liquidDensity.toFixed(1)} g/cm³</p>
            </div>
          </div>
        </section>

        <section className="mt-6 grid gap-3 sm:grid-cols-3">
          <article className="rounded-2xl border border-rose-200 bg-white p-4 dark:border-rose-900 dark:bg-slate-900"><h3 className="font-black text-rose-700 dark:text-rose-300">Batma</h3><p className="mt-2 text-sm">d₍cisim₎ &gt; d₍sıvı₎</p><p className="mt-1 text-xs text-slate-500">Cisim dibe çöker.</p></article>
          <article className="rounded-2xl border border-emerald-200 bg-white p-4 dark:border-emerald-900 dark:bg-slate-900"><h3 className="font-black text-emerald-700 dark:text-emerald-300">Yüzme</h3><p className="mt-2 text-sm">d₍cisim₎ &lt; d₍sıvı₎</p><p className="mt-1 text-xs text-slate-500">Cisim yüzeyde kısmen batar ve dengede kalır.</p></article>
          <article className="rounded-2xl border border-blue-200 bg-white p-4 dark:border-blue-900 dark:bg-slate-900"><h3 className="font-black text-blue-700 dark:text-blue-300">Askıda kalma</h3><p className="mt-2 text-sm">d₍cisim₎ = d₍sıvı₎</p><p className="mt-1 text-xs text-slate-500">Cisim sıvı içinde dengede kalır.</p></article>
        </section>

        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-100">
          <strong>Unutma:</strong> Yüzen ve askıda kalan cisimler dengededir; bu durumlarda kaldırma kuvveti cismin ağırlığına eşittir. Batan cisim sıvı içinde aşağı yönde hareket ederken ağırlığı kaldırma kuvvetinden büyüktür.
        </div>
      </div>
    </main>
  );
}
