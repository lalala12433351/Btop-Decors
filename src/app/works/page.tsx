import type { Metadata } from "next";
import FloatingConsultation from "@/components/consultation/FloatingConsultation";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import PageClosing from "@/components/page/PageClosing";
import WorksHero from "@/components/works/WorksHero";
import WorkSection from "@/components/works/WorkSection";
import { RECENT_INSTALLS, WORKS_PAGE } from "@/lib/recent-installs";

export const metadata: Metadata = {
  title: "Our Works | Btop Decors",
  description: "Rooms with curtains, wallpapers, blinds, sofa fabrics and artificial grass from Btop Decors in Bangalore.",
};

export default function WorksPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-page">
        <WorksHero />
        {RECENT_INSTALLS.map((work, index) => (
          <WorkSection key={work.id} work={work} index={index} />
        ))}
        <PageClosing {...WORKS_PAGE.closing} />
      </main>
      <Footer />
      <FloatingConsultation />
    </>
  );
}
