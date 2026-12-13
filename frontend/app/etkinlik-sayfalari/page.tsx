"use client";

import { useState } from "react";
import Link from "next/link";

const classes = [5, 6, 7, 8] as const;

const seventhGradeActivities = [
  { title: "Solunum Sistemi", image: "/etkinlik-sayfalari/7/solunum-sistemi.png" },
  { title: "Dolaşım Sistemi", image: "/etkinlik-sayfalari/7/dolasim-sistemi.png" },
  { title: "Boşaltım Sistemi", image: "/etkinlik-sayfalari/7/bosaltim-sistemi.png" },
  { title: "Sindirim Sistemi", image: "/etkinlik-sayfalari/7/sindirim-sistemi.png" },
];

export default function EtkinlikSayfalariPage() {
  const [selectedClass, setSelectedClass] = useState<number>(7);

  return (
    <main className="min-h-screen bg-gradient-to-b from-sky-50 to-white px-4 py-8 dark:from-slate-950 dark:to-slate-900 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-7">
          <p className="text-sm font-bold uppercase tracking-widest text-teal-600">Fen ve Bilim Kulübü</p>
          <h1 className="mt-2 text-3xl font-black text-slate-900 dark:text-white">Etkinlik Sayfaları</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-300">Sınıfını seç, çalışma kâğıtlarını aç ve yazdır.</p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {classes.map((grade) => (
            <button
              key={grade}
              type="button"
              onClick={() => setSelectedClass(grade)}
              aria-pressed={selectedClass === grade}
              className={`rounded-2xl border-2 px-4 py-5 text-left shadow-sm transition hover:-translate-y-0.5 ${selectedClass === grade ? "border-teal-600 bg-teal-600 text-white" : "border-slate-200 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-white"}`}
            >
              <span className="block text-2xl font-black">{grade}. Sınıf</span>
              <span className={`mt-1 block text-sm ${selectedClass === grade ? "text-teal-50" : "text-slate-500 dark:text-slate-300"}`}>
                {grade === 7 ? "4 etkinlik sayfası" : "Etkinlikler"}
              </span>
            </button>
          ))}
        </div>

        {selectedClass === 7 ? (
          <section className="mt-8" aria-labelledby="grade-seven-title">
            <h2 id="grade-seven-title" className="mb-4 text-2xl font-extrabold text-slate-900 dark:text-white">7. Sınıf Etkinlikleri</h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {seventhGradeActivities.map((activity) => (
                <article key={activity.image} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md dark:border-slate-700 dark:bg-slate-800">
                  <a href={activity.image} target="_blank" rel="noreferrer" className="block bg-white">
                    <img src={activity.image} alt={activity.title + " çalışma kâğıdı"} loading="lazy" className="aspect-[9/16] w-full object-contain" />
                  </a>
                  <div className="p-4">
                    <h3 className="font-bold text-slate-900 dark:text-white">{activity.title}</h3>
                    <a href={activity.image} target="_blank" rel="noreferrer" className="mt-2 inline-flex text-sm font-bold text-teal-700 hover:underline dark:text-teal-300">
                      Görseli aç / yazdır →
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white/80 p-8 text-center dark:border-slate-700 dark:bg-slate-800/70">
            <h2 className="text-xl font-bold text-slate-800 dark:text-white">{selectedClass}. Sınıf</h2>
            <p className="mt-2 text-slate-600 dark:text-slate-300">Bu sınıfın etkinlik sayfaları yakında eklenecek.</p>
          </div>
        )}

        <div className="mt-8">
          <Link href="/" className="font-semibold text-teal-700 hover:underline dark:text-teal-300">← Ana sayfaya dön</Link>
        </div>
      </div>
    </main>
  );
}
