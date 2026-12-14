"use client";

import { useState } from "react";
import type { Collection } from "@/lib/collections";
import CollectionTabs from "./CollectionTabs";
import CollectionFeature from "./CollectionFeature";
import CollectionThumbnail from "./CollectionThumbnail";
import ExploreCard from "./ExploreCard";

type CollectionsGalleryProps = {
  collections: Collection[];
  exploreHref: string;
  exploreLabel: string;
};

export default function CollectionsGallery({
  collections,
  exploreHref,
  exploreLabel,
}: CollectionsGalleryProps) {
  const [activeId, setActiveId] = useState(collections[0].id);
  const activeIndex = collections.findIndex((c) => c.id === activeId);
  const active = collections[activeIndex];

  // The next three categories (wrapping round) fill the side column.
  const upNext = [1, 2, 3].map((offset) => collections[(activeIndex + offset) % collections.length]);

  return (
    <div>
      <CollectionTabs collections={collections} activeId={activeId} onSelect={setActiveId} />

      <div
        id="collection-panel"
        role="tabpanel"
        aria-labelledby={`tab-${active.id}`}
        className="mt-8 grid gap-5 sm:mt-10 lg:h-[clamp(27rem,56svh,34rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,260px)] lg:gap-6"
      >
        <CollectionFeature collection={active} />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-1 lg:grid-rows-4 lg:gap-4">
          {upNext.map((collection) => (
            <CollectionThumbnail key={collection.id} collection={collection} onSelect={setActiveId} />
          ))}
          <ExploreCard href={exploreHref} label={exploreLabel} />
        </div>
      </div>
    </div>
  );
}
