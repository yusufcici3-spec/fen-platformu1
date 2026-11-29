"use client";

import { useState } from "react";

type Mode = "body" | "heart" | "large" | "small";
type Detail = { title: string; text: string; color: string };

const DETAILS: Record<string, Detail> = {
  heart: { title: "Kalp", text: "Kalp, kaslı yapısıyla kanı damarların içine pompalar. Dört odacığı vardır: sağ kulakçık, sağ karıncık, sol kulakçık ve sol karıncık.", color: "rose" },
  artery: { title: "Atardamar", text: "Kanı kalpten uzaklaştıran damarlardır. Akciğer atardamarı dışında genellikle oksijence zengin kan taşırlar.", color: "rose" },
  vein: { title: "Toplardamar", text: "Kanı kalbe getiren damarlardır. Akciğer toplardamarı dışında genellikle oksijence az kan taşırlar.", color: "sky" },
  capillary: { title: "Kılcal damar", text: "Atardamarlarla toplardamarları birleştirir. Hücrelerle kan arasında oksijen, besin ve atık madde alışverişi burada gerçekleşir.", color: "violet" },
  lung: { title: "Akciğerler", text: "Küçük kan dolaşımında kan, akciğerlerde karbondioksiti bırakır ve oksijen alır.", color: "sky" },
  right: { title: "Kalbin sağ tarafı", text: "Vücuttan gelen oksijence fakir kan sağ kulakçığa, ardından sağ karıncığa geçer. Sağ karıncık kanı akciğerlere pompalar.", color: "sky" },
  left: { title: "Kalbin sol tarafı", text: "Akciğerlerden gelen oksijence zengin kan sol kulakçığa, ardından sol karıncığa geçer. Sol karıncık kanı vücuda pompalar.", color: "rose" },
};

const MODES: { id: Mode; label: string }[] = [
  { id: "body", label: "Vücut" },
  { id: "heart", label: "Kalbin içi" },
  { id: "large", label: "Büyük dolaşım" },
  { id: "small", label: "Küçük dolaşım" },
];

