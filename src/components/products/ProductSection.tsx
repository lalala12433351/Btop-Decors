import ConsultationButton from "@/components/consultation/ConsultationButton";
import { ArrowRightIcon } from "@/components/icons";
import type { Product } from "@/lib/products";
import ProductGallery from "./ProductGallery";

type ProductSectionProps = {
  product: Product;
  /** Position on the page: alternates the background and the side of the large photo. */
  index: number;
};

export default function ProductSection({ product, index }: ProductSectionProps) {
  const { id, name, description, ctaLabel, photos } = product;
  const isEven = index % 2 === 0;

  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`section-space ${isEven ? "bg-cream" : ""}`}>
      <div className="site-container">
        <div className="mb-12 grid gap-6 sm:mb-16 lg:grid-cols-2 lg:gap-20">
          <h2
            id={`${id}-heading`}
            className="type-heading text-[36px] leading-tight text-ink sm:text-[52px] xl:text-[64px]"
          >
            {name}
          </h2>
          <div className="lg:pt-3">
            <p className="max-w-2xl text-[16px] leading-relaxed text-pretty text-muted sm:text-[18px]">{description}</p>
            <ConsultationButton className="group relative after:absolute after:inset-x-0 after:-inset-y-2 mt-7 inline-flex items-center gap-3 border-b border-primary pb-1.5 text-[16px] font-medium text-ink transition hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-deep">
              {ctaLabel}
              <ArrowRightIcon className="size-4 transition group-hover:translate-x-1" />
            </ConsultationButton>
          </div>
        </div>

        <ProductGallery photos={photos} flip={!isEven} />
      </div>
    </section>
  );
}
