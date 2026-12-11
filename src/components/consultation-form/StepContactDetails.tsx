import type { ConsultationFormData, FormErrors } from "@/types/consultation";
import { CITIES, COUNTRY_CODES } from "@/lib/form-options";
import TextField from "@/components/ui/TextField";
import PhoneField from "@/components/ui/PhoneField";
import Checkbox from "@/components/ui/Checkbox";
import SelectField from "@/components/ui/SelectField";

type StepContactDetailsProps = {
  data: ConsultationFormData;
  errors: FormErrors;
  onChange: <K extends keyof ConsultationFormData>(field: K, value: ConsultationFormData[K]) => void;
  onBlur: (field: keyof ConsultationFormData) => void;
};

/** Step 1: name, phone, WhatsApp opt-in and city. */
export default function StepContactDetails({ data, errors, onChange, onBlur }: StepContactDetailsProps) {
  return (
    <div className="space-y-5">
      <TextField
        id="name"
        label="Name"
        required
        autoComplete="name"
        placeholder="Enter your name"
        value={data.name}
        error={errors.name}
        onChange={(e) => onChange("name", e.target.value)}
        onBlur={() => onBlur("name")}
      />

      <div className="space-y-4">
        <PhoneField
          id="phone"
          label="Phone number"
          required
          countries={COUNTRY_CODES}
          countryCode={data.countryCode}
          phone={data.phone}
          error={errors.phone}
          onCountryChange={(code) => onChange("countryCode", code)}
          onPhoneChange={(phone) => onChange("phone", phone)}
          onBlur={() => onBlur("phone")}
        />
        <Checkbox
          id="whatsapp"
          label="Send me updates on WhatsApp"
          checked={data.whatsappUpdates}
          onChange={(checked) => onChange("whatsappUpdates", checked)}
        />
      </div>

      <SelectField
        id="city"
        placeholder="Select City"
        options={CITIES}
        value={data.city}
        error={errors.city}
        required
        onChange={(city) => onChange("city", city)}
        onBlur={() => onBlur("city")}
      />
    </div>
  );
}
