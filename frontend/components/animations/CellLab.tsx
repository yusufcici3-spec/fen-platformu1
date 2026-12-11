"use client";
import { useMemo, useState } from "react";
import Link from "next/link";

type CellKind = "plant" | "animal";
type Spot = { pts:[number,number][]; lab:number; dy:number };
type Part = { id:string; name:string; short:string; desc:string; plant?:Spot; animal?:Spot };
const parts:Part[]=[
 {id:"membrane",name:"Hücre zarı",short:"Hücre zarı",desc:"Hücreyi dış ortamdan ayırır. Hücreye giren ve çıkan maddelerin kontrol edilmesine yardımcı olur.",
  plant:{pts:[[540,68],[1300,500]],lab:0,dy:0},animal:{pts:[[95,470],[760,965]],lab:1,dy:-70}},
 {id:"cytoplasm",name:"Sitoplazma",short:"Sitoplazma",desc:"Hücre zarı ile çekirdek arasını dolduran jel kıvamındaki sıvıdır. Hücre içindeki birçok yaşamsal olay burada gerçekleşir.",
  plant:{pts:[[1290,420],[510,810]],lab:1,dy:30},animal:{pts:[[1310,470],[545,880]],lab:0,dy:0}},
 {id:"nucleus",name:"Çekirdek",short:"Çekirdek",desc:"Hücrenin yönetim merkezidir. Kalıtsal bilgiyi taşır ve hücresel faaliyetleri yönetir.",
  plant:{pts:[[430,250]],lab:0,dy:85},animal:{pts:[[740,370]],lab:0,dy:95}},
 {id:"vacuole",name:"Koful",short:"Koful",desc:"Su, besin ve atık maddelerin depolanmasında görevlidir. Bitki hücresinde genellikle büyük, hayvan hücresinde daha küçük kofullar bulunur.",
  plant:{pts:[[900,500]],lab:0,dy:0},animal:{pts:[[635,105],[215,430],[1150,650]],lab:0,dy:-72}},
 {id:"wall",name:"Hücre duvarı (çeper)",short:"Hücre duvarı",desc:"Bitki hücresinde hücre zarının dışında bulunur. Hücreye şekil verir, destek ve koruma sağlar. Hayvan hücresinde bulunmaz.",
  plant:{pts:[[700,930],[120,500]],lab:0,dy:0}},
 {id:"chloroplast",name:"Kloroplast",short:"Kloroplast",desc:"Bitki hücresinde bulunur. Fotosentez yaparak ışık enerjisinin besindeki kimyasal enerjiye dönüşmesini sağlar. Hayvan hücresinde bulunmaz.",
  plant:{pts:[[1010,160],[300,690],[1160,670],[720,770]],lab:3,dy:-85}},
 {id:"mitochondria",name:"Mitokondri",short:"Mitokondri",desc:"Hücrenin kullanabileceği enerjinin elde edilmesinde görev alır. Bitki ve hayvan hücrelerinde bulunur.",
  plant:{pts:[[800,160],[1210,290],[490,690],[940,800]],lab:1,dy:80},animal:{pts:[[400,235],[835,750]],lab:1,dy:85}},
];
const IMG:Record<CellKind,string>={plant:"/animasyonlar/bitki-hucresi-3d.jpg",animal:"/animasyonlar/hayvan-hucresi-3d.jpg"};
export default function CellLab(){
 const [kind,setKind]=useState<CellKind>("plant");
 const [selected,setSelected]=useState("nucleus");
 const [labels,setLabels]=useState(true);
 const [quiz,setQuiz]=useState("");
 const available=useMemo(()=>parts.filter(p=>!!p[kind]),[kind]);
 const active=available.find(p=>p.id===selected) || available[0];
 const choose=(k:CellKind)=>{setKind(k);setSelected(k==="plant"?"chloroplast":"nucleus");setQuiz("");};
 const reset=()=>{choose("plant");setLabels(true);};
 return <main className="cell-page"><style jsx global>{`
 .cell-page{min-height:100vh;background:#f0fdf4;color:#17352b;padding:14px 12px 45px}.cell-wrap{max-width:1100px;margin:auto}.cell-crumb{font-size:13px;color:#64748b;margin:5px 0 16px}.cell-crumb a,.cell-back{color:#15803d;text-decoration:none;font-weight:850}.cell-hero{border-radius:22px;padding:24px;background:linear-gradient(120deg,#14532d,#0f766e);color:white}.cell-hero small{color:#bbf7d0;font-weight:900;letter-spacing:1px}.cell-hero h1{font-size:clamp(27px,4vw,38px);font-weight:900;margin:8px 0}.cell-hero p{color:#dcfce7;line-height:1.6;margin:0}.cell-switch{display:flex;gap:9px;flex-wrap:wrap;margin:14px 0}.cell-btn{border:1px solid #bbf7d0;background:white;color:#14532d;border-radius:11px;padding:10px 14px;font-weight:850;cursor:pointer}.cell-btn.active{background:#166534;color:white;border-color:#166534}.cell-grid{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:14px;align-items:start}.cell-card{background:white;border:1px solid #dcfce7;border-radius:17px;padding:16px}.cell-card h2{font-size:19px;font-weight:900;margin:0 0 7px}.cell-muted{font-size:13px;color:#64748b;line-height:1.55;margin:0 0 12px}.cell-stage{border:1px solid #bbf7d0;border-radius:14px;overflow:hidden;background:#f7fff8}.cell-stage svg,.cell-stage img{width:100%;height:auto;display:block}.cell-part{cursor:pointer;outline:none}.cell-part:focus .part-shape,.cell-part.selected .part-shape{stroke:#ea580c!important;stroke-width:5!important}.cell-part-list{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}.cell-part-list button{border:1px solid #d1fae5;background:#f8fffa;border-radius:10px;padding:9px;text-align:left;font-size:13px;font-weight:800;color:#14532d;cursor:pointer}.cell-part-list button.active{background:#dcfce7;border-color:#16a34a;box-shadow:inset 0 0 0 1px #16a34a}.cell-info{padding:14px;border:1px solid #bbf7d0;background:#f0fdf4;border-radius:13px;line-height:1.65;font-size:14px;color:#334155}.cell-info b{display:block;color:#166534;font-size:17px;margin-bottom:6px}.cell-tip{font-size:12px;color:#64748b;line-height:1.55;margin-top:12px}.cell-quiz{margin-top:14px}.cell-quiz button{display:block;width:100%;text-align:left;margin-top:7px}.cell-result{font-weight:850;font-size:13px;margin-top:10px}.cell-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}.cell-stage{background:#fff}.cell-imgwrap{position:relative;animation:cellfade .5s ease both}.cell-imgwrap img{width:100%;height:auto;display:block}.cell-overlay{position:absolute;inset:0;width:100%;height:100%}.cell-hit{fill:transparent;cursor:pointer}.cell-dot{fill:#fff;stroke:#334155;stroke-width:4;pointer-events:none;filter:drop-shadow(0 2px 3px rgba(0,0,0,.35))}.cell-part.selected .cell-dot{fill:#f97316;stroke:#fff}.cell-ring{fill:rgba(249,115,22,.14);stroke:#f97316;stroke-width:8;pointer-events:none;animation:cellpulse 1.3s ease-in-out infinite}.cell-pill rect{fill:rgba(255,255,255,.94);stroke:#16a34a;stroke-width:4;filter:drop-shadow(0 3px 5px rgba(0,0,0,.3))}.cell-pill text{font-size:44px;font-weight:900;fill:#14532d;pointer-events:none;font-family:inherit}.cell-part.selected .cell-pill rect{fill:#f97316;stroke:#fff}.cell-part.selected .cell-pill text{fill:#fff}.cell-part:focus-visible .cell-dot{stroke:#f97316;stroke-width:7}@keyframes cellpulse{0%,100%{opacity:1;stroke-width:8}50%{opacity:.35;stroke-width:3}}@keyframes cellfade{from{opacity:0;transform:scale(.97)}to{opacity:1;transform:none}}@media(prefers-reduced-motion:reduce){.cell-imgwrap,.cell-ring{animation:none}}@media(max-width:780px){.cell-grid{grid-template-columns:1fr}.cell-card{padding:13px}.cell-hero{padding:20px 17px}.cell-part-list{grid-template-columns:1fr 1fr}}
 `}</style>
 <div className="cell-wrap">
  <nav className="cell-crumb"><Link href="/animasyonlar">Animasyonlar</Link> / <Link href="/animasyonlar/5">5. Sınıf</Link> / Bitki ve Hayvan Hücresi</nav>
  <header className="cell-hero"><small>5. SINIF · CANLILAR DÜNYASI</small><h1>🔬 Bitki ve Hayvan Hücresi Laboratuvarı</h1><p>Hücre türünü değiştir, organellerin üzerine dokun ve görevlerini keşfet. İki hücrenin benzer ve farklı yapılarını karşılaştır.</p></header>
  <div className="cell-switch"><button className={"cell-btn "+(kind==="plant"?"active":"")} onClick={()=>choose("plant")}>🌿 Bitki hücresi</button><button className={"cell-btn "+(kind==="animal"?"active":"")} onClick={()=>choose("animal")}>🐾 Hayvan hücresi</button></div>
  <div className="cell-grid">
   <section className="cell-card"><h2>{kind==="plant"?"🌱 Bitki hücresini incele":"🐶 Hayvan hücresini incele"}</h2><p className="cell-muted">Şekildeki organellere dokunabilir veya aşağıdaki isimlerden birini seçebilirsin.</p>
    <div className="cell-stage"><div className="cell-imgwrap" key={kind}>
     <img src={IMG[kind]} width={1536} height={1024} alt={kind==="plant"?"3 boyutlu bitki hücresi ve organelleri":"3 boyutlu hayvan hücresi ve organelleri"} />
     <svg className="cell-overlay" viewBox="0 0 1536 1024" role="group" aria-label={kind==="plant"?"Bitki hücresi organelleri":"Hayvan hücresi organelleri"}>
      {available.map(p=>{const sp=p[kind]!;const sel=active.id===p.id;const [lx,ly]=sp.pts[sp.lab];const w=p.short.length*25+46;const cx=Math.min(Math.max(lx,w/2+10),1536-w/2-10);const cy=Math.min(Math.max(ly+sp.dy,40),984);
       return <g key={p.id} className={"cell-part "+(sel?"selected":"")} onClick={()=>setSelected(p.id)} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();setSelected(p.id);}}} role="button" tabIndex={0} aria-label={p.name}>
        {sp.pts.map((pt,i)=><g key={i}><circle className="cell-hit" cx={pt[0]} cy={pt[1]} r={58}/>{sel?<circle className="cell-ring" cx={pt[0]} cy={pt[1]} r={46}/>:null}<circle className="cell-dot" cx={pt[0]} cy={pt[1]} r={sel?14:11}/></g>)}
        {(labels||sel)&&<g className="cell-pill"><rect x={cx-w/2} y={cy-32} width={w} height={64} rx={32}/><text x={cx} y={cy+16} textAnchor="middle">{p.short}</text></g>}
       </g>;})}
     </svg>
    </div></div>
    <div className="cell-actions"><button className="cell-btn" onClick={()=>setLabels(v=>!v)}>{labels?"İsim etiketlerini gizle":"İsim etiketlerini göster"}</button><button className="cell-btn" onClick={reset}>↺ Baştan başla</button></div>
    <div className="cell-part-list">{available.map(p=><button key={p.id} className={selected===p.id?"active":""} onClick={()=>setSelected(p.id)}>{p.name}</button>)}</div>
   </section>
   <aside className="cell-card"><h2>🔎 Organelleri tanı</h2><div className="cell-info"><b>{active.name}</b>{active.desc}</div><p className="cell-tip">İpucu: Bitki hücresinde hücre duvarı ve kloroplast bulunur. Hayvan hücresinde bu yapılar bulunmaz. Her iki hücrede de hücre zarı, sitoplazma ve çekirdek bulunur.</p>
    <div className="cell-quiz"><h2>🎯 Mini kontrol</h2><p className="cell-muted">Aşağıdakilerden hangisi bitki hücresinde bulunup hayvan hücresinde bulunmaz?</p>{["Hücre zarı","Kloroplast","Çekirdek"].map(v=><button key={v} className="cell-btn" style={{display:"block",width:"100%",textAlign:"left",marginTop:7,background:quiz===v?"#dcfce7":"white"}} onClick={()=>setQuiz(v)}>{v}</button>)}{quiz&&<p className="cell-result" style={{color:quiz==="Kloroplast"?"#15803d":"#b91c1c"}}>{quiz==="Kloroplast"?"Harika! Kloroplast bitki hücresinde bulunur, hayvan hücresinde bulunmaz.":"Bir daha düşün. Her iki hücrede ortak olan yapılara dikkat et."}</p>}</div>
   </aside>
  </div>
  <p className="cell-tip"><Link className="cell-back" href="/animasyonlar/5">← 5. sınıf animasyonlarına dön</Link></p>
 </div></main>;
}
