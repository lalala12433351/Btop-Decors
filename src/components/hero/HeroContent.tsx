import { HERO } from "@/lib/hero";

/** Large heading over a thin line, with the label and description in a row below it. */
export default function HeroContent() {
  const { heading, label, description } = HERO;

  return (
    <div className="text-white">
      <h1 className="text-primary text-[40px] leading-[1.1] font-medium tracking-[-0.04em] sm:text-[64px] lg:text-[clamp(4rem,5.6vw,6.75rem)]">
        {heading}
      </h1>

      <div className="mt-6 grid gap-6 border-t border-white/40 pt-6 lg:mt-7 lg:grid-cols-[2fr_3fr] lg:pt-7 xl:grid-cols-2">
        <p className="flex items-center gap-2.5 self-start text-[14px] text-white/80 sm:text-[15px]">
          <span aria-hidden className="size-2.5 rounded-full bg-white" />
          {label}
        </p>
        {/* The right side stays free for the floating "Get started" button */}
        <p className="max-w-[30rem] text-[16px] leading-relaxed text-pretty text-white/90 sm:mr-48 sm:text-[17px]">{description}</p>
      </div>
    </div>
  );
}
