import Image from "next/image";
import { CURTAIN_WORKS, WORKS_PAGE } from "@/lib/recent-installs";

/**
 * Full-screen row of tall photo strips, one per project, with an oversized heading across them.
 * A strip widens when hovered or focused and links to its project below.
 * On phones and tablets the heading sits above a grid of the same photos.
 */
export default function WorksHero() {
  const { heading, intro } = WORKS_PAGE;

  return (
    <section
      aria-labelledby="works-heading"
      className="relative bg-ink lg:h-svh lg:min-h-[40rem]"
    >
      {/* Lets the pointer through so the strips underneath still react */}
      <div className="pointer-events-none px-5 pt-[calc(var(--nav-height)+2.5rem)] pb-10 sm:px-8 lg:absolute lg:inset-0 lg:z-10 lg:flex lg:flex-col lg:items-center lg:justify-center lg:p-0 lg:text-center">
        <h1
          id="works-heading"
          className="text-[min(17vw,30svh)] leading-[0.95] font-medium tracking-[-0.05em] whitespace-nowrap text-primary lg:text-[13vw]"
        >
          {heading}
        </h1>
        <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-pretty text-white sm:text-[20px] lg:mt-8 lg:max-w-3xl lg:[text-shadow:0_1px_14px_rgb(20_14_10/0.9)]">
          {intro}
        </p>
      </div>

      <nav aria-label="Projects" className="lg:h-full">
        {/* Phones: two across, tablets: three across (a six-column grid, so a short last row can share the width evenly) */}
        <ul className="grid grid-cols-2 gap-1 sm:grid-cols-6 lg:flex lg:h-full">
          {CURTAIN_WORKS.map(
            ({ id, title, image, focus, stripFocus }, index) => {
              const count = CURTAIN_WORKS.length;
              const loneOnPhone = count % 2 === 1 && index === count - 1;
              const lastRowOnTablet = count % 3; // how many tiles the last row of three holds, 0 when full
              const inShortTabletRow =
                lastRowOnTablet !== 0 && index >= count - lastRowOnTablet;
              return (
                <li
                  key={id}
                  className={`${loneOnPhone ? "col-span-2" : ""} ${
                    inShortTabletRow
                      ? lastRowOnTablet === 1
                        ? "sm:col-span-6"
                        : "sm:col-span-3"
                      : "sm:col-span-2"
                  } lg:min-w-0 lg:flex-1 lg:transition-[flex-grow] lg:duration-700 lg:ease-out lg:hover:grow-[2.2] lg:has-focus-visible:grow-[2.2] motion-reduce:transition-none`}
                >
                  <a
                    href={`#${id}`}
                    className={`group relative block overflow-hidden focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white lg:aspect-auto lg:h-full ${
                      loneOnPhone ? "aspect-[8/5]" : "aspect-[4/5]"
                    } ${inShortTabletRow ? "sm:aspect-[8/5]" : "sm:aspect-[4/5]"}`}
                  >
                    <Image
                      src={image.src}
                      alt=""
                      fill
                      preload
                      sizes="(min-width: 1024px) 150vh, (min-width: 640px) 50vw, 75vw"
                      className="object-cover"
                      style={{
                        objectPosition: stripFocus ?? focus ?? "50% 50%",
                      }}
                    />
                    <span className="absolute inset-0 bg-linear-to-t from-ink/80 to-transparent to-50% lg:bg-ink/50 lg:transition-colors lg:duration-500 lg:group-hover:bg-ink/35" />
                    {/* High enough on desktop to clear the floating "Get started" button */}
                    <span className="absolute inset-x-4 bottom-4 text-[16px] font-medium text-white sm:inset-x-5 sm:bottom-5 sm:text-[17px] lg:inset-x-6 lg:bottom-32">
                      {title}
                    </span>
                  </a>
                </li>
              );
            },
          )}
        </ul>
      </nav>
    </section>
  );
}
