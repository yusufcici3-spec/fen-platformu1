"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

type Particle = { id: number; y: number; impact: "straight" | "deflect" | "back"; endY: number; speed: number };
const makeParticles = (): Particle[] => Array.from({ length: 18 }, (_, id) => {
  const n = id % 6;
  return { id, y: 54 + n * 23, impact: id % 9 === 0 ? "back" : id % 3 === 0 ? "deflect" : "straight", endY: 54 + n * 23 + (id % 3 === 0 ? (id % 2 ? 55 : -55) : 0), speed: 0.75 + (id % 4) * 0.12 };
});

export default function GoldFoilExperimentPage() {
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showNucleus, setShowNucleus] = useState(true);
  const [showPaths, setShowPaths] = useState(true);
  const [selected, setSelected] = useState<"all" | "straight" | "deflect" | "back">("all");
  const particles = useMemo(makeParticles, []);
  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setProgress(v => v >= 100 ? 0 : v + 1.1), 35);
    return () => window.clearInterval(timer);
  }, [running]);
  const visible = particles.filter(p => selected === "all" || p.impact === selected);
  const count = { straight: particles.filter(p => p.impact === "straight").length, deflect: particles.filter(p => p.impact === "deflect").length, back: particles.filter(p => p.impact === "back").length };
  const particlePosition = (p: Particle) => {
    const t = Math.min(1, Math.max(0, (progress - p.id * 2.7) / 65));
    const x = 22 + t * 570 * p.speed;
    let y = p.y;
    if (p.impact === "deflect") y = p.y + (p.endY - p.y) * Math.max(0, Math.min(1, (t - .43) * 2.2));
    if (p.impact === "back") return { x: 292 - Math.max(0, t - .43) * 470, y: p.y + Math.sin(t * 8) * 2 };
    return { x, y };
  };
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-amber-50 px-3 py-6 text-slate-900 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-6xl">
        <nav className="mb-5 text-sm text-slate-500"><Link href="/animasyonlar" className="hover:text-blue-600">Animasyonlar</Link><span className="mx-2">/</span><Link href="/animasyonlar/9" className="hover:text-blue-600">9. Sınıf</Link><span className="mx-2">/</span>Altın Levha Deneyi</nav>
        <header className="mb-6 rounded-3xl bg-gradient-to-r from-amber-950 via-yellow-900 to-orange-800 p-6 text-white shadow-lg sm:p-8">
          <div className="text-xs font-black tracking-[.2em] text-amber-200">9. SINIF KİMYA · ATOMUN YAPISI</div>
          <h1 className="mt-2 text-3xl font-black sm:text-4xl">Rutherford’un Altın Levha Deneyi</h1>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-amber-100 sm:text-base">Alfa taneciklerinin ince altın levhaya gönderilmesini gözlemle. Taneciklerin büyük bölümünün neden yollarına devam ettiğini, az bir kısmının neden saptığını keşfet.</p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold"><span className="rounded-full bg-white/15 px-3 py-1.5">α tanecikleri</span><span className="rounded-full bg-white/15 px-3 py-1.5">Altın levha</span><span className="rounded-full bg-white/15 px-3 py-1.5">Atomun çekirdeği</span></div>
        </header>

        <div className="grid gap-5 lg:grid-cols-[1.35fr_.65fr]">
          <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-4 dark:border-slate-800 sm:p-5"><div><h2 className="font-extrabold">Deney düzeneği</h2><p className="mt-1 text-xs text-slate-500">Animasyonu başlat ve taneciklerin izlediği yolları incele</p></div><span className="rounded-full bg-amber-100 px-3 py-1.5 text-xs font-black text-amber-900 dark:bg-amber-950 dark:text-amber-200">Şematik gösterim</span></div>
            <div className="bg-slate-950 p-2 sm:p-4">
              <svg viewBox="0 0 640 330" role="img" aria-label="Alfa taneciklerinin altın levhaya çarpıp saçılmasını gösteren Rutherford deneyi şeması" className="h-auto w-full rounded-2xl bg-[#071426]">
                <defs>
                  <radialGradient id="goldNucleus"><stop offset="0%" stopColor="#fff4b0"/><stop offset="65%" stopColor="#facc15"/><stop offset="100%" stopColor="#a16207"/></radialGradient>
                  <marker id="alphaArrow" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="#fb7185"/></marker>
                </defs>
                <rect x="18" y="25" width="90" height="278" rx="12" fill="#1e293b" stroke="#64748b"/>
                <text x="63" y="48" fill="#cbd5e1" textAnchor="middle" fontSize="11" fontWeight="700">α KAYNAĞI</text>
                <circle cx="63" cy="165" r="23" fill="#fb7185" opacity=".18"/><circle cx="63" cy="165" r="12" fill="#fb7185"/>
                <text x="63" y="208" fill="#fecdd3" textAnchor="middle" fontSize="11">Pozitif</text><text x="63" y="222" fill="#fecdd3" textAnchor="middle" fontSize="11">tanecikler</text>
                <path d="M108 165 H268" stroke="#fb7185" strokeWidth="2" strokeDasharray="5 5" opacity=".7"/>
                <rect x="285" y="30" width="8" height="270" rx="4" fill="#facc15" opacity=".85"/>
                <text x="289" y="18" fill="#fde68a" textAnchor="middle" fontSize="11" fontWeight="700">ALTIN LEVHA</text>
                {showNucleus && <g><circle cx="289" cy="165" r="17" fill="url(#goldNucleus)" stroke="#fef08a" strokeWidth="1.5"/><circle cx="289" cy="165" r="6" fill="#92400e"/><text x="313" y="190" fill="#fde68a" fontSize="10">Atom çekirdeği</text></g>}
                <rect x="555" y="25" width="66" height="278" rx="12" fill="#0f172a" stroke="#64748b" strokeDasharray="4 4"/>
                <text x="588" y="47" fill="#cbd5e1" textAnchor="middle" fontSize="10">EKRAN</text>
                {visible.map(p => {
                  const pos = particlePosition(p);
                  const startX = 22, startY = p.y;
                  return <g key={p.id}>
                    {showPaths && <path d={p.impact === "straight" ? `M${startX} ${startY} H610` : p.impact === "back" ? `M${startX} ${startY} L289 ${startY} L22 ${startY}` : `M${startX} ${startY} L289 ${startY} L610 ${p.endY}`} fill="none" stroke={p.impact === "straight" ? "#38bdf8" : p.impact === "deflect" ? "#4ade80" : "#fb923c"} strokeWidth="1.4" strokeDasharray="4 5" opacity=".3"/>}
                    <circle cx={pos.x} cy={pos.y} r="4.5" fill="#fb7185" stroke="#ffe4e6" strokeWidth="1"/>
                    <circle cx={pos.x} cy={pos.y} r="9" fill="#fb7185" opacity=".12"/>
                  </g>;
                })}
                <text x="410" y="316" fill="#94a3b8" textAnchor="middle" fontSize="10">Tanecik yolları ve sapma açıları temsili olarak gösterilmiştir.</text>
              </svg>
              <p className="mt-3 text-center text-xs text-slate-300">Model ölçekli değildir; atom ve çekirdek boyutları gerçeğe göre büyütülmüştür.</p>
            </div>
            <div className="grid grid-cols-3 gap-2 p-4 sm:p-5">
              <div className="rounded-2xl bg-sky-50 p-3 dark:bg-sky-950/40"><div className="text-xs font-bold text-sky-700 dark:text-sky-300">Sapmadan geçer</div><div className="mt-1 text-2xl font-black text-sky-900 dark:text-sky-100">{count.straight}</div></div>
              <div className="rounded-2xl bg-emerald-50 p-3 dark:bg-emerald-950/40"><div className="text-xs font-bold text-emerald-700 dark:text-emerald-300">Yön değiştirir</div><div className="mt-1 text-2xl font-black text-emerald-900 dark:text-emerald-100">{count.deflect}</div></div>
              <div className="rounded-2xl bg-orange-50 p-3 dark:bg-orange-950/40"><div className="text-xs font-bold text-orange-700 dark:text-orange-300">Geri saçılır</div><div className="mt-1 text-2xl font-black text-orange-900 dark:text-orange-100">{count.back}</div></div>
            </div>
          </section>

          <section className="space-y-5">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
              <h2 className="text-lg font-extrabold">Deney kontrol paneli</h2>
              <p className="mt-1 text-xs leading-5 text-slate-500">Taneciklerin levhaya ulaşmasını ve saçılmasını izle.</p>
              <div className="mt-5 grid grid-cols-2 gap-2"><button onClick={() => setRunning(v => !v)} className="rounded-xl bg-amber-500 px-3 py-3 text-sm font-extrabold text-white hover:bg-amber-600">{running ? "Ⅱ Duraklat" : "▶ Deneyi başlat"}</button><button onClick={() => {setRunning(false);setProgress(0);}} className="rounded-xl border border-slate-200 px-3 py-3 text-sm font-bold dark:border-slate-700">↺ Baştan başlat</button></div>
              <div className="mt-4"><div className="flex justify-between text-xs font-bold"><span>Deney ilerlemesi</span><span>{Math.round(progress)}%</span></div><div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-full rounded-full bg-amber-500 transition-[width]" style={{width: progress + "%"}}/></div></div>
              <div className="mt-5 space-y-3 border-t pt-4 dark:border-slate-800">
                <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={showNucleus} onChange={e=>setShowNucleus(e.target.checked)} className="h-4 w-4 accent-amber-600"/> Çekirdeği göster</label>
                <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={showPaths} onChange={e=>setShowPaths(e.target.checked)} className="h-4 w-4 accent-amber-600"/> Tanecik yollarını göster</label>
              </div>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
              <h2 className="font-extrabold">Gözlem filtresi</h2><p className="mt-1 text-xs text-slate-500">Yalnızca seçtiğin tanecik türünü görüntüle.</p>
              <div className="mt-3 grid grid-cols-2 gap-2">{[{id:"all",label:"Tümü"},{id:"straight",label:"Düz geçen"},{id:"deflect",label:"Sapan"},{id:"back",label:"Geri saçılan"}].map(o=><button key={o.id} onClick={()=>{setSelected(o.id as typeof selected);setProgress(0);}} className={`rounded-xl px-3 py-2.5 text-xs font-bold ${selected===o.id?"bg-amber-500 text-white":"bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200"}`}>{o.label}</button>)}</div>
            </div>
          </section>
        </div>

        <section className="mt-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:p-6">
          <h2 className="text-lg font-extrabold">Rutherford’un gözlemleri ve sonuçları</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {[{icon:"➡️",title:"Taneciklerin çoğu geçer",body:"Atomun büyük bir kısmının boşluklu yapıdan oluştuğu sonucuna ulaşıldı."},{icon:"↗️",title:"Az sayıda tanecik sapar",body:"Pozitif yükün ve kütlenin atomun çok küçük bir bölgesinde yoğunlaştığı anlaşıldı."},{icon:"↩️",title:"Çok azı geri döner",body:"Atomun merkezinde küçük, yoğun ve pozitif yüklü bir çekirdek bulunduğu sonucuna varıldı."}].map(x=><article key={x.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800"><div className="text-2xl">{x.icon}</div><h3 className="mt-2 font-extrabold">{x.title}</h3><p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">{x.body}</p></article>)}
          </div>
          <div className="mt-4 rounded-2xl bg-amber-50 p-4 text-sm leading-6 text-amber-950 dark:bg-amber-950/40 dark:text-amber-100"><strong>Önemli sonuç:</strong> Rutherford atom modeline göre pozitif yük ve atom kütlesinin büyük bölümü çekirdekte toplanmıştır. Elektronlar çekirdeğin çevresinde bulunur. Atomun hacminin büyük kısmı boşluktur.</div>
        </section>
        <section className="mt-5 rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-white p-5 dark:border-indigo-900 dark:from-indigo-950/40 dark:to-slate-900">
          <h2 className="font-extrabold">Kendini dene</h2>
          <p className="mt-2 text-sm leading-6">Altın levha deneyinde alfa taneciklerinin çok büyük bir bölümünün yollarına sapmadan devam etmesi Rutherford’a atomun yapısı hakkında hangi sonucu düşündürmüştür?</p>
          <p className="mt-2 text-sm font-bold text-indigo-800 dark:text-indigo-200">Cevap: Atomun büyük kısmının boşluklu yapıda olduğunu.</p>
        </section>
        <div className="mt-6 flex flex-wrap justify-between gap-3 text-sm font-bold"><Link href="/animasyonlar/9" className="text-blue-700 dark:text-blue-300">← 9. sınıf animasyonlarına dön</Link><Link href="/sinif/9" className="text-blue-700 dark:text-blue-300">9. sınıf konularına git →</Link></div>
      </div>
    </main>
  );
}
