import StepProgress from "./StepProgress";

type FormHeaderProps = {
  title: string;
  subtitle: string;
  step: number;
  totalSteps: number;
};

export default function FormHeader({ title, subtitle, step, totalSteps }: FormHeaderProps) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div>
        <h2 id="consultation-title" className="font-serif text-[30px] leading-tight text-ink sm:text-[34px]">
          {title}
        </h2>
        <p className="mt-2 text-[16px] leading-relaxed text-muted">{subtitle}</p>
      </div>
      <StepProgress current={step} total={totalSteps} />
    </div>
  );
}
