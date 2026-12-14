import type { CountryCode, SelectOption } from "@/types/consultation";

export const COUNTRY_CODES: CountryCode[] = [
  { code: "IN", dialCode: "+91", flag: "🇮🇳", name: "India" },
  { code: "AE", dialCode: "+971", flag: "🇦🇪", name: "United Arab Emirates" },
  { code: "SA", dialCode: "+966", flag: "🇸🇦", name: "Saudi Arabia" },
  { code: "QA", dialCode: "+974", flag: "🇶🇦", name: "Qatar" },
  { code: "US", dialCode: "+1", flag: "🇺🇸", name: "United States" },
  { code: "GB", dialCode: "+44", flag: "🇬🇧", name: "United Kingdom" },
];

/** Bangalore areas, A to Z. Add or remove areas to match where Btop Decors works. */
export const AREAS: SelectOption[] = [
  { value: "banashankari", label: "Banashankari" },
  { value: "bannerghatta-road", label: "Bannerghatta Road" },
  { value: "basavanagudi", label: "Basavanagudi" },
  { value: "bellandur", label: "Bellandur" },
  { value: "btm-layout", label: "BTM Layout" },
  { value: "cv-raman-nagar", label: "CV Raman Nagar" },
  { value: "electronic-city", label: "Electronic City" },
  { value: "frazer-town", label: "Frazer Town" },
  { value: "hebbal", label: "Hebbal" },
  { value: "hennur", label: "Hennur" },
  { value: "hsr-layout", label: "HSR Layout" },
  { value: "indiranagar", label: "Indiranagar" },
  { value: "jayanagar", label: "Jayanagar" },
  { value: "jp-nagar", label: "JP Nagar" },
  { value: "kalyan-nagar", label: "Kalyan Nagar" },
  { value: "kanakapura-road", label: "Kanakapura Road" },
  { value: "kengeri", label: "Kengeri" },
  { value: "koramangala", label: "Koramangala" },
  { value: "kr-puram", label: "KR Puram" },
  { value: "malleshwaram", label: "Malleshwaram" },
  { value: "marathahalli", label: "Marathahalli" },
  { value: "mg-road", label: "MG Road" },
  { value: "rajajinagar", label: "Rajajinagar" },
  { value: "rr-nagar", label: "RR Nagar" },
  { value: "rt-nagar", label: "RT Nagar" },
  { value: "sadashivanagar", label: "Sadashivanagar" },
  { value: "sarjapur-road", label: "Sarjapur Road" },
  { value: "vijayanagar", label: "Vijayanagar" },
  { value: "whitefield", label: "Whitefield" },
  { value: "yelahanka", label: "Yelahanka" },
  { value: "yeshwanthpur", label: "Yeshwanthpur" },
  { value: "other", label: "Other area in Bangalore" },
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

export const TRADE_PROJECT_TYPES: SelectOption[] = [
  { value: "homes", label: "Homes" },
  { value: "offices", label: "Offices" },
  { value: "hotels", label: "Hotels" },
  { value: "other", label: "Other" },
];
