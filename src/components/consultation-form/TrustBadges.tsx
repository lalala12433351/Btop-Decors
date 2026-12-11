import { TRUST_BADGES, type TrustBadgeIcon } from "@/lib/form-options";
import { HomesIcon, RatingIcon, WarrantyIcon } from "@/components/icons";

const ICONS: Record<TrustBadgeIcon, React.ComponentType<React.SVGProps<SVGSVGElement>>> = {
  warranty: WarrantyIcon,
  homes: HomesIcon,
  rating: RatingIcon,
};

export default function TrustBadges() {
  return (
    <ul className="flex flex-wrap gap-2">
      {TRUST_BADGES.map(({ icon, label }) => {
        const Icon = ICONS[icon];
        return (
          <li
            key={label}
            className="flex items-center gap-1.5 rounded-md bg-chip px-2.5 py-1.5 text-[13px] sm:text-[14px] font-medium text-ink"
          >
            <Icon className="size-4 text-ink" />
            {label}
          </li>
        );
      })}
    </ul>
  );
}
