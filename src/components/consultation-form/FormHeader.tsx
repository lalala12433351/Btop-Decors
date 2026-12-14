type FormHeaderProps = {
  title: string;
  subtitle: string;
};

export default function FormHeader({ title, subtitle }: FormHeaderProps) {
  return (
    <div>
      <h2 id="consultation-title" className="type-heading pr-11 text-[23px] sm:text-[28px] leading-tight text-white">
        {title}
      </h2>
      <p className="mt-2 text-[14px] sm:text-[15px] leading-relaxed text-white/75">{subtitle}</p>
    </div>
  );
}
