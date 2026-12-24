import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import TradeBenefits from "@/components/trade-partners/TradeBenefits";
import TradeCommercial from "@/components/trade-partners/TradeCommercial";
import TradeHero from "@/components/trade-partners/TradeHero";
import TradePartnerSection from "@/components/trade-partners/TradePartnerSection";
import TradeProcess from "@/components/trade-partners/TradeProcess";
import TradeProjects from "@/components/trade-partners/TradeProjects";

export const metadata: Metadata = {
  title: "For Designers and Architects | Btop Decors",
  description:
    "Trade pricing, sample support and one contact person for interior designers and architects in Bangalore. Curtains, blinds, wallpapers, carpets and fabrics for homes, offices and hotels.",
};

export default function TradePartnersPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-page">
        <TradeHero />
        <TradeCommercial />
        <TradeProjects />
        <TradeBenefits />
        <TradeProcess />
        <TradePartnerSection />
      </main>
      <Footer />
    </>
  );
}
