import Link from "next/link";
import { SectionTitle } from "./SectionTitle";

export default function AnimationsSection() {
  return (
    <section id="animasyonlar" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-8 sm:px-6 lg:px-8" aria-labelledby="animations-title">
      <SectionTitle icon="▶️" title="Sınıf Animasyonları" id="animations-title" />
      <div className="mt-5 grid grid-cols-2 items-start gap-3 sm:gap-4 lg:grid-cols-4">
        {[5, 6, 7, 8, 9].map((g) => (
          <Link key={g} href={`/animasyonlar/${g}`} className="overflow-hidden rounded-2xl shadow-lg transition hover:-translate-y-1 hover:shadow-xl">
            <img src={g === 9 ? "/tasarim/animasyon-9-kare.jpg" : `/tasarim/animasyon-${g}.jpg`} alt={`${g}. sınıf animasyonlarını aç`} width={708} height={678} loading="lazy" className="h-auto w-full" />
          </Link>
        ))}
      </div>
    </section>
  );
}
