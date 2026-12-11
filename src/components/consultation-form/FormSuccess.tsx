import { CheckIcon } from "@/components/icons";

export default function FormSuccess({ name }: { name: string }) {
  const firstName = name.trim().split(" ")[0];
  return (
    <div className="flex flex-col items-center py-8 text-center" role="status">
      <span className="flex size-14 items-center justify-center rounded-full bg-primary text-ink">
        <CheckIcon className="size-7" />
      </span>
      <h2 className="mt-6 font-serif text-[30px] leading-tight text-ink">
        Thank you{firstName ? `, ${firstName}` : ""}!
      </h2>
      <p className="mt-3 max-w-sm text-[16px] leading-relaxed text-muted">
        Our design team will call you shortly to schedule your free consultation.
      </p>
    </div>
  );
}
