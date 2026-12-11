type ChoiceChipProps = {
  label: string;
  selected: boolean;
  onToggle: () => void;
};

export default function ChoiceChip({ label, selected, onToggle }: ChoiceChipProps) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={selected}
      onClick={onToggle}
      className={`rounded-full border px-4 py-2 text-[14px] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-deep ${
        selected
          ? "border-primary bg-primary text-ink"
          : "border-field-border bg-field text-ink hover:border-primary-deep"
      }`}
    >
      {label}
    </button>
  );
}
