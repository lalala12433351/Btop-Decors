import Image from "next/image";
import { images } from "@/lib/images";

/** Photo behind the hero, darkened so the white heading stays readable. */
export default function HeroBackground() {
  const { src, alt } = images.hero.background;
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      {/* On tall screens the wide photo is cropped to fit the height, so it needs about 1.9x that height in width */}
      <Image
        src={src}
        alt={alt}
        fill
        preload
        decoding="sync" // draw it together with the heading instead of a moment later
        sizes="(max-aspect-ratio: 19/10) 190vh, 100vw"
        className="object-cover object-[52%_50%]"
      />
      {/* Light tint over the whole photo, then darker towards the bottom where the text sits */}
      <div className="absolute inset-0 bg-[#1b1410]/25" />
      <div className="absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-t from-[#1b1410]/90 via-[#1b1410]/55 via-40% to-transparent" />
    </div>
  );
}
