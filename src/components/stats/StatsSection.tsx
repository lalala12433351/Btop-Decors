import { TRUST_STATS } from "@/lib/site-stats";
import StatItem from "./StatItem";

export default function StatsSection() {
  return (
    <section aria-labelledby="trust-heading" className="bg-cream py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2
          id="trust-heading"
          className="text-center font-serif text-[28px] leading-tight text-ink sm:text-[36px]"
        >
          {TRUST_STATS.heading}
        </h2>
        <dl className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-x-6 gap-y-10 sm:mt-12 lg:grid-cols-4">
          {TRUST_STATS.items.map((stat) => (
            <StatItem key={stat.label} value={stat.value} label={stat.label} />
          ))}
        </dl>
      </div>
    </section>
  );
}
