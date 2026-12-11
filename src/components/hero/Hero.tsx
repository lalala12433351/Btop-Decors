import HeroBackground from "./HeroBackground";
import HeroContent from "./HeroContent";
import ConsultationForm from "@/components/consultation-form/ConsultationForm";

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-svh items-center overflow-hidden">
      <HeroBackground />
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 pt-28 pb-16 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)] lg:gap-16 lg:pt-32">
        <HeroContent />
        <ConsultationForm />
      </div>
    </section>
  );
}
