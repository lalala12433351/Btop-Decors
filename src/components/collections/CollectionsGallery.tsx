"use client";

import { useState } from "react";
import type { Collection } from "@/lib/collections";
import CollectionTabs from "./CollectionTabs";
import CollectionFeature from "./CollectionFeature";
import CollectionThumbnail from "./CollectionThumbnail";

export default function CollectionsGallery({ collections }: { collections: Collection[] }) {
  const [activeId, setActiveId] = useState(collections[0].id);
  const active = collections.find((c) => c.id === activeId) ?? collections[0];

  return (
    <div>
      <CollectionTabs collections={collections} activeId={activeId} onSelect={setActiveId} />

      <div
        id="collection-panel"
        role="tabpanel"
        aria-labelledby={`tab-${active.id}`}
        className="mt-8 grid gap-5 sm:mt-10 lg:h-[clamp(27rem,56svh,34rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,29rem)]"
      >
        <CollectionFeature collection={active} />

        {/* Every category stays in the same place; the one on show is outlined */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-2 lg:grid-rows-3">
          {collections.map((collection) => (
            <CollectionThumbnail
              key={collection.id}
              collection={collection}
              isActive={collection.id === active.id}
              onSelect={setActiveId}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
