"use client";
import Link from "next/link";
import {useEffect,useRef,useState,type CSSProperties} from "react";
type Item={id:string;name:string;desc:string;hormone?:string};
const nerves:Item[]=[
{id:"beyin",name:"Beyin",desc:"Duyu organlarından gelen bilgileri değerlendirir; düşünme, öğrenme, hafıza ve istemli hareketleri yönetir."},
{id:"beyincik",name:"Beyincik",desc:"Dengeyi sağlar, kasların uyumlu çalışmasına ve hareketlerin koordinasyonuna yardımcı olur."},
{id:"omurilik-sogani",name:"Omurilik soğanı",desc:"Solunum, dolaşım ve sindirim gibi yaşamsal faaliyetlerin düzenlenmesinde görevlidir."},
{id:"omurilik",name:"Omurilik",desc:"Beyin ile vücut arasındaki sinirsel iletimi sağlar ve reflekslerin yönetiminde görevlidir."},
{id:"sinirler",name:"Çevresel sinirler",desc:"Merkezi sinir sistemi ile organlar arasında uyarı ve cevapları taşır."}
];
const glands:Item[]=[
{id:"hipofiz",name:"Hipofiz bezi",desc:"Büyüme ve gelişmede etkilidir; başka iç salgı bezlerinin çalışmasını düzenler.",hormone:"Büyüme hormonu"},
{id:"tiroit",name:"Tiroit bezi",desc:"Vücudun enerji kullanımını ve metabolizma hızını düzenlemeye yardımcı olur.",hormone:"Tiroksin"},
{id:"bobrek-ustu",name:"Böbrek üstü bezleri",desc:"Heyecan ve korku gibi durumlarda vücudun hızlı tepki vermesine yardımcı olur.",hormone:"Adrenalin"},
{id:"pankreas",name:"Pankreas",desc:"Kandaki glikoz miktarının düzenlenmesine yardımcı olur.",hormone:"İnsülin ve glukagon"},
{id:"esey-bezleri",name:"Eşey bezleri",desc:"Ergenlik dönemindeki değişimlerde etkili hormonları salgılar.",hormone:"Testosteron ve östrojen"}
];
const experiments=[
{title:"Refleks hareketi",scene:"Sıcak yüzeye dokunma",steps:["Derideki duyu reseptörleri uyarıyı algılar.","Duyu siniri uyarıyı omuriliğe taşır.","Omurilik motor sinir üzerinden kaslara cevap gönderir.","Kaslar çalışır ve el hızla geri çekilir."],result:"Refleksin yönetim merkezi omuriliktir. Bu hızlı tepki vücudun korunmasına yardımcı olur."},
{title:"İstemli hareket",scene:"Bir kalemi eline alma",steps:["Göz kalemin yerini algılar ve bilgi beyne iletilir.","Beyin bilgiyi değerlendirir ve hareket kararı oluşturur.","Komut omurilik ve motor sinirler üzerinden kaslara iletilir.","Kaslar kasılır ve el kalemi kavrar."],result:"İstemli hareketler beyin tarafından yönetilir."},
{title:"Solunumun düzenlenmesi",scene:"Nefes alıp verme",steps:["Sinir sistemi vücudun ihtiyacına ilişkin bilgileri değerlendirir.","Omurilik soğanı solunumun düzenlenmesinde görev alır.","Solunum kaslarına sinirsel mesajlar iletilir.","Göğüs kafesinin hareketiyle soluk alıp verme gerçekleşir."],result:"Solunum gibi yaşamsal faaliyetlerin düzenlenmesinde omurilik soğanı görevlidir."}
];
const quiz=[
{q:"Denge ve hareketlerin koordinasyonundan sorumlu yapı hangisidir?",a:"Beyincik",o:["Beyincik","Omurilik","Hipofiz"]},
{q:"Solunum ve dolaşım gibi yaşamsal olayları hangi yapı düzenler?",a:"Omurilik soğanı",o:["Beyin","Omurilik soğanı","Beyincik"]},
{q:"Reflekslerin yönetiminde görevli yapı hangisidir?",a:"Omurilik",o:["Beyincik","Omurilik","Tiroit"]},
{q:"Büyüme hormonu hangi bezden salgılanır?",a:"Hipofiz bezi",o:["Pankreas","Hipofiz bezi","Tiroit"]},
{q:"Adrenalin hangi bezden salgılanır?",a:"Böbrek üstü bezleri",o:["Böbrek üstü bezleri","Pankreas","Eşey bezleri"]}
];
// [x%, y%] tam beyin resmindeki yerleri
const SPOTS:Record<string,[number,number]>={beyin:[45,30],beyincik:[67.5,75],"omurilik-sogani":[50.5,76],omurilik:[55,94]};
const DETAIL:Record<string,string>={beyin:"beyin-tam",beyincik:"beyincik","omurilik-sogani":"sogan",omurilik:"omurilik",sinirler:"omurilik"};
function NervousDiagram({active,onPick}:{active:string;onPick:(s:string)=>void}){
const [view,setView]=useState<"all"|"zoom"|"detail"|"labels">("all"),first=useRef(active);
useEffect(()=>{if(first.current===active)return;first.current="";setView(v=>v==="detail"?"detail":"zoom")},[active]);
useEffect(()=>{if(view!=="zoom")return;const t=setTimeout(()=>setView("detail"),550);return()=>clearTimeout(t)},[view,active]);
const pick=(id:string)=>{first.current="";onPick(id);setView("zoom")};
const spot=SPOTS[active]||SPOTS.omurilik,name=nerves.find(x=>x.id===active)?.name;
const stage:CSSProperties={position:"relative",overflow:"hidden",borderRadius:14,background:"#02154a",margin:"10px 0"};
const btn:CSSProperties={border:0,borderRadius:99,padding:"9px 15px",fontWeight:800,background:"#1f5e9c",color:"white",cursor:"pointer",margin:"0 4px"};
const full:CSSProperties={display:"block",width:"100%"};
return <div style={{textAlign:"center"}}>
<style>{"@keyframes sinirBuyu{from{transform:scale(.3);opacity:0}}@keyframes sinirNabiz{50%{box-shadow:0 0 0 10px #fbbf2433}}"}</style>
<div style={stage}>
{view==="detail"?(active==="sinirler"?<div style={{aspectRatio:"1/1",overflow:"hidden"}}><img key={active} src="/animasyonlar/sinir-3d/omurilik.jpg" alt="Omurilikten çıkan çevresel sinirler" style={{...full,transform:"scale(1.9)",transformOrigin:"50% 45%"}}/></div>:<img key={active} src={`/animasyonlar/sinir-3d/${DETAIL[active]}.jpg`} alt={name} style={{...full,maxHeight:560,objectFit:"contain",animation:"sinirBuyu .5s ease"}}/>)
:view==="labels"?<img src="/animasyonlar/sinir-3d/etiketli.jpg" alt="Beyin, beyincik, omurilik soğanı ve omurilik etiketli şema" style={full}/>
:<div style={{position:"relative",transition:"transform .5s ease",transformOrigin:`${spot[0]}% ${spot[1]}%`,transform:view==="zoom"?"scale(2.6)":"none"}}><img src="/animasyonlar/sinir-3d/beyin-tam.jpg" alt="Beyin, beyincik, omurilik soğanı ve omurilik" style={full}/>
{Object.entries(SPOTS).map(([id,[x,y]])=><button key={id} onClick={()=>pick(id)} aria-label={nerves.find(n=>n.id===id)?.name} style={{position:"absolute",left:x+"%",top:y+"%",transform:"translate(-50%,-50%)",width:28,height:28,borderRadius:"50%",border:"4px solid white",background:active===id?"#fbbf24":"#2696d2",animation:"sinirNabiz 1.6s infinite",cursor:"pointer",padding:0}}/>)}</div>}
</div>
{view==="detail"&&<p style={{fontWeight:900,color:"#194d7b",margin:"6px 0"}}>{name}</p>}
{view!=="all"&&<button style={btn} onClick={()=>setView("all")}>← Tüm görünüm</button>}
{view!=="labels"&&<button style={btn} onClick={()=>setView("labels")}>🏷️ Etiketli şema</button>}
<p style={{fontSize:12,color:"#64748b",marginTop:8}}>Noktalara ya da yapı adlarına dokun, büyüsün!</p>
</div>
}
function GlandDiagram({active,onPick}:{active:string;onPick:(s:string)=>void}){
const W=756,H=1094;
const spots:Record<string,{x:number;y:number;r:number}[]>={
"hipofiz":[{x:365,y:92,r:34},{x:250,y:85,r:40}],
"tiroit":[{x:378,y:245,r:42}],
"bobrek-ustu":[{x:328,y:490,r:36},{x:435,y:482,r:36}],
"pankreas":[{x:395,y:538,r:66}],
"esey-bezleri":[{x:322,y:678,r:36},{x:432,y:678,r:36},{x:365,y:775,r:34},{x:397,y:775,r:34}]};
const cur=spots[active];
const mask=cur?cur.map(p=>`radial-gradient(ellipse ${p.r/W*100}% ${p.r/H*100}% at ${p.x/W*100}% ${p.y/H*100}%,#000 55%,transparent 100%)`).join(","):"";
return <div className="glandwrap" style={{aspectRatio:`${W}/${H}`}}>
<img src="/animasyonlar/6/ic-salgi-bezleri.jpg" alt="İnsan vücudunda iç salgı bezleri: hipofiz, tiroid, böbrek üstü bezleri, pankreas, eşey bezleri" className="glandimg" style={{filter:cur?"brightness(.5) saturate(.4)":"none"}}/>
{cur&&<img src="/animasyonlar/6/ic-salgi-bezleri.jpg" alt="" aria-hidden="true" className="glandimg glandhi" style={{WebkitMaskImage:mask,maskImage:mask}}/>}
{cur&&cur.map((p,i)=><span key={i} className="glandring" style={{left:`${p.x/W*100}%`,top:`${p.y/H*100}%`,width:`${p.r*2/W*100}%`,height:`${p.r*2/W*100}%`}}/>)}
{Object.entries(spots).flatMap(([id,ps])=>ps.map((p,i)=><button key={id+i} type="button" aria-label={id} onClick={()=>onPick(id)} className="glandhit" style={{left:`${p.x/W*100}%`,top:`${p.y/H*100}%`,width:`${Math.max(p.r*1.6,44)/W*100}%`,height:`${Math.max(p.r*1.6,44)/W*100}%`}}/>))}
</div>
}
export default function SinirVeHormonPage(){
const [tab,setTab]=useState<"nervous"|"gland">("nervous"),[active,setActive]=useState("beyin"),[mode,setMode]=useState<"explore"|"experiment"|"quiz">("explore"),[exp,setExp]=useState(0),[step,setStep]=useState(0),[answers,setAnswers]=useState<Record<number,string>>({}),[checked,setChecked]=useState(false);
const list=tab==="nervous"?nerves:glands,selected=list.find(x=>x.id===active)||list[0],current=experiments[exp],score=quiz.filter((q,i)=>answers[i]===q.a).length;
const switchTab=(t:"nervous"|"gland")=>{setTab(t);setActive(t==="nervous"?"beyin":"hipofiz");setMode("explore")};
return <main className="page"><div className="wrap"><nav><Link href="/animasyonlar">Animasyonlar</Link> / <Link href="/animasyonlar/6">6. Sınıf</Link> / Sinir Sistemi ve Hormonlar</nav><header><small>6. SINIF FEN BİLİMLERİ · VÜCUDUMUZDAKİ SİSTEMLER</small><h1>Sinir Sistemi ve Hormonlar</h1><p>Anatomik şemayı incele, sinirsel iletim deneylerini adım adım tamamla.</p></header>
<div className="tabs"><button className={tab==="nervous"?"on":""} onClick={()=>switchTab("nervous")}>🧠 Sinir Sistemi</button><button className={tab==="gland"?"on":""} onClick={()=>switchTab("gland")}>🧪 İç Salgı Bezleri ve Hormonlar</button></div>
<div className="tabs modes"><button className={mode==="explore"?"on":""} onClick={()=>setMode("explore")}>Anatomiyi keşfet</button><button className={mode==="experiment"?"on":""} onClick={()=>setMode("experiment")}>İletim deneyleri</button><button className={mode==="quiz"?"on":""} onClick={()=>setMode("quiz")}>Mini test</button></div>
{mode==="explore"?<><section className="layout"><div className="diagram-card"><b>{tab==="nervous"?"ANATOMİK SİNİR SİSTEMİ":"İÇ SALGI BEZLERİ"}</b>{tab==="nervous"?<NervousDiagram active={active} onPick={setActive}/>:<GlandDiagram active={active} onPick={setActive}/>}</div><article className="detail"><small>{tab==="nervous"?"SİNİR SİSTEMİ":"İÇ SALGI BEZLERİ"} · {list.findIndex(x=>x.id===active)+1}/{list.length}</small><h2>{selected.name}</h2><p>{selected.desc}</p>{selected.hormone&&<aside><b>Örnek hormon</b><br/>{selected.hormone}</aside>}<div className="arrows"><button onClick={()=>setActive(list[(list.findIndex(x=>x.id===active)+list.length-1)%list.length].id)}>← Önceki</button><button onClick={()=>setActive(list[(list.findIndex(x=>x.id===active)+1)%list.length].id)}>Sonraki →</button></div></article></section><div className="picker">{list.map(x=><button key={x.id} className={active===x.id?"picked":""} onClick={()=>setActive(x.id)}>{x.name}</button>)}</div></>:null}
{mode==="experiment"?<section className="experiment"><small>ETKİLEŞİMLİ SİNİRSEL İLETİM</small><h2>Uyarı vücutta nasıl iletilir?</h2><div className="exp-tabs">{experiments.map((x,i)=><button key={x.title} className={exp===i?"picked":""} onClick={()=>{setExp(i);setStep(0)}}>{x.title}</button>)}</div><div className="scene"><b>UYARI</b><div className="track"><i style={{left:(step/(current.steps.length-1))*100+"%"}}/></div><b>CEVAP</b><p>{current.scene}</p></div><div className="step"><small>AŞAMA {step+1} / {current.steps.length}</small><h3>{current.steps[step]}</h3><div className="progress">{current.steps.map((x,i)=><i key={i} className={i<=step?"done":""}/>)}</div><button disabled={step===0} onClick={()=>setStep(v=>Math.max(0,v-1))}>← Geri</button><button className="on" onClick={()=>setStep(v=>v===current.steps.length-1?0:v+1)}>{step===current.steps.length-1?"Baştan izle":"Sonraki aşama →"}</button></div><aside><b>Bu deneyden çıkarım:</b> {current.result}</aside></section>:null}
{mode==="quiz"?<section className="quiz"><h2>Bilgini kontrol et</h2>{quiz.map((q,i)=><article key={i}><b>{i+1}. {q.q}</b><div>{q.o.map(o=><button key={o} className={answers[i]===o?"picked":""} onClick={()=>{setAnswers(v=>({...v,[i]:o}));setChecked(false)}}>{o}</button>)}</div>{checked&&<p className={answers[i]===q.a?"right":"wrong"}>{answers[i]===q.a?"Doğru!":"Doğru cevap: "+q.a}</p>}</article>)}<button className="on" onClick={()=>setChecked(true)}>Cevaplarımı kontrol et</button>{checked&&<strong>Sonuç: {score}/{quiz.length} doğru</strong>}<button onClick={()=>{setAnswers({});setChecked(false)}}>Testi sıfırla</button></section>:null}
<aside className="note"><b>Unutma:</b> Merkezi sinir sistemi beyin ve omurilikten oluşur. İç salgı bezleri hormonlarını doğrudan kana verir.</aside><footer><Link href="/animasyonlar/6">← 6. sınıf animasyonlarına dön</Link><button onClick={()=>{switchTab("nervous");setMode("explore");setStep(0);setAnswers({});setChecked(false)}}>↻ Baştan başla</button></footer></div>
<style jsx>{`
.page{min-height:100vh;background:linear-gradient(180deg,#e9f4ff,#f8fafc 420px);padding:22px 14px 55px;color:#172b45}.wrap{max-width:1050px;margin:auto}nav{font-size:13px;color:#718096;margin-bottom:18px}nav a{color:#2563a5;font-weight:800;text-decoration:none}header{text-align:center;padding:15px 5px 25px}header small,.experiment>small{font-size:11px;letter-spacing:.13em;font-weight:950;color:#3475b7}header h1{font-size:clamp(27px,5vw,42px);font-weight:950;color:#173b63;margin:10px 0}header p{color:#62748a}.tabs{display:flex;gap:9px;justify-content:center;flex-wrap:wrap;margin:12px 0}.tabs button,.picker button,.exp-tabs button,.quiz button,.step button,footer button{border:1px solid #d6e2ef;border-radius:12px;padding:11px 15px;font-weight:850;background:white;color:#47627d;cursor:pointer}.tabs button.on,.step button.on{background:#1f5e9c;color:white;border-color:#1f5e9c}.modes{margin-bottom:18px}.layout{display:grid;grid-template-columns:1.1fr .9fr;gap:16px}.diagram-card,.detail,.experiment,.quiz{background:white;border:1px solid #dce6f0;border-radius:20px;padding:18px;box-shadow:0 10px 30px #193b5b0b}.diagram-card{background:linear-gradient(#f8fcff,#edf5fc)}.diagram-card>b{font-size:10px;letter-spacing:.13em;color:#3573ad}.glandwrap{position:relative;border-radius:14px;overflow:hidden;background:#fff;width:100%;max-width:400px;margin:8px auto}.glandimg{position:absolute;inset:0;width:100%;height:100%;display:block;transition:filter .3s}.glandhi{filter:none!important}.glandring{position:absolute;transform:translate(-50%,-50%);border:3px solid #fbbf24;border-radius:50%;box-shadow:0 0 14px 3px #fbbf24aa;pointer-events:none;animation:gpulse 1.4s ease-in-out infinite}@keyframes gpulse{50%{opacity:.45}}.glandhit{position:absolute;transform:translate(-50%,-50%);background:transparent;border:0;border-radius:50%;cursor:pointer;padding:0}.diagram{width:100%;max-height:570px;display:block;margin:8px auto}.detail{display:flex;flex-direction:column;justify-content:center}.detail small{color:#3475b7;font-weight:900;letter-spacing:.1em}.detail h2{font-size:28px;color:#194d7b;margin:18px 0 8px}.detail p{font-size:15px;line-height:1.8;color:#586b7e}.detail aside,.experiment aside{background:#edf6ff;border-radius:12px;padding:14px;color:#245f94;line-height:1.7}.arrows{display:flex;gap:8px;margin-top:22px}.arrows button{border:0;border-radius:10px;padding:11px;background:#e8f1fa;color:#245d91;font-weight:850}.arrows button:last-child{background:#2166a5;color:white;flex:1}.picker,.exp-tabs{display:flex;gap:8px;flex-wrap:wrap;margin:15px 0}.picker button.picked,.exp-tabs button.picked,.quiz button.picked{background:#e3f1ff;border-color:#65a3d8;color:#1c5a92}.experiment{text-align:center}.experiment h2,.quiz h2{color:#194d7b}.exp-tabs{justify-content:center}.scene{background:linear-gradient(120deg,#e8f5ff,#f4efff);border-radius:15px;padding:25px;display:flex;align-items:center;justify-content:center;gap:15px;position:relative;min-height:125px}.scene>b{background:white;border:2px solid #82b8e4;border-radius:50%;width:60px;height:60px;display:grid;place-items:center;font-size:10px;color:#245d91}.track{height:5px;background:#b8cde0;flex:1;position:relative}.track i{position:absolute;top:50%;transform:translate(-50%,-50%);width:16px;height:16px;background:#f59e0b;border-radius:50%;transition:left .3s}.scene p{position:absolute;bottom:0;color:#60758a;font-size:12px;font-weight:800}.step{max-width:650px;margin:18px auto;padding:18px;border:1px solid #e0eaf3;border-radius:15px}.step small{color:#4783b8;font-weight:900}.step h3{color:#254e73;line-height:1.6}.step button{margin:5px}.step button:disabled{opacity:.4}.progress{display:flex;gap:5px;margin:15px 0}.progress i{height:6px;flex:1;border-radius:8px;background:#e4ebf2}.progress i.done{background:#3488c7}.experiment aside{text-align:left}.quiz article{padding:16px 0;border-top:1px solid #e8eef4}.quiz article>div{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}.quiz article button{font-size:12px}.quiz .right{color:#16804b}.quiz .wrong{color:#b45353}.note{margin-top:16px;background:#fff8e8;border:1px solid #f0e3bf;border-radius:13px;padding:14px 17px;font-size:13px;line-height:1.7;color:#6d5b31}footer{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:20px}footer a{color:#28669f;text-decoration:none;font-weight:850;font-size:13px}footer button{background:#e5eff9;color:#245d91}@media(max-width:720px){.layout{grid-template-columns:1fr}.diagram{max-height:500px}.detail{padding:20px}.scene{gap:8px;padding:18px}.scene>b{width:52px;height:52px}}
`}</style></main>;
}
