import { TRUST_STATS } from "@/lib/site-stats";
import StatItem from "./StatItem";

export default function StatsSection() {
  return (
    <section aria-labelledby="trust-heading" className="bg-cream section-space">
      <div className="site-container">
        <h2
          id="trust-heading"
          className="text-center type-heading text-[32px] leading-tight text-ink sm:text-[44px] xl:text-[52px]"
        >
          {TRUST_STATS.heading}
        </h2>
        <dl className="mx-auto mt-14 grid max-w-7xl grid-cols-2 gap-x-8 gap-y-14 sm:mt-20 lg:grid-cols-4 lg:gap-x-12">
          {TRUST_STATS.items.map((stat) => (
            <StatItem key={stat.label} value={stat.value} label={stat.label} />
          ))}
        </dl>
      </div>
    </section>
  );
}
