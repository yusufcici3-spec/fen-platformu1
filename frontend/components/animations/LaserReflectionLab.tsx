"use client";
import { useMemo, useRef, useState } from "react";
import Link from "next/link";

type P = { x: number; y: number };
const W = 400, H = 420, SY = 320, DEG = Math.PI / 180;
const SURFACES = [
  { id: "ayna", name: "🪞 Düz ayna", rough: 0, fill: "#bae6fd", line: "#e0f2fe" },
  { id: "metal", name: "🥄 Parlak metal", rough: 0, fill: "#94a3b8", line: "#f1f5f9" },
  { id: "su", name: "💧 Durgun su", rough: 0, fill: "#0369a1", line: "#7dd3fc" },
  { id: "kagit", name: "📄 Kâğıt", rough: 5, fill: "#e7e5e4", line: "#ffffff" },
  { id: "tahta", name: "🪵 Tahta", rough: 6, fill: "#92400e", line: "#fbbf24" },
  { id: "folyo", name: "✨ Buruşuk folyo", rough: 8, fill: "#64748b", line: "#e2e8f0" },
];

/* Yüzey profili: pürüzsüz yüzey tek doğru, pürüzlü yüzey kırıklı çizgi */
function profile(rough: number): P[] {
  if (!rough) return [{ x: -600, y: SY }, { x: 1000, y: SY }];
  const pts: P[] = [];
  for (let i = 0, x = -600; x <= 1000; i++, x += 17) {
    const n = Math.sin(i * 12.9898) * 43758.5453;
    pts.push({ x, y: SY + ((n - Math.floor(n)) * 2 - 1) * rough });
  }
  return pts;
}

/* Işının yüzeye ilk çarptığı nokta ve o noktadaki yüzey normali */
function hit(s: P, d: P, pts: P[]) {
  let best: { t: number; p: P; n: P } | null = null;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], ex = pts[i + 1].x - a.x, ey = pts[i + 1].y - a.y;
    const den = d.x * ey - d.y * ex;
    if (Math.abs(den) < 1e-9) continue;
    const t = ((a.x - s.x) * ey - (a.y - s.y) * ex) / den;
    const u = ((a.x - s.x) * d.y - (a.y - s.y) * d.x) / den;
    if (t > 0.05 && u >= 0 && u <= 1 && (!best || t < best.t)) {
      const len = Math.hypot(ex, ey);
      best = { t, p: { x: s.x + d.x * t, y: s.y + d.y * t }, n: { x: ey / len, y: -ex / len } };
    }
  }
  return best;
}
const reflect = (d: P, n: P): P => { const k = 2 * (d.x * n.x + d.y * n.y); return { x: d.x - k * n.x, y: d.y - k * n.y }; };
const along = (p: P, d: P, l: number): P => ({ x: p.x + d.x * l, y: p.y + d.y * l });

