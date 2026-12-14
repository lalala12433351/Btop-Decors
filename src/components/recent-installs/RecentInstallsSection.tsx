import Link from "next/link";
import { RECENT_INSTALLS, RECENT_INSTALLS_SECTION } from "@/lib/recent-installs";
import InstallsCarousel from "./InstallsCarousel";

export default function RecentInstallsSection() {
  const { heading, intro, ctaLabel, ctaHref } = RECENT_INSTALLS_SECTION;

  return (
    <section id="recent-installs" aria-labelledby="recent-installs-heading" className="overflow-hidden section-space">
      <div className="site-container">
        <div className="mb-12 flex flex-col gap-8 sm:mb-16 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2
              id="recent-installs-heading"
              className="type-heading text-[30px] leading-tight text-balance text-ink sm:text-[44px] xl:text-[52px]"
            >
              {heading}
            </h2>
            <p className="mt-6 text-[16px] leading-relaxed text-muted sm:text-[17px]">{intro}</p>
          </div>
          <Link
            href={ctaHref}
            className="inline-flex h-14 w-fit shrink-0 items-center rounded-[3px] bg-ink px-8 text-[14px] font-medium uppercase tracking-[0.14em] text-white transition hover:bg-ink/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-deep"
          >
            {ctaLabel}
          </Link>
        </div>

        <InstallsCarousel installs={RECENT_INSTALLS} />
      </div>
    </section>
  );
}
