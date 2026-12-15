import Image from "next/image";
import type { Install } from "@/lib/recent-installs";

export default function InstallCard({ install }: { install: Install }) {
  return (
    <article className="group w-[78vw] max-w-[420px] shrink-0 snap-start sm:w-[340px] lg:w-[420px]">
      <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-primary/30">
        <Image
          src={install.image.src}
          alt={install.image.alt}
          fill
          sizes="(min-width: 1024px) 420px, (min-width: 640px) 340px, 78vw"
          className="object-cover transition duration-700 group-hover:scale-105"
          style={{ objectPosition: install.focus ?? "50% 50%" }}
        />
        <span className="absolute top-4 left-4 rounded-full bg-cream/95 px-3 py-1 text-[13px] font-medium text-ink">
          {install.room}
        </span>
      </div>
      <h3 className="mt-6 type-heading text-[24px] leading-snug text-ink">{install.title}</h3>
      <ul className="mt-3 flex flex-wrap gap-x-2 text-[15px] text-muted">
        {install.services.map((service, i) => (
          <li key={service} className="flex items-center gap-2">
            {i > 0 && <span className="size-1 rounded-full bg-primary" aria-hidden="true" />}
            {service}
          </li>
        ))}
      </ul>
    </article>
  );
}
