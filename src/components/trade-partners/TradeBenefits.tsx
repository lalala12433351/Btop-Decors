import { TRADE_BENEFITS } from "@/lib/trade-partners";
import SectionHeading from "./SectionHeading";

export default function TradeBenefits() {
  const { heading, intro, items } = TRADE_BENEFITS;

  return (
    <section aria-labelledby="benefits-heading" className="section-space">
      <div className="site-container grid gap-14 lg:grid-cols-[2fr_3fr] lg:gap-20 xl:gap-28">
        <SectionHeading id="benefits-heading" heading={heading} intro={intro} />
        <ul>
          {items.map(({ title, text }) => (
            <li
              key={title}
              className="grid gap-3 border-t border-primary py-8 last:border-b sm:grid-cols-[2fr_3fr] sm:gap-10 sm:py-10"
            >
              <h3 className="text-[22px] font-bold tracking-[-0.02em] leading-snug text-ink sm:text-[26px]">{title}</h3>
              <p className="text-[16px] leading-relaxed text-muted sm:text-[17px]">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
