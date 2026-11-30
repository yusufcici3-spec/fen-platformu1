"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type Phase = "ice" | "melting" | "water" | "boiling" | "steam" | "freezing";
function getState(q: number) {
  if (q <= -70) return { phase: "ice" as Phase, label: "Katı (buz)", temp: -((Math.abs(q) - 70) * 0.67), note: "Madde katı hâlde. Isı verdiğinde taneciklerin titreşim hareketi yavaşlar; ısı aldığında hızlanır.", color: "#38bdf8" };
  if (q < -20) return { phase: "freezing" as Phase, label: "Donma gerçekleşiyor", temp: 0, note: "Su dışarıya ısı veriyor. Sıvı su katı buza dönüşürken sıcaklık 0 °C'de sabit kalır.", color: "#60a5fa" };
  if (q < 0) return { phase: "water" as Phase, label: "Sıvı su soğuyor", temp: q, note: "Su ısı veriyor ve sıcaklığı 0 °C'ye doğru düşüyor. Henüz hâl değişimi yok.", color: "#0ea5e9" };
  if (q < 20) return { phase: "water" as Phase, label: "Sıvı su ısınıyor", temp: 20 + q * 4, note: "Su ısı alıyor. Taneciklerin ortalama kinetik enerjisi ve sıcaklık artıyor.", color: "#0d9488" };
  if (q < 70) return { phase: "boiling" as Phase, label: "Kaynama gerçekleşiyor", temp: 100, note: "Su ısı almaya devam ederken sıcaklığı 100 °C'de sabit kalır. Sıvı ve gaz hâli birlikte bulunur.", color: "#f59e0b" };
  if (q <= 100) return { phase: "steam" as Phase, label: "Gaz (su buharı)", temp: 100 + (q - 70) * 0.67, note: "Sıvı su tamamen gaz hâline geçti. Verilen enerji artık buharın sıcaklığını artırır.", color: "#f97316" };
  return { phase: "steam" as Phase, label: "Gaz (su buharı)", temp: 120, note: "Gaz hâlindeki su ısı almaya devam ediyor.", color: "#f97316" };
}

