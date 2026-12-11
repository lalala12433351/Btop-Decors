import Link from "next/link";
import { COLLECTIONS, COLLECTIONS_SECTION } from "@/lib/collections";
import CollectionsGallery from "./CollectionsGallery";

export default function CollectionsSection() {
  const { heading, ctaLabel, ctaHref } = COLLECTIONS_SECTION;

  return (
    <section aria-labelledby="collections-heading" className="py-4 sm:py-8">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-8 flex flex-col gap-5 sm:mb-10 md:flex-row md:items-center md:justify-between">
          <h2
            id="collections-heading"
            className="font-serif text-[30px] leading-tight text-ink sm:text-[44px]"
          >
            {heading}
          </h2>
          <Link
            href={ctaHref}
            className="inline-flex h-12 w-fit shrink-0 items-center rounded-[3px] bg-ink px-6 text-[14px] font-medium uppercase tracking-[0.14em] text-white transition hover:bg-ink/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-deep"
          >
            {ctaLabel}
          </Link>
        </div>

        <CollectionsGallery collections={COLLECTIONS} exploreHref={ctaHref} exploreLabel={ctaLabel} />
      </div>
    </section>
  );
}
