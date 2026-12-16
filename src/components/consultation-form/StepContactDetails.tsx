import type { ConsultationFormData, FormErrors } from "@/types/consultation";
import { AREAS, COUNTRY_CODES } from "@/lib/form-options";
import { FORM_VARIANTS } from "@/lib/form-variants";
import TextField from "@/components/ui/TextField";
import PhoneField from "@/components/ui/PhoneField";
import SelectField from "@/components/ui/SelectField";

type StepContactDetailsProps = {
  data: ConsultationFormData;
  errors: FormErrors;
  onChange: <K extends keyof ConsultationFormData>(field: K, value: ConsultationFormData[K]) => void;
  onBlur: (field: keyof ConsultationFormData) => void;
};

/** Step 1: name, phone, email (optional) and area in Bangalore. */
export default function StepContactDetails({ data, errors, onChange, onBlur }: StepContactDetailsProps) {
  const { namePlaceholder, phonePlaceholder, areaPlaceholder } = FORM_VARIANTS[data.audience];

  return (
    <div className="space-y-5">
      <TextField
        id="name"
        label="Name"
        required
        autoComplete="name"
        placeholder={namePlaceholder}
        value={data.name}
        error={errors.name}
        onChange={(e) => onChange("name", e.target.value)}
        onBlur={() => onBlur("name")}
      />

      <PhoneField
        id="phone"
        label="Phone number"
        placeholder={phonePlaceholder}
        required
        countries={COUNTRY_CODES}
        countryCode={data.countryCode}
        phone={data.phone}
        error={errors.phone}
        onCountryChange={(code) => onChange("countryCode", code)}
        onPhoneChange={(phone) => onChange("phone", phone)}
        onBlur={() => onBlur("phone")}
      />

      <TextField
        id="email"
        type="email"
        label="Email"
        autoComplete="email"
        placeholder="Optional"
        value={data.email}
        error={errors.email}
        onChange={(e) => onChange("email", e.target.value)}
        onBlur={() => onBlur("email")}
      />

      <SelectField
        id="area"
        label="Area"
        placeholder={areaPlaceholder}
        options={AREAS}
        value={data.area}
        error={errors.area}
        required
        onChange={(area) => onChange("area", area)}
        onBlur={() => onBlur("area")}
      />
    </div>
  );
}
