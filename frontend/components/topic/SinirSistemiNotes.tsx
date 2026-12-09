"use client";

const parts = [
  { icon: "🧠", title: "Beyin", text: "Duyu organlarından gelen bilgileri değerlendirir. Düşünme, öğrenme, hatırlama, karar verme ve istemli hareketlerin yönetilmesinde görevlidir.", example: "Bir soruyu okuyup cevabını düşünmek." },
  { icon: "⚖️", title: "Beyincik", text: "Kasların uyumlu çalışmasına yardımcı olur. Dengeyi ve vücudun duruşunu düzenler.", example: "Bisiklet sürerken dengede kalmak." },
  { icon: "💓", title: "Omurilik soğanı", text: "Solunum, kalp atışı ve yutma gibi yaşamsal, istemsiz olayların düzenlenmesinde görevlidir.", example: "Biz düşünmeden nefes alıp vermemiz." },
  { icon: "🦴", title: "Omurilik", text: "Beyin ile vücudun diğer bölümleri arasında bilgi iletimini sağlar. Bazı reflekslerin gerçekleşmesinde görev alır.", example: "Diz kapağına hafifçe vurulduğunda bacağın hareket etmesi." },
];

export function SinirSistemiNotes() {
  return (
    <div className="space-y-7">
      <article className="rounded-3xl border border-sky-200 bg-gradient-to-br from-sky-50 to-white p-6 dark:border-sky-900 dark:from-sky-950/40 dark:to-lab-inkSoft sm:p-8">
        <p className="text-sm font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300">6. Sınıf Fen Bilimleri · 3. Ünite</p>
        <h2 className="mt-2 text-2xl font-extrabold">Sinir sistemi ne işe yarar?</h2>
        <p className="mt-4 leading-8">Sinir sistemi, vücudumuzun çevreden ve kendi içinden gelen uyarıları algılamasını, bu bilgileri değerlendirmesini ve uygun tepkiler oluşturmasını sağlar. Duyu organlarımızdan gelen bilgiler ile kas ve organlarımıza gönderilen komutlar arasında iletişim kurar. Böylece hareket eder, çevremizi algılar ve yaşamsal faaliyetlerimizi sürdürürüz.</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {[["👀","Bilgiyi alır","Duyu organları çevreden gelen uyarıları algılar."],["🔄","Bilgiyi iletir","Sinirler mesajları merkezi sinir sistemine taşır."],["🏃","Tepki oluşturur","Merkezden gelen komutlar ilgili organlara iletilir."]].map(([icon,title,desc])=><div key={title} className="rounded-2xl bg-white/90 p-4 dark:bg-white/5"><div className="text-2xl">{icon}</div><h3 className="mt-2 font-bold">{title}</h3><p className="mt-1 text-sm leading-6 text-lab-inkMuted dark:text-lab-paper/70">{desc}</p></div>)}
        </div>
      </article>

      <article className="rounded-3xl border border-lab-paperLine bg-white p-6 dark:border-white/10 dark:bg-lab-inkSoft sm:p-8">
        <h2 className="text-xl font-extrabold">1. Sinir sisteminin bölümleri</h2>
        <p className="mt-3 leading-7">Sinir sistemi iki ana bölümde incelenir. Merkezi sinir sistemi bilgileri değerlendirir ve vücudun yönetiminde görev alır. Çevresel sinir sistemi ise merkezi sinir sistemi ile vücudun diğer bölümleri arasındaki iletişimi sağlar.</p>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border-2 border-indigo-200 bg-indigo-50 p-5 dark:border-indigo-900 dark:bg-indigo-950/30">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">Merkezi sinir sistemi</span>
            <h3 className="mt-2 text-lg font-extrabold">Beyin + Omurilik</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6"><li>Gelen bilgileri değerlendirir.</li><li>Uygun cevapların oluşturulmasını sağlar.</li><li>Vücudun yönetim ve koordinasyonunda görev alır.</li></ul>
          </div>
          <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50 p-5 dark:border-emerald-900 dark:bg-emerald-950/30">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">Çevresel sinir sistemi</span>
            <h3 className="mt-2 text-lg font-extrabold">Vücuda yayılan sinirler</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6"><li>Duyu organları ve diğer vücut bölümlerinden bilgileri merkeze taşır.</li><li>Merkezi sinir sisteminden gelen komutları kaslara ve organlara iletir.</li><li>Merkez ile vücut arasında haberleşmeyi sağlar.</li></ul>
          </div>
        </div>
        <div className="mt-5 rounded-2xl bg-amber-50 p-4 text-sm leading-6 text-amber-950 dark:bg-amber-950/30 dark:text-amber-100"><strong>Karıştırma:</strong> Beyin ve omurilik merkezi sinir sistemini; beyin ve omurilik dışındaki sinirler ise çevresel sinir sistemini oluşturur.</div>
      </article>

      <article className="rounded-3xl border border-lab-paperLine bg-white p-6 dark:border-white/10 dark:bg-lab-inkSoft sm:p-8">
        <h2 className="text-xl font-extrabold">2. Merkezi sinir sisteminde görev alan yapılar</h2>
        <p className="mt-2 text-sm leading-6 text-lab-inkMuted dark:text-lab-paper/65">Aşağıdaki görevleri günlük yaşam örnekleriyle eşleştirerek öğrenebilirsin.</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">{parts.map((p)=><div key={p.title} className="rounded-2xl border border-lab-paperLine p-4 dark:border-white/10"><div className="flex items-center gap-3"><span className="text-3xl">{p.icon}</span><h3 className="font-extrabold">{p.title}</h3></div><p className="mt-3 text-sm leading-6">{p.text}</p><p className="mt-3 rounded-xl bg-beaker/5 p-3 text-sm"><strong>Günlük yaşam örneği:</strong> {p.example}</p></div>)}</div>
        <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50 p-4 text-sm leading-6 dark:border-sky-900 dark:bg-sky-950/30"><strong>Önemli not:</strong> MEB kazanımında beynin ayrıntılı bölümleri istenmez. Beyincik, omurilik soğanı ve omuriliğin görevlerini bilmek yeterlidir; bu yapıların ayrıntılı anatomisine girilmez.</div>
      </article>

      <article className="rounded-3xl border border-lab-paperLine bg-white p-6 dark:border-white/10 dark:bg-lab-inkSoft sm:p-8">
        <h2 className="text-xl font-extrabold">3. Bir uyarı karşısında sinir sistemi nasıl çalışır?</h2>
        <p className="mt-3 leading-7">Örneğin zil çaldığında kulağımız sesi algılar. Sesle ilgili bilgi sinirler aracılığıyla merkezi sinir sistemine iletilir. Bilgi değerlendirilir ve sınıfa yönelmek gibi uygun bir tepki oluşturulur. Komut, ilgili kaslara iletilir ve hareket gerçekleşir.</p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-center text-sm font-bold">
          {["Uyaran (zil sesi)","Duyu organı (kulak)","Sinirlerle iletim","Merkezi sinir sistemi","Tepki (yönelme)"].map((s,i)=><div key={s} className="flex items-center gap-2"><span className="rounded-xl bg-sky-100 px-3 py-3 text-sky-950 dark:bg-sky-900/50 dark:text-sky-100">{s}</span>{i!==4&&<span className="text-xl text-beaker">→</span>}</div>)}
        </div>
      </article>

      <article className="rounded-3xl border border-lab-paperLine bg-white p-6 dark:border-white/10 dark:bg-lab-inkSoft sm:p-8">
        <h2 className="text-xl font-extrabold">4. Refleks nedir?</h2>
        <p className="mt-3 leading-7"><strong>Refleks</strong>, vücudun bir uyarana karşı oluşturduğu hızlı ve istemsiz tepkidir. Örneğin doktor diz kapağına hafifçe vurduğunda bacağın kendiliğinden hareket etmesi refleks örneğidir. Omurilik bazı reflekslerin gerçekleşmesinde görev alır.</p>
        <div className="mt-4 rounded-2xl bg-amber-50 p-4 text-sm leading-6 text-amber-950 dark:bg-amber-950/30 dark:text-amber-100"><strong>Müfredat hatırlatması:</strong> Refleks kavramına değinilir ancak refleksin aşamaları ve refleks yayı gibi ayrıntılı yapılara girilmez.</div>
      </article>

      <article className="rounded-3xl border border-lab-paperLine bg-white p-6 dark:border-white/10 dark:bg-lab-inkSoft sm:p-8">
        <h2 className="text-xl font-extrabold">5. Sınav öncesi hızlı tekrar</h2>
        <div className="overflow-x-auto"><table className="w-full min-w-[520px] border-collapse text-sm"><thead><tr className="bg-slate-100 text-left dark:bg-white/10"><th className="border border-lab-paperLine p-3 dark:border-white/10">Yapı</th><th className="border border-lab-paperLine p-3 dark:border-white/10">Görevi</th></tr></thead><tbody>{[["Beyin","Düşünme, öğrenme, değerlendirme ve istemli hareketler"],["Beyincik","Denge ve kas hareketlerinin uyumu"],["Omurilik soğanı","Solunum ve kalp atışı gibi yaşamsal faaliyetler"],["Omurilik","Beyin-vücut arasında iletişim ve refleksler"],["Çevresel sinirler","Merkezi sinir sistemi ile vücut arasında bilgi iletimi"]].map(([a,b])=><tr key={a}><td className="border border-lab-paperLine p-3 font-bold dark:border-white/10">{a}</td><td className="border border-lab-paperLine p-3 dark:border-white/10">{b}</td></tr>)}</tbody></table></div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2"><div className="rounded-xl bg-emerald-50 p-4 text-sm dark:bg-emerald-950/30"><strong>Doğru:</strong> Beyincik dengeyle, omurilik soğanı yaşamsal faaliyetlerle ilişkilidir.</div><div className="rounded-xl bg-rose-50 p-4 text-sm dark:bg-rose-950/30"><strong>Yanlış:</strong> Çevresel sinir sistemi yalnızca beyinden oluşur.</div></div>
      </article>

      <p className="text-xs leading-5 text-lab-inkMuted dark:text-lab-paper/50">Kaynak: T.C. Millî Eğitim Bakanlığı, 6. Sınıf Fen Bilimleri Öğretim Programı, F.6.6.1.1. İçerik, kazanım kapsamına uygun özgün anlatım olarak hazırlanmıştır. © fenvebilimkulübü</p>
    </div>
  );
}
