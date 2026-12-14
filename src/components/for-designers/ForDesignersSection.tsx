import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, CheckIcon } from "@/components/icons";
import { FOR_DESIGNERS } from "@/lib/for-designers";

export default function ForDesignersSection() {
  const { heading, intro, points, ctaLabel, ctaHref, image, focus } = FOR_DESIGNERS;

  return (
    <section id="for-designers" aria-labelledby="for-designers-heading" className="bg-primary">
      <div className="grid lg:grid-cols-2">
        <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:order-last lg:aspect-auto lg:min-h-[640px] xl:min-h-[760px]">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
            style={{ objectPosition: focus }}
          />
        </div>

        <div className="flex flex-col justify-center px-(--site-gutter) section-space lg:pr-16 lg:pl-(--site-edge) xl:pr-24">
          <h2
            id="for-designers-heading"
            className="type-heading text-[30px] leading-tight text-balance text-ink sm:text-[44px] xl:text-[56px]"
          >
            {heading}
          </h2>
          <p className="mt-7 max-w-xl text-[16px] leading-relaxed text-ink/80 sm:text-[18px]">{intro}</p>

          <ul className="mt-10 space-y-5">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-[15px] leading-relaxed text-ink sm:text-[16px]">
                <CheckIcon className="mt-1 size-4 shrink-0" />
                {point}
              </li>
            ))}
          </ul>

          <Link
            href={ctaHref}
            className="mt-12 inline-flex h-14 w-fit items-center gap-3 rounded-[3px] bg-ink px-8 text-[14px] font-medium uppercase tracking-[0.14em] text-white transition hover:bg-ink/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            {ctaLabel}
            <ArrowRightIcon className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
