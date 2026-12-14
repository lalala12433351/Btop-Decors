type PageHeroProps = {
  heading: string;
  /** Second part of the heading, shown in an accent colour. */
  headingAccent: string;
  intro: string;
  /** Names the quick links for screen readers, e.g. "Products". */
  linksLabel: string;
  links: { id: string; label: string }[];
};

/** Sand page heading with quick links to each section below. Pass `onLight` to the Navbar on the same page. */
export default function PageHero({ heading, headingAccent, intro, linksLabel, links }: PageHeroProps) {
  return (
    <section aria-labelledby="page-heading" className="bg-primary">
      <div className="site-container pt-[calc(var(--nav-height)+5rem)] pb-20 sm:pt-[calc(var(--nav-height)+7rem)] sm:pb-28">
        <h1
          id="page-heading"
          className="type-heading text-[44px] leading-[1.1] text-ink sm:text-[64px] xl:text-[80px]"
        >
          {heading} <span className="text-primary-deep">{headingAccent}</span>
        </h1>
        <p className="mt-7 max-w-2xl text-[17px] leading-relaxed text-pretty text-ink/80 sm:text-[20px]">{intro}</p>
        <nav aria-label={linksLabel} className="mt-12">
          <ul className="flex flex-wrap gap-3 sm:gap-4">
            {links.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="inline-flex h-12 items-center rounded-full border border-ink/40 px-6 text-[15px] text-ink transition hover:border-ink hover:bg-ink hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:text-[16px]"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
