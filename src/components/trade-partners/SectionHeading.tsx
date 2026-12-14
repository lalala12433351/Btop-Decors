type SectionHeadingProps = {
  id: string;
  heading: string;
  /** End of the heading in sand. Only readable on dark backgrounds. */
  accent?: string;
  intro: string;
  /** Use on dark backgrounds. */
  light?: boolean;
};

export default function SectionHeading({ id, heading, accent, intro, light }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <h2
        id={id}
        className={`type-heading text-[30px] leading-tight text-balance sm:text-[44px] xl:text-[52px] ${light ? "text-white" : "text-ink"}`}
      >
        {heading}
        {accent && <span className="text-primary"> {accent}</span>}
      </h2>
      <p className={`mt-6 text-[16px] leading-relaxed text-pretty sm:text-[18px] ${light ? "text-white/75" : "text-muted"}`}>{intro}</p>
    </div>
  );
}
