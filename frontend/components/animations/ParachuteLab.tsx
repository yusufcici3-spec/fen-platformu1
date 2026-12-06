"use client";

import Link from "next/link";
import { useState } from "react";

export default function ParachuteLab() {
  const [open, setOpen] = useState(false);
  const [running, setRunning] = useState(false);
  const [size, setSize] = useState(70);
  const [compare, setCompare] = useState(false);

  const start = () => { setRunning(false); requestAnimationFrame(() => setRunning(true)); };
  const reset = () => { setRunning(false); setOpen(false); setSize(70); setCompare(false); };

  return (
    <main className="min-h-screen bg-[radial-gradient(ellipse_at_top,#dbeafe,transparent_55%),linear-gradient(180deg,#f8fafc,#eef2ff)] px-3 py-6 text-slate-800 dark:bg-[radial-gradient(ellipse_at_top,#12314b,transparent_55%),linear-gradient(180deg,#0f172a,#111827)] dark:text-slate-100 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-6xl">
        <nav className="mb-5 flex flex-wrap items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <Link href="/" className="hover:text-blue-600">Ana sayfa</Link><span>›</span>
          <Link href="/animasyonlar/5" className="hover:text-blue-600">5. sınıf animasyonları</Link><span>›</span><span>Hava direnci</span>
        </nav>
        <header className="rounded-[2rem] bg-gradient-to-br from-sky-700 via-blue-700 to-indigo-700 p-6 text-white shadow-xl sm:p-9">
          <span className="inline-flex rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-bold tracking-wider">5. SINIF FEN BİLİMLERİ · SÜRTÜNME KUVVETİ</span>
          <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">Hava Direnci ve Paraşüt 🪂</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-50 sm:text-base">Paraşüt açıldığında havayla temas eden yüzey büyür. Hava direnci artar ve paraşütçünün yere inişi yavaşlar. Kontrolleri kullanarak bunu gözlemle!</p>
          <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold"><span className="rounded-full bg-white/15 px-3 py-2">🪂 Paraşütü aç / kapat</span><span className="rounded-full bg-white/15 px-3 py-2">🎚️ Paraşüt boyutunu değiştir</span><span className="rounded-full bg-white/15 px-3 py-2">⚖️ Hızları karşılaştır</span></div>
        </header>

        <div className="mt-6 grid gap-6 lg:grid-cols-[.78fr_1.22fr]">
          <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-lg dark:border-slate-700 dark:bg-slate-900 sm:p-6">
            <p className="text-xs font-black tracking-widest text-blue-600 dark:text-cyan-300">DENEY KONTROL PANELİ</p>
            <h2 className="mt-1 text-xl font-black">Paraşütü ayarla</h2>
            <div className="mt-6">
              <div className="mb-2 flex justify-between gap-3"><label htmlFor="canopy" className="font-bold">Paraşüt yüzey alanı</label><strong className="text-blue-600 dark:text-cyan-300">%{size}</strong></div>
              <input id="canopy" type="range" min="35" max="100" step="5" value={size} onChange={e=>setSize(Number(e.target.value))} className="w-full accent-blue-600"/>
              <div className="mt-1 flex justify-between text-xs text-slate-500"><span>Küçük</span><span>Büyük</span></div>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-2">
              <button onClick={()=>{setOpen(true);start();}} className="rounded-xl bg-emerald-600 px-3 py-3 text-sm font-extrabold text-white hover:bg-emerald-700">🪂 Paraşütü aç</button>
              <button onClick={()=>{setOpen(false);start();}} className="rounded-xl bg-orange-500 px-3 py-3 text-sm font-extrabold text-white hover:bg-orange-600">Paraşütü kapat</button>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button onClick={start} className="rounded-xl bg-blue-700 px-3 py-3 text-sm font-extrabold text-white hover:bg-blue-800">▶ İnişi başlat</button>
              <button onClick={reset} className="rounded-xl border border-slate-300 px-3 py-3 text-sm font-bold hover:bg-slate-50 dark:border-slate-600 dark:hover:bg-slate-800">↻ Sıfırla</button>
            </div>
            <label className="mt-5 flex cursor-pointer items-center gap-3 rounded-2xl bg-violet-50 p-4 text-sm font-bold text-violet-900 dark:bg-violet-950/40 dark:text-violet-100">
              <input type="checkbox" checked={compare} onChange={e=>setCompare(e.target.checked)} className="h-4 w-4 accent-violet-600"/> Açık ve kapalı paraşütü karşılaştır
            </label>
            <div className="mt-5 rounded-2xl bg-sky-50 p-4 text-sm leading-6 text-sky-950 dark:bg-sky-950/40 dark:text-sky-100">
              <b>Deney sorusu:</b> Paraşütün yüzey alanını büyüttüğümüzde hava direnci nasıl değişir? İniş süresini gözlemle.
            </div>
          </section>

          <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg dark:border-slate-700 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-5 py-4 dark:border-slate-800">
              <div><p className="text-xs font-black tracking-widest text-blue-600 dark:text-cyan-300">CANLI ANİMASYON</p><h2 className="text-xl font-black">Paraşütçünün inişi</h2></div>
              <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-800 dark:bg-sky-950 dark:text-sky-200">{open ? "Paraşüt açık" : "Paraşüt kapalı"}</span>
            </div>
            <div className="relative overflow-hidden bg-gradient-to-b from-sky-200 via-sky-100 to-emerald-100 p-3 dark:from-sky-950 dark:via-slate-800 dark:to-emerald-950 sm:p-5">
              <div className="pointer-events-none absolute left-8 top-8 h-12 w-24 rounded-full bg-white/50 blur-xl"/>
              <div className="pointer-events-none absolute right-10 top-24 h-10 w-20 rounded-full bg-white/60 blur-lg"/>
              <div className="relative h-[390px] overflow-hidden rounded-2xl border border-white/50 bg-white/10">
                <div className="absolute left-4 top-4 rounded-xl bg-white/75 px-3 py-2 text-xs font-bold text-sky-900">☁️ Hava</div>
                <div className="absolute bottom-0 h-10 w-full border-t-4 border-emerald-700/30 bg-gradient-to-b from-green-300 to-green-500 dark:from-green-800 dark:to-green-950"/>
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-xs font-black text-green-950 dark:text-green-100">YER</div>
                <div key={String(running)+String(open)} className={`absolute left-1/2 top-5 z-10 -translate-x-1/2 ${running ? (open ? "parachute-fall-slow" : "parachute-fall-fast") : ""}`}>
                  <svg width="220" height="220" viewBox="0 0 220 220" role="img" aria-label={open ? "Açık paraşütle yavaş inen paraşütçü" : "Kapalı paraşütle hızlı inen paraşütçü"}>
                    {open ? <g>
                      <path d={`M ${110-size*.85} 75 Q 110 ${-12+size*.2} ${110+size*.85} 75 Q 110 100 ${110-size*.85} 75Z`} fill="#ef4444" stroke="#991b1b" strokeWidth="2"/>
                      <path d={`M ${110-size*.85} 75 L102 128 M110 75 L110 128 M${110+size*.85} 75 L118 128`} stroke="#475569" strokeWidth="2" fill="none"/>
                      <path d="M102 128 Q110 138 118 128" stroke="#475569" strokeWidth="2" fill="none"/>
                    </g> : <g>
                      <path d="M110 36 Q130 44 119 62 L110 70 L101 62 Q90 44 110 36Z" fill="#ef4444" stroke="#991b1b" strokeWidth="2"/>
                      <path d="M110 68 L110 126" stroke="#475569" strokeWidth="2" strokeDasharray="4 4"/>
                    </g>}
                    <circle cx="110" cy="139" r="12" fill="#f4c7a1" stroke="#92400e" strokeWidth="1.5"/>
                    <path d="M98 155 Q110 147 122 155 L126 184 L94 184Z" fill="#2563eb" stroke="#1e40af" strokeWidth="2"/>
                    <path d="M99 160 L82 176 M121 160 L138 176 M101 183 L94 205 M119 183 L126 205" stroke="#334155" strokeWidth="6" strokeLinecap="round"/>
                    <path d="M103 205h-12 M127 205h12" stroke="#0f172a" strokeWidth="5" strokeLinecap="round"/>
                  </svg>
                </div>
                {open && <div className="absolute right-4 top-1/3 rounded-xl bg-blue-700/90 px-3 py-2 text-xs font-bold text-white shadow">↑ Hava direnci artar</div>}
                {!open && <div className="absolute right-4 top-1/3 rounded-xl bg-orange-600/90 px-3 py-2 text-xs font-bold text-white shadow">↓ Daha hızlı iniş</div>}
              </div>
              <p className="mt-3 text-center text-xs font-semibold text-slate-600 dark:text-slate-300">{running ? "Paraşütçü aşağı doğru ilerliyor…" : "İnişi başlat veya paraşütü açıp kapat."}</p>
            </div>
            <div className="grid grid-cols-2 gap-3 p-4 sm:p-5">
              <div className="rounded-2xl border border-orange-200 bg-orange-50 p-4 dark:border-orange-900 dark:bg-orange-950/40"><p className="text-xs font-bold text-orange-700 dark:text-orange-300">HAVA DİRENCİ</p><p className="mt-1 text-2xl font-black text-orange-700 dark:text-orange-300">{open ? "BÜYÜK" : "KÜÇÜK"}</p><p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{open ? "Geniş yüzey havayı daha çok iter." : "Küçük yüzey nedeniyle daha az direnç."}</p></div>
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-900 dark:bg-emerald-950/40"><p className="text-xs font-bold text-emerald-700 dark:text-emerald-300">İ N İ Ş H I Z I</p><p className="mt-1 text-2xl font-black text-emerald-700 dark:text-emerald-300">{open ? "YAVAŞ" : "HIZLI"}</p><p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{open ? "Hava direnci artınca iniş yavaşlar." : "Hava direnci az olduğunda iniş hızlanır."}</p></div>
            </div>
            {compare && <div className="mx-4 mb-5 grid grid-cols-2 gap-3 sm:mx-5"><div className="rounded-2xl bg-orange-50 p-3 text-center dark:bg-orange-950/40"><span className="text-2xl">🧍</span><p className="mt-1 text-sm font-black">Kapalı</p><p className="text-xs text-slate-600 dark:text-slate-300">Az hava direnci · hızlı iniş</p></div><div className="rounded-2xl bg-emerald-50 p-3 text-center dark:bg-emerald-950/40"><span className="text-2xl">🪂</span><p className="mt-1 text-sm font-black">Açık</p><p className="text-xs text-slate-600 dark:text-slate-300">Çok hava direnci · yavaş iniş</p></div></div>}
          </section>
        </div>

        <section className="mt-7 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:p-7">
          <p className="text-xs font-black tracking-widest text-violet-600 dark:text-violet-300">KEŞFET · KARŞILAŞTIR · YORUMLA</p><h2 className="mt-1 text-2xl font-black">Ne öğrendik?</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <article className="rounded-2xl bg-sky-50 p-4 dark:bg-sky-950/40"><span className="text-2xl">🪂</span><h3 className="mt-2 font-extrabold">Geniş yüzey</h3><p className="mt-1 text-sm leading-5 text-slate-600 dark:text-slate-300">Paraşüt açılınca havayla temas eden yüzey büyür.</p></article>
            <article className="rounded-2xl bg-amber-50 p-4 dark:bg-amber-950/40"><span className="text-2xl">💨</span><h3 className="mt-2 font-extrabold">Hava direnci</h3><p className="mt-1 text-sm leading-5 text-slate-600 dark:text-slate-300">Paraşüt havanın uyguladığı direnci artırır.</p></article>
            <article className="rounded-2xl bg-emerald-50 p-4 dark:bg-emerald-950/40"><span className="text-2xl">🐢</span><h3 className="mt-2 font-extrabold">Yavaş iniş</h3><p className="mt-1 text-sm leading-5 text-slate-600 dark:text-slate-300">Hava direnci arttığı için paraşütçü daha yavaş iner.</p></article>
          </div>
          <div className="mt-5 rounded-2xl bg-violet-50 p-4 text-sm leading-6 text-violet-950 dark:bg-violet-950/40 dark:text-violet-100"><b>Unutma:</b> Paraşüt yer çekimini ortadan kaldırmaz. Paraşütün geniş yüzeyi hava direncini artırarak düşüş hızını azaltır. Bu animasyon, konuyu anlamak için hazırlanmış basitleştirilmiş bir modeldir.</div>
        </section>
        <footer className="mt-7 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white/80 p-4 text-sm dark:border-slate-700 dark:bg-slate-900/80"><Link href="/animasyonlar/5" className="font-bold text-blue-700 hover:underline dark:text-cyan-300">← 5. sınıf animasyonlarına dön</Link><span className="text-slate-500">Fen ve Bilim Kulübü · Etkileşimli öğrenme</span></footer>
      </div>
      <style jsx global>{`
        @keyframes parachuteFallSlow { 0% { transform: translate(-50%,0); } 100% { transform: translate(-50%,125px); } }
        @keyframes parachuteFallFast { 0% { transform: translate(-50%,0); } 100% { transform: translate(-50%,290px); } }
        .parachute-fall-slow { animation: parachuteFallSlow 5s ease-in-out 1 forwards; }
        .parachute-fall-fast { animation: parachuteFallFast 2.2s cubic-bezier(.45,0,.9,.6) 1 forwards; }
        @media (prefers-reduced-motion: reduce) { .parachute-fall-slow,.parachute-fall-fast { animation-duration: .01ms; } }
      `}</style>
    </main>
  );
}
