"use client";

import { useState } from "react";
import type { Collection } from "@/lib/collections";
import CollectionTabs from "./CollectionTabs";
import CollectionFeature from "./CollectionFeature";
import CollectionThumbnail from "./CollectionThumbnail";

export default function CollectionsGallery({ collections }: { collections: Collection[] }) {
  const [activeId, setActiveId] = useState(collections[0].id);
  const [photoIndex, setPhotoIndex] = useState(0);
  const active = collections.find((c) => c.id === activeId) ?? collections[0];
  const { photos } = active;
  const count = photos.length;

  const selectCategory = (id: string) => {
    setActiveId(id);
    setPhotoIndex(0);
  };

  // Two columns, or three on tablets when the photos fill whole rows. A lone last photo spans the row.
  const tabletThree = count % 3 === 0;
  const gridClass = `grid grid-cols-2 gap-4 ${tabletThree ? "sm:grid-cols-3" : ""} lg:grid-cols-2 ${
    count > 4 ? "lg:grid-rows-3" : count > 2 ? "lg:grid-rows-2" : "lg:grid-rows-1"
  }`;

  return (
    <div>
      <CollectionTabs collections={collections} activeId={activeId} onSelect={selectCategory} />

      <div
        id="collection-panel"
        role="tabpanel"
        aria-labelledby={`tab-${active.id}`}
        className="mt-8 grid gap-5 sm:mt-10 lg:h-[clamp(27rem,56svh,34rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,29rem)]"
      >
        <CollectionFeature name={active.name} photo={photos[photoIndex] ?? photos[0]} />

        {/* Photos of the category on show; the one in the large frame is outlined */}
        <div key={active.id} className={gridClass}>
          {photos.map((photo, index) => {
            const lone = count % 2 === 1 && index === count - 1;
            const size = lone
              ? `col-span-2 aspect-[8/3] ${tabletThree ? "sm:col-span-1 sm:aspect-[4/3] lg:col-span-2" : ""}`
              : "aspect-[4/3]";
            return (
              <CollectionThumbnail
                key={photo.image.src}
                photo={photo}
                isActive={index === photoIndex}
                onSelect={() => setPhotoIndex(index)}
                className={size}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
