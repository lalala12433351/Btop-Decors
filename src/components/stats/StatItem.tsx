type StatItemProps = {
  value: string;
  label: string;
};

/** One figure: the label comes first for screen readers, the number shows on top. */
export default function StatItem({ value, label }: StatItemProps) {
  return (
    <div className="flex flex-col items-center text-center">
      <dt className="order-last mt-3 text-[15px] text-muted sm:text-[17px]">{label}</dt>
      <dd className="font-serif text-[48px] leading-none text-ink sm:text-[64px]">{value}</dd>
    </div>
  );
}
