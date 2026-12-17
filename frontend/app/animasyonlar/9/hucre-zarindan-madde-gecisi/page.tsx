"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type Transport = "diffusion" | "facilitated" | "osmosis" | "active";

const lessons: Record<Transport, { title: string; subtitle: string; direction: string; energy: string; detail: string; color: string }> = {
  diffusion: {
    title: "Basit difüzyon",
    subtitle: "Küçük moleküller doğrudan fosfolipit tabakadan geçer.",
    direction: "Çok yoğun ortamdan az yoğun ortama",
    energy: "ATP harcanmaz",
    detail: "Oksijen ve karbondioksit gibi küçük, yağda çözünebilen moleküller hücre zarının lipit tabakasından geçebilir.",
    color: "sky",
  },
  facilitated: {
    title: "Kolaylaştırılmış difüzyon",
    subtitle: "Maddeler kanal veya taşıyıcı protein yardımıyla geçer.",
    direction: "Çok yoğun ortamdan az yoğun ortama",
    energy: "ATP harcanmaz",
    detail: "İyonlar ve glikoz gibi bazı maddeler, zar proteinlerini kullanarak yoğunluk farkı yönünde taşınır.",
    color: "violet",
  },
  osmosis: {
    title: "Osmoz",
    subtitle: "Suyun yarı geçirgen zardan net geçişidir.",
    direction: "Çözünen madde derişimi az olan ortamdan çok olana",
    energy: "ATP harcanmaz",
    detail: "Su, su miktarının fazla olduğu ortamdan az olduğu ortama doğru net geçiş yapar. Geçişi su kanalları kolaylaştırabilir.",
    color: "cyan",
  },
  active: {
    title: "Aktif taşıma",
    subtitle: "Maddeler taşıyıcı proteinlerle yoğunluk farkına karşı taşınır.",
    direction: "Az yoğun ortamdan çok yoğun ortama",
    energy: "ATP harcanır",
    detail: "Hücre, bazı maddeleri derişim farkına rağmen taşımak için enerji kullanır. Taşıyıcı proteinler görev alır.",
    color: "amber",
  },
};

const modes: { id: Transport; label: string; icon: string }[] = [
  { id: "diffusion", label: "Basit difüzyon", icon: "•" },
  { id: "facilitated", label: "Kolaylaştırılmış", icon: "⇩" },
  { id: "osmosis", label: "Osmoz", icon: "💧" },
  { id: "active", label: "Aktif taşıma", icon: "⚡" },
];

