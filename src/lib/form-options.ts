import type { CountryCode, SelectOption } from "@/types/consultation";

export const COUNTRY_CODES: CountryCode[] = [
  { code: "IN", dialCode: "+91", flag: "🇮🇳", name: "India" },
  { code: "AE", dialCode: "+971", flag: "🇦🇪", name: "United Arab Emirates" },
  { code: "SA", dialCode: "+966", flag: "🇸🇦", name: "Saudi Arabia" },
  { code: "QA", dialCode: "+974", flag: "🇶🇦", name: "Qatar" },
  { code: "US", dialCode: "+1", flag: "🇺🇸", name: "United States" },
  { code: "GB", dialCode: "+44", flag: "🇬🇧", name: "United Kingdom" },
];

export const CITIES: SelectOption[] = [
  { value: "bengaluru", label: "Bengaluru" },
  { value: "chennai", label: "Chennai" },
  { value: "hyderabad", label: "Hyderabad" },
  { value: "kochi", label: "Kochi" },
  { value: "mumbai", label: "Mumbai" },
  { value: "pune", label: "Pune" },
  { value: "delhi-ncr", label: "Delhi NCR" },
  { value: "other", label: "Other" },
];

export const PROPERTY_TYPES: SelectOption[] = [
  { value: "1bhk", label: "1 BHK" },
  { value: "2bhk", label: "2 BHK" },
  { value: "3bhk", label: "3 BHK" },
  { value: "4bhk-plus", label: "4+ BHK / Villa" },
  { value: "commercial", label: "Office / Commercial" },
];

export const ROOMS: SelectOption[] = [
  { value: "full-home", label: "Full home" },
  { value: "kitchen", label: "Kitchen" },
  { value: "wardrobes", label: "Wardrobes" },
  { value: "living-room", label: "Living room" },
  { value: "bedroom", label: "Bedroom" },
  { value: "renovation", label: "Renovation" },
];

export const TIMELINES: SelectOption[] = [
  { value: "immediately", label: "Immediately" },
  { value: "within-3-months", label: "Within 3 months" },
  { value: "3-6-months", label: "3 to 6 months" },
  { value: "exploring", label: "Just exploring" },
];

/**
 * Trust badges shown at the top of the form.
 * Replace these with Btop Decors' real figures before going live.
 */
export const TRUST_BADGES = [
  { icon: "warranty", label: "Lifetime warranty" },
  { icon: "homes", label: "1,00,000+ homes" },
  { icon: "rating", label: "4.7 rating" },
] as const;

export type TrustBadgeIcon = (typeof TRUST_BADGES)[number]["icon"];
