"use client";

import { useEffect, useRef, useState } from "react";

type HeroVideoProps = {
  src: string;
  /** Narrower crop, used when the `portrait` media query matches. */
  portraitSrc: string;
  portrait: string;
  className?: string;
};

/**
 * Silent looping video that fades in over the hero photo once it plays. Until then, or if it can't play,
 * the photo stays. Visitors who ask for less motion or less data never download it.
 */
export default function HeroVideo({ src, portraitSrc, portrait, className = "" }: HeroVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || connection?.saveData) return;

    const upright = window.matchMedia(portrait);
    const load = () => {
      video.src = upright.matches ? portraitSrc : src;
    };
    load();
    upright.addEventListener("change", load);

    // Only play while the hero is on screen. A refused play() just leaves the photo showing.
    let visible = false;
    const play = () => {
      if (visible) video.play().catch(() => {});
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) play();
      else video.pause();
    });
    observer.observe(video);
    video.addEventListener("canplay", play);

    return () => {
      upright.removeEventListener("change", load);
      video.removeEventListener("canplay", play);
      observer.disconnect();
      video.pause();
    };
  }, [src, portraitSrc, portrait]);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden
      tabIndex={-1}
      onPlaying={() => setPlaying(true)}
      className={`${className} transition-opacity duration-1000 ${playing ? "opacity-100" : "opacity-0"}`}
    />
  );
}
