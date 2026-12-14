import { CONTACT } from "@/lib/contact";

const linkClass = "font-medium text-ink underline decoration-primary underline-offset-4 hover:decoration-ink";

/** Phone and email shown next to an enquiry form. */
export default function TalkFirst() {
  return (
    <div className="mt-10 max-w-xl border-t border-primary pt-8">
      <h3 className="type-heading text-[24px] leading-snug text-ink">Prefer to talk first?</h3>
      <p className="mt-3 text-[16px] leading-relaxed text-muted sm:text-[17px]">
        Call us on{" "}
        <a href={CONTACT.phone.href} className={`${linkClass} whitespace-nowrap`}>
          {CONTACT.phone.label}
        </a>{" "}
        or write to{" "}
        <a href={`mailto:${CONTACT.email}`} className={linkClass}>
          {CONTACT.email}
        </a>
        .
      </p>
    </div>
  );
}
