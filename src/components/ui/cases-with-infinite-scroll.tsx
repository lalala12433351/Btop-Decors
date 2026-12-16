"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";

const STEP_MS = 2500;

type CaseProps = {
  /** Read out by screen readers in place of a heading. */
  label: string;
  items: { id: string; content: ReactNode }[];
};

/**
 * Row of cards that keeps moving on by one and loops without end, also while the mouse is over it.
 * After a swipe or drag it carries on from the card it was left at. It only waits for keyboard focus.
 */
export function Case({ label, items }: CaseProps) {
  const [api, setApi] = useState<CarouselApi>();

  useEffect(() => {
    if (!api || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = api.rootNode();
    let timer: ReturnType<typeof setInterval> | undefined;
    let onScreen = false;

    const stop = () => clearInterval(timer);
    const start = () => {
      stop();
      if (!onScreen) return;
      timer = setInterval(() => {
        const focusedByKeyboard = root.closest('[aria-roledescription="carousel"]')?.matches(":focus-visible");
        if (!focusedByKeyboard && !document.hidden) api.scrollNext();
      }, STEP_MS);
    };

    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      start();
    });
    observer.observe(root);
    api.on("pointerDown", stop).on("pointerUp", start);

    return () => {
      stop();
      observer.disconnect();
      api.off("pointerDown", stop).off("pointerUp", start);
    };
  }, [api]);

  return (
    <Carousel
      setApi={setApi}
      opts={{ loop: true, align: "start", duration: 40 }}
      aria-label={label}
      className="w-full rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-deep"
    >
      <CarouselContent className="sm:-ml-6">
        {items.map(({ id, content }) => (
          <CarouselItem key={id} className="basis-[82%] sm:basis-1/2 sm:pl-6 lg:basis-1/3 xl:basis-1/4">
            {content}
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
}
