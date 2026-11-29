import { Hero } from "@/components/home/Hero";
import { DailyQuestion } from "@/components/home/DailyQuestion";
import { DailyFact } from "@/components/home/DailyFact";
import { ClassesSection } from "@/components/home/ClassesSection";
import AnimationsSection from "@/components/home/AnimationsSection";
import { YazililarSection } from "@/components/home/YazililarSection";
import { RecentAdditions } from "@/components/home/RecentAdditions";
import { PopularTopics } from "@/components/home/PopularTopics";
import { StatsSection } from "@/components/home/StatsSection";

export const metadata = {
  alternates: { canonical: "https://fenvebilimkulubu.com/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ClassesSection />
      <AnimationsSection />
      <RecentAdditions />
      <PopularTopics />

      <section className="mx-auto grid max-w-6xl gap-5 px-4 py-8 sm:px-6 md:grid-cols-2 lg:px-8">
        <DailyQuestion />
        <DailyFact />
      </section>

      <YazililarSection />
      <StatsSection />
      <img src="/tasarim/manzara.jpg" alt="" aria-hidden="true" loading="lazy" className="block h-32 w-full object-cover object-left sm:h-auto dark:brightness-50" />
    </>
  );
}
