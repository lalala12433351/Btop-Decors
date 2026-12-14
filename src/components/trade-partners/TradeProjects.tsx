import Image from "next/image";
import { TRADE_PROJECTS } from "@/lib/trade-partners";
import SectionHeading from "./SectionHeading";

export default function TradeProjects() {
  const { heading, intro, items } = TRADE_PROJECTS;

  return (
    <section aria-labelledby="projects-heading" className="bg-cream section-space">
      <div className="site-container">
        <SectionHeading id="projects-heading" heading={heading} intro={intro} />
        <ul className="mt-12 grid gap-14 sm:mt-16 md:grid-cols-3 md:gap-8 xl:gap-12">
          {items.map(({ title, text, image, focus }) => (
            <li key={title} className="group">
              <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-primary/30 md:aspect-[4/5]">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition duration-700 ease-out group-hover:scale-110"
                  style={{ objectPosition: focus ?? "50% 50%" }}
                />
              </div>
              <h3 className="mt-7 type-heading text-[26px] leading-snug text-ink sm:text-[30px]">{title}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-muted sm:text-[17px]">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
