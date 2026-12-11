import Link from "next/link";
import { RECENT_INSTALLS, RECENT_INSTALLS_SECTION } from "@/lib/recent-installs";
import InstallsCarousel from "./InstallsCarousel";

export default function RecentInstallsSection() {
  const { eyebrow, heading, intro, ctaLabel, ctaHref } = RECENT_INSTALLS_SECTION;

  return (
    <section aria-labelledby="recent-installs-heading" className="overflow-hidden py-4 sm:py-8">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium uppercase tracking-[0.24em] text-primary-deep">
              {eyebrow}
            </p>
            <h2
              id="recent-installs-heading"
              className="mt-4 font-serif text-[30px] leading-tight text-balance text-ink sm:text-[44px]"
            >
              {heading}
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-muted sm:text-[17px]">{intro}</p>
          </div>
          <Link
            href={ctaHref}
            className="inline-flex h-12 w-fit shrink-0 items-center rounded-[3px] bg-ink px-6 text-[14px] font-medium uppercase tracking-[0.14em] text-white transition hover:bg-ink/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-deep"
          >
            {ctaLabel}
          </Link>
        </div>

        <InstallsCarousel installs={RECENT_INSTALLS} />
      </div>
    </section>
  );
}
