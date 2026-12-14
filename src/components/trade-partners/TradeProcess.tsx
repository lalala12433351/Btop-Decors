import { TRADE_PROCESS } from "@/lib/trade-partners";
import SectionHeading from "./SectionHeading";

export default function TradeProcess() {
  const { heading, intro, steps } = TRADE_PROCESS;

  return (
    <section aria-labelledby="process-heading" className="bg-cream section-space">
      <div className="site-container">
        <SectionHeading id="process-heading" heading={heading} intro={intro} />
        <ol className="mt-12 grid gap-12 sm:mt-16 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-16 lg:grid-cols-4 xl:gap-x-14">
          {steps.map(({ title, text }, i) => (
            <li key={title}>
              <span
                aria-hidden="true"
                className="flex size-14 items-center justify-center rounded-full bg-primary type-heading text-[22px] text-ink"
              >
                {i + 1}
              </span>
              <h3 className="mt-7 type-heading text-[24px] leading-snug text-ink">{title}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-muted sm:text-[17px]">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
