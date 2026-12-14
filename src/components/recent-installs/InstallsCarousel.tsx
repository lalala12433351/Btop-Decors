"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Install } from "@/lib/recent-installs";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/icons";
import InstallCard from "./InstallCard";

/** Horizontal, swipeable row of project cards with previous / next buttons. */
export default function InstallsCarousel({ installs }: { installs: Install[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateButtons = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setCanPrev(track.scrollLeft > 4);
    setCanNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateButtons();
    window.addEventListener("resize", updateButtons);
    return () => window.removeEventListener("resize", updateButtons);
  }, [updateButtons]);

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current;
    const card = track?.querySelector("article");
    if (!track || !card) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollBy({ left: direction * (card.clientWidth + gap), behavior: "smooth" });
  };

  const buttonClass =
    "flex size-14 items-center justify-center rounded-full border border-primary bg-white text-ink transition hover:bg-primary disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-deep";

  return (
    <div>
      <div
        ref={trackRef}
        onScroll={updateButtons}
        role="region"
        aria-label="Recent installs"
        tabIndex={0}
        className="-ml-5 mr-[calc(50%-50vw)] flex snap-x snap-mandatory gap-6 lg:gap-8 overflow-x-auto scroll-pl-5 pl-5 pr-5 pb-2 [scrollbar-width:none] sm:-ml-8 sm:scroll-pl-8 sm:pl-8 sm:pr-8 [&::-webkit-scrollbar]:hidden focus-visible:outline-none"
      >
        {installs.map((install) => (
          <InstallCard key={install.id} install={install} />
        ))}
      </div>

      <div className="mt-12 flex justify-end gap-4">
        <button
          type="button"
          onClick={() => scrollByCard(-1)}
          disabled={!canPrev}
          aria-label="Previous projects"
          className={buttonClass}
        >
          <ArrowLeftIcon className="size-5" />
        </button>
        <button
          type="button"
          onClick={() => scrollByCard(1)}
          disabled={!canNext}
          aria-label="Next projects"
          className={buttonClass}
        >
          <ArrowRightIcon className="size-5" />
        </button>
      </div>
    </div>
  );
}
