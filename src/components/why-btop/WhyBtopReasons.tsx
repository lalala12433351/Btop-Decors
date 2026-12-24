import Image from "next/image";
import { Case } from "@/components/ui/cases-with-infinite-scroll";
import { WHY_BTOP_REASONS } from "@/lib/why-btop";

/** Moving row of photo cards, one reason on each. */
export default function WhyBtopReasons() {
  return (
    <Case
      label="Reasons to choose Btop Decors"
      items={WHY_BTOP_REASONS.map(({ title, text, image, focus }) => ({
        id: title,
        content: (
          <article className="group">
            <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-primary/30">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                draggable={false}
                sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 82vw"
                className="object-cover transition duration-700 group-hover:scale-105"
                style={{ objectPosition: focus ?? "50% 50%" }}
              />
            </div>
            <h3 className="mt-6 type-heading text-[21px] leading-snug text-ink sm:text-[24px]">{title}</h3>
            <p className="mt-2.5 pr-4 text-[16px] leading-relaxed text-muted">{text}</p>
          </article>
        ),
      }))}
    />
  );
}
