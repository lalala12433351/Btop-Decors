import Link from "next/link";

export default function Navbar() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 sm:px-8">
        <Link href="/" className="font-serif text-[22px] sm:text-[26px] tracking-wide text-white">
          Btop <span className="text-primary">Decors</span>
        </Link>
        <a
          href="#consultation"
          className="rounded-[3px] border border-white/40 px-3 py-2 text-[11px] sm:px-4 sm:text-[13px] font-medium uppercase tracking-[0.14em] text-white transition hover:border-primary hover:bg-primary hover:text-ink"
        >
          Free consultation
        </a>
      </nav>
    </header>
  );
}
