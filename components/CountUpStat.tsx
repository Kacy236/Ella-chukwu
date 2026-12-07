"use client";

import { useEffect, useRef, useState } from "react";

interface CountUpStatProps {
  prefix?: string;
  target: number;
  suffix?: string;
  label: string;
  duration?: number;
}

export default function CountUpStat({
  prefix = "",
  target,
  suffix = "+",
  label,
  duration = 1500,
}: CountUpStatProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasAnimated) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      const timer = window.setTimeout(() => {
        setCount(target);
        setHasAnimated(true);
      }, 0);
      return () => window.clearTimeout(timer);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting) return;

        setHasAnimated(true);
        observer.disconnect();

        let startTime: number | null = null;
        let frameId = 0;

        const step = (timestamp: number) => {
          if (startTime === null) startTime = timestamp;
          const elapsed = timestamp - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.round(eased * target));

          if (progress < 1) {
            frameId = window.requestAnimationFrame(step);
          } else {
            setCount(target);
          }
        };

        frameId = window.requestAnimationFrame(step);

        return () => window.cancelAnimationFrame(frameId);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [duration, hasAnimated, target]);

  return (
    <div className="by-num-item" ref={ref}>
      <div className="by-num-val">
        {prefix}
        {count.toLocaleString()}
        {suffix}
      </div>
      <span className="by-num-rule" aria-hidden="true" />
      <p className="by-num-label">{label}</p>
    </div>
  );
}