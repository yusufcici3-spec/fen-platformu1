"use client";
import { recordAnswers } from "@/lib/recordAnswers";
import Link from "next/link";
import { useState } from "react";
import bank1 from "@/content/konu-sorulari/5-sinif-1-unite.json";
import bank2 from "@/content/konu-sorulari/5-sinif-2-unite.json";
import bank3 from "@/content/konu-sorulari/5-sinif-3-unite.json";
import bank4 from "@/content/konu-sorulari/5-sinif-4-unite.json";
import bank5 from "@/content/konu-sorulari/5-sinif-5-unite.json";
import bank6 from "@/content/konu-sorulari/5-sinif-6-unite.json";
import bank7 from "@/content/konu-sorulari/5-sinif-7-unite.json";
import extra1 from "@/content/konu-sorulari/5-sinif-ek-1.json";
import extra2 from "@/content/konu-sorulari/5-sinif-ek-2.json";
import extra3 from "@/content/konu-sorulari/5-sinif-ek-3.json";
import extra4 from "@/content/konu-sorulari/5-sinif-ek-4.json";
import extra5 from "@/content/konu-sorulari/5-sinif-ek-5.json";
import extra6 from "@/content/konu-sorulari/5-sinif-ek-6.json";
import extra7 from "@/content/konu-sorulari/5-sinif-ek-7.json";
import yeni1 from "@/content/konu-sorulari/5-sinif-yeni-1.json";
import yeni2 from "@/content/konu-sorulari/5-sinif-yeni-2.json";
import yeni3 from "@/content/konu-sorulari/5-sinif-yeni-3.json";
import yeni4 from "@/content/konu-sorulari/5-sinif-yeni-4.json";
import yeni5 from "@/content/konu-sorulari/5-sinif-yeni-5.json";
import yeni6 from "@/content/konu-sorulari/5-sinif-yeni-6.json";
import yeni7 from "@/content/konu-sorulari/5-sinif-yeni-7.json";
const yeniBanks=[yeni1,yeni2,yeni3,yeni4,yeni5,yeni6,yeni7] as const;
const banks=[bank1,bank2,bank3,bank4,bank5,bank6,bank7] as const;
const extraBanks=[extra1,extra2,extra3,extra4,extra5,extra6,extra7] as const;
export default function UnitQuestionPage({unitSlug}:{unitSlug:string}){
 const normalizedSlug=decodeURIComponent(unitSlug).trim().toLocaleLowerCase('tr-TR');
 const bank=banks.find(x=>x.slug.trim().toLocaleLowerCase('tr-TR')===normalizedSlug);
 const [index,setIndex]=useState(0),[selected,setSelected]=useState<Record<number,number>>({}),[done,setDone]=useState(false);
 if(!bank)return <main className="p-10">Soru seti bulunamadı.</main>;
 const questions=[...bank.questions.slice(0,15),...(extraBanks[bank.unit-1] ?? []),...(yeniBanks[bank.unit-1] ?? [])], q=questions[index], total=questions.length;
 const counts={correct:questions.filter((item,i)=>selected[i]===item.answer).length,wrong:questions.filter((item,i)=>selected[i]!==undefined&&selected[i]!==item.answer).length,blank:questions.filter((_,i)=>selected[i]===undefined).length};
 const choose=(i:number)=>setSelected(a=>({...a,[index]:i}));
 const move=(n:number)=>setIndex(v=>Math.max(0,Math.min(total-1,v+n)));
 const finish=()=>{setDone(true);const answered=questions.map((item,i)=>selected[i]===undefined?null:{question:`${item.scenario}\n${item.stem}`,options:item.options,selected:selected[i],answer:item.answer}).filter(Boolean);if(answered.length)recordAnswers(`5. Sınıf: ${bank.title}`,answered as any)};
 const restart=()=>{setIndex(0);setSelected({});setDone(false)};
 return <main className="min-h-screen bg-lab-paper py-8 dark:bg-lab-ink"><div className="mx-auto max-w-3xl px-4 sm:px-6">
 <Link href={`/sinif/5/${bank.slug}`} className="text-sm font-semibold text-beaker hover:underline">← Ünite içeriğine dön</Link>
 <header className="mt-5 rounded-3xl bg-gradient-to-br from-slate-950 via-indigo-950 to-sky-800 p-6 text-white shadow-lg"><p className="text-xs font-bold uppercase tracking-widest text-cyan-200">5. SINIF FEN BİLİMLERİ · {bank.unit}. ÜNİTE</p><h1 className="mt-2 text-2xl font-extrabold">{bank.title}</h1><p className="mt-2 text-sm text-white/80">{total} kazanım odaklı soru</p><div className="mt-5 flex justify-between text-sm"><span>{done?"Test tamamlandı":`Soru ${index+1} / ${total}`}</span><span>Doğru: {counts.correct} / {total}</span></div><div className="mt-2 h-2 overflow-hidden rounded-full bg-white/20"><div className="h-full rounded-full bg-amber-300 transition-all" style={{width:`${done?100:(index+1)/total*100}%`}}/></div></header>
 {!done?<><nav aria-label="Soru numaraları" className="mt-5 grid grid-cols-8 gap-2 sm:grid-cols-10">{questions.map((_,i)=><button key={i} onClick={()=>setIndex(i)} aria-label={`Soru ${i+1}`} className={`rounded-lg border py-2 text-xs font-bold transition ${i===index?"border-beaker bg-beaker text-white":selected[i]!==undefined?"border-emerald-500/50 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300":"border-lab-paperLine bg-white text-lab-ink dark:border-white/10 dark:bg-lab-inkSoft dark:text-lab-paper"}`}>{i+1}</button>)}</nav>
 <section className="mt-5 rounded-2xl border border-lab-paperLine bg-white p-5 shadow-sm dark:border-white/10 dark:bg-lab-inkSoft sm:p-7">
 <div className="flex flex-wrap justify-between gap-2"><span className="rounded-full bg-cyan-100 px-3 py-1 text-xs font-bold text-cyan-900">{q.code} · {q.topic}</span><span className="text-xs text-lab-inkMuted dark:text-lab-paper/60">Senaryoyu incele</span></div>
 <p className="mt-5 text-sm leading-7">{q.scenario}</p><div className="my-4 rounded-2xl border border-cyan-200 bg-gradient-to-br from-sky-50 to-indigo-50 p-5 text-center text-slate-900"><p className="text-xs font-bold uppercase tracking-widest text-cyan-800">{q.visual.label}</p><p className="mt-2 text-base font-semibold leading-7">{q.visual.content}</p><p className="mt-2 text-[10px] uppercase tracking-widest text-slate-500">Şematik gösterim</p></div>
 <h2 className="text-base font-bold leading-7">{q.stem}</h2><div className="mt-4 grid gap-3">{q.options.map((option,i)=><button key={i} onClick={()=>choose(i)} aria-pressed={selected[index]===i} className={`rounded-xl border p-4 text-left text-sm leading-6 transition ${selected[index]===i?"border-beaker bg-beaker/10":"border-lab-paperLine hover:border-beaker dark:border-white/10"}`}><b className="mr-2">{String.fromCharCode(65+i)})</b>{option}</button>)}</div>
 <div className="mt-6 flex flex-wrap justify-between gap-3"><button onClick={()=>move(-1)} disabled={index===0} className="rounded-full border border-lab-paperLine px-5 py-3 text-sm font-semibold disabled:opacity-40 dark:border-white/10">← Önceki</button><div className="flex flex-wrap gap-2"><button onClick={()=>move(1)} disabled={index===total-1} className="rounded-full border border-beaker px-5 py-3 text-sm font-semibold text-beaker disabled:opacity-40">Sonraki →</button>{index===total-1&&<button onClick={finish} className="rounded-full bg-beaker px-6 py-3 text-sm font-bold text-white">Testi bitir</button>}</div></div>
 </section></>:<><section className="mt-6 rounded-2xl bg-white p-6 shadow-sm dark:bg-lab-inkSoft"><div className="text-center"><div className="text-5xl">🌟</div><h2 className="mt-3 text-2xl font-bold">Test tamamlandı!</h2><p className="mt-2 text-lg font-semibold">{Math.round(counts.correct/total*100)} / 100 puan</p></div><div className="mt-5 grid grid-cols-3 gap-3 text-center"><div className="rounded-xl bg-emerald-500/10 p-3"><p className="text-2xl font-extrabold text-emerald-600">{counts.correct}</p><p className="text-xs">Doğru</p></div><div className="rounded-xl bg-rose-500/10 p-3"><p className="text-2xl font-extrabold text-rose-600">{counts.wrong}</p><p className="text-xs">Yanlış</p></div><div className="rounded-xl bg-slate-500/10 p-3"><p className="text-2xl font-extrabold">{counts.blank}</p><p className="text-xs">Boş</p></div></div><button onClick={restart} className="mt-5 w-full rounded-full bg-beaker px-6 py-3 font-bold text-white">Yeniden çöz</button></section>
 <section className="mt-6 space-y-3"><h2 className="text-xl font-bold text-lab-ink dark:text-lab-paper">Açıklamalı çözümler</h2>{questions.map((item,i)=><article key={i} className="rounded-xl border border-lab-paperLine bg-white p-4 dark:border-white/10 dark:bg-lab-inkSoft"><div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-bold">Soru {i+1} · {item.topic}</h3><span className={`text-xs font-bold ${selected[i]===item.answer?"text-emerald-600":selected[i]===undefined?"text-slate-500":"text-rose-600"}`}>{selected[i]===undefined?"Boş":selected[i]===item.answer?"Doğru":"Yanlış"}</span></div><p className="mt-2 text-sm leading-6">{item.stem}</p><p className="mt-2 text-sm font-semibold text-beaker">Doğru cevap: {String.fromCharCode(65+item.answer)}) {item.options[item.answer]}</p><p className="mt-1 text-sm leading-6 text-lab-inkMuted dark:text-lab-paper/70">{item.explanation}</p></article>)}</section></>}
 </div></main>
}