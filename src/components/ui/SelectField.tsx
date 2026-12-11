import type { SelectOption } from "@/types/consultation";
import FieldLabel from "./FieldLabel";
import FieldError from "./FieldError";
import { fieldBase, fieldInvalid } from "./fieldStyles";
import { ChevronDownIcon } from "@/components/icons";

type SelectFieldProps = {
  id: string;
  label?: string;
  placeholder: string;
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  required?: boolean;
  error?: string;
  className?: string;
};

export default function SelectField({
  id,
  label,
  placeholder,
  options,
  value,
  onChange,
  onBlur,
  required,
  error,
  className = "",
}: SelectFieldProps) {
  const errorId = `${id}-error`;
  return (
    <div className={className}>
      {label && (
        <FieldLabel htmlFor={id} required={required}>
          {label}
        </FieldLabel>
      )}
      <div className="relative">
        <select
          id={id}
          value={value}
          required={required}
          aria-label={label ? undefined : placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          className={`${fieldBase} ${error ? fieldInvalid : ""} appearance-none pr-12 ${
            value ? "text-ink" : "text-muted/90"
          }`}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option.value} value={option.value} className="text-ink">
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDownIcon className="pointer-events-none absolute right-5 top-1/2 size-4 -translate-y-1/2 text-muted" />
      </div>
      <FieldError id={errorId} message={error} />
    </div>
  );
}
