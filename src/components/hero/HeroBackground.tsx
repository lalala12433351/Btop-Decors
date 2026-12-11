import Image from "next/image";
import { images } from "@/lib/images";

/** Full-bleed photo with overlays so white text and the form stay readable. */
export default function HeroBackground() {
  const { src, alt } = images.hero.background;
  return (
    <div className="absolute inset-0 -z-10">
      <Image
        src={src}
        alt={alt}
        fill
        preload
        sizes="100vw"
        className="object-cover object-[50%_55%]"
      />
      <div className="absolute inset-0 bg-linear-to-r from-[#1b1410]/85 via-[#1b1410]/55 to-[#1b1410]/25" />
      <div className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-[#1b1410]/60 to-transparent" />
    </div>
  );
}
