import Link from "next/link";

export const metadata = {
  title: "İnsanlarda Üreme Organları 3D | 6. Sınıf Fen Bilimleri",
  description: "Organlara yakınlaş, üreme organlarının görevlerini öğren.",
};

export default function Reproduction3DPage() {
  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
      <nav className="mb-5 flex flex-wrap gap-2 text-sm text-lab-inkMuted">
        <Link href="/animasyonlar" className="hover:underline">Animasyonlar</Link><span>/</span>
        <Link href="/animasyonlar/6" className="hover:underline">6. Sınıf</Link><span>/</span>
        <span aria-current="page">İnsanlarda Üreme Organları 3D</span>
      </nav>
      <header className="mb-6">
        <span className="font-mono text-xs font-semibold uppercase tracking-wide text-beaker-dark">6. SINIF · ÜREME VE GELİŞME</span>
        <h1 className="mt-2 text-3xl font-black text-slate-900 dark:text-white sm:text-4xl">İnsanlarda Üreme Organları 3D</h1>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-lab-inkMuted dark:text-slate-300">Organlara dokunarak yakınlaş, kadın ve erkek üreme organlarının görevlerini, döllenmeyi ve spermin yolunu izle.</p>
      </header>
      <iframe
        src="/animasyonlar/ureme-3d/index.html"
        title="İnsanlarda Üreme Organları 3D"
        className="h-[1060px] w-full rounded-3xl border-0 bg-[#050c2c]"
      />
      <div className="mt-7 text-sm font-semibold text-beaker">
        <Link href="/animasyonlar/6">6. sınıf animasyonlarına dön →</Link>
      </div>
    </main>
  );
}
