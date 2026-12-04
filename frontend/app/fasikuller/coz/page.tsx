"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import PdfStudyViewer from "@/components/fasikuller/PdfStudyViewer";
import { FASIKUL_KELIMELERI } from "@/lib/fasikulKelimeler";
import { FASIKUL_GRADES } from "@/lib/fasikuller";

function FasikulCozContent() {
  const params = useSearchParams();
  const grade = Number(params.get("sinif"));
  const file = params.get("dosya") ?? "";
  const title = params.get("baslik") ?? "Fasikül";
  const validGrade = (FASIKUL_GRADES as readonly number[]).includes(grade);
  const safeFile = file && !file.includes("/") && !file.includes("\\") && file.toLowerCase().endsWith(".pdf");
  const url = validGrade && safeFile ? `/fasikuller/${grade}/${encodeURIComponent(file)}` : "";

  if (!url) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="font-display text-2xl font-bold">Fasikül bulunamadı</h1>
        <p className="mt-2 text-sm text-lab-inkMuted">Lütfen fasiküller listesinden bir çalışma seç.</p>
        <Link href="/fasikuller" className="mt-5 inline-flex rounded-full bg-beaker px-5 py-2 text-sm font-semibold text-white">Fasiküllere dön</Link>
      </div>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-3 py-6 sm:px-6">
      <Link href={`/fasikuller?sinif=${grade}`} className="mb-4 inline-flex text-sm font-semibold text-beaker-dark hover:underline dark:text-beaker-light">← Fasiküllere dön</Link>
      <PdfStudyViewer url={url} title={title} wordGroups={FASIKUL_KELIMELERI[file]} />
    </main>
  );
}

export default function FasikulCozPage() {
  return <Suspense fallback={<div className="p-8 text-center">Fasikül yükleniyor…</div>}><FasikulCozContent /></Suspense>;
}
