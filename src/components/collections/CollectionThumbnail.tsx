import Image from "next/image";
import type { Collection } from "@/lib/collections";

type CollectionThumbnailProps = {
  collection: Collection;
  onSelect: (id: string) => void;
};

/** Small preview of another category; clicking it switches the gallery to that category. */
export default function CollectionThumbnail({ collection, onSelect }: CollectionThumbnailProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(collection.id)}
      aria-label={`Show ${collection.name}`}
      className="group relative aspect-[16/9] lg:aspect-auto overflow-hidden rounded-md ring-primary-deep transition hover:ring-2 focus-visible:ring-2 focus-visible:outline-none"
    >
      <Image
        src={collection.image.src}
        alt=""
        fill
        sizes="(min-width: 1024px) 22vw, 33vw"
        className="object-cover transition duration-500 group-hover:scale-105"
        style={{ objectPosition: collection.focus ?? "50% 50%" }}
      />
      <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/65 to-transparent px-3 pt-6 pb-2 text-left text-[13px] font-medium text-white">
        {collection.name}
      </span>
    </button>
  );
}
