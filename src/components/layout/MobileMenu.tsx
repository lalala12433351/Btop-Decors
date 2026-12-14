"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { NAV_LINKS } from "@/lib/navigation";
import { CloseIcon, MenuIcon } from "@/components/icons";

/** Menu button and dropdown shown on phones and tablets. */
export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((prev) => !prev)}
        className="flex size-11 items-center justify-center rounded-full border border-primary text-ink transition hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-deep nav-light:border-ink/50 nav-light:hover:bg-ink nav-light:hover:text-white nav-clear:text-white nav-clear:hover:text-ink nav-clear:focus-visible:outline-white"
      >
        {open ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
      </button>

      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-primary/40 bg-cream px-5 py-2 shadow-[0_24px_40px_-24px_rgba(42,36,32,0.45)] sm:px-8"
      >
        <ul>
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href} className="border-b border-primary/30 last:border-b-0">
              <Link href={href} onClick={close} className="block py-4 text-[17px] text-ink">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
