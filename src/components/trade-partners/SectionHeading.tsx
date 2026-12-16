type SectionHeadingProps = {
  id: string;
  heading: string;
  /** End of the heading in deep sand. */
  accent?: string;
  intro: string;
  /** Use on the sand background, where the muted text colour is too faint. */
  onSand?: boolean;
};

export default function SectionHeading({ id, heading, accent, intro, onSand }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <h2
        id={id}
        className="type-heading text-[30px] leading-tight text-balance text-ink sm:text-[44px] xl:text-[52px]"
      >
        {heading}
        {accent && <span className="text-primary-deep"> {accent}</span>}
      </h2>
      <p className={`mt-6 text-[16px] leading-relaxed text-pretty sm:text-[18px] ${onSand ? "text-ink/80" : "text-muted"}`}>{intro}</p>
    </div>
  );
}
