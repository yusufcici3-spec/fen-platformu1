import Link from "next/link";
import { SectionTitle } from "./SectionTitle";

// Ana sayfadaki seçilmiş konular. Değiştirmek için bu listeyi düzenle.
const FEATURED_TOPICS = [
  { classLevel: 5, title: "Bitki ve Hayvan Hücreleri", href: "/sinif/5/canlilarin-yapisina-yolculuk/bitki-ve-hayvan-hucreleri" },
  { classLevel: 5, title: "Sürtünme Kuvveti", href: "/sinif/5/kuvveti-taniyalim/surtunme-kuvveti" },
  { classLevel: 6, title: "Kuvvet ve Bileşke Kuvvet", href: "/sinif/6/kuvvetin-etkisinde-hareket/kuvvet-ve-bileske-kuvvet" },
  { classLevel: 6, title: "Sinir Sistemi", href: "/sinif/6/canlilarda-sistemler/sinir-sistemi" },
  { classLevel: 7, title: "Sindirim Sistemi", href: "/sinif/7/vucudumuzdaki-sistemler/sindirim-sistemi" },
  { classLevel: 8, title: "Elektrik Yükleri ve Elektriklenme", href: "/sinif/8/elektrik-yukleri-ve-elektrik-enerjisi/elektrik-yukleri-ve-elektriklenme" },
];

const ICONS: Record<number, string> = { 5: "🌱", 6: "🧠", 7: "🍎", 8: "⚡" };

export function PopularTopics() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <SectionTitle icon="⭐" title="Öne Çıkan Konular" />
      <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURED_TOPICS.map((topic) => (
          <li key={topic.href}>
            <Link href={topic.href} className="flex h-full items-center gap-3 rounded-2xl border border-white bg-white/90 p-4 shadow-md shadow-blue-900/5 transition hover:-translate-y-0.5 hover:shadow-lg dark:border-white/10 dark:bg-lab-inkSoft">
              <span aria-hidden="true" className="text-3xl">{ICONS[topic.classLevel]}</span>
              <span className="min-w-0 flex-1">
                <span className="block font-bold text-blue-950 dark:text-white">{topic.title}</span>
                <span className="block text-xs text-lab-inkMuted dark:text-lab-paper/60">{topic.classLevel}. Sınıf</span>
              </span>
              <span aria-hidden="true" className="text-xl font-bold text-blue-600">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
