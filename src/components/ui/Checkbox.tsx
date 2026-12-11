import { CheckIcon } from "@/components/icons";

type CheckboxProps = {
  id: string;
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

export default function Checkbox({ id, label, checked, onChange }: CheckboxProps) {
  return (
    <label htmlFor={id} className="flex w-fit cursor-pointer items-center gap-3">
      <span className="relative flex size-5 items-center justify-center">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="peer absolute inset-0 cursor-pointer appearance-none rounded-[3px] border border-field-border bg-field checked:border-primary checked:bg-primary focus-visible:ring-2 focus-visible:ring-primary-deep/30 focus-visible:outline-none"
        />
        <CheckIcon className="pointer-events-none relative size-3.5 text-ink opacity-0 peer-checked:opacity-100" />
      </span>
      <span className="text-[16px] text-muted">{label}</span>
    </label>
  );
}
