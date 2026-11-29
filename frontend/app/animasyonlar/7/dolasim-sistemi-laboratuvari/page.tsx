import Link from "next/link";
import CirculatoryLab from "@/components/animations/CirculatoryLab/CirculatoryLab";

export const metadata = {
  title: "Dolaşım Sistemi Laboratuvarı | 7. Sınıf Fen Bilimleri",
  description: "İnsan vücudunu, kalbin dört odacığını, büyük ve küçük kan dolaşımını etkileşimli olarak keşfet.",
};

export default function CirculatoryLabPage() {
  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
      <nav className="mb-5 flex flex-wrap gap-2 text-sm text-lab-inkMuted">
        <Link href="/animasyonlar" className="hover:underline">Animasyonlar</Link><span>/</span>
        <Link href="/animasyonlar/7" className="hover:underline">7. Sınıf</Link><span>/</span>
        <span aria-current="page">Dolaşım Sistemi Laboratuvarı</span>
      </nav>
      <header className="mb-6">
        <span className="font-mono text-xs font-semibold uppercase tracking-wide text-beaker-dark">7. SINIF · VÜCUDUMUZDAKİ SİSTEMLER</span>
        <h1 className="mt-2 text-3xl font-black text-slate-900 dark:text-white sm:text-4xl">3D Dolaşım Sistemi Laboratuvarı</h1>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-lab-inkMuted dark:text-slate-300">Yeni ve bağımsız etkileşimli laboratuvar. Mevcut Dolaşım Sistemi animasyonu korunmuştur; bu sürüm ayrı bir bağlantıdan açılır.</p>
      </header>
      <CirculatoryLab />
      <div className="mt-7 flex flex-wrap justify-between gap-4 text-sm font-semibold text-beaker">
        <Link href="/animasyonlar/7/dolasim-sistemi">← Mevcut dolaşım sistemi animasyonuna git</Link>
        <Link href="/animasyonlar/7">7. sınıf animasyonlarına dön →</Link>
      </div>
    </main>
  );
}
