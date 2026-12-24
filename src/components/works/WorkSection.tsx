import Image from "next/image";
import ConsultationButton from "@/components/consultation/ConsultationButton";
import { ArrowRightIcon } from "@/components/icons";
import type { ProductImage } from "@/lib/products";
import type { Install } from "@/lib/recent-installs";

type WorkSectionProps = {
  work: Install;
  /** Position on the page: alternates the background and the side the photos sit on. */
  index: number;
};

/** One project: its description on one side and its photos on the other. On phones the text comes first. */
export default function WorkSection({ work, index }: WorkSectionProps) {
  const { id, title, room, services, description, image, focus, details, isSample } = work;
  const isEven = index % 2 === 0;

  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`section-space ${isEven ? "bg-cream" : ""}`}>
      <div
        className={`site-container grid gap-12 lg:items-center lg:gap-16 xl:gap-24 ${
          isEven ? "lg:grid-cols-[2fr_3fr]" : "lg:grid-cols-[3fr_2fr]"
        }`}
      >
        <div className={isEven ? "" : "lg:order-last"}>
          <h2
            id={`${id}-heading`}
            className="type-heading text-[36px] leading-[1.1] text-balance text-ink sm:text-[52px] lg:text-[44px] xl:text-[56px]"
          >
            {title}
          </h2>
          <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-pretty text-muted sm:text-[18px]">{description}</p>

          <dl className="mt-9 max-w-xl border-t border-primary text-[16px]">
            <Fact label="Best for" value={room} />
            <Fact label="What we used" value={services.join(", ")} />
            {isSample && <Fact label="Project" value="Sample, details to be added" />}
          </dl>

          <ConsultationButton className="group relative after:absolute after:inset-x-0 after:-inset-y-2 mt-9 inline-flex items-center gap-3 border-b border-primary pb-1.5 text-[16px] font-medium text-ink transition hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-deep">
            Plan curtains like these
            <ArrowRightIcon className="size-4 transition group-hover:translate-x-1" />
          </ConsultationButton>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6">
          <Photo image={image} focus={focus} sizes="(min-width: 1024px) 60vw, 100vw" className="col-span-2 aspect-[4/3] lg:aspect-[3/2]" />
          {details.map((photo, i) => {
            // An odd photo out at the end takes the full width, so the grid has no gap
            const isLoneLast = i === details.length - 1 && details.length % 2 === 1;
            return (
              <Photo
                key={photo.image.src}
                {...photo}
                sizes={isLoneLast ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 30vw, 50vw"}
                className={isLoneLast ? "col-span-2 aspect-[4/3] lg:aspect-[3/2]" : "aspect-[4/3] lg:aspect-[3/2]"}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-6 border-b border-primary/60 py-4">
      <dt className="shrink-0 text-muted">{label}</dt>
      <dd className="text-right text-ink">{value}</dd>
    </div>
  );
}

function Photo({ image, focus, sizes, className }: ProductImage & { sizes: string; className: string }) {
  return (
    <div className={`group relative overflow-hidden rounded-md bg-primary/30 ${className}`}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        className="object-cover transition duration-700 ease-out group-hover:scale-110"
        style={{ objectPosition: focus ?? "50% 50%" }}
      />
    </div>
  );
}