export default function CirculatoryLab() {
  const [mode, setMode] = useState<Mode>("body");
  const [selected, setSelected] = useState<Detail>(DETAILS.heart);
  const [playing, setPlaying] = useState(true);
  const [showLabels, setShowLabels] = useState(true);

  const select = (key: string) => setSelected(DETAILS[key] || DETAILS.heart);
  const isLarge = mode === "large";
  const isSmall = mode === "small";

  return (
    <section className="overflow-hidden rounded-[28px] border border-sky-300/20 bg-[#071b35] text-white shadow-2xl">
      <style>{`
        @keyframes blood-flow { to { stroke-dashoffset: -42; } }
        @keyframes pulse-heart { 0%,100% { transform: scale(1); } 50% { transform: scale(1.035); } }
        @keyframes blood-dot { 0% { opacity: .25; transform: translateY(0); } 50% { opacity: 1; } 100% { opacity: .25; transform: translateY(-7px); } }
        .blood-flow { stroke-dasharray: 9 8; animation: blood-flow 1.2s linear infinite; }
        .heart-pulse { transform-origin: center; animation: pulse-heart 1.1s ease-in-out infinite; }
        .blood-dot { animation: blood-dot 1.3s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .blood-flow,.heart-pulse,.blood-dot { animation: none !important; } }
      `}</style>
      <div className="border-b border-white/10 bg-gradient-to-r from-[#0c3157] via-[#10436b] to-[#102d54] p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[10px] font-black tracking-[.24em] text-cyan-200">FEN VE BİLİM KULÜBÜ · SANAL LABORATUVAR</p>
            <h2 className="mt-2 text-2xl font-black sm:text-3xl">Dolaşım Sistemi Laboratuvarı</h2>
            <p className="mt-2 max-w-2xl text-sm text-sky-100/75">İnsan vücudunda kanın izlediği yolu keşfet. Yapıları seç, kan akışını izle ve kalbin bölümlerini incele.</p>
          </div>
          <div className="rounded-2xl border border-cyan-200/20 bg-cyan-200/10 px-4 py-3 text-center">
            <div className="text-2xl">♡</div><div className="text-[10px] font-bold tracking-wider text-cyan-100">CANLI MODEL</div>
          </div>
        </div>
        <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="Dolaşım sistemi görünümleri">
          {MODES.map((item) => <button key={item.id} role="tab" aria-selected={mode === item.id} onClick={() => setMode(item.id)} className={`rounded-full px-4 py-2 text-xs font-extrabold transition ${mode === item.id ? "bg-cyan-300 text-slate-950 shadow-lg shadow-cyan-900/40" : "border border-white/15 bg-white/5 text-sky-100 hover:bg-white/10"}`}>{item.label}</button>)}
        </div>
      </div>

      <div className="grid gap-0 lg:grid-cols-[1.15fr_.85fr]">
        <div className="relative min-h-[440px] overflow-hidden bg-[radial-gradient(ellipse_at_center,_#155080_0%,_#0b2c4d_52%,_#071b35_100%)] p-4 sm:p-6">
          <div className="absolute left-4 top-4 rounded-full border border-white/10 bg-slate-950/30 px-3 py-1.5 text-[10px] font-bold tracking-wider text-cyan-100">{mode === "body" ? "İNSAN VÜCUDU" : mode === "heart" ? "KALBİN YAPISI" : isLarge ? "BÜYÜK KAN DOLAŞIMI" : "KÜÇÜK KAN DOLAŞIMI"}</div>
          {mode === "heart" ? <HeartDiagram onSelect={select} playing={playing} showLabels={showLabels} /> : <BodyDiagram mode={mode} onSelect={select} playing={playing} showLabels={showLabels} />}
          <div className="absolute bottom-4 left-4 flex flex-wrap gap-3 rounded-xl border border-white/10 bg-slate-950/45 px-3 py-2 text-[10px] font-bold">
            <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-rose-400" /> Oksijence zengin kan</span>
            <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-sky-400" /> Oksijence fakir kan</span>
          </div>
        </div>

        <aside className="flex flex-col border-t border-white/10 bg-[#0a2340] p-5 sm:p-6 lg:border-l lg:border-t-0">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-black tracking-wide text-cyan-100">KEŞİF PANELİ</h3>
            <span className="rounded-full bg-emerald-400/10 px-2.5 py-1 text-[10px] font-bold text-emerald-200">ETKİLEŞİMLİ</span>
          </div>
          <div className="mt-4 rounded-2xl border border-white/10 bg-white/[.06] p-4">
            <div className="text-3xl">{selected.color === "rose" ? "🔴" : selected.color === "sky" ? "🔵" : "🟣"}</div>
            <h4 className="mt-2 text-lg font-black">{selected.title}</h4>
            <p className="mt-2 text-sm leading-6 text-sky-100/75">{selected.text}</p>
          </div>

          <div className="mt-5">
            <p className="mb-2 text-[10px] font-black tracking-[.18em] text-sky-200/70">İNCELEMEK İÇİN SEÇ</p>
            <div className="grid grid-cols-2 gap-2">
              {[
                ["heart","❤️ Kalp"],["artery","🟥 Atardamar"],["vein","🟦 Toplardamar"],["capillary","🟣 Kılcal damar"],["lung","🫁 Akciğerler"],["right","🔵 Sağ taraf"],["left","🔴 Sol taraf"]
              ].map(([key,label]) => <button key={key} onClick={() => { select(key); if (key === "right" || key === "left") setMode("heart"); }} className="rounded-xl border border-white/10 bg-white/[.04] px-3 py-2.5 text-left text-xs font-bold text-sky-100 transition hover:border-cyan-300/50 hover:bg-cyan-300/10">{label}</button>)}
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-cyan-200/15 bg-cyan-300/[.07] p-4">
            <h4 className="text-xs font-black text-cyan-100">{isLarge ? "BÜYÜK KAN DOLAŞIMININ YOLU" : isSmall ? "KÜÇÜK KAN DOLAŞIMININ YOLU" : mode === "heart" ? "KANIN KALPTEKİ YOLU" : "DOLAŞIMIN GÖREVİ"}</h4>
            <p className="mt-2 text-xs leading-5 text-sky-100/80">
              {isLarge ? "Sol karıncık → Aort → Vücut atardamarları → Kılcal damarlar → Toplardamarlar → Ana toplardamar → Sağ kulakçık" :
               isSmall ? "Sağ karıncık → Akciğer atardamarı → Akciğer kılcalları → Akciğer toplardamarı → Sol kulakçık" :
               mode === "heart" ? "Sağ kulakçık → Sağ karıncık → Akciğerler → Sol kulakçık → Sol karıncık" :
               "Dolaşım sistemi; hücrelere oksijen ve besin taşınmasına, atık maddelerin uzaklaştırılmasına yardımcı olur."}
            </p>
          </div>

          <div className="mt-auto flex flex-wrap gap-2 pt-5">
            <button onClick={() => setPlaying(v => !v)} className="flex-1 rounded-xl bg-cyan-300 px-4 py-3 text-xs font-black text-slate-950 transition hover:bg-cyan-200">{playing ? "Ⅱ Akışı durdur" : "▶ Akışı başlat"}</button>
            <button onClick={() => setShowLabels(v => !v)} className="rounded-xl border border-white/15 px-4 py-3 text-xs font-bold text-sky-100 hover:bg-white/10">{showLabels ? "Etiketleri gizle" : "Etiketleri göster"}</button>
          </div>
          <p className="mt-3 text-[10px] leading-4 text-sky-100/45">Not: Şematik modeldir; damarların ve organların boyutları gerçek anatomik ölçekte değildir.</p>
        </aside>
      </div>
    </section>
  );
}

