import Image from "next/image";
import type { CollectionPhoto } from "@/lib/collections";

type CollectionThumbnailProps = {
  photo: CollectionPhoto;
  isActive: boolean;
  onSelect: () => void;
  className?: string;
};

/** Small photo of the category on show; clicking it puts that photo in the large frame. */
export default function CollectionThumbnail({ photo, isActive, onSelect, className = "" }: CollectionThumbnailProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`Show ${photo.caption}`}
      aria-pressed={isActive}
      className={`group relative cursor-pointer overflow-hidden rounded-md ring-primary-deep ring-offset-page transition hover:ring-2 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none lg:aspect-auto ${
        isActive ? "ring-2 ring-offset-2" : ""
      } ${className}`}
    >
      <Image
        src={photo.image.src}
        alt=""
        fill
        sizes="(min-width: 1024px) 15vw, (min-width: 640px) 33vw, 50vw"
        className="animate-[fade-in_400ms_ease-out] object-cover transition duration-500 group-hover:scale-105"
        style={{ objectPosition: photo.focus ?? "50% 50%" }}
      />
    </button>
  );
}
