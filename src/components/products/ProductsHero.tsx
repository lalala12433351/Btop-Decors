import Image from "next/image";
import { ArrowRightIcon } from "@/components/icons";
import { PRODUCTS, PRODUCTS_PAGE } from "@/lib/products";

/**
 * Sand heading for the Products page: the title and intro on the left, and a photo tile for each product
 * on the right that jumps to its section below. On phones the tiles sit under the text, two to a row.
 * Pass `onLight` to the Navbar on the same page.
 */
export default function ProductsHero() {
  const { heading, headingAccent, intro } = PRODUCTS_PAGE;

  return (
    <section aria-labelledby="page-heading" className="bg-primary">
      <div className="site-container grid gap-12 pt-[calc(var(--nav-height)+4rem)] pb-20 sm:gap-16 sm:pt-[calc(var(--nav-height)+6rem)] sm:pb-28 lg:grid-cols-[5fr_7fr] lg:items-center xl:gap-24">
        <div>
          <h1
            id="page-heading"
            className="type-heading text-[52px] leading-[1] text-ink sm:text-[80px] xl:text-[96px]"
          >
            {heading}
            <span className="block text-primary-deep">{headingAccent}</span>
          </h1>
          <p className="mt-10 max-w-lg border-l-2 border-primary-deep pl-6 text-[19px] leading-[1.6] text-pretty text-ink/85 sm:mt-14 sm:pl-7 sm:text-[23px]">
            {intro}
          </p>
        </div>

        <nav aria-label="Products">
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
            {PRODUCTS.map(({ id, name, photos }, index) => {
              const [cover] = photos;
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-primary-dark sm:rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                  >
                    <Image
                      src={cover.image.src}
                      alt=""
                      fill
                      preload
                      sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 50vw"
                      className="object-cover transition duration-700 ease-out group-hover:scale-110"
                      style={{ objectPosition: cover.focus ?? "50% 50%" }}
                    />
                    <span className="absolute inset-0 bg-linear-to-t from-ink/80 via-ink/10 to-transparent" />
                    <span className="absolute top-3 left-3 text-[13px] font-medium text-white [text-shadow:0_1px_8px_rgb(20_14_10/0.7)] sm:top-4 sm:left-4">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 text-[15px] font-medium text-white sm:inset-x-4 sm:bottom-4 sm:text-[17px]">
                      {name}
                      <ArrowRightIcon className="size-4 shrink-0 transition group-hover:translate-x-1" />
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </section>
  );
}
