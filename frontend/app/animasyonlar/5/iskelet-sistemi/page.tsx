import Link from "next/link";

export const metadata = {
  title: "İskelet Sistemi | 5. Sınıf Fen Bilimleri",
  description: "Kemiklere dokunarak büyüt; uzun, kısa ve yassı kemikleri keşfet.",
};

export default function SkeletonSystemPage() {
  return (
    <main className="mx-auto min-h-screen max-w-5xl px-4 py-7">
      <nav className="mb-5 flex flex-wrap gap-2 text-sm text-lab-inkMuted">
        <Link href="/animasyonlar" className="hover:underline">Animasyonlar</Link><span>/</span>
        <Link href="/animasyonlar/5" className="hover:underline">5. Sınıf</Link><span>/</span>
        <span aria-current="page">İskelet Sistemi</span>
      </nav>
      <h1 className="mb-4 text-3xl font-black text-slate-900 dark:text-white">İskelet Sistemi</h1>
      <iframe src="/animasyonlar/iskelet/index.html" title="İskelet Sistemi" className="h-[85vh] min-h-[560px] w-full rounded-3xl border-0 bg-[#020654]" />
    </main>
  );
}
