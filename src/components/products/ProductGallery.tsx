import Image from "next/image";
import type { ProductImage } from "@/lib/products";

const frameClass = "group relative overflow-hidden rounded-md bg-primary/30";
const photoClass = "object-cover transition duration-700 ease-out group-hover:scale-110";

type ProductGalleryProps = {
  photos: ProductImage[];
  /** Put the large photo on the right instead of the left. */
  flip?: boolean;
};

/** One large photo with the others stacked beside it; on phones they sit in a row below. */
export default function ProductGallery({ photos: [main, ...others], flip }: ProductGalleryProps) {
  return (
    <div className={`grid gap-4 sm:gap-6 lg:gap-8 ${flip ? "lg:grid-cols-[2fr_3fr]" : "lg:grid-cols-[3fr_2fr]"}`}>
      <div className={`${frameClass} aspect-[4/3] lg:aspect-[5/4] ${flip ? "lg:order-last" : ""}`}>
        <Image
          src={main.image.src}
          alt={main.image.alt}
          fill
          sizes="(min-width: 1024px) 60vw, 100vw"
          className={photoClass}
          style={{ objectPosition: main.focus ?? "50% 50%" }}
        />
      </div>

      <div className="grid auto-cols-fr grid-flow-col gap-4 sm:gap-6 lg:auto-rows-fr lg:grid-flow-row lg:gap-8">
        {others.map(({ image, focus }) => (
          <div key={image.src} className={`${frameClass} aspect-square sm:aspect-[4/3] lg:aspect-auto`}>
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 1024px) 40vw, 50vw"
              className={photoClass}
              style={{ objectPosition: focus ?? "50% 50%" }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