export default function LaserReflectionLab() {
  const [sid, setSid] = useState("ayna");
  const [angle, setAngle] = useState(40); // + : lazer solda
  const [hx, setHx] = useState(200);
  const [on, setOn] = useState(true);
  const [multi, setMulti] = useState(false);
  const [normal, setNormal] = useState(true);
  const [zoom, setZoom] = useState(false);
  const svg = useRef<SVGSVGElement>(null);
  const drag = useRef<"laser" | "point" | null>(null);

  const surface = SURFACES.find(s => s.id === sid)!;
  const rough = surface.rough > 0;
  const pts = useMemo(() => profile(surface.rough), [surface.rough]);
  const d: P = { x: Math.sin(angle * DEG), y: Math.cos(angle * DEG) };
  const sin = Math.sin(angle * DEG);
  const L = Math.min(215, sin > 0.01 ? (hx - 30) / sin : sin < -0.01 ? (W - 30 - hx) / -sin : 215);

  const rays = (multi ? [-64, -32, 0, 32, 64] : [0]).map(off => {
    const start = along({ x: hx + off, y: SY }, d, -L);
    const path: P[] = [start];
    let s = start, dir = d, first: { p: P; n: P } | null = null;
    for (let b = 0; b < 4; b++) {
      const h = hit(s, dir, pts);
      if (!h) break;
      if (!first) first = h;
      path.push(h.p);
      s = h.p; dir = reflect(dir, h.n);
    }
    path.push(along(s, dir, 420));
    return { start, path, first, off };
  });

  const main = rays[Math.floor(rays.length / 2)];
  const O = main.first!.p, N = main.first!.n;
  const nAng = Math.atan2(N.x, -N.y); // normalin dikeyle açısı
  const incidence = Math.round(Math.abs(angle * DEG + nAng) / DEG);
  const vec = (a: number): P => ({ x: Math.sin(a), y: -Math.cos(a) });
  const inA = -angle * DEG, outA = 2 * nAng - inA;
  const arc = (a: number, b: number, r: number) => {
    const p = along(O, vec(a), r), q = along(O, vec(b), r);
    return `M${p.x} ${p.y} A${r} ${r} 0 0 ${b > a ? 1 : 0} ${q.x} ${q.y}`;
  };

  const toSvg = (e: React.PointerEvent): P => {
    const r = svg.current!.getBoundingClientRect();
    return { x: ((e.clientX - r.left) * W) / r.width, y: ((e.clientY - r.top) * H) / r.height };
  };
  const move = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const p = toSvg(e);
    if (drag.current === "point") setHx(Math.max(100, Math.min(300, p.x)));
    else setAngle(Math.round(Math.max(-75, Math.min(75, Math.atan2(hx - p.x, Math.max(1, SY - p.y)) / DEG))));
  };
  const down = (e: React.PointerEvent) => {
    const p = toSvg(e);
    drag.current = p.y > SY - 30 ? "point" : "laser";
    svg.current!.setPointerCapture(e.pointerId);
    setOn(true);
    move(e);
  };

  const scene = (
    <g>
      <path d={"M" + pts.map(p => `${p.x} ${p.y}`).join(" L") + ` L1000 ${H + 20} L-600 ${H + 20}Z`} fill={surface.fill} />
      <path d={"M" + pts.map(p => `${p.x} ${p.y}`).join(" L")} fill="none" stroke={surface.line} strokeWidth="2" />
      {on && rays.map(r => {
        const [a, b] = r.path, c = r.path[2];
        const line = r.path.map(p => `${p.x},${p.y}`).join(" ");
        const arrow = (p: P, q: P, f: number, color: string) => (
          <path d="M-6 -5 L5 0 L-6 5Z" fill={color}
            transform={`translate(${p.x + (q.x - p.x) * f} ${p.y + (q.y - p.y) * f}) rotate(${Math.atan2(q.y - p.y, q.x - p.x) / DEG})`} />
        );
        const far = along(b, { x: (c.x - b.x) / Math.hypot(c.x - b.x, c.y - b.y), y: (c.y - b.y) / Math.hypot(c.x - b.x, c.y - b.y) }, Math.min(110, Math.hypot(c.x - b.x, c.y - b.y)));
        return (
          <g key={r.off}>
            <polyline points={line} fill="none" stroke="#ef4444" strokeWidth="7" opacity=".25" strokeLinejoin="round" />
            <polyline points={line} fill="none" stroke="#ff3b3b" strokeWidth="2.2" strokeLinejoin="round" />
            {arrow(a, b, 0.5, "#fecaca")}{arrow(b, far, 0.7, "#fde047")}
            <circle cx={b.x} cy={b.y} r="3.5" fill="#fff" />
          </g>
        );
      })}
      {normal && <g>
        <line {...{ x1: O.x, y1: O.y }} x2={along(O, N, 150).x} y2={along(O, N, 150).y} stroke="#4ade80" strokeWidth="2" strokeDasharray="6 5" />
        {on && incidence > 2 && <>
          <path d={arc(inA, nAng, 42)} fill="none" stroke="#f87171" strokeWidth="3" />
          <path d={arc(nAng, outA, 52)} fill="none" stroke="#fde047" strokeWidth="3" />
        </>}
      </g>}
    </g>
  );
  const nTip = along(O, N, 162);
  const Z = { x: 325, y: 65, r: 60, k: 3 };

  return <main className="laz-page"><style jsx global>{`
    .laz-page{min-height:100vh;background:#f1f5f9;color:#172033;padding:12px 10px 45px}.laz-wrap{max-width:620px;margin:auto}.laz-crumb{font-size:13px;color:#64748b;margin:4px 0 12px}.laz-crumb a{color:#2563eb;font-weight:800;text-decoration:none}.laz-card{background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:12px;margin-bottom:12px}.laz-card h1{font-size:23px;font-weight:900;margin:0 0 4px}.laz-card h2{font-size:17px;font-weight:900;margin:0 0 8px}.laz-muted{font-size:13px;color:#475569;line-height:1.55;margin:0 0 10px}.laz-svg{display:block;width:100%;height:auto;background:#0f172a;border-radius:13px;touch-action:none;cursor:grab;user-select:none}.laz-row{display:flex;flex-wrap:wrap;gap:7px;margin-top:10px}.laz-btn{border:1px solid #cbd5e1;background:#fff;color:#334155;border-radius:10px;padding:10px 11px;font-size:13px;font-weight:850;cursor:pointer}.laz-btn.on{background:#1d4ed8;border-color:#1d4ed8;color:#fff}.laz-metrics{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}.laz-metric{border-radius:11px;padding:10px;text-align:center;font-size:12px;font-weight:800}.laz-metric b{display:block;font-size:24px}.laz-range{width:100%;margin-top:10px;accent-color:#dc2626}
  `}</style>
    <div className="laz-wrap">
      <nav className="laz-crumb"><Link href="/animasyonlar">Animasyonlar</Link> / <Link href="/animasyonlar/6">6. Sınıf</Link> / Işığın Yansıması</nav>
      <section className="laz-card">
        <h1>🔦 Lazerle Yansıma Laboratuvarı</h1>
        <p className="laz-muted">Lazeri parmağınla (veya fareyle) tutup çevir. Işığın çarptığı yeri değiştirmek için yüzeyin üzerinde sürükle.</p>
        <svg ref={svg} className="laz-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Lazer ışınının yüzeyden yansıması"
          onPointerDown={down} onPointerMove={move} onPointerUp={() => (drag.current = null)} onPointerCancel={() => (drag.current = null)}>
          {scene}
          {normal && <text x={nTip.x} y={nTip.y} fill="#86efac" fontSize="12" fontWeight="bold" textAnchor="middle">Normal (N)</text>}
          {on && <>
            <text x="10" y="404" fill="#0f172a" stroke="#fff" strokeWidth="3" paintOrder="stroke" fontSize="12" fontWeight="bold">{surface.name}</text>
            {!multi && <text x={main.start.x} y={Math.max(14, main.start.y - 22)} fill="#fecaca" fontSize="11" fontWeight="bold" textAnchor="middle">Lazer (tut, çevir)</text>}
          </>}
          {rays.map(r => (
            <g key={r.off} transform={`translate(${r.start.x} ${r.start.y}) rotate(${90 - angle})`}>
              <rect x="-30" y="-9" width="32" height="18" rx="5" fill="#475569" stroke="#e2e8f0" strokeWidth="1.5" />
              <rect x="-1" y="-5" width="6" height="10" fill={on ? "#ef4444" : "#1e293b"} />
              <circle cx="-18" cy="0" r="3.5" fill={on ? "#22c55e" : "#94a3b8"} />
            </g>
          ))}
          <circle cx={hx} cy={SY + 30} r="13" fill="#1d4ed8" stroke="#fff" strokeWidth="2" />
          <text x={hx} y={SY + 35} fill="#fff" fontSize="15" textAnchor="middle" fontWeight="bold">↔</text>
          {zoom && <g>
            <clipPath id="laz-zoom"><circle cx={Z.x} cy={Z.y} r={Z.r} /></clipPath>
            <circle cx={Z.x} cy={Z.y} r={Z.r} fill="#0f172a" />
            <g clipPath="url(#laz-zoom)"><g transform={`translate(${Z.x} ${Z.y}) scale(${Z.k}) translate(${-O.x} ${-O.y})`}>{scene}</g></g>
            <circle cx={Z.x} cy={Z.y} r={Z.r} fill="none" stroke="#fde047" strokeWidth="3" />
          </g>}
        </svg>
        <input className="laz-range" type="range" min="-75" max="75" value={angle} onChange={e => setAngle(Number(e.target.value))} aria-label="Lazerin açısı" />
        <div className="laz-metrics">
          <div className="laz-metric" style={{ background: "#fee2e2", color: "#991b1b" }}>Gelme açısı<b>{incidence}°</b></div>
          <div className="laz-metric" style={{ background: "#fef9c3", color: "#854d0e" }}>Yansıma açısı<b>{incidence}°</b></div>
        </div>
        <div className="laz-row">
          <button className={"laz-btn " + (on ? "on" : "")} onClick={() => setOn(!on)}>{on ? "🔴 Lazer açık" : "⚫ Lazer kapalı"}</button>
          <button className={"laz-btn " + (multi ? "on" : "")} onClick={() => setMulti(!multi)}>≡ Paralel 5 ışın</button>
          <button className={"laz-btn " + (normal ? "on" : "")} onClick={() => setNormal(!normal)}>Normal ve açılar</button>
          <button className={"laz-btn " + (zoom ? "on" : "")} onClick={() => setZoom(!zoom)}>🔍 Büyüteç</button>
        </div>
      </section>
      <section className="laz-card">
        <h2>Yansıtıcı yüzeyi seç</h2>
        <div className="laz-row" style={{ marginTop: 0 }}>
          {SURFACES.map(s => <button key={s.id} className={"laz-btn " + (sid === s.id ? "on" : "")} onClick={() => setSid(s.id)}>{s.name}</button>)}
        </div>
        <p className="laz-muted" style={{ marginTop: 10, marginBottom: 0 }} aria-live="polite">
          {rough
            ? <><b>Dağınık yansıma:</b> Yüzey pürüzlü olduğu için her noktanın normali farklı yöne bakar. Paralel gelen ışınlar farklı yönlere yansır. Her ışın yine yansıma kanununa uyar.</>
            : <><b>Düzgün yansıma:</b> Yüzey pürüzsüz olduğu için normaller birbirine paraleldir. Paralel gelen ışınlar yansıdıktan sonra da paralel kalır.</>}
        </p>
      </section>
      <section className="laz-card">
        <h2>📘 Kavramlar</h2>
        <p className="laz-muted"><b>Yüzey normali (N):</b> Işığın çarptığı noktada yüzeye dik olduğu varsayılan çizgi.<br /><b>Gelme açısı:</b> Gelen ışın ile normal arasındaki açı.<br /><b>Yansıma açısı:</b> Yansıyan ışın ile normal arasındaki açı.<br /><b>Yansıma kanunu:</b> Gelme açısı yansıma açısına eşittir. Gelen ışın, normal ve yansıyan ışın aynı düzlemdedir.</p>
        <p className="laz-muted" style={{ marginBottom: 0 }}><b>Dene:</b> 1) Lazeri tam dik tut, ışık nereye yansıyor? 2) Ayna ile kâğıtta “Paralel 5 ışın”ı karşılaştır. 3) Büyüteci açıp pürüzlü yüzeyde noktayı kaydır, normal nasıl değişiyor?</p>
      </section>
      <Quiz />
      <Link href="/animasyonlar/6" style={{ color: "#2563eb", fontWeight: 800, fontSize: 13 }}>← 6. sınıf animasyonlarına dön</Link>
    </div>
  </main>;
}

