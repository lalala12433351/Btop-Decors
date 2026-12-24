import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/hero/Hero";
import FloatingConsultation from "@/components/consultation/FloatingConsultation";
import StatsSection from "@/components/stats/StatsSection";
import CollectionsSection from "@/components/collections/CollectionsSection";
import WhyBtopSection from "@/components/why-btop/WhyBtopSection";
import RecentInstallsSection from "@/components/recent-installs/RecentInstallsSection";
import ForDesignersSection from "@/components/for-designers/ForDesignersSection";
import ReviewsSection from "@/components/reviews/ReviewsSection";
import FaqSection from "@/components/faq/FaqSection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-page">
        <Hero />
        {/* Each section sets its own background and uses the shared section-space padding */}
        <StatsSection />
        <CollectionsSection />
        <WhyBtopSection />
        <RecentInstallsSection />
        <ForDesignersSection />
        <ReviewsSection />
        <FaqSection />
      </main>
      <Footer />
      <FloatingConsultation />
    </>
  );
}
