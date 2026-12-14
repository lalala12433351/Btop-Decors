"use client";

import { useSyncExternalStore, type ReactNode } from "react";

const SOLID_AFTER = 24; // pixels scrolled before the navbar gets its cream background

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

/**
 * Sits on top of the first section: see-through at the top of the page, cream once scrolled or
 * while the mobile menu is open. The see-through state is styled with the `nav-*` variants in globals.css.
 * The first section of every page must leave room with `--nav-height`. Pass `onLight` when it is light.
 */
export default function NavbarShell({ children, onLight }: { children: ReactNode; onLight?: boolean }) {
  const scrolled = useSyncExternalStore(
    subscribe,
    () => window.scrollY > SOLID_AFTER,
    () => false,
  );

  return (
    <header
      data-solid={scrolled || undefined}
      data-on-light={onLight || undefined}
      className="site-nav sticky top-0 z-30 -mb-[calc(var(--nav-height)+1px)] border-b border-primary/40 bg-cream/95 backdrop-blur transition-colors duration-300 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:-z-10 before:h-32 before:bg-linear-to-b before:from-[#1b1410]/70 before:to-transparent before:opacity-0 before:transition-opacity before:duration-300 nav-top:border-transparent nav-top:bg-transparent nav-top:backdrop-blur-none nav-clear:before:opacity-100"
    >
      {children}
    </header>
  );
}