const QUESTIONS = [
  { q: "Gelen ışın yüzeyle 30° açı yapıyor. Yansıma açısı kaç derecedir?", c: ["30°", "60°", "90°"], a: 1, why: "Açılar normale göre ölçülür: 90° − 30° = 60°." },
  { q: "Lazer yüzeye dik (normal üzerinden) gönderilirse ne olur?", c: ["Kendi üzerinden geri yansır", "Yüzey boyunca ilerler", "Yansımaz"], a: 0, why: "Gelme açısı 0°, yansıma açısı da 0° olur." },
  { q: "Buruşuk folyoda görüntümüzü net görememizin nedeni nedir?", c: ["Işık yansımaz", "Yansıma kanunu geçersizdir", "Dağınık yansıma olur"], a: 2, why: "Işınlar farklı yönlere dağılır; her biri yine yansıma kanununa uyar." },
];
function Quiz() {
  const [ans, setAns] = useState<Record<number, number>>({});
  return <section className="laz-card"><h2>🎯 Kendini dene</h2>
    {QUESTIONS.map((s, i) => <div key={i} style={{ marginBottom: 14 }}>
      <p className="laz-muted" style={{ fontWeight: 800 }}>{i + 1}. {s.q}</p>
      <div className="laz-row">{s.c.map((c, j) => <button key={c} className="laz-btn" style={ans[i] === j ? { background: j === s.a ? "#dcfce7" : "#fee2e2" } : undefined} onClick={() => setAns({ ...ans, [i]: j })}>{c}</button>)}</div>
      {ans[i] !== undefined && <p className="laz-muted" style={{ margin: "8px 0 0", color: ans[i] === s.a ? "#15803d" : "#b91c1c" }}>{ans[i] === s.a ? "Doğru! " + s.why : "Tekrar dene."}</p>}
    </div>)}
  </section>;
}
