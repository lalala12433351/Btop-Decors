import type { CountryCode } from "@/types/consultation";
import FieldLabel from "./FieldLabel";
import FieldError from "./FieldError";
import { fieldInvalid } from "./fieldStyles";
import { CaretDownIcon } from "@/components/icons";

type PhoneFieldProps = {
  id: string;
  label: string;
  placeholder?: string;
  countries: CountryCode[];
  countryCode: string;
  phone: string;
  onCountryChange: (dialCode: string) => void;
  onPhoneChange: (phone: string) => void;
  onBlur?: () => void;
  required?: boolean;
  error?: string;
};

export default function PhoneField({
  id,
  label,
  placeholder = "Enter phone number",
  countries,
  countryCode,
  phone,
  onCountryChange,
  onPhoneChange,
  onBlur,
  required,
  error,
}: PhoneFieldProps) {
  const errorId = `${id}-error`;
  const selected = countries.find((c) => c.dialCode === countryCode) ?? countries[0];

  return (
    <div>
      <FieldLabel htmlFor={id} required={required}>
        {label}
      </FieldLabel>
      <div
        className={`flex h-12 w-full overflow-hidden rounded-xl border border-field-border bg-field transition focus-within:border-primary-deep focus-within:ring-2 focus-within:ring-primary/40 ${
          error ? fieldInvalid : ""
        }`}
      >
        {/* Country picker: a native select sits invisibly on top of the flag */}
        <div className="relative flex w-[76px] shrink-0 items-center justify-center gap-2 border-r border-field-border">
          <span className="text-xl leading-none" aria-hidden="true">
            {selected.flag}
          </span>
          <CaretDownIcon className="size-3 text-muted" />
          <select
            aria-label="Country code"
            value={selected.dialCode}
            onChange={(e) => onCountryChange(e.target.value)}
            className="absolute inset-0 cursor-pointer opacity-0"
          >
            {countries.map((c) => (
              <option key={c.code} value={c.dialCode}>
                {c.flag} {c.name} ({c.dialCode})
              </option>
            ))}
          </select>
        </div>
        <input
          id={id}
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          placeholder={placeholder}
          value={phone}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          onChange={(e) => onPhoneChange(e.target.value.replace(/[^\d\s]/g, ""))}
          onBlur={onBlur}
          className="h-full min-w-0 flex-1 bg-transparent px-4 text-[16px] sm:text-[15px] text-ink placeholder:text-muted/90 outline-none"
        />
      </div>
      <FieldError id={errorId} message={error} />
    </div>
  );
}
