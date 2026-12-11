import type { ReasonIcon } from "@/lib/why-btop";

type IconProps = React.SVGProps<SVGSVGElement>;

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

function ConsultationIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M3 11.5 12 4l9 7.5" />
      <path d="M5.5 10v9.5h13V10" />
      <path d="M9.5 13.5h5M9.5 16.5h3" />
    </svg>
  );
}

function MeasureIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="2.5" y="8" width="19" height="8" rx="1.5" />
      <path d="M6.5 8v3M10 8v4.5M13.5 8v3M17 8v4.5" />
    </svg>
  );
}

function SwatchesIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="3.5" width="7" height="17" rx="1.5" />
      <path d="M10 7.5 14.5 5l4 7.5-8.5 5" />
      <path d="M10 17h9.5a1.5 1.5 0 0 0 1.5-1.5V14" />
      <circle cx="6.5" cy="16.5" r="1" />
    </svg>
  );
}

function InstallIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M14.5 6.5a3.5 3.5 0 0 0 4.6 4.6L21 13l-2 2-1.9-1.9a3.5 3.5 0 0 1-4.6-4.6" />
      <path d="M12.5 8.6 4.2 16.9a1.6 1.6 0 0 0 2.3 2.3l8.3-8.3" />
    </svg>
  );
}

function PricingIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M6 3h12v18l-2-1.5L14 21l-2-1.5L10 21l-2-1.5L6 21z" />
      <path d="M9 8h6M9 11.5h6M9 15h3.5" />
    </svg>
  );
}

function CareIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3.5 19 6v5.5c0 4.2-3 7.6-7 9-4-1.4-7-4.8-7-9V6z" />
      <path d="M9 12.2 11 14l4-4.3" />
    </svg>
  );
}

export const REASON_ICONS: Record<ReasonIcon, React.ComponentType<IconProps>> = {
  consultation: ConsultationIcon,
  measure: MeasureIcon,
  swatches: SwatchesIcon,
  install: InstallIcon,
  pricing: PricingIcon,
  care: CareIcon,
};
