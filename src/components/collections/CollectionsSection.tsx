import Link from "next/link";
import { COLLECTIONS, COLLECTIONS_SECTION } from "@/lib/collections";
import CollectionsGallery from "./CollectionsGallery";

export default function CollectionsSection() {
  const { heading, ctaLabel, ctaHref } = COLLECTIONS_SECTION;

  return (
    <section id="collections" aria-labelledby="collections-heading" className="section-space">
      <div className="site-container">
        <div className="mb-10 flex flex-col gap-8 sm:mb-16 md:flex-row md:items-center md:justify-between">
          <h2
            id="collections-heading"
            className="type-heading text-[30px] leading-tight text-ink sm:text-[44px] xl:text-[52px]"
          >
            {heading}
          </h2>
          <Link
            href={ctaHref}
            className="inline-flex h-14 w-fit shrink-0 items-center rounded-[3px] bg-ink px-8 text-[14px] font-medium uppercase tracking-[0.14em] text-white transition hover:bg-ink/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-deep"
          >
            {ctaLabel}
          </Link>
        </div>

        <CollectionsGallery collections={COLLECTIONS} exploreHref={ctaHref} exploreLabel={ctaLabel} />
      </div>
    </section>
  );
}
