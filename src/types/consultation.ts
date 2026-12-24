/** Who is filling in the form: a homeowner (homepage) or a designer (designers page). */
export type FormAudience = "home" | "designer";

export type ConsultationFormData = {
  audience: FormAudience;
  // Step 1: contact details
  name: string;
  countryCode: string;
  phone: string;
  email: string; // optional
  area: string; // area in Bangalore
  // Step 2: project details
  propertyType: string; // homeowners only
  studio: string; // designers only
  needs: string[]; // rooms for homeowners, project types for designers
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
