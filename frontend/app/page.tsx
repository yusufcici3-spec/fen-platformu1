import { Hero } from "@/components/home/Hero";
import { DailyQuestion } from "@/components/home/DailyQuestion";
import { DailyFact } from "@/components/home/DailyFact";
import { ClassesSection } from "@/components/home/ClassesSection";
import AnimationsSection from "@/components/home/AnimationsSection";
import { YazililarSection } from "@/components/home/YazililarSection";
import { RecentAdditions } from "@/components/home/RecentAdditions";
import { PopularTopics } from "@/components/home/PopularTopics";
import { StatsSection } from "@/components/home/StatsSection";

export default function HomePage() {
  return (
    <div className="bg-[#f5faff]">
      <Hero />
      <ClassesSection />
      <AnimationsSection />
      <section className="mx-auto grid max-w-7xl gap-4 px-4 py-8 sm:px-6 lg:grid-cols-2 lg:px-8">
        <DailyFact />
        <DailyQuestion />
      </section>
      <RecentAdditions />
      <YazililarSection />
      <PopularTopics />
      <StatsSection />
    </div>
  );
}
