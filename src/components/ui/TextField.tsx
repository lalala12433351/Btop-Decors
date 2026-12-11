import FieldLabel from "./FieldLabel";
import FieldError from "./FieldError";
import { fieldBase, fieldInvalid } from "./fieldStyles";

type TextFieldProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "id"> & {
  id: string;
  label: string;
  error?: string;
};

export default function TextField({
  id,
  label,
  error,
  required,
  className = "",
  ...inputProps
}: TextFieldProps) {
  const errorId = `${id}-error`;
  return (
    <div className={className}>
      <FieldLabel htmlFor={id} required={required}>
        {label}
      </FieldLabel>
      <input
        id={id}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`${fieldBase} ${error ? fieldInvalid : ""}`}
        {...inputProps}
      />
      <FieldError id={errorId} message={error} />
    </div>
  );
}
