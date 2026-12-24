import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import { TRADE_COMMERCIAL } from "@/lib/trade-partners";
import SectionHeading from "./SectionHeading";

/** Each range gets a full row: a large photo beside its details, swapping sides row by row. */
export default function TradeCommercial() {
  const { heading, headingAccent, intro, items, cta } = TRADE_COMMERCIAL;

  return (
    <section aria-labelledby="commercial-heading" className="bg-primary section-space">
      <div className="site-container">
        <SectionHeading id="commercial-heading" heading={heading} accent={headingAccent} intro={intro} onSand />
        <ul className="mt-14 space-y-20 sm:mt-20 lg:space-y-28">
          {items.map(({ title, text, uses, image, focus }, i) => {
            const photoRight = i % 2 === 1;
            // Never show an empty photo frame to real visitors.
            const showFrame = Boolean(image) || process.env.NODE_ENV !== "production";

            return (
              <li
                key={title}
                className={`grid items-center gap-9 lg:gap-16 xl:gap-24 ${
                  showFrame ? (photoRight ? "lg:grid-cols-[5fr_7fr]" : "lg:grid-cols-[7fr_5fr]") : ""
                }`}
              >
                {showFrame && (
                  <div
                    className={`relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl bg-cream/50 ${
                      photoRight ? "lg:order-last" : ""
                    }`}
                  >
                    {image ? (
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(min-width: 1024px) 58vw, 100vw"
                        className="object-cover"
                        style={{ objectPosition: focus ?? "50% 50%" }}
                      />
                    ) : (
                      <span className="absolute inset-4 flex items-center justify-center rounded-xl border border-dashed border-primary-deep/50 text-[15px] text-ink/70 sm:inset-6 sm:text-[16px]">
                        Photo of {title}
                      </span>
                    )}
                  </div>
                )}

                <div>
                  <h3 className="type-heading text-[28px] leading-tight text-balance text-ink sm:text-[38px] xl:text-[44px]">
                    {title}
                  </h3>
                  <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-ink/80 sm:text-[18px]">{text}</p>
                  <ul aria-label={`${title}: at a glance`} className="mt-9 flex flex-wrap gap-3">
                    {uses.map((use) => (
                      <li key={use} className="rounded-full border border-ink/30 px-4 py-2 text-[14px] text-ink">
                        {use}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-20 flex flex-col gap-9 border-t border-ink/20 pt-14 md:flex-row md:items-center md:justify-between lg:mt-28 lg:pt-16">
          <div>
            <h3 className="type-heading text-[26px] leading-tight text-balance text-ink sm:text-[34px]">{cta.heading}</h3>
            <p className="mt-4 text-[16px] leading-relaxed text-ink/80 sm:text-[18px]">{cta.text}</p>
          </div>
          <Link
            href={cta.href}
            className="inline-flex h-14 w-fit shrink-0 items-center gap-3 rounded-full bg-ink px-8 text-[16px] font-medium text-white transition hover:bg-ink/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            {cta.label}
            <ArrowRightIcon className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
