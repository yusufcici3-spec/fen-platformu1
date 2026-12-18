import Link from "next/link";

export const metadata = {
  title: "9. Sınıf Animasyonları | Fen ve Bilim Kulübü",
  description: "9. sınıf fizik, kimya ve biyoloji etkileşimli animasyonları.",
};

const items = [
  { title: "Vektörleri Keşfet", href: "/animasyonlar/9/vektorler", icon: "🧭", category: "FİZİK", description: "Vektörlerin yönünü ve büyüklüğünü değiştir; vektör toplamayı, çıkarmayı ve bileşenleri keşfet." },
  { title: "Sıvıların Kaldırma Kuvveti", href: "/animasyonlar/9/kaldirma-kuvveti", icon: "🛟", category: "FİZİK", description: "Yoğunlukları değiştirerek batma, yüzme ve askıda kalma durumlarını; ağırlık ve kaldırma kuvveti ilişkisini keşfet." },
  { title: "Hâl Değişimi Laboratuvarı", href: "/animasyonlar/9/hal-degisimi", icon: "🧊", category: "KİMYA", description: "Maddeye ısı ver veya maddeden ısı al; erime, donma, kaynama ve yoğuşma süreçlerini tanecik modeliyle gözlemle." },
  { title: "Rutherford’un Altın Levha Deneyi", href: "/animasyonlar/9/altin-levha", icon: "⚛️", category: "KİMYA", description: "Alfa taneciklerinin altın levhaya gönderilmesini izle; sapma ve geri saçılmalardan atomun çekirdekli yapısını keşfet." },
  { title: "Geçmişten Günümüze Atom Modelleri", href: "/animasyonlar/9/atom-modelleri", icon: "⚛️", category: "KİMYA", description: "Dalton’dan modern atom teorisine uzanan modelleri animasyonla incele; elektronların ve çekirdeğin nasıl açıklandığını karşılaştır." },
  { title: "Hücre Zarından Madde Geçişi", href: "/animasyonlar/9/hucre-zarindan-madde-gecisi", icon: "🧫", category: "BİYOLOJİ", description: "Difüzyon, kolaylaştırılmış difüzyon, osmoz ve aktif taşımayı etkileşimli zar modeliyle keşfet." },
  { title: "Bitki ve Hayvan Hücresi Laboratuvarı", href: "/animasyonlar/9/bitki-hayvan-hucresi", icon: "🧬", category: "BİYOLOJİ", description: "Ökaryot hücrenin organellerini, görevlerini, hücresel süreçleri ve bitki-hayvan hücresi farklarını ayrıntılı incele." },
];

export default function NinthGradeAnimationsPage() {
  return (
    <main className="min-h-[70vh] bg-gradient-to-b from-slate-50 to-white px-4 py-8 text-slate-900 dark:from-slate-950 dark:to-slate-900 dark:text-white sm:py-12">
      <div className="mx-auto max-w-5xl">
        <nav className="mb-5 text-sm text-slate-500"><Link href="/animasyonlar" className="font-semibold hover:text-blue-600">Animasyonlar</Link><span className="mx-2">/</span><span>9. Sınıf</span></nav>
        <header className="mb-7 rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-violet-50 p-6 dark:border-slate-700 dark:from-slate-800 dark:via-slate-900 dark:to-indigo-950 sm:p-9">
          <span className="text-xs font-black tracking-[.18em] text-blue-700 dark:text-blue-300">FEN VE BİLİM KULÜBÜ · ETKİLEŞİMLİ ÖĞRENME</span>
          <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">9. Sınıf Animasyonları</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">Fizik, kimya ve biyoloji konularını etkileşimli simülasyonlarla keşfet. Bir animasyon seçerek başlayabilirsin.</p>
        </header>
        <h2 className="mb-4 text-lg font-extrabold">Animasyon ve etkinlik listesi <span className="ml-2 rounded-full bg-blue-50 px-3 py-1 text-xs text-blue-700 dark:bg-blue-950 dark:text-blue-200">{items.length} içerik</span></h2>
        <ol className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
          {items.map((item, index) => <li key={item.href} className="border-b border-slate-100 last:border-0 dark:border-slate-800">
            <Link href={item.href} className="group flex items-center gap-4 px-4 py-5 transition hover:bg-blue-50/70 dark:hover:bg-slate-800 sm:px-5">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-slate-100 text-2xl dark:bg-slate-800">{item.icon}</span>
              <span className="min-w-0 flex-1"><span className="block text-[10px] font-black uppercase tracking-wider text-blue-600 dark:text-blue-300">{item.category} · {String(index + 1).padStart(2, "0")}</span><span className="mt-1 block font-bold text-slate-800 group-hover:text-blue-700 dark:text-slate-100">{item.title}</span><span className="mt-1 block text-xs leading-5 text-slate-500 dark:text-slate-400">{item.description}</span></span>
              <span aria-hidden="true" className="text-xl font-semibold text-slate-300 transition group-hover:translate-x-1 group-hover:text-blue-600">›</span>
            </Link>
          </li>)}
        </ol>
        <Link href="/animasyonlar" className="mt-6 inline-flex rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300">← Sınıf seçimine dön</Link>
      </div>
    </main>
  );
}
