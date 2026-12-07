"use client";

import { useState } from "react";
import type { Etkinlik } from "@/content/etkinlikler-7-unite-3";
import { recordAnswers } from "@/lib/recordAnswers";

const card = "rounded-2xl border-2 border-beaker/30 bg-white p-5 shadow-sm dark:bg-lab-inkSoft sm:p-7";
const btn = "rounded-full bg-beaker px-5 py-2.5 text-sm font-bold text-white disabled:opacity-40";
const ghost = "rounded-full border border-beaker px-5 py-2.5 text-sm font-semibold text-beaker-dark";
const ok = "border-green-600 bg-green-50 text-green-900";
const bad = "border-red-500 bg-red-50 text-red-900";
const idle = "border-lab-paperLine dark:border-white/20";

function Uyari({ yanlis, toplam }: { yanlis: number; toplam: number }) {
  return <p role="alert" className={`mt-4 rounded-xl border-2 p-3 font-bold ${yanlis ? bad : ok}`}>
    {yanlis ? `⚠️ ${yanlis} yanlışın var! Kırmızı olanları incele ve tekrar dene.` : `🎉 Harika! ${toplam} sorunun hepsi doğru.`}
  </p>;
}

function Bosluk({ data, title }: { data: Etkinlik["bosluk"]; title: string }) {
  const bos = () => data.cumleler.map(() => "");
  const [vals, setVals] = useState<string[]>(bos);
  const [active, setActive] = useState(0);
  const [checked, setChecked] = useState(false);
  const place = (w: string) => {
    if (checked) return;
    const next = vals.map((v) => (v === w ? "" : v));
    next[active] = w;
    setVals(next);
    const empty = next.findIndex((v) => !v);
    if (empty >= 0) setActive(empty);
  };
  const check = () => {
    setChecked(true);
    recordAnswers(`Boşluk doldurma: ${title}`, data.cumleler.map((c, i) => ({ question: `${c.once} ____ ${c.sonra}`, options: data.kelimeler, selected: data.kelimeler.indexOf(vals[i]), answer: data.kelimeler.indexOf(c.cevap) })));
  };
  return <article className={card}>
    <h2 className="text-xl font-bold">✏️ Boşluk Doldurma</h2>
    <p className="mt-1 text-sm">Önce bir boşluğa, sonra uygun kelimeye dokun.</p>
    <div className="mt-3 flex flex-wrap gap-2">{data.kelimeler.map((w) => <button type="button" key={w} onClick={() => place(w)} className={`rounded-lg border-2 border-amber-300 bg-amber-100 px-3 py-2 text-sm font-bold text-amber-950 ${vals.includes(w) ? "opacity-40" : ""}`}>{w}</button>)}</div>
    <ol className="mt-4 space-y-3">{data.cumleler.map((c, i) => { const right = vals[i] === c.cevap; return <li key={i} className="text-sm leading-9">
      <b>{i + 1}. </b>{c.once}{" "}
      <button type="button" aria-label={`${i + 1}. boşluk`} onClick={() => !checked && setActive(i)} className={`min-w-[110px] rounded-lg border-2 border-dashed px-3 font-bold ${checked ? (right ? ok : bad) : active === i ? "border-beaker bg-beaker/10" : idle}`}>{vals[i] || "……"}{checked && (right ? " ✓" : " ✗")}</button>{" "}{c.sonra}
      {checked && !right && <p className="text-xs leading-5 text-red-600">Yanlış! İpucu: {c.ipucu}</p>}
    </li>; })}</ol>
    {checked && <Uyari yanlis={vals.filter((v, i) => v !== data.cumleler[i].cevap).length} toplam={vals.length} />}
    <div className="mt-4">{checked ? <button type="button" className={ghost} onClick={() => { setVals(bos()); setActive(0); setChecked(false); }}>Tekrar dene</button> : <button type="button" className={btn} disabled={vals.some((v) => !v)} onClick={check}>Kontrol et</button>}</div>
  </article>;
}

function DogruYanlis({ data, title }: { data: Etkinlik["dogruYanlis"]; title: string }) {
  const [sel, setSel] = useState<Record<number, boolean>>({});
  const done = Object.keys(sel).length === data.length;
  const choose = (i: number, v: boolean) => {
    if (i in sel) return;
    setSel({ ...sel, [i]: v });
    recordAnswers(`Doğru-Yanlış: ${title}`, [{ question: data[i].ifade, options: ["Doğru", "Yanlış"], selected: v ? 0 : 1, answer: data[i].dogru ? 0 : 1 }]);
  };
  return <article className={card}>
    <h2 className="text-xl font-bold">✅ Doğru – Yanlış</h2>
    <p className="mt-1 text-sm">Her ifade için D veya Y kutusuna dokun.</p>
    <ol className="mt-3 space-y-3">{data.map((q, i) => { const answered = i in sel; const right = sel[i] === q.dogru; return <li key={i} className={`rounded-xl border-2 p-3 text-sm ${answered ? (right ? ok : bad) : idle}`}>
      <div className="flex items-center justify-between gap-3"><span><b>{i + 1}. </b>{q.ifade}</span>
        <span className="flex shrink-0 gap-2">{[true, false].map((v) => <button type="button" key={String(v)} aria-label={`${i + 1}. ifade ${v ? "doğru" : "yanlış"}`} aria-pressed={sel[i] === v} onClick={() => choose(i, v)} className={`h-11 w-11 rounded-lg border-2 text-base font-extrabold ${v ? "border-green-600" : "border-red-500"} ${sel[i] === v ? (v ? "bg-green-600 text-white" : "bg-red-500 text-white") : "bg-white text-slate-800"}`}>{sel[i] === v ? "✔" : v ? "D" : "Y"}</button>)}</span></div>
      {answered && <p role="alert" className="mt-2 font-semibold">{right ? "✓ Doğru! " : "⚠️ Yanlış cevap! "}<span className="font-normal">{q.aciklama}</span></p>}
    </li>; })}</ol>
    {done && <Uyari yanlis={data.filter((q, i) => sel[i] !== q.dogru).length} toplam={data.length} />}
    {Object.keys(sel).length > 0 && <button type="button" className={`${ghost} mt-4`} onClick={() => setSel({})}>Tekrar dene</button>}
  </article>;
}

