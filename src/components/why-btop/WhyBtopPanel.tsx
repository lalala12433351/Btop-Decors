import { CheckIcon } from "@/components/icons";
import { WHY_BTOP } from "@/lib/why-btop";

/** Striped panel with the checklist card and the dark highlight card overlapping its corner. */
export default function WhyBtopPanel() {
  const { checklist, highlight } = WHY_BTOP;

  return (
    <div className="relative isolate flex items-center justify-center overflow-hidden rounded-2xl bg-primary-deep px-3 pt-36 pb-8 sm:px-14 sm:pt-44 sm:pb-20 lg:px-6 xl:min-h-[700px] xl:px-20">
      {/* Vertical stripes that fade out towards the middle */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[repeating-linear-gradient(to_right,rgba(255,255,255,0.16)_0_1px,transparent_1px_12px)] [mask-image:linear-gradient(to_right,black,transparent_28%,transparent_72%,black)]"
      />

      <div className="relative w-full max-w-[520px]">
        <div className="rounded-2xl border border-white/20 bg-white/10 p-2">
          <div className="rounded-xl bg-white px-4 pt-7 pb-4 sm:px-6 xl:px-8 xl:pt-9 xl:pb-5">
            <h3 className="pb-6 text-[18px] font-medium text-ink">{checklist.title}</h3>
            <ul>
              {checklist.items.map(({ label, value }) => (
                <li
                  key={label}
                  className="flex items-center justify-between gap-2 border-t border-chip py-4 text-[13px] xl:py-5 sm:text-[16px]"
                >
                  <span className="flex items-center gap-2 text-muted sm:gap-2.5">
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-ink text-white">
                      <CheckIcon className="size-3" />
                    </span>
                    {label}
                  </span>
                  <span className="shrink-0 whitespace-nowrap text-right text-ink">{value}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="absolute right-0 bottom-full -mb-5 rounded-xl border border-white/10 bg-ink px-6 py-5 xl:px-8 xl:py-6 shadow-[0_18px_40px_-18px_rgba(20,14,10,0.7)] sm:-right-8 sm:-mb-8 lg:right-0 xl:-right-8">
          <p className="type-heading text-[40px] leading-none text-white sm:text-[48px]">{highlight.value}</p>
          <p className="mt-3 text-[14px] text-white/70 sm:text-[15px]">{highlight.label}</p>
        </div>
      </div>
    </div>
  );
}
