type FieldLabelProps = {
  htmlFor?: string;
  required?: boolean;
  children: React.ReactNode;
  as?: "label" | "span";
  id?: string;
};

export default function FieldLabel({
  htmlFor,
  required,
  children,
  as = "label",
  id,
}: FieldLabelProps) {
  const className =
    "mb-2 block text-[13px] font-medium uppercase tracking-[0.14em] text-ink";
  const content = (
    <>
      {children}
      {required && <span className="text-primary-deep">*</span>}
    </>
  );

  return as === "label" ? (
    <label htmlFor={htmlFor} className={className} id={id}>
      {content}
    </label>
  ) : (
    <span className={className} id={id}>
      {content}
    </span>
  );
}
