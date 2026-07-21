import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/features/home/components/Hero";
import { FeatureHighlights } from "@/features/home/components/FeatureHighlights";
import { StatsBar } from "@/features/home/components/StatsBar";
import { PopularSubjects } from "@/features/home/components/PopularSubjects";
import { StreakCard } from "@/features/home/components/StreakCard";

export default function HomePage() {
  return (
    <main>
      <Header />
      <Hero />
      <FeatureHighlights />
      <StatsBar />

      <section className="mx-auto max-w-[1440px] px-6 pb-20 pt-4 lg:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_320px]">
          <PopularSubjects />
          <StreakCard />
        </div>
      </section>

      <Footer />
    </main>
  );
}
