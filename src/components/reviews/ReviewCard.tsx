import type { Review } from "@/lib/reviews";

export default function ReviewCard({ review }: { review: Review }) {
  const { name, rating, text, date } = review;

  return (
    <article className="flex h-full w-[min(26rem,calc(100vw-4rem))] flex-col rounded-2xl border border-border bg-card p-7 sm:p-9">
      <p
        role="img"
        aria-label={`${rating} out of 5 stars`}
        className="text-[20px] leading-none tracking-[0.1em]"
      >
        {[1, 2, 3, 4, 5].map((star) => (
          <span key={star} className={star <= rating ? "text-amber-500" : "text-chip"}>
            ★
          </span>
        ))}
      </p>
      <p className="mt-6 flex-1 text-[16px] leading-relaxed text-muted-foreground">{text}</p>
      <div className="mt-8 flex items-center gap-4">
        <span
          aria-hidden="true"
          className="flex size-12 shrink-0 items-center justify-center rounded-full bg-chip type-heading text-[18px] text-ink"
        >
          {name.charAt(0)}
        </span>
        <div>
          <h3 className="text-[16px] font-medium text-foreground">{name}</h3>
          {date && <p className="text-[13px] text-muted-foreground">{date}</p>}
        </div>
      </div>
    </article>
  );
}
