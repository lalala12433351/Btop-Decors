"use client";

import { useRef } from "react";
import type { Collection } from "@/lib/collections";

type CollectionTabsProps = {
  collections: Collection[];
  activeId: string;
  onSelect: (id: string) => void;
};

/** Horizontal tab bar; scrolls sideways on small screens. Arrow keys move between tabs. */
export default function CollectionTabs({ collections, activeId, onSelect }: CollectionTabsProps) {
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (event: React.KeyboardEvent, index: number) => {
    const last = collections.length - 1;
    let next: number | null = null;
    if (event.key === "ArrowRight") next = index === last ? 0 : index + 1;
    if (event.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = last;
    if (next === null) return;
    event.preventDefault();
    onSelect(collections[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="border-b border-primary">
      <div
        role="tablist"
        aria-label="Interior categories"
        className="-mb-px flex gap-8 overflow-x-auto pr-8 [mask-image:linear-gradient(to_right,black_85%,transparent)] md:pr-0 md:[mask-image:none] [scrollbar-width:none] sm:gap-12 xl:gap-16 [&::-webkit-scrollbar]:hidden"
      >
        {collections.map((collection, index) => {
          const isActive = collection.id === activeId;
          return (
            <button
              key={collection.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              id={`tab-${collection.id}`}
              role="tab"
              type="button"
              aria-selected={isActive}
              aria-controls="collection-panel"
              tabIndex={isActive ? 0 : -1}
              onClick={() => onSelect(collection.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`shrink-0 whitespace-nowrap border-b-2 pb-5 text-[16px] transition sm:text-[18px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-deep ${
                isActive
                  ? "border-primary-deep text-primary-deep"
                  : "border-transparent text-ink hover:text-primary-deep"
              }`}
            >
              {collection.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
