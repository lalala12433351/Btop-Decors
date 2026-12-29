import Image from "next/image";
import Link from "next/link";
import { images } from "@/lib/images";
import { NAV_LINKS } from "@/lib/navigation";
import MobileMenu from "./MobileMenu";
import NavbarShell from "./NavbarShell";

type NavbarProps = {
  /** Set when the first section of the page is light, so the see-through navbar uses dark text. */
  onLight?: boolean;
};

export default function Navbar({ onLight }: NavbarProps) {
  const { logo, logoDark } = images.brand;

  return (
    <NavbarShell onLight={onLight}>
      <nav
        aria-label="Main"
        className="relative mx-auto flex h-(--nav-height) max-w-[120rem] items-center justify-between gap-6 px-5 sm:px-8 lg:px-10"
      >
        <Link href="/" className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-deep nav-clear:focus-visible:outline-white">
          {/* Sand lettering over dark photos; deep brown lettering over light pages and the cream bar */}
          <Image
            src={logo.src}
            alt={logo.alt}
            width={logo.width}
            height={logo.height}
            unoptimized
            preload
            className="hidden h-[3.75rem] w-auto translate-y-1.5 nav-clear:block sm:h-[4.25rem]"
          />
          <Image
            src={logoDark.src}
            alt={logoDark.alt}
            width={logoDark.width}
            height={logoDark.height}
            unoptimized
            preload
            className="h-[3.75rem] w-auto translate-y-1.5 nav-clear:hidden sm:h-[4.25rem]"
          />
        </Link>

        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-10 lg:flex xl:gap-12">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <Link
                href={href}
                className="text-[16px] text-ink underline-offset-8 transition hover:text-primary-deep hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-deep nav-clear:text-white nav-light:hover:text-ink nav-clear:hover:text-primary nav-clear:focus-visible:outline-white"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <MobileMenu />
      </nav>
    </NavbarShell>
  );
}
