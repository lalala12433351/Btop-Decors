import ConsultationButton from "@/components/consultation/ConsultationButton";

type PageClosingProps = {
  heading: string;
  /** Second part of the heading, shown in sand. */
  headingAccent: string;
  text: string;
  ctaLabel: string;
};

/** Dark band at the end of a page with a button that opens the consultation form. */
export default function PageClosing({ heading, headingAccent, text, ctaLabel }: PageClosingProps) {
  return (
    <section aria-labelledby="closing-heading" className="bg-ink section-space">
      <div className="mx-auto flex max-w-4xl flex-col items-center px-5 text-center sm:px-8">
        <h2
          id="closing-heading"
          className="type-heading text-[30px] leading-tight text-balance text-white sm:text-[44px] xl:text-[52px]"
        >
          {heading} <span className="text-primary">{headingAccent}</span>
        </h2>
        <p className="mt-6 max-w-2xl text-[16px] leading-relaxed text-pretty text-white/75 sm:text-[18px]">{text}</p>
        <ConsultationButton className="mt-11 inline-flex h-14 items-center rounded-full bg-primary px-9 text-[16px] font-medium text-ink transition hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
          {ctaLabel}
        </ConsultationButton>
      </div>
    </section>
  );
}
