import { WHY_BTOP } from "@/lib/why-btop";
import ReasonCard from "./ReasonCard";

export default function WhyBtopSection() {
  const { eyebrow, heading, intro, reasons } = WHY_BTOP;

  return (
    <section aria-labelledby="why-btop-heading" className="bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[13px] font-medium uppercase tracking-[0.24em] text-primary-deep">
            {eyebrow}
          </p>
          <h2
            id="why-btop-heading"
            className="mt-4 font-serif text-[30px] leading-tight text-balance text-ink sm:text-[42px]"
          >
            {heading}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[16px] leading-relaxed text-muted sm:text-[17px]">{intro}</p>
        </div>

        <ol className="mt-12 grid gap-5 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {reasons.map((reason, index) => (
            <ReasonCard
              key={reason.title}
              number={index + 1}
              icon={reason.icon}
              title={reason.title}
              description={reason.description}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}
