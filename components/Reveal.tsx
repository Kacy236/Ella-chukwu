"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ElementType, ReactNode } from "react";

type Variant = "up" | "fade" | "image";

interface RevealProps {
  children: ReactNode;
  as?: ElementType;
  variant?: Variant;
  index?: number;
  step?: number;
  threshold?: number;
  className?: string;
  [key: string]: unknown;
}

export default function Reveal({
  children,
  as: Tag = "div",
  variant = "up",
  index = 0,
  step = 90,
  threshold = 0.1,
  className = "",
  ...rest
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Already in view, or scrolled past: show immediately
    if (el.getBoundingClientRect().top < window.innerHeight * 0.94) {
      setShown(true);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShown(true);
        io.disconnect();
      },
      { threshold, rootMargin: "0px 0px -6% 0px" }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  const style = { "--i": index, "--step": `${step}ms` } as CSSProperties;
  const classes = [
    "reveal",
    variant === "image" ? "reveal--image" : "",
    variant === "fade" ? "reveal--fade" : "",
    shown ? "is-in" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag ref={ref} style={style} className={classes} {...rest}>
      {children}
    </Tag>
  );
}