function BodyDiagram({ mode, onSelect, playing, showLabels }: { mode: Mode; onSelect: (key: string) => void; playing: boolean; showLabels: boolean }) {
  const large = mode === "large";
  const small = mode === "small";
  const artery = large ? "#fb7185" : small ? "#fb7185" : "#f87171";
  const vein = large ? "#38bdf8" : small ? "#38bdf8" : "#60a5fa";
  return <svg viewBox="0 0 520 590" className="mx-auto h-[410px] w-full max-w-[490px] sm:h-[500px]" role="img" aria-label="Damarları gösterilen insan vücudu şeması">
    <defs><linearGradient id="skin" x1="0" x2="1"><stop stopColor="#f6c9bd"/><stop offset="1" stopColor="#d99d9d"/></linearGradient></defs>
    <g opacity=".18" fill="none" stroke="#9bdcfb"><path d="M30 120H490M30 290H490M30 460H490" strokeDasharray="3 9"/></g>
    <g fill="url(#skin)" stroke="#f9d9d2" strokeWidth="2">
      <circle cx="260" cy="76" r="43"/><rect x="243" y="115" width="34" height="34" rx="12"/>
      <path d="M211 145 Q178 148 168 183 L145 282 Q140 303 157 309 Q172 314 180 292 L207 220 L205 334 L190 480 Q186 510 207 513 Q228 516 232 489 L260 365 L288 489 Q292 516 313 513 Q334 510 330 480 L315 334 L313 220 L340 292 Q348 314 363 309 Q380 303 375 282 L352 183 Q342 148 309 145 Z"/>
    </g>
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="7" opacity=".95">
      <path d="M260 139 L260 192 M260 192 L260 295 M260 195 L220 220 L210 290 L215 345 L202 420 L205 480 M260 195 L300 220 L310 290 L305 345 L318 420 L315 480" stroke={vein}/>
      <path d="M260 190 L260 295 M260 215 L225 238 L185 270 L165 290 M260 215 L295 238 L335 270 L355 290 M260 295 L235 350 L225 405 L232 470 M260 295 L285 350 L295 405 L288 470" stroke={artery}/>
      <path d="M260 160 L260 210 L235 230 M260 210 L285 230" stroke={vein}/>
      <path d="M260 195 L260 270" stroke={artery}/>
    </g>
    <g fill="none" stroke="#c084fc" strokeWidth="3" strokeDasharray="3 5"><path d="M260 205 L225 238 L185 270 M260 205 L295 238 L335 270"/></g>
    <g className={playing ? "blood-flow" : ""} fill="none" strokeWidth="3" strokeLinecap="round">
      <path d={large ? "M260 295 L235 350 L225 405 L232 470" : small ? "M260 195 L260 139" : "M260 195 L260 295"} stroke="#fb7185"/>
      <path d={large ? "M260 139 L260 195" : small ? "M260 295 L260 195" : "M260 295 L260 195"} stroke="#38bdf8"/>
    </g>
    <g className="heart-pulse" onClick={() => onSelect("heart")} role="button" tabIndex={0} aria-label="Kalbi incele" style={{cursor:"pointer"}}>
      <path d="M260 208 C237 184 208 203 218 229 C226 250 260 270 260 270 C260 270 294 250 302 229 C312 203 283 184 260 208Z" fill="#e94d72" stroke="#ffc1ce" strokeWidth="3"/>
      <path d="M260 211 L260 261" stroke="#7f1d3c" strokeWidth="5"/>
    </g>
    {showLabels && <g fontSize="13" fontWeight="800" fill="#fff"><text x="278" y="215">Kalp</text><text x="30" y="285">Kılcal damar</text><text x="370" y="300">Damarlar</text><text x="282" y="470">Bacak damarları</text></g>}
    <g fill="none" stroke="#a5e8ff" strokeWidth="1.5"><path d="M300 220 L355 210 L400 210"/><path d="M182 272 L120 272 L70 272"/><path d="M315 345 L380 345 L430 345"/></g>
    <g fill="#d7f5ff"><circle cx="300" cy="220" r="4"/><circle cx="182" cy="272" r="4"/><circle cx="315" cy="345" r="4"/></g>
    <g className="cursor-pointer" onClick={() => onSelect("artery")}><rect x="365" y="190" width="135" height="32" rx="10" fill="#be536e" opacity=".9"/><text x="432" y="211" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">Atardamar</text></g>
    <g className="cursor-pointer" onClick={() => onSelect("vein")}><rect x="15" y="250" width="145" height="32" rx="10" fill="#256b9a" opacity=".95"/><text x="87" y="271" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">Toplardamar</text></g>
    <g className="cursor-pointer" onClick={() => onSelect("capillary")}><rect x="365" y="330" width="140" height="32" rx="10" fill="#704b9b" opacity=".95"/><text x="435" y="351" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">Kılcal damar</text></g>
    <g onClick={() => onSelect("lung")} className="cursor-pointer"><rect x="180" y="150" width="160" height="32" rx="10" fill="#0e7490" opacity=".95"/><text x="260" y="171" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">Akciğer bölgesi</text></g>
  </svg>;
}