function Eslestirme({ data, title }: { data: Etkinlik["eslestirme"]; title: string }) {
  // Sağ sütun sabit bir karışık sırayla gösterilir (sunucu ve istemci aynı sonucu üretir).
  const order = data.map((_, i) => (i * 2 + 1) % data.length);
  if (new Set(order).size !== data.length) order.splice(0, order.length, ...data.map((_, i) => (i + 2) % data.length));
  const [left, setLeft] = useState<number | null>(null);
  const [matched, setMatched] = useState<number[]>([]);
  const [wrong, setWrong] = useState<number | null>(null);
  const [errors, setErrors] = useState(0);
  const pick = (r: number) => {
    if (left === null || matched.includes(r)) return;
    recordAnswers(`Eşleştirme: ${title}`, [{ question: data[left].sol, options: data.map((d) => d.sag), selected: r, answer: left }]);
    if (r === left) { setMatched([...matched, r]); setWrong(null); } else { setWrong(r); setErrors(errors + 1); }
    setLeft(null);
  };
  return <article className={card}>
    <h2 className="text-xl font-bold">🔗 Eşleştirme</h2>
    <p className="mt-1 text-sm">Soldan bir kavrama, sonra sağdan açıklamasına dokun.</p>
    <div className="mt-3 grid grid-cols-[2fr_3fr] gap-3">
      <div className="grid auto-rows-fr gap-2">{data.map((d, i) => <button type="button" key={d.sol} disabled={matched.includes(i)} aria-pressed={left === i} onClick={() => { setLeft(i); setWrong(null); }} className={`rounded-xl border-2 p-2 text-sm font-bold ${matched.includes(i) ? ok : left === i ? "border-beaker bg-beaker/15" : idle}`}>{matched.includes(i) && "✔ "}{d.sol}</button>)}</div>
      <div className="grid auto-rows-fr gap-2">{order.map((r) => <button type="button" key={r} disabled={matched.includes(r)} onClick={() => pick(r)} className={`rounded-xl border-2 p-2 text-left text-sm ${matched.includes(r) ? ok : wrong === r ? bad : idle}`}>{matched.includes(r) && <b>✔ {data[r].sol}: </b>}{data[r].sag}</button>)}</div>
    </div>
    {wrong !== null && <p role="alert" className={`mt-4 rounded-xl border-2 p-3 font-bold ${bad}`}>⚠️ Yanlış eşleştirme! Tekrar dene.</p>}
    {matched.length === data.length && <p role="alert" className={`mt-4 rounded-xl border-2 p-3 font-bold ${ok}`}>🎉 Tüm eşleştirmeler tamam! Hatalı deneme: {errors}</p>}
    {(matched.length > 0 || errors > 0) && <button type="button" className={`${ghost} mt-4`} onClick={() => { setLeft(null); setMatched([]); setWrong(null); setErrors(0); }}>Baştan başla</button>}
  </article>;
}

function AcikUclu({ data }: { data: Etkinlik["acikUclu"] }) {
  const [open, setOpen] = useState<Record<number, boolean>>({});
  return <article className={card}>
    <h2 className="text-xl font-bold">❓ Açık Uçlu Sorular</h2>
    <ol className="mt-3 space-y-5">{data.map((q, i) => <li key={i} className="text-sm">
      <label className="font-semibold">{i + 1}. {q.soru}<textarea rows={3} className="mt-2 w-full rounded-xl border-2 border-lab-paperLine bg-white p-3 font-normal text-slate-900" placeholder="Cevabını buraya yaz…" /></label>
      <button type="button" className={`${ghost} mt-1`} onClick={() => setOpen({ ...open, [i]: !open[i] })}>{open[i] ? "Örnek cevabı gizle" : "Örnek cevabı göster"}</button>
      {open[i] && <p className={`mt-2 rounded-xl border-2 p-3 ${ok}`}>{q.ornek}</p>}
    </li>)}</ol>
  </article>;
}

export function TopicActivities({ data, title }: { data: Etkinlik; title: string }) {
  return <div id="etkinlikler" className="scroll-mt-24 space-y-6">
    <Bosluk data={data.bosluk} title={title} />
    <DogruYanlis data={data.dogruYanlis} title={title} />
    <Eslestirme data={data.eslestirme} title={title} />
    {data.acikUclu.length > 0 && <AcikUclu data={data.acikUclu} />}
  </div>;
}
