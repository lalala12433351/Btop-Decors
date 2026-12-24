"use client";

import * as React from "react";
import useEmblaCarousel, { type UseEmblaCarouselType } from "embla-carousel-react";
import { cn } from "@/lib/utils";

/** shadcn/ui carousel, kept to the parts this site uses. Cards can be swiped, dragged or moved with the arrow keys. */
export type CarouselApi = UseEmblaCarouselType[1];
type CarouselOptions = Parameters<typeof useEmblaCarousel>[0];

const CarouselContext = React.createContext<ReturnType<typeof useEmblaCarousel>[0] | null>(null);

type CarouselProps = React.ComponentProps<"div"> & {
  opts?: CarouselOptions;
  setApi?: (api: CarouselApi) => void;
};

export function Carousel({ opts, setApi, className, children, ...props }: CarouselProps) {
  const [viewportRef, api] = useEmblaCarousel(opts);

  React.useEffect(() => {
    if (api) setApi?.(api);
  }, [api, setApi]);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    if (event.key === "ArrowLeft") api?.scrollPrev();
    else api?.scrollNext();
  };

  return (
    <CarouselContext.Provider value={viewportRef}>
      <div
        role="region"
        aria-roledescription="carousel"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className={cn("relative", className)}
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  );
}

export function CarouselContent({ className, ...props }: React.ComponentProps<"div">) {
  const viewportRef = React.useContext(CarouselContext);
  return (
    <div ref={viewportRef} className="cursor-grab overflow-hidden active:cursor-grabbing">
      <div className={cn("-ml-4 flex touch-pan-y", className)} {...props} />
    </div>
  );
}

export function CarouselItem({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="group"
      aria-roledescription="slide"
      className={cn("min-w-0 shrink-0 grow-0 basis-full pl-4", className)}
      {...props}
    />
  );
}