function HeartDiagram({ onSelect, playing, showLabels }: { onSelect: (key: string) => void; playing: boolean; showLabels: boolean }) {
  return <svg viewBox="0 0 520 500" className="mx-auto h-[410px] w-full max-w-[490px] sm:h-[500px]" role="img" aria-label="Kalbin dört odacığını gösteren şema">
    <defs><linearGradient id="rightHeart" x1="0" x2="1"><stop stopColor="#38bdf8"/><stop offset="1" stopColor="#075985"/></linearGradient><linearGradient id="leftHeart" x1="0" x2="1"><stop stopColor="#fb7185"/><stop offset="1" stopColor="#be123c"/></linearGradient></defs>
    <path d="M220 95 C190 45 140 58 145 115 L155 170" fill="none" stroke="#38bdf8" strokeWidth="24" strokeLinecap="round"/>
    <path d="M300 95 C330 45 380 58 375 115 L365 170" fill="none" stroke="#fb7185" strokeWidth="24" strokeLinecap="round"/>
    <path d="M215 115 C150 110 110 170 135 260 C155 345 210 420 260 445 C310 420 365 345 385 260 C410 170 370 110 305 115Z" fill="#132f50" stroke="#fda4af" strokeWidth="5"/>
    <g className="heart-pulse">
      <path d="M250 140 C210 105 165 135 170 205 L190 310 Q205 365 250 385Z" fill="url(#rightHeart)" stroke="#bae6fd" strokeWidth="3"/>
      <path d="M270 140 C310 105 355 135 350 205 L330 310 Q315 365 270 385Z" fill="url(#leftHeart)" stroke="#fecdd3" strokeWidth="3"/>
      <path d="M250 140 L260 385 L270 140" stroke="#f8fafc" strokeWidth="7" fill="none" opacity=".8"/>
      <path d="M185 245 Q210 220 250 250 L250 385 Q205 370 190 310Z" fill="#0c4a6e" opacity=".75"/>
      <path d="M270 250 Q310 220 335 245 L330 310 Q315 370 270 385Z" fill="#9f1239" opacity=".7"/>
      <path d="M210 220 Q225 195 250 215 M270 215 Q295 195 310 220" stroke="#e2e8f0" strokeWidth="8" fill="none" strokeLinecap="round"/>
    </g>
    <path d="M205 245 L205 120 M315 245 L315 120" stroke="#e2e8f0" strokeWidth="5" strokeDasharray="6 6"/>
    <g className={playing ? "blood-flow" : ""} fill="none" strokeWidth="5" strokeLinecap="round"><path d="M205 290 L205 120" stroke="#7dd3fc"/><path d="M315 290 L315 120" stroke="#fda4af"/></g>
    {showLabels && <g fill="white" fontSize="14" fontWeight="900"><text x="205" y="185" textAnchor="middle">Sağ</text><text x="205" y="204" textAnchor="middle">kulakçık</text><text x="205" y="300" textAnchor="middle">Sağ</text><text x="205" y="319" textAnchor="middle">karıncık</text><text x="315" y="185" textAnchor="middle">Sol</text><text x="315" y="204" textAnchor="middle">kulakçık</text><text x="315" y="300" textAnchor="middle">Sol</text><text x="315" y="319" textAnchor="middle">karıncık</text></g>}
    <g onClick={() => onSelect("right")} className="cursor-pointer"><rect x="8" y="205" width="130" height="36" rx="10" fill="#0369a1"/><text x="73" y="228" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">Sağ taraf</text><path d="M138 223 L175 245" stroke="#7dd3fc" strokeWidth="2"/></g>
    <g onClick={() => onSelect("left")} className="cursor-pointer"><rect x="382" y="205" width="130" height="36" rx="10" fill="#be123c"/><text x="447" y="228" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">Sol taraf</text><path d="M382 223 L345 245" stroke="#fda4af" strokeWidth="2"/></g>
    <g onClick={() => onSelect("lung")} className="cursor-pointer"><rect x="170" y="20" width="180" height="34" rx="10" fill="#0e7490"/><text x="260" y="42" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">Akciğerlere giden / gelen kan</text></g>
    <g fill="#e0f2fe" fontSize="12" fontWeight="bold"><text x="260" y="480" textAnchor="middle">Kalp kapakçıkları kanın tek yönde ilerlemesini sağlar.</text></g>
  </svg>;
}
