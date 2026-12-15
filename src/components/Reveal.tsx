"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  /** Stagger delay in ms. */
  delay?: number;
  className?: string;
  as?: "div" | "section";
  id?: string;
  /** Render already visible (e.g. content swapped in after user interaction). */
  immediate?: boolean;
}

/**
 * Fades and lifts its content in the first time it scrolls into view.
 * Hidden state only applies when scripting is on (see `.reveal` in globals.css)
 * and is skipped entirely for users who prefer reduced motion.
 */
export function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
  id,
  immediate = false,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || immediate) return;
    if (typeof IntersectionObserver === "undefined") {
      el.dataset.shown = "";
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.shown = "";
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate]);

  return (
    <Tag
      ref={ref as never}
      id={id}
      className={`reveal ${className}`}
      data-shown={immediate ? "" : undefined}
      style={{ transitionDelay: immediate ? undefined : `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}
