import Image from "next/image";
import { ArrowRightIcon } from "@/components/icons";
import { TRADE_HERO } from "@/lib/trade-partners";

export default function TradeHero() {
  const { heading, headingAccent, intro, ctaLabel, ctaHref, image, focus } = TRADE_HERO;

  return (
    <section aria-labelledby="trade-heading" className="bg-ink">
      <div className="grid lg:min-h-[min(848px,100svh)] lg:grid-cols-2">
        <div className="flex flex-col justify-center px-(--site-gutter) pt-[calc(var(--nav-height)+4rem)] pb-16 sm:pt-[calc(var(--nav-height)+6rem)] sm:pb-24 lg:pr-16 lg:pl-(--site-edge) xl:pr-24">
          <h1
            id="trade-heading"
            className="type-heading text-[40px] leading-[1.1] text-balance text-white sm:text-[60px] xl:text-[72px]"
          >
            {heading} <span className="block text-primary">{headingAccent}</span>
          </h1>
          <p className="mt-8 max-w-xl text-[17px] leading-relaxed text-white/75 sm:text-[20px]">{intro}</p>
          <a
            href={ctaHref}
            className="mt-12 inline-flex h-14 w-fit items-center gap-3 rounded-full bg-primary px-8 text-[16px] font-medium text-ink transition hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {ctaLabel}
            <ArrowRightIcon className="size-4" />
          </a>
        </div>
        <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            preload
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
            style={{ objectPosition: focus }}
          />
        </div>
      </div>
    </section>
  );
}
