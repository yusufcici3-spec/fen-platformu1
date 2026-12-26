import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-sky-100 via-sky-50 to-transparent dark:from-blue-950 dark:via-lab-ink">
      <div className="mx-auto grid max-w-6xl items-center gap-4 px-4 pb-4 pt-8 sm:px-6 lg:grid-cols-[1fr_1.15fr] lg:px-8">
        <div className="order-2 lg:order-1">
          <h1 className="font-display text-4xl font-black italic leading-[1.1] tracking-tight text-blue-950 dark:text-white sm:text-5xl lg:text-6xl">
            Fen Bilimlerini Keşfet, Öğren,{" "}
            <span className="mt-1 inline-block -rotate-2 rounded-xl bg-yellow-300 px-3 text-blue-950">Uygula!</span>
          </h1>
          <p className="mt-5 max-w-lg font-medium text-blue-950/80 dark:text-sky-100">
            5, 6, 7, 8 ve 9. sınıf fen bilimleri ve fizik konu anlatımları, animasyonlar, sorular, oyunlar ve LGS hazırlık içerikleriyle tek platformda!
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/denemeler" className="rounded-full border-2 border-blue-900 bg-white px-6 py-3 text-sm font-extrabold text-blue-950 shadow-md transition hover:-translate-y-0.5">
              🏆 Denemeler
            </Link>
            <Link href="/fasikuller" className="rounded-full bg-blue-600 px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-blue-600/30 transition hover:-translate-y-0.5">
              📚 Fasiküllere Git
            </Link>
            <Link href="/konu-tarama" className="rounded-full bg-emerald-600 px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-emerald-600/30 transition hover:-translate-y-0.5">
              📝 Konu Tarama Testine Git
            </Link>
            <Link href="/oyunlar" className="rounded-full bg-violet-600 px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-violet-600/30 transition hover:-translate-y-0.5">
              🎮 Oyunlara Git
            </Link>
            <Link href="/etkinlik-sayfalari" className="rounded-full bg-fuchsia-600 px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-fuchsia-600/30 transition hover:-translate-y-0.5">
              📋 Etkinlik Sayfaları
            </Link>
            <Link href="/yazililar" className="rounded-full bg-orange-600 px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-orange-600/30 transition hover:-translate-y-0.5">
              ✏️ Yazılılara Git
            </Link>
          </div>
        </div>
        <img src="/tasarim/hero.jpg" alt="Mikroskop, DNA, atom, deney tüpleri, Dünya ve astronot" width={1148} height={732} className="order-1 w-full [mask-composite:intersect] [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent),linear-gradient(to_bottom,transparent,black_10%,black_88%,transparent)] lg:order-2" />
      </div>
    </section>
  );
}