export default function CellMembraneTransportPage() {
  const [mode, setMode] = useState<Transport>("diffusion");
  const [concentration, setConcentration] = useState(75);
  const [running, setRunning] = useState(true);
  const lesson = lessons[mode];
  const upperParticles = useMemo(() => Array.from({ length: Math.round(concentration / 7) }, (_, i) => i), [concentration]);
  const lowerParticles = useMemo(() => Array.from({ length: Math.max(2, Math.round((100 - concentration) / 12)) }, (_, i) => i), [concentration]);

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-blue-50 px-3 py-6 text-slate-900 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 dark:text-white sm:px-6 sm:py-10">
      <div className="mx-auto max-w-5xl">
        <nav className="mb-5 text-sm text-slate-500 dark:text-slate-400">
          <Link href="/animasyonlar" className="hover:text-blue-600">Animasyonlar</Link><span className="mx-2">/</span>
          <Link href="/animasyonlar/9" className="hover:text-blue-600">9. Sınıf</Link><span className="mx-2">/</span><span>Hücre zarı</span>
        </nav>

        <header className="mb-6 rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-cyan-50 p-5 dark:border-slate-700 dark:from-slate-800 dark:via-slate-900 dark:to-blue-950 sm:p-8">
          <span className="text-xs font-black tracking-[.18em] text-blue-700 dark:text-blue-300">9. SINIF BİYOLOJİ · ETKİLEŞİMLİ ANİMASYON</span>
          <h1 className="mt-2 text-2xl font-black tracking-tight sm:text-4xl">Hücre Zarından Madde Geçişi</h1>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600 dark:text-slate-300">Zar modelini incele, taşıma türünü seç ve maddelerin hücre zarından nasıl geçtiğini gözlemle.</p>
        </header>

        <section className="mb-5 grid grid-cols-2 gap-2 sm:grid-cols-4" aria-label="Madde taşıma türleri">
          {modes.map((item) => (
            <button key={item.id} type="button" onClick={() => setMode(item.id)} aria-pressed={mode === item.id}
              className={`rounded-2xl border px-3 py-3 text-left text-sm font-bold transition ${mode === item.id ? "border-blue-500 bg-blue-600 text-white shadow-lg shadow-blue-600/20" : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"}`}>
              <span className="mr-2 text-lg">{item.icon}</span>{item.label}
            </button>
          ))}
        </section>

        <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-4 py-4 dark:border-slate-800 sm:px-6">
            <div><h2 className="text-lg font-black">{lesson.title}</h2><p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{lesson.subtitle}</p></div>
            <button type="button" onClick={() => setRunning(!running)} className="rounded-xl bg-slate-100 px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700">
              {running ? "Ⅱ Animasyonu durdur" : "▶ Animasyonu başlat"}
            </button>
          </div>

          <div className="relative overflow-hidden bg-gradient-to-b from-sky-50 to-blue-100 px-3 py-5 dark:from-slate-950 dark:to-slate-800 sm:px-8">
            <div className="mx-auto flex max-w-3xl items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-300">
              <span>HÜCRE DIŞI</span><span>Hücre dışı sıvı</span>
            </div>
            <div className="relative mx-auto mt-2 h-40 max-w-3xl overflow-hidden rounded-2xl border border-sky-200/70 bg-white/45 dark:border-slate-600 dark:bg-slate-950/30">
              {upperParticles.map((p) => <span key={p} className={`particle particle-top ${running ? "particle-moving" : ""} ${mode === "osmosis" ? "water-particle" : ""}`} style={{ left: `${5 + ((p * 37) % 90)}%`, top: `${8 + ((p * 19) % 55)}%`, animationDelay: `${(p % 8) * -0.42}s` }}>{mode === "osmosis" ? "●" : "●"}</span>)}
              <div className="absolute inset-x-0 top-1/2 z-10 -translate-y-1/2">
                <div className="relative h-[34px] border-y-[5px] border-rose-300/90 bg-gradient-to-b from-rose-200/90 via-pink-100 to-rose-200/90 dark:border-rose-400/70 dark:from-rose-900/90 dark:via-pink-950 dark:to-rose-900">
                  <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 border-t border-dashed border-rose-500/50" />
                  {mode === "facilitated" || mode === "active" || mode === "osmosis" ? <div className={`transport-protein ${mode === "active" ? "protein-active" : ""}`}><span>{mode === "active" ? "ATP" : mode === "osmosis" ? "H₂O" : "Kanal"}</span></div> : null}
                  {mode === "diffusion" ? <div className="absolute left-[48%] top-[-4px] h-8 w-1 rounded-full bg-sky-500/80" /> : null}
                </div>
              </div>
              {Array.from({ length: mode === "osmosis" ? 5 : 3 }, (_, i) => <span key={i} className={`crossing-dot ${running ? "crossing-moving" : ""} ${mode === "active" ? "crossing-up" : ""}`} style={{ left: `${42 + i * 5}%`, animationDelay: `${i * -0.8}s` }}>{mode === "osmosis" ? "💧" : "●"}</span>)}
              {lowerParticles.map((p) => <span key={p} className="particle particle-bottom" style={{ left: `${7 + ((p * 29) % 86)}%`, top: `${72 + ((p * 13) % 18)}%` }}>●</span>)}
            </div>
            <div className="mx-auto mt-2 flex max-w-3xl items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-300"><span>HÜCRE İÇİ</span><span>Sitoplazma</span></div>
            <div className="mx-auto mt-4 flex max-w-3xl flex-wrap items-center justify-center gap-4 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
              <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-sky-500" /> Taşınan madde</span>
              <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-rose-300" /> Fosfolipit tabaka</span>
              {(mode === "facilitated" || mode === "active" || mode === "osmosis") && <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-violet-500" /> Zar proteini</span>}
            </div>
          </div>

          <div className="grid gap-4 p-4 sm:grid-cols-3 sm:p-6">
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/70"><p className="text-[10px] font-black tracking-wider text-slate-500">TAŞINMA YÖNÜ</p><p className="mt-2 text-sm font-bold">{lesson.direction}</p></div>
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/70"><p className="text-[10px] font-black tracking-wider text-slate-500">ENERJİ</p><p className="mt-2 text-sm font-bold">{lesson.energy}</p></div>
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/70"><p className="text-[10px] font-black tracking-wider text-slate-500">ZARIN ROLÜ</p><p className="mt-2 text-sm font-bold">{mode === "diffusion" ? "Fosfolipit tabaka" : "Zar proteini / seçici geçirgenlik"}</p></div>
          </div>
        </section>

        <section className="mt-5 grid gap-4 md:grid-cols-[1.2fr_.8fr]">
          <article className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
            <h2 className="font-black">Nasıl gerçekleşir?</h2><p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{lesson.detail}</p>
            <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50 p-3 text-xs leading-5 text-blue-900 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-100"><strong>Unutma:</strong> Pasif taşımada ATP kullanılmaz. Aktif taşımada hücre enerji harcar.</div>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
            <h2 className="font-black">Yoğunluk farkını değiştir</h2>
            <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">Üst ortamın tanecik yoğunluğunu ayarla ve modeldeki tanecik sayısının değişimini izle.</p>
            <label htmlFor="concentration" className="mt-5 block text-sm font-bold">Hücre dışı yoğunluk: %{concentration}</label>
            <input id="concentration" type="range" min="10" max="95" value={concentration} onChange={(e) => setConcentration(Number(e.target.value))} className="mt-3 w-full accent-blue-600" />
            <div className="mt-1 flex justify-between text-[10px] text-slate-400"><span>Düşük</span><span>Yüksek</span></div>
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">Model gösterimidir; tanecik sayıları kavramsal olarak düzenlenmiştir.</p>
          </article>
        </section>

        <section className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-5 dark:border-amber-900 dark:bg-amber-950/30">
          <h2 className="font-black text-amber-950 dark:text-amber-100">Kendini dene</h2>
          <p className="mt-2 text-sm text-amber-900 dark:text-amber-200">Hücre, bir maddeyi yoğunluğunun az olduğu ortamdan çok olduğu ortama taşıyorsa hangi taşıma çeşidini gerçekleştirir?</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={() => setMode("diffusion")} className="rounded-lg border border-amber-300 bg-white px-3 py-2 text-xs font-bold text-slate-700">Basit difüzyon</button>
            <button type="button" onClick={() => setMode("active")} className="rounded-lg border border-amber-300 bg-white px-3 py-2 text-xs font-bold text-slate-700">Aktif taşıma</button>
            <button type="button" onClick={() => setMode("osmosis")} className="rounded-lg border border-amber-300 bg-white px-3 py-2 text-xs font-bold text-slate-700">Osmoz</button>
          </div>
          {mode === "active" && <p className="mt-3 text-sm font-bold text-emerald-700 dark:text-emerald-300">Doğru! Aktif taşımada madde yoğunluk farkına karşı taşınır ve ATP harcanır.</p>}
        </section>

        <Link href="/animasyonlar/9" className="mt-6 inline-flex rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">← 9. sınıf animasyonlarına dön</Link>
      </div>

      <style jsx global>{`
        .particle { position:absolute; z-index:2; color:#0284c7; font-size:13px; text-shadow:0 1px 2px #fff; }
        .particle-top { transform:translate(-50%,-50%); }
        .particle-bottom { transform:translate(-50%,-50%); color:#0ea5e9; opacity:.7; }
        .particle-moving { animation: drift 4s ease-in-out infinite alternate; }
        .water-particle { color:#0891b2; font-size:17px; }
        .transport-protein { position:absolute; left:50%; top:-10px; z-index:4; display:grid; width:42px; height:48px; transform:translateX(-50%); place-items:center; border:3px solid #8b5cf6; border-radius:14px; background:#ddd6fe; color:#4c1d95; font-size:9px; font-weight:900; box-shadow:0 2px 7px #64748b55; }
        .protein-active { border-color:#d97706; background:#fde68a; color:#78350f; }
        .crossing-dot { position:absolute; top:35%; z-index:5; color:#0284c7; font-size:13px; opacity:0; }
        .crossing-moving { animation: cross-down 3.4s ease-in-out infinite; }
        .crossing-up { animation-name: cross-up; }
        @keyframes cross-down { 0% { top:28%; opacity:0; transform:translateY(-5px); } 20% { opacity:1; } 75% { opacity:1; } 100% { top:78%; opacity:0; transform:translateY(5px); } }
        @keyframes cross-up { 0% { top:78%; opacity:0; } 20% { opacity:1; } 75% { opacity:1; } 100% { top:28%; opacity:0; } }
        @keyframes drift { from { transform:translate(-50%,-50%) scale(.9); } to { transform:translate(-50%,-50%) scale(1.12); } }
        @media (prefers-reduced-motion: reduce) { .particle-moving,.crossing-moving { animation:none; opacity:1; } }
      `}</style>
    </main>
  );
}
