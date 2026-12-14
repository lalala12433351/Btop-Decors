import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";

export default function ExploreCard({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="group flex aspect-[16/9] flex-col items-center justify-center gap-1.5 lg:aspect-auto rounded-md border border-primary bg-cream px-4 text-center text-[16px] text-primary-deep transition hover:bg-primary/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-deep"
    >
      {label}
      <ArrowRightIcon className="size-5 transition group-hover:translate-x-1" />
    </Link>
  );
}
