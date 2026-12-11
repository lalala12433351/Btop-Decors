export type ConsultationFormData = {
  // Step 1: contact details
  name: string;
  countryCode: string;
  phone: string;
  whatsappUpdates: boolean;
  city: string;
  // Step 2: project details
  propertyType: string;
  rooms: string[];
  timeline: string;
};

export type FormErrors = Partial<Record<keyof ConsultationFormData, string>>;

export type SelectOption = {
  value: string;
  label: string;
};

export type CountryCode = {
  code: string; // ISO country code, e.g. "IN"
  dialCode: string; // e.g. "+91"
  flag: string; // emoji flag
  name: string;
};