export default function PhaseChangeLab() {
  const [q, setQ] = useState(0);
  const [showParticles, setShowParticles] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const state = useMemo(() => getState(q), [q]);
  const isMixed = state.phase === "boiling" || state.phase === "freezing";
  const particles = useMemo(() => Array.from({ length: 34 }, (_, i) => ({
    x: 22 + ((i * 47) % 276), y: 20 + ((i * 31) % 146),
    delay: (i % 9) * -0.23,
  })), []);
  const add = (amount: number) => setQ(v => Math.max(-100, Math.min(100, v + amount)));
  const phaseText = q <= -20 ? "Katılaşma / soğuma" : q < 0 ? "Sıvının soğuması" : q < 20 ? "Sıvının ısınması" : q < 70 ? "Kaynama" : "Gazın ısınması";
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-cyan-50 px-3 py-6 text-slate-900 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-6xl">
        <nav className="mb-5 text-sm text-slate-500"><Link href="/animasyonlar" className="hover:text-blue-600">Animasyonlar</Link><span className="mx-2">/</span><Link href="/animasyonlar/9" className="hover:text-blue-600">9. Sınıf</Link><span className="mx-2">/</span>Hâl Değişimi</nav>
        <header className="mb-6 overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-950 via-blue-900 to-cyan-800 p-6 text-white shadow-lg sm:p-8">
          <div className="text-xs font-black tracking-[.2em] text-cyan-200">9. SINIF KİMYA · ETKİLEŞİMLİ LABORATUVAR</div>
          <h1 className="mt-2 text-3xl font-black sm:text-4xl">Hâl Değişimi Simülasyonu</h1>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-blue-100 sm:text-base">Suya ısı ver veya sudan ısı al. Taneciklerin hareketini, sıcaklığın değişimini ve hâl değişimlerini adım adım gözlemle.</p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold"><span className="rounded-full bg-white/15 px-3 py-1.5">Su · H₂O</span><span className="rounded-full bg-white/15 px-3 py-1.5">1 atm basınç</span><span className="rounded-full bg-white/15 px-3 py-1.5">Isı alışverişi</span></div>
        </header>

        <div className="grid gap-5 lg:grid-cols-[1.2fr_.8fr]">
          <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-4 dark:border-slate-800 sm:p-5">
              <div><h2 className="font-extrabold">Tanecik gözlem alanı</h2><p className="mt-1 text-xs text-slate-500">Taneciklerin dizilişini ve hareketini incele</p></div>
              <span className="rounded-full px-3 py-1.5 text-xs font-black" style={{ backgroundColor: state.color + "20", color: state.color }}>{state.label}</span>
            </div>
            <div className="relative bg-slate-950 p-3 sm:p-5">
              <div className="relative mx-auto max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-slate-800 to-slate-950">
                <div className="absolute left-0 right-0 top-0 h-8 bg-white/5" />
                <svg viewBox="0 0 320 190" role="img" aria-label={state.label + " hâlindeki su taneciklerinin gösterimi"} className="relative z-10 h-auto w-full">
                  <defs><linearGradient id="phaseLiquid" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#38bdf8" stopOpacity=".18"/><stop offset="100%" stopColor="#0284c7" stopOpacity=".55"/></linearGradient></defs>
                  <rect x="8" y="8" width="304" height="174" rx="12" fill="none" stroke="#94a3b8" strokeOpacity=".35" strokeWidth="2"/>
                  {(state.phase === "ice" || state.phase === "freezing") && <g opacity=".95">{Array.from({length:5},(_,r)=>Array.from({length:7},(_,c)=><circle key={r+"-"+c} cx={92+c*21+(r%2)*10} cy={52+r*19} r="5.5" fill="#bae6fd" stroke="#38bdf8" strokeWidth="1.4"/>))}</g>}
                  {(state.phase === "water" || state.phase === "melting") && <rect x="10" y="92" width="300" height="88" rx="8" fill="url(#phaseLiquid)"/>}
                  {state.phase === "boiling" && <><rect x="10" y="92" width="300" height="88" rx="8" fill="url(#phaseLiquid)"/><path d="M10 92 Q25 86 40 92 T70 92 T100 92 T130 92 T160 92 T190 92 T220 92 T250 92 T280 92 T310 92" fill="none" stroke="#67e8f9" strokeWidth="2"/></>}
                  {state.phase === "steam" && <g opacity=".8">{Array.from({length:16},(_,i)=><circle key={i} cx={25+(i*61)%270} cy={20+(i*37)%145} r="4.5" fill="#fed7aa" stroke="#fb923c" strokeWidth="1.2"/>)}</g>}
                  {showParticles && state.phase === "water" && <g>{particles.slice(0,25).map((p,i)=><circle key={i} cx={18+(i*53)%284} cy={104+(i*29)%66} r="4.5" fill="#a5f3fc" stroke="#0891b2" strokeWidth="1.2" className="phase-particle" style={{animationDelay:p.delay+"s"}}/>)}</g>}
                  {showParticles && state.phase === "boiling" && <g>{particles.slice(0,23).map((p,i)=><circle key={i} cx={18+(i*53)%284} cy={104+(i*29)%66} r="4.5" fill="#a5f3fc" stroke="#0891b2" strokeWidth="1.2" className="phase-particle" style={{animationDelay:p.delay+"s"}}/>)}{particles.slice(0,9).map((p,i)=><circle key={"b"+i} cx={35+(i*31)%245} cy={20+(i*13)%62} r="4.5" fill="#fed7aa" stroke="#fb923c" strokeWidth="1.2" className="phase-bubble" style={{animationDelay:p.delay+"s"}}/>)}</g>}
                  {showParticles && state.phase === "steam" && <g>{particles.map((p,i)=><circle key={i} cx={p.x} cy={p.y} r="4.5" fill="#fed7aa" stroke="#fb923c" strokeWidth="1.2" className="phase-particle" style={{animationDelay:p.delay+"s"}}/>)}</g>}
                  {showLabels && <g fill="#e2e8f0" fontSize="10" fontWeight="700"><text x="18" y="22">TANECİK MODELİ</text><text x="18" y="172">{state.phase==="ice"?"Düzenli ve yakın":state.phase==="steam"?"Uzak ve serbest":"Yakın, düzensiz"}</text></g>}
                </svg>
              </div>
              <p className="mt-3 text-center text-xs text-slate-300">Şematik tanecik modeli · Hareketleri gözlemlemek için animasyonu açık tut</p>
            </div>
            <div className="grid grid-cols-3 gap-2 p-4 sm:p-5">
              <div className="rounded-2xl bg-sky-50 p-3 dark:bg-sky-950/40"><div className="text-xs font-bold text-sky-700 dark:text-sky-300">Isı alışverişi</div><div className="mt-1 text-sm font-black text-sky-900 dark:text-sky-100">{q>0?"Isı alıyor":q<0?"Isı veriyor":"Yok"}</div></div>
              <div className="rounded-2xl bg-amber-50 p-3 dark:bg-amber-950/40"><div className="text-xs font-bold text-amber-700 dark:text-amber-300">Sıcaklık</div><div className="mt-1 text-xl font-black text-amber-900 dark:text-amber-100">{state.temp.toFixed(1)} °C</div></div>
              <div className="rounded-2xl bg-violet-50 p-3 dark:bg-violet-950/40"><div className="text-xs font-bold text-violet-700 dark:text-violet-300">Süreç</div><div className="mt-1 text-sm font-black text-violet-900 dark:text-violet-100">{phaseText}</div></div>
            </div>
          </section>

          <section className="space-y-5">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
              <h2 className="text-lg font-extrabold">Isı kontrol paneli</h2>
              <p className="mt-1 text-xs leading-5 text-slate-500">Kaydırıcıyı sağa çekerek ısı ver, sola çekerek maddeden ısı al.</p>
              <div className="mt-5 flex items-center justify-between text-xs font-black"><span className="text-sky-600">← ISI VER</span><span className="text-orange-600">ISI AL →</span></div>
              <input aria-label="Isı alışverişi miktarı" type="range" min="-100" max="100" step="1" value={q} onChange={e=>setQ(Number(e.target.value))} className="mt-3 w-full accent-cyan-600"/>
              <div className="mt-2 text-center"><div className="text-3xl font-black tabular-nums">{q>0?"+":""}{q}</div><div className="text-xs text-slate-500">Göreli ısı miktarı (birim)</div></div>
              <div className="mt-5 grid grid-cols-2 gap-2"><button onClick={()=>add(-5)} className="rounded-xl bg-sky-100 px-3 py-3 text-sm font-extrabold text-sky-800 hover:bg-sky-200 dark:bg-sky-950 dark:text-sky-200">− Isı ver</button><button onClick={()=>add(5)} className="rounded-xl bg-orange-100 px-3 py-3 text-sm font-extrabold text-orange-800 hover:bg-orange-200 dark:bg-orange-950 dark:text-orange-200">+ Isı al</button></div>
              <div className="mt-2 grid grid-cols-2 gap-2"><button onClick={()=>setQ(-100)} className="rounded-xl border px-3 py-2 text-xs font-bold">Tamamen soğut</button><button onClick={()=>setQ(100)} className="rounded-xl border px-3 py-2 text-xs font-bold">Tamamen ısıt</button></div>
              <button onClick={()=>setQ(0)} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">↺ Deneyi sıfırla</button>
              <div className="mt-4 space-y-2 border-t pt-4 dark:border-slate-800"><label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={showParticles} onChange={e=>setShowParticles(e.target.checked)} className="h-4 w-4 accent-cyan-600"/> Tanecikleri göster</label><label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={showLabels} onChange={e=>setShowLabels(e.target.checked)} className="h-4 w-4 accent-cyan-600"/> Açıklamaları göster</label></div>
            </div>
            <div className="rounded-3xl border border-cyan-100 bg-gradient-to-br from-cyan-50 to-white p-5 dark:border-cyan-900 dark:from-cyan-950/40 dark:to-slate-900">
              <div className="text-xs font-black tracking-wider text-cyan-800 dark:text-cyan-300">ANLIK GÖZLEM</div>
              <h3 className="mt-2 text-xl font-black" style={{color:state.color}}>{state.label}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-700 dark:text-slate-200">{state.note}</p>
              {isMixed && <p className="mt-3 rounded-xl bg-white/80 p-3 text-xs font-bold leading-5 text-slate-700 dark:bg-slate-900/80 dark:text-slate-200">Önemli: Hâl değişimi sırasında alınan/verilen ısı sıcaklığı değiştirmez; tanecikler arası etkileşimlerin değişmesinde kullanılır.</p>}
            </div>
          </section>
        </div>

        <section className="mt-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2"><div><h2 className="text-lg font-extrabold">Sıcaklık – ısı grafiği</h2><p className="mt-1 text-xs text-slate-500">İşaretçi, seçtiğin ısı miktarını gösterir.</p></div><span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-200">{state.temp.toFixed(1)} °C</span></div>
          <div className="mt-4 overflow-hidden rounded-2xl bg-slate-50 p-2 dark:bg-slate-950 sm:p-4"><svg viewBox="0 0 600 245" role="img" aria-label="Isı miktarına göre sıcaklık grafiği" className="h-auto w-full"><line x1="45" y1="15" x2="45" y2="205" stroke="currentColor" strokeOpacity=".6"/><line x1="45" y1="205" x2="570" y2="205" stroke="currentColor" strokeOpacity=".6"/>{[-40,0,20,100,120].map((v,i)=><g key={v}><line x1="45" y1={195-i*43} x2="570" y2={195-i*43} stroke="#94a3b8" strokeOpacity=".22" strokeDasharray="4 5"/><text x="35" y={199-i*43} textAnchor="end" fontSize="11" fill="currentColor">{v}°</text></g>)}<polyline points="45,178 123,178 201,178 253,92 383,92 461,27 570,27" fill="none" stroke="#0891b2" strokeWidth="4" strokeLinejoin="round"/><line x1={45+(q+100)*2.625} y1="15" x2={45+(q+100)*2.625} y2="205" stroke="#f97316" strokeWidth="2.5" strokeDasharray="5 4"/><circle cx={45+(q+100)*2.625} cy={q<=-70?178:q<-20?178:q<0?178+(q*4.3):q<20?178-q*4.3:q<70?92:92-(q-70)*2.16} r="7" fill="#f97316" stroke="white" strokeWidth="2"/><text x="300" y="235" textAnchor="middle" fontSize="12" fill="currentColor">Isı alma yönü →</text><text x="13" y="110" transform="rotate(-90 13 110)" textAnchor="middle" fontSize="12" fill="currentColor">Sıcaklık</text><text x="90" y="168" fontSize="10" fill="#0284c7">Katı</text><text x="270" y="82" fontSize="10" fill="#0284c7">Sıvı</text><text x="415" y="18" fontSize="10" fill="#ea580c">Gaz</text></svg></div>
        </section>

        <section className="mt-5 grid gap-3 sm:grid-cols-3">
          {[{title:"Erime – Donma",body:"Erime ısı alarak, donma ısı vererek gerçekleşir. Saf su için 1 atm basınçta erime ve donma sıcaklığı 0 °C'dir.",icon:"🧊"},{title:"Buharlaşma – Yoğuşma",body:"Buharlaşma ısı alır; yoğuşma ısı verir. Kaynama, sıvının belirli bir sıcaklıkta her yerinde gerçekleşen hızlı buharlaşmadır.",icon:"💨"},{title:"Hâl değişiminde sıcaklık",body:"Saf maddelerde hâl değişimi boyunca sıcaklık sabit kalır. Alınan veya verilen enerji hâl değişiminde kullanılır.",icon:"🌡️"}].map(x=><article key={x.title} className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900"><div className="text-2xl">{x.icon}</div><h3 className="mt-2 font-extrabold">{x.title}</h3><p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">{x.body}</p></article>)}
        </section>
        <div className="mt-6 flex flex-wrap justify-between gap-3 text-sm font-bold"><Link href="/animasyonlar/9" className="text-blue-700 dark:text-blue-300">← 9. sınıf animasyonlarına dön</Link><Link href="/sinif/9" className="text-blue-700 dark:text-blue-300">9. sınıf konularına git →</Link></div>
        <p className="mt-5 text-center text-xs leading-5 text-slate-500">Eğitsel modeldir. Isı miktarı göreli bir simülasyon ölçeğidir; sıcaklık ve hâl değişimi örnekleri su için 1 atm basınç varsayımıyla gösterilir.</p>
      </div>
      <style jsx>{`
        .phase-particle { animation: drift 2.2s ease-in-out infinite alternate; }
        .phase-bubble { animation: rise 2.8s ease-in infinite; }
        @keyframes drift { from { transform: translate(0,0); } to { transform: translate(5px,-4px); } }
        @keyframes rise { from { transform: translateY(12px); opacity: .35; } to { transform: translateY(-18px); opacity: .9; } }
      `}</style>
    </main>
  );
}
