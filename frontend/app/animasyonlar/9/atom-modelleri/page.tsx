"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Model = {
  name: string;
  year: string;
  scientist: string;
  summary: string;
  details: string[];
  limitation: string;
};

const models: Model[] = [
  {
    name: "Dalton Atom Modeli",
    year: "1803",
    scientist: "John Dalton",
    summary: "Atom, maddenin kimyasal özelliklerini taşıyan, içi dolu ve bölünemez bir küre olarak kabul edildi.",
    details: ["Maddeler atomlardan oluşur.", "Aynı elementin atomları aynı özelliklere sahiptir.", "Farklı elementlerin atomları farklıdır.", "Bileşikler, atomların belirli oranlarda birleşmesiyle oluşur."],
    limitation: "Atomun daha küçük parçacıklardan oluştuğu ve elektriksel yapısı açıklanamamıştır."
  },
  {
    name: "Thomson Atom Modeli",
    year: "1904",
    scientist: "J. J. Thomson",
    summary: "Pozitif yüklü bir kürenin içine negatif yüklü elektronların gömülü olduğu düşünüldü.",
    details: ["Elektronun keşfinden sonra geliştirildi.", "Atomun pozitif yükü tüm hacme yayılmış kabul edildi.", "Elektronlar pozitif küre içine dağılmıştır.", "Atom toplamda nötrdür."],
    limitation: "Pozitif yükün ve kütlenin çekirdekte toplandığını açıklayamamıştır."
  },
  {
    name: "Rutherford Atom Modeli",
    year: "1911",
    scientist: "Ernest Rutherford",
    summary: "Atomun merkezinde küçük, yoğun ve pozitif yüklü bir çekirdek bulunduğu öne sürüldü.",
    details: ["Atomun büyük bölümü boşluktur.", "Pozitif yük ve kütlenin büyük kısmı çekirdekte toplanır.", "Elektronlar çekirdeğin çevresinde bulunur.", "Altın levha deneyi modelin geliştirilmesinde etkili olmuştur."],
    limitation: "Elektronların neden çekirdeğe düşmediğini ve çizgi spektrumlarını açıklayamamıştır."
  },
  {
    name: "Bohr Atom Modeli",
    year: "1913",
    scientist: "Niels Bohr",
    summary: "Elektronların çekirdek çevresinde belirli enerji düzeylerinde bulunabileceği açıklandı.",
    details: ["Elektronlar belirli enerji düzeylerinde bulunur.", "Elektron enerji alırsa üst enerji düzeyine geçebilir.", "Enerji verirse daha düşük enerji düzeyine iner.", "Enerji alışverişi belirli miktarlardadır."],
    limitation: "Çok elektronlu atomların davranışlarını yeterince açıklayamamıştır."
  },
  {
    name: "Modern Atom Teorisi",
    year: "1926 ve sonrası",
    scientist: "Erwin Schrödinger ve diğer bilim insanları",
    summary: "Elektronların kesin yörüngeleri yerine bulunma olasılıklarının yüksek olduğu orbitaller tanımlanır.",
    details: ["Elektronların yeri ve hareketi kesin bir yörüngeyle verilmez.", "Elektronların bulunma olasılığının yüksek olduğu bölgeler orbital olarak adlandırılır.", "Atomda enerji düzeyleri ve alt enerji düzeyleri bulunur.", "Günümüzde atomu açıklamak için kullanılan modeldir."],
    limitation: "Elektronun konumu kesin bir çizgi üzerinde gösterilemez; model olasılık temellidir."
  }
];

const cloudDots = [
  [155, 105, 5], [225, 90, 4], [270, 145, 6], [105, 180, 4], [205, 205, 5],
  [290, 215, 4], [130, 260, 6], [235, 280, 4], [180, 150, 3], [80, 125, 3],
  [255, 105, 3], [115, 220, 3], [305, 175, 3], [170, 295, 3], [220, 125, 3],
];

