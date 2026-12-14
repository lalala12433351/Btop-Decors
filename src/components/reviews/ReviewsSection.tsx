import { REVIEWS, REVIEWS_SECTION } from "@/lib/reviews";
import ReviewsCarousel from "./ReviewsCarousel";

export default function ReviewsSection() {
  const { heading, intro, googleUrl, ctaLabel } = REVIEWS_SECTION;

  if (REVIEWS.length === 0) return null;

  return (
    <section id="reviews" aria-labelledby="reviews-heading" className="section-space">
      <div className="mx-auto mb-12 max-w-4xl px-5 text-center sm:mb-16 sm:px-8">
        <h2 id="reviews-heading" className="type-heading text-[30px] leading-tight text-balance text-ink sm:text-[44px] xl:text-[52px]">
          {heading}
        </h2>
        <p className="mt-5 text-[16px] text-muted sm:text-[18px]">{intro}</p>
      </div>

      <ReviewsCarousel reviews={REVIEWS} />

      <div className="mt-14 flex justify-center px-5">
        <a
          href={googleUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-14 items-center rounded-full border border-primary px-8 text-[16px] font-medium text-ink transition hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-deep"
        >
          {ctaLabel}
        </a>
      </div>
    </section>
  );
}
