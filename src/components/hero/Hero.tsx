import HeroBackground from "./HeroBackground";
import HeroContent from "./HeroContent";

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-svh items-end overflow-hidden">
      <HeroBackground />
      {/* Same side padding as the navbar, so the heading lines up with the logo */}
      <div className="mx-auto w-full max-w-[120rem] px-5 pt-[calc(var(--nav-height)+3rem)] pb-24 sm:px-8 sm:pb-14 lg:px-10">
        <HeroContent />
      </div>
    </section>
  );
}
