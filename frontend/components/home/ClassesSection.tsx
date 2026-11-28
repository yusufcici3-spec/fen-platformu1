import Link from "next/link";
import { SectionTitle } from "./SectionTitle";

const CLASSES = [5, 6, 7, 8, 9];

export function ClassesSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <SectionTitle icon="📚" title="Sınıf Bazlı Konu İçerikleri" />
      <div className="mt-5 flex flex-wrap items-start justify-center gap-3 sm:gap-4">
        {CLASSES.map((level) => (
          <Link key={level} href={`/sinif/${level}`} className="w-[calc(50%-0.375rem)] overflow-hidden rounded-2xl shadow-lg transition hover:-translate-y-1 hover:shadow-xl sm:w-[calc(33.333%-0.7rem)] lg:w-[calc(20%-0.8rem)]">
            <img src={`/tasarim/sinif-${level}.jpg`} alt={`${level}. Sınıf konu içeriklerine git`} width={579} height={567} className="h-auto w-full" />
          </Link>
        ))}
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <span className="font-mono text-xs font-semibold uppercase tracking-wide text-beaker-dark dark:text-beaker-light">
        {eyebrow}
      </span>
      <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">{title}</h2>
    </div>
  );
}
