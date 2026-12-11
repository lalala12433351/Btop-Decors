import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/hero/Hero";
import StatsSection from "@/components/stats/StatsSection";
import CollectionsSection from "@/components/collections/CollectionsSection";
import WhyBtopSection from "@/components/why-btop/WhyBtopSection";
import RecentInstallsSection from "@/components/recent-installs/RecentInstallsSection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-page">
        <Hero />
        {/* Gap between sections shows the page background */}
        <div className="space-y-12 py-12 sm:space-y-16 sm:py-16">
          <StatsSection />
          <CollectionsSection />
          <WhyBtopSection />
          <RecentInstallsSection />
        </div>
      </main>
    </>
  );
}
