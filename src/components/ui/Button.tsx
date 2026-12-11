type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost";
};

export default function Button({
  variant = "primary",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const styles = {
    primary:
      "h-12 w-full rounded-[3px] bg-primary text-[15px] font-semibold uppercase tracking-[0.14em] text-ink transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:bg-disabled disabled:text-white",
    ghost:
      "h-12 rounded-[3px] border border-field-border px-5 text-[15px] font-medium uppercase tracking-[0.14em] text-ink transition hover:bg-cream",
  };

  return (
    <button className={`${styles[variant]} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-deep ${className}`} {...props}>
      {children}
    </button>
  );
}
