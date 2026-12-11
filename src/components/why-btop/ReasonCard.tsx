import type { ReasonIcon } from "@/lib/why-btop";
import { REASON_ICONS } from "./ReasonIcons";

type ReasonCardProps = {
  number: number;
  icon: ReasonIcon;
  title: string;
  description: string;
};

export default function ReasonCard({ number, icon, title, description }: ReasonCardProps) {
  const Icon = REASON_ICONS[icon];
  return (
    <li className="group relative flex flex-col rounded-md border border-primary/60 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-[0_18px_40px_-24px_rgba(42,36,32,0.45)] sm:p-8">
      <div className="flex items-start justify-between">
        <span className="flex size-14 items-center justify-center rounded-full bg-primary/40 text-ink transition group-hover:bg-primary">
          <Icon className="size-7" />
        </span>
        <span className="font-serif text-[28px] leading-none text-primary" aria-hidden="true">
          {String(number).padStart(2, "0")}
        </span>
      </div>
      <h3 className="mt-6 font-serif text-[22px] leading-snug text-ink">{title}</h3>
      <p className="mt-3 text-[15px] leading-relaxed text-muted sm:text-[16px]">{description}</p>
    </li>
  );
}