function AtomVisual({ index }: { index: number }) {
  const center = 190;
  return (
    <svg viewBox="0 0 380 380" role="img" aria-label={models[index].name + " şematik gösterimi"} className="h-full w-full">
      <defs>
        <radialGradient id="nucleus"><stop stopColor="#fb7185" /><stop offset="1" stopColor="#be123c" /></radialGradient>
        <radialGradient id="positive"><stop stopColor="#fda4af" /><stop offset="1" stopColor="#e11d48" /></radialGradient>
        <filter id="glow"><feGaussianBlur stdDeviation="7" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      </defs>
      <circle cx={center} cy={center} r="166" fill="#0f172a" opacity=".38" />
      {index === 0 && <g>
        <circle cx="190" cy="190" r="90" fill="#94a3b8" stroke="#e2e8f0" strokeWidth="4" />
        <text x="190" y="198" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="800">ATOM</text>
      </g>}
      {index === 1 && <g>
        <circle cx="190" cy="190" r="112" fill="url(#positive)" stroke="#fecdd3" strokeWidth="3" />
        {[[145,125],[215,120],[255,175],[150,210],[225,245],[185,285],[115,185],[205,185]].map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r="12" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="2"/><text x={x} y={y+5} textAnchor="middle" fill="#082f49" fontSize="14" fontWeight="900">−</text></g>)}
        <text x="190" y="48" textAnchor="middle" fill="#fecdd3" fontSize="13" fontWeight="700">Pozitif yük küresi</text>
      </g>}
      {index === 2 && <g>
        <circle cx="190" cy="190" r="126" fill="none" stroke="#64748b" strokeDasharray="5 8" strokeWidth="2" />
        <circle cx="190" cy="190" r="22" fill="url(#nucleus)" stroke="#fecdd3" strokeWidth="2" filter="url(#glow)" />
        <text x="190" y="194" textAnchor="middle" fill="white" fontSize="11" fontWeight="900">+</text>
        <ellipse cx="190" cy="190" rx="132" ry="50" transform="rotate(-35 190 190)" fill="none" stroke="#38bdf8" strokeWidth="2" opacity=".6" />
        <circle cx="290" cy="117" r="9" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="2" />
        <text x="190" y="340" textAnchor="middle" fill="#cbd5e1" fontSize="13">Çekirdek + elektronlar</text>
      </g>}
      {index === 3 && <g>
        {[48,88,128].map((r,i)=><circle key={r} cx="190" cy="190" r={r} fill="none" stroke={["#38bdf8","#a78bfa","#34d399"][i]} strokeWidth="2.5" opacity=".9" />)}
        <circle cx="190" cy="190" r="20" fill="url(#nucleus)" stroke="#fecdd3" strokeWidth="2" />
        <circle cx="238" cy="190" r="8" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="2" />
        <circle cx="102" cy="190" r="8" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="2" />
        <circle cx="190" cy="62" r="8" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="2" />
        <text x="190" y="345" textAnchor="middle" fill="#cbd5e1" fontSize="13">Belirli enerji düzeyleri</text>
      </g>}
      {index === 4 && <g>
        <ellipse cx="190" cy="190" rx="115" ry="72" transform="rotate(35 190 190)" fill="#38bdf8" opacity=".09" />
        <ellipse cx="190" cy="190" rx="115" ry="72" transform="rotate(-35 190 190)" fill="#a78bfa" opacity=".11" />
        <ellipse cx="190" cy="190" rx="72" ry="115" fill="#34d399" opacity=".08" />
        {cloudDots.map(([x,y,r],i)=><circle key={i} cx={x} cy={y} r={r*3.2} fill={i%3===0?"#38bdf8":i%3===1?"#a78bfa":"#34d399"} opacity=".16" />)}
        {cloudDots.map(([x,y,r],i)=><circle key={"d"+i} cx={x} cy={y} r={r} fill={i%3===0?"#7dd3fc":i%3===1?"#c4b5fd":"#6ee7b7"} opacity=".85" />)}
        <circle cx="190" cy="190" r="18" fill="url(#nucleus)" stroke="#fecdd3" strokeWidth="2" filter="url(#glow)" />
        <text x="190" y="345" textAnchor="middle" fill="#cbd5e1" fontSize="13">Elektron bulutu / orbital</text>
      </g>}
      <g fill="#e2e8f0" fontSize="12" fontWeight="700">
        {index>0 && index<4 && <text x="190" y="24" textAnchor="middle">Şematik gösterim</text>}
      </g>
    </svg>
  );
}

