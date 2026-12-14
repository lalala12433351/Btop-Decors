"use client";

import { useEffect, useRef, useState } from "react";

const DURATION_MS = 1800;

/** "4.8+" → prefix "", number 4.8, one decimal, suffix "+" */
function parseValue(value: string) {
  const match = value.match(/^(\D*)([\d,]+(?:\.(\d+))?)(.*)$/);
  if (!match) return null;
  const [, prefix, digits, fraction = "", suffix] = match;
  return { prefix, target: Number(digits.replace(/,/g, "")), decimals: fraction.length, suffix };
}

/** Counts up from 0 to the figure each time it scrolls into view. */
export default function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const element = ref.current;
    const parsed = parseValue(value);
    if (!element || !parsed) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const { prefix, target, decimals, suffix } = parsed;
    const format = (n: number) =>
      prefix +
      n.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) +
      suffix;

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(frame);
        if (!entry.isIntersecting) {
          setDisplay(format(0));
          return;
        }
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(Math.max((now - start) / DURATION_MS, 0), 1);
          if (progress === 1) {
            setDisplay(value);
            return;
          }
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(format(target * eased));
          frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.2 },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      <span aria-hidden="true">{display}</span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
