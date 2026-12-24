import { CONTACT } from "@/lib/contact";
import { FAQ_SECTION, FAQS } from "@/lib/faqs";

/** Questions that open on click. Built on <details>, so it works with the keyboard and without JavaScript. */
export default function FaqSection() {
  const { heading, intro } = FAQ_SECTION;

  return (
    <section id="faq" aria-labelledby="faq-heading" className="bg-white section-space">
      <div className="site-container grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-20 xl:gap-28">
        <div>
          <h2
            id="faq-heading"
            className="type-heading text-[30px] leading-tight text-balance text-ink sm:text-[44px] xl:text-[52px]"
          >
            {heading}
          </h2>
          <p className="mt-6 text-[16px] leading-relaxed text-muted sm:text-[18px]">{intro}</p>
          <a
            href={CONTACT.phone.href}
            className="mt-9 inline-flex h-14 items-center rounded-full border border-primary px-8 text-[16px] font-medium text-ink transition hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-deep"
          >
            {CONTACT.phone.label}
          </a>
        </div>

        <div className="border-b border-primary">
          {FAQS.map(({ question, answer }, i) => (
            // The shared name keeps one answer open at a time.
            <details key={question} name="faq" open={i === 0} className="faq-item group border-t border-primary">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-[18px] font-medium leading-snug text-ink transition hover:text-primary-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-deep sm:py-7 sm:text-[21px] [&::-webkit-details-marker]:hidden">
                {question}
                {/* Plus that turns into a minus when open */}
                <span aria-hidden="true" className="relative size-4 shrink-0 text-primary-deep">
                  <span className="absolute top-1/2 left-0 h-[1.5px] w-full -translate-y-1/2 bg-current" />
                  <span className="absolute top-0 left-1/2 h-full w-[1.5px] -translate-x-1/2 bg-current transition-transform duration-300 group-open:scale-y-0" />
                </span>
              </summary>
              <p className="max-w-2xl pr-10 pb-8 text-[16px] leading-relaxed text-muted sm:text-[17px]">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
