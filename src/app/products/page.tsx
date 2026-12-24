import type { Metadata } from "next";
import FloatingConsultation from "@/components/consultation/FloatingConsultation";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import PageClosing from "@/components/page/PageClosing";
import ProductsHero from "@/components/products/ProductsHero";
import ProductSection from "@/components/products/ProductSection";
import { PRODUCTS, PRODUCTS_PAGE } from "@/lib/products";

export const metadata: Metadata = {
  title: "Our Products | Btop Decors",
  description:
    "Curtains, wallpapers, window blinds, artificial grass, sofa fabrics and carpets from Btop Decors in Bangalore.",
};

export default function ProductsPage() {
  const { closing } = PRODUCTS_PAGE;

  return (
    <>
      <Navbar onLight />
      <main className="flex-1 bg-page">
        <ProductsHero />
        {PRODUCTS.map((product, index) => (
          <ProductSection key={product.id} product={product} index={index} />
        ))}
        <PageClosing {...closing} />
      </main>
      <Footer />
      <FloatingConsultation />
    </>
  );
}
