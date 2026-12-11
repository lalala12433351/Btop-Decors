type IconProps = React.SVGProps<SVGSVGElement>;

export function ChevronDownIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M4 6l4 4 4-4" />
    </svg>
  );
}

export function CaretDownIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 12 12" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M2 4h8L6 8.5z" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M3.5 8.5l3 3 6-7" />
    </svg>
  );
}

export function ArrowLeftIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M10 3.5L5.5 8l4.5 4.5" />
    </svg>
  );
}

/** Seal with a star: "Lifetime warranty" */
export function WarrantyIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 1.5l2.2 1.9 2.9-.3 1 2.7 2.6 1.4-.6 2.8 1.6 2.4-1.9 2.2.3 2.9-2.7 1-1.4 2.6-2.8-.6L12 22.5l-2.2-1.9-2.9.3-1-2.7-2.6-1.4.6-2.8L2.3 11.6l1.9-2.2-.3-2.9 2.7-1 1.4-2.6 2.8.6z" />
      <path fill="#fff" d="M12 7.2l1.3 2.7 3 .4-2.2 2.1.5 3-2.6-1.4-2.6 1.4.5-3-2.2-2.1 3-.4z" />
    </svg>
  );
}

/** House with a heart: "homes delivered" */
export function HomesIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 2.5l9.5 8.2-1.3 1.5-1.2-1V21H5V11.2l-1.2 1-1.3-1.5z" />
      <path fill="#fff" d="M12 17.6l-3-2.9a1.9 1.9 0 012.7-2.7l.3.3.3-.3a1.9 1.9 0 012.7 2.7z" />
    </svg>
  );
}

/** Star with a smile: "customer rating" */
export function RatingIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 1.8l3 6.3 6.9.9-5 4.8 1.2 6.8L12 17.3l-6.1 3.3 1.2-6.8-5-4.8 6.9-.9z" />
      <circle cx="9.8" cy="11" r="1" fill="#fff" />
      <circle cx="14.2" cy="11" r="1" fill="#fff" />
      <path d="M9.6 13.4a3 3 0 004.8 0" fill="none" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M4 10h12M11 5l5 5-5 5" />
    </svg>
  );
}
