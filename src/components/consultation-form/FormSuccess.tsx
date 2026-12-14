import { CheckIcon } from "@/components/icons";

type FormSuccessProps = {
  name: string;
  message: string;
  children?: React.ReactNode;
};

export default function FormSuccess({ name, message, children }: FormSuccessProps) {
  const firstName = name.trim().split(" ")[0];
  return (
    <div className="flex flex-col items-center py-8 text-center" role="status">
      <span className="flex size-14 items-center justify-center rounded-full bg-primary text-ink">
        <CheckIcon className="size-7" />
      </span>
      <h2 className="mt-6 type-heading text-[30px] leading-tight text-ink">
        Thank you{firstName ? `, ${firstName}` : ""}!
      </h2>
      <p className="mt-3 max-w-sm text-[16px] leading-relaxed text-muted">
        {message}
      </p>
      {children}
    </div>
  );
}
