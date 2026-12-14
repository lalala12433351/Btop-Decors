import CountUp from "./CountUp";

type StatItemProps = {
  value: string;
  label: string;
};

/** One figure: the label comes first for screen readers, the number shows on top. */
export default function StatItem({ value, label }: StatItemProps) {
  return (
    <div className="flex flex-col items-center text-center">
      <dt className="order-last mt-5 text-[15px] text-muted sm:text-[18px]">{label}</dt>
      <dd className="type-heading text-[48px] leading-none text-ink sm:text-[72px] xl:text-[84px]">
        <CountUp value={value} />
      </dd>
    </div>
  );
}
