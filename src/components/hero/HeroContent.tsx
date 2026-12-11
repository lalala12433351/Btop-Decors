const HIGHLIGHTS = ["Free design consultation", "Made-to-measure furniture", "End-to-end installation"];

export default function HeroContent() {
  return (
    <div className="min-w-0 max-w-xl text-white">
      <p className="text-[13px] font-medium uppercase tracking-[0.24em] text-primary">
        Btop Decors · Interior design
      </p>
      <h1 className="mt-5 font-serif text-[40px] leading-[1.1] sm:text-[56px]">
        Interiors crafted around the way you live
      </h1>
      <p className="mt-6 max-w-md text-[17px] leading-relaxed text-white/80">
        From bedrooms to complete homes, our designers plan, build and install every detail so you
        can simply move in.
      </p>
      <ul className="mt-8 space-y-3">
        {HIGHLIGHTS.map((item) => (
          <li key={item} className="flex items-center gap-3 text-[16px] text-white/90">
            <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
