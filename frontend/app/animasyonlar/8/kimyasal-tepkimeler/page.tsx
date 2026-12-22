import Link from "next/link";
import HtmlAnimationFrame from "@/components/animations/HtmlAnimationFrame/HtmlAnimationFrame";

export const metadata = {
  title: "Kimyasal Tepkimeler Animasyonu | 8. Sınıf Fen Bilimleri",
  description: "Yedi kimyasal tepkimede bağların kopup yeniden kurulmasını izle; kütle-zaman ve atom sayısı grafikleriyle kütlenin korunumunu keşfet.",
};

export default function ChemicalReactionsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <nav className="mb-6 flex flex-wrap gap-2 text-sm text-lab-inkMuted">
        <Link href="/#animasyonlar" className="hover:underline">Animasyonlar</Link><span>/</span>
        <Link href="/animasyonlar/8" className="hover:underline">8. Sınıf</Link><span>/</span>
        <span aria-current="page">Kimyasal Tepkimeler</span>
      </nav>
      <header className="mb-7">
        <span className="font-mono text-xs font-semibold uppercase tracking-wide text-beaker-dark">8. SINIF · MADDE VE ENDÜSTRİ</span>
        <h1 className="mt-2 font-display text-3xl font-bold">Kimyasal Tepkimeler</h1>
        <p className="mt-3 max-w-3xl text-lab-inkMuted">Bir tepkime seç ve başlat. Bağların kopup atomların yeniden düzenlenmesini izle; animasyon bitince grafikler oluşsun.</p>
      </header>
      <HtmlAnimationFrame src="/animasyonlar/kimyasal-tepkimeler.html" title="Kimyasal tepkimeler animasyonu" minHeight={700} />
      <div className="mt-8 rounded-xl border border-lab-line bg-white p-4 text-sm leading-7 text-lab-inkMuted">
        <strong className="text-lab-ink">Bilimsel not:</strong> Kimyasal tepkimelerde atomların sayısı ve cinsi, dolayısıyla toplam kütle korunur. Molekül hareketleri ve kütle-zaman grafiği şematiktir; gerçek tepkime hızını göstermez.
      </div>
      <div className="mt-8 flex flex-wrap justify-between gap-4 text-sm font-semibold text-beaker">
        <Link href="/animasyonlar/8">← 8. sınıf animasyonlarına dön</Link>
        <Link href="/sinif/8/madde-ve-endustri">Madde ve Endüstri ünitesine git →</Link>
      </div>
    </main>
  );
}
