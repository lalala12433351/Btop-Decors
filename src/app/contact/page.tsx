import type { Metadata } from "next";
import ContactMap from "@/components/contact/ContactMap";
import ContactSection from "@/components/contact/ContactSection";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";

export const metadata: Metadata = {
  title: "Contact Us | Btop Decors",
  description: "Call, write to or visit Btop Decors in HSR Layout, Bengaluru, or send the form to book a free consultation.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar onLight />
      <main className="flex-1 bg-page">
        <ContactSection />
        <ContactMap />
      </main>
      <Footer />
    </>
  );
}
