import ConsultationForm from "@/components/consultation-form/ConsultationForm";
import { CONTACT, CONTACT_PAGE } from "@/lib/contact";

const linkClass =
  "-my-2.5 inline-block py-2.5 underline decoration-transparent underline-offset-8 transition hover:decoration-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-deep";

/** Page heading and contact details, with the enquiry form beside them. */
export default function ContactSection() {
  const { heading, headingAccent, intro } = CONTACT_PAGE;

  return (
    <section aria-labelledby="contact-heading" className="bg-cream">
      <div className="site-container grid gap-14 pt-[calc(var(--nav-height)+4rem)] pb-20 sm:pb-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] lg:items-center lg:gap-20 lg:pt-[calc(var(--nav-height)+5rem)] xl:gap-28">
        <div>
          <h1
            id="contact-heading"
            className="type-heading text-[44px] leading-[1.1] text-ink sm:text-[64px] xl:text-[80px]"
          >
            {heading} <span className="text-primary-deep">{headingAccent}</span>
          </h1>
          <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-pretty text-muted sm:text-[18px]">{intro}</p>

          <dl className="mt-10 max-w-xl border-t border-primary">
            <Detail label="Call">
              <a href={CONTACT.phone.href} className={linkClass}>
                {CONTACT.phone.label}
              </a>
            </Detail>
            <Detail label="Email">
              <a href={`mailto:${CONTACT.email}`} className={linkClass}>
                {CONTACT.email}
              </a>
            </Detail>
          </dl>
        </div>

        <ConsultationForm />
      </div>
    </section>
  );
}

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1 border-b border-primary py-5 sm:flex-row sm:items-baseline sm:gap-10">
      <dt className="w-20 shrink-0 text-[15px] text-muted">{label}</dt>
      <dd className="type-heading text-[18px] text-ink sm:text-[21px]">{children}</dd>
    </div>
  );
}