export default function AtomModelsAnimationPage() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [answer, setAnswer] = useState<number | null>(null);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % models.length), 4200);
    return () => window.clearInterval(timer);
  }, [playing]);

  const model = models[active];

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-6 text-slate-100 sm:py-9">
      <div className="mx-auto max-w-6xl">
        <nav className="mb-5 flex flex-wrap gap-2 text-sm text-slate-400">
          <Link href="/animasyonlar" className="hover:text-cyan-300">Animasyonlar</Link><span>/</span>
          <Link href="/animasyonlar/9" className="hover:text-cyan-300">9. Sınıf</Link><span>/</span>
          <span className="text-slate-200">Atom Modelleri</span>
        </nav>

        <header className="mb-6 overflow-hidden rounded-3xl border border-cyan-900/60 bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 p-6 sm:p-8">
          <span className="text-xs font-black tracking-[.2em] text-cyan-300">9. SINIF KİMYA · ETKİLEŞİMLİ ANİMASYON</span>
          <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Geçmişten Günümüze Atom Modelleri</h1>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300 sm:text-base">Bilim insanlarının atom hakkındaki düşüncelerinin zamanla nasıl değiştiğini keşfet. Modeller arasında geçiş yap, görselleri incele ve bilgini test et.</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {models.map((item,i)=><button key={item.name} onClick={()=>{setActive(i);setPlaying(false);}} className={"rounded-full border px-3 py-2 text-xs font-bold transition "+(active===i?"border-cyan-300 bg-cyan-400 text-slate-950":"border-slate-600 bg-slate-900/60 text-slate-200 hover:border-cyan-400")}>{i+1}. {item.name.replace(" Atom Modeli","").replace(" Atom Teorisi","")}</button>)}
          </div>
        </header>

        <section className="grid gap-5 lg:grid-cols-[1.05fr_.95fr]">
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-4 sm:p-6">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div><p className="text-xs font-bold uppercase tracking-widest text-cyan-300">Modelin görseli</p><h2 className="mt-1 text-xl font-black">{model.name}</h2></div>
              <span className="rounded-xl bg-slate-800 px-3 py-2 text-sm font-black text-cyan-200">{model.year}</span>
            </div>
            <div className="mx-auto aspect-square max-h-[430px] w-full max-w-[430px] overflow-hidden rounded-2xl border border-slate-800 bg-[#071326]">
              <AtomVisual index={active} />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <button onClick={()=>{setActive((active+models.length-1)%models.length);setPlaying(false);}} className="rounded-xl border border-slate-600 px-4 py-2.5 text-sm font-bold hover:bg-slate-800">← Önceki</button>
              <button onClick={()=>setPlaying(!playing)} className="rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-black text-slate-950 hover:bg-cyan-300">{playing?"Ⅱ Durdur":"▶ Otomatik oynat"}</button>
              <button onClick={()=>{setActive((active+1)%models.length);setPlaying(false);}} className="rounded-xl border border-slate-600 px-4 py-2.5 text-sm font-bold hover:bg-slate-800">Sonraki →</button>
            </div>
            <div className="mt-4 flex gap-1.5">{models.map((m,i)=><button key={m.name} aria-label={m.name} onClick={()=>{setActive(i);setPlaying(false);}} className={"h-2 flex-1 rounded-full "+(i===active?"bg-cyan-300":"bg-slate-700")} />)}</div>
            <p className="mt-2 text-center text-xs text-slate-500">Görseller modellerin temel fikrini gösteren şematik çizimlerdir.</p>
          </div>

          <div className="space-y-5">
            <article className="rounded-3xl border border-slate-800 bg-slate-900 p-5 sm:p-6">
              <p className="text-xs font-black uppercase tracking-widest text-cyan-300">Bilim insanı</p>
              <h2 className="mt-1 text-2xl font-black">{model.scientist}</h2>
              <p className="mt-4 text-sm leading-7 text-slate-300">{model.summary}</p>
              <h3 className="mb-3 mt-5 font-extrabold text-white">Modelin temel özellikleri</h3>
              <ul className="space-y-2">{model.details.map((detail,i)=><li key={i} className="flex gap-3 text-sm leading-6 text-slate-300"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-cyan-400/15 text-xs font-black text-cyan-300">{i+1}</span>{detail}</li>)}</ul>
              <div className="mt-5 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4">
                <p className="text-xs font-black uppercase tracking-wider text-amber-300">Modelin sınırlılığı</p>
                <p className="mt-1 text-sm leading-6 text-slate-300">{model.limitation}</p>
              </div>
            </article>
            <article className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
              <h3 className="font-extrabold">Zaman çizelgesi</h3>
              <div className="mt-4 space-y-3">{models.map((m,i)=><button key={m.name} onClick={()=>{setActive(i);setPlaying(false);}} className={"flex w-full items-center gap-3 rounded-xl p-2 text-left transition "+(active===i?"bg-cyan-400/10":"hover:bg-slate-800")}>
                <span className={"h-3 w-3 rounded-full "+(active===i?"bg-cyan-300 ring-4 ring-cyan-300/15":"bg-slate-600")} />
                <span className="min-w-0 flex-1"><span className={"block text-sm font-bold "+(active===i?"text-cyan-200":"text-slate-200")}>{m.name}</span><span className="text-xs text-slate-500">{m.scientist}</span></span>
                <span className="text-xs font-bold text-slate-400">{m.year}</span>
              </button>)}</div>
            </article>
          </div>
        </section>

        <section className="mt-6 rounded-3xl border border-violet-900/60 bg-gradient-to-br from-violet-950/70 to-slate-900 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div><p className="text-xs font-black uppercase tracking-widest text-violet-300">Kendini dene</p><h2 className="mt-1 text-xl font-black">Kısa değerlendirme</h2></div>
            <button onClick={()=>{setShowQuiz(!showQuiz);setAnswer(null);}} className="rounded-xl border border-violet-400/50 px-4 py-2 text-sm font-bold text-violet-200 hover:bg-violet-400/10">{showQuiz?"Soruyu kapat":"Soruyu göster"}</button>
          </div>
          {showQuiz && <div className="mt-5">
            <p className="font-bold">Elektronların belirli enerji düzeylerinde bulunduğunu öne süren atom modeli hangisidir?</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">{["Dalton Atom Modeli","Thomson Atom Modeli","Bohr Atom Modeli","Modern Atom Teorisi"].map((choice,i)=><button key={choice} onClick={()=>setAnswer(i)} className={"rounded-xl border p-3 text-left text-sm font-semibold "+(answer===i?(i===2?"border-emerald-400 bg-emerald-400/10 text-emerald-200":"border-rose-400 bg-rose-400/10 text-rose-200"):"border-slate-700 bg-slate-900/70 hover:border-violet-400")}>{String.fromCharCode(65+i)}) {choice}</button>)}</div>
            {answer!==null && <p className={"mt-3 text-sm font-bold "+(answer===2?"text-emerald-300":"text-rose-300")}>{answer===2?"Doğru! Bohr, elektronların belirli enerji düzeylerinde bulunduğunu açıklamıştır.":"Tekrar dene. İpucu: 1913 yılında geliştirilen modeli hatırla."}</p>}
          </div>}
        </section>

        <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
          <span>Fen ve Bilim Kulübü · 9. Sınıf Kimya</span>
          <Link href="/animasyonlar/9" className="font-bold text-cyan-300 hover:text-cyan-200">← 9. sınıf animasyonlarına dön</Link>
        </footer>
      </div>
    </main>
  );
}
