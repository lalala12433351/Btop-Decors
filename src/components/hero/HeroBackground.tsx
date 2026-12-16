import { getImageProps } from "next/image";
import { HERO } from "@/lib/hero";
import { images } from "@/lib/images";
import HeroVideo from "./HeroVideo";

const PORTRAIT = "(max-aspect-ratio: 4/5)";

/** Photo behind the hero with a video fading in over it, darkened so the heading stays readable. Upright phones get narrower crops. */
export default function HeroBackground() {
  const { background, backgroundPortrait } = images.hero;

  // The photo fills the height of tall screens, so its width follows from that height.
  const portrait = getImageProps({ ...backgroundPortrait, sizes: "82vh" }).props;
  const landscape = getImageProps({
    ...background,
    sizes: "(max-aspect-ratio: 19/10) 190vh, 100vw",
    loading: "eager",
    fetchPriority: "high",
    decoding: "sync", // draw it together with the heading instead of a moment later
  }).props;

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      <picture>
        <source media={PORTRAIT} srcSet={portrait.srcSet} sizes={portrait.sizes} />
        {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes with the props */}
        <img {...landscape} className="absolute inset-0 size-full object-cover object-[52%_50%]" />
      </picture>
      <HeroVideo {...HERO.video} portrait={PORTRAIT} className="absolute inset-0 size-full object-cover object-[52%_50%]" />
      {/* Light tint over the whole picture, then darker towards the bottom where the text sits */}
      <div className="absolute inset-0 bg-[#1b1410]/25" />
      <div className="absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-t from-[#1b1410]/90 via-[#1b1410]/55 via-40% to-transparent" />
    </div>
  );
}
