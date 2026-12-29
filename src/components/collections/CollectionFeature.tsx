import Image from "next/image";
import type { CollectionPhoto } from "@/lib/collections";

/** Large image for the photo on show, with the category tag and the photo's caption. */
export default function CollectionFeature({ name, photo }: { name: string; photo: CollectionPhoto }) {
  return (
    <figure className="relative h-full min-h-[260px] overflow-hidden rounded-md sm:min-h-[360px] lg:min-h-0">
      <Image
        key={photo.image.src}
        src={photo.image.src}
        alt={photo.image.alt}
        fill
        sizes="(min-width: 1024px) 75vw, 100vw"
        className="animate-[fade-in_400ms_ease-out] object-cover"
        style={{ objectPosition: photo.focus ?? "50% 50%" }}
      />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/70 to-transparent" />
      <span className="absolute top-4 left-4 rounded-[3px] border border-white/20 bg-black/55 px-3 py-1.5 text-[13px] font-medium uppercase tracking-[0.22em] text-white backdrop-blur-sm sm:top-5 sm:left-5">
        {name}
      </span>
      <figcaption className="absolute inset-x-5 bottom-5 type-heading text-[22px] leading-snug text-white sm:inset-x-8 sm:bottom-7 sm:text-[28px]">
        {photo.caption}
      </figcaption>
    </figure>
  );
}
