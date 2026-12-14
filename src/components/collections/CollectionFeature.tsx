import Image from "next/image";
import type { Collection } from "@/lib/collections";

/** Large image for the selected category with its tag and caption. */
export default function CollectionFeature({ collection }: { collection: Collection }) {
  return (
    <figure className="relative h-full min-h-[260px] overflow-hidden rounded-md sm:min-h-[360px] lg:min-h-0">
      <Image
        key={collection.id}
        src={collection.image.src}
        alt={collection.image.alt}
        fill
        sizes="(min-width: 1024px) 75vw, 100vw"
        className="animate-[fade-in_400ms_ease-out] object-cover"
        style={{ objectPosition: collection.focus ?? "50% 50%" }}
      />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/70 to-transparent" />
      <span className="absolute top-4 left-4 rounded-[3px] border border-white/20 bg-black/55 px-3 py-1.5 text-[12px] font-medium uppercase tracking-[0.22em] text-white backdrop-blur-sm sm:top-5 sm:left-5 sm:text-[13px]">
        {collection.name}
      </span>
      <figcaption className="absolute inset-x-5 bottom-5 type-heading text-[22px] leading-snug text-white sm:inset-x-8 sm:bottom-7 sm:text-[28px]">
        {collection.title}
      </figcaption>
    </figure>
  );
}
