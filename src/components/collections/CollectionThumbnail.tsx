import Image from "next/image";
import type { Collection } from "@/lib/collections";

type CollectionThumbnailProps = {
  collection: Collection;
  isActive: boolean;
  onSelect: (id: string) => void;
};

/** Small preview of a category; clicking it switches the gallery to that category. */
export default function CollectionThumbnail({ collection, isActive, onSelect }: CollectionThumbnailProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(collection.id)}
      aria-label={`Show ${collection.name}`}
      aria-pressed={isActive}
      className={`group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-md ring-primary-deep ring-offset-page transition hover:ring-2 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none lg:aspect-auto ${
        isActive ? "ring-2 ring-offset-2" : ""
      }`}
    >
      <Image
        src={collection.image.src}
        alt=""
        fill
        sizes="(min-width: 1024px) 15vw, (min-width: 640px) 33vw, 50vw"
        className="object-cover transition duration-500 group-hover:scale-105"
        style={{ objectPosition: collection.focus ?? "50% 50%" }}
      />
      <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/65 to-transparent px-3 pt-6 pb-2 text-left text-[13px] font-medium text-white">
        {collection.name}
      </span>
    </button>
  );
}
