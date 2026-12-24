import ConsultationButton from "@/components/consultation/ConsultationButton";
import { ChevronRightIcon } from "@/components/icons";
import { WHY_BTOP } from "@/lib/why-btop";
import WhyBtopPanel from "./WhyBtopPanel";
import WhyBtopReasons from "./WhyBtopReasons";

export default function WhyBtopSection() {
  const { heading, intro, ctaLabel } = WHY_BTOP;

  return (
    <section id="why-btop" aria-labelledby="why-btop-heading" className="bg-cream section-space">
      <div className="site-container grid items-center gap-14 lg:grid-cols-2 lg:gap-16 xl:gap-28">
        <div className="max-w-xl">
          <h2
            id="why-btop-heading"
            className="type-heading text-[32px] leading-tight text-balance text-ink sm:text-[44px] xl:text-[56px]"
          >
            {heading}
          </h2>
          <p className="mt-7 text-[16px] leading-relaxed text-muted sm:text-[18px] xl:text-[20px]">{intro}</p>
          <ConsultationButton className="mt-10 inline-flex h-14 items-center gap-3 rounded-full border border-primary px-8 text-[16px] font-medium text-ink transition hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-deep">
            {ctaLabel}
            <ChevronRightIcon className="size-4" />
          </ConsultationButton>
        </div>

        <WhyBtopPanel />
      </div>

      <div className="site-container mt-20 sm:mt-28">
        <WhyBtopReasons />
      </div>
    </section>
  );
}
