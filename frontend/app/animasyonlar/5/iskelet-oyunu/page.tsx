import Link from "next/link";

export const metadata = {
  title: "Kemiği Bil Oyunu | 5. Sınıf Fen Bilimleri",
  description: "Kırmızı parlayan kemiğin adını yaz.",
};

export default function BoneGamePage() {
  return (
    <main className="mx-auto min-h-screen max-w-5xl px-4 py-7">
      <nav className="mb-5 flex flex-wrap gap-2 text-sm text-lab-inkMuted">
        <Link href="/animasyonlar" className="hover:underline">Animasyonlar</Link><span>/</span>
        <Link href="/animasyonlar/5" className="hover:underline">5. Sınıf</Link><span>/</span>
        <span aria-current="page">Kemiği Bil Oyunu</span>
      </nav>
      <h1 className="mb-4 text-3xl font-black text-slate-900 dark:text-white">Kemiği Bil Oyunu</h1>
      <iframe src="/animasyonlar/iskelet/oyun.html" title="Kemiği Bil Oyunu" className="h-[85vh] min-h-[560px] w-full rounded-3xl border-0 bg-[#020654]" />
    </main>
  );
}
