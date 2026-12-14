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
      "inline-flex h-13 w-full items-center justify-center gap-2.5 rounded-full bg-primary text-[16px] font-medium text-ink transition enabled:hover:bg-primary-dark disabled:cursor-not-allowed disabled:bg-primary/45 disabled:text-ink/60",
    ghost:
      "inline-flex h-13 w-13 shrink-0 items-center justify-center rounded-full border border-primary text-ink transition hover:bg-chip",
  };

  return (
    <button className={`cursor-pointer ${styles[variant]} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-deep ${className}`} {...props}>
      {children}
    </button>
  );
}
