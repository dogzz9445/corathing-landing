"use client";

import {
  useRef,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
} from "react";
import type { NeonAccent } from "@/data/site";

interface BentoCardProps {
  children: ReactNode;
  accent?: NeonAccent;
  className?: string;
  interactive?: boolean;
  style?: CSSProperties;
}

const accentStyles: Record<
  NeonAccent,
  {
    spotlight: string;
    rim: string;
    borderHover: string;
    topLine: string;
    corner: string;
  }
> = {
  amber: {
    spotlight: "rgba(245, 158, 11, 0.16)",
    rim: "rgba(253, 224, 71, 0.85)",
    borderHover: "hover:shadow-[0_0_38px_-12px_rgba(245,158,11,0.38)]",
    topLine: "from-transparent via-amber-400/70 to-transparent",
    corner: "border-amber-400/60",
  },
  yellow: {
    spotlight: "rgba(250, 204, 21, 0.15)",
    rim: "rgba(254, 240, 138, 0.85)",
    borderHover: "hover:shadow-[0_0_38px_-12px_rgba(250,204,21,0.34)]",
    topLine: "from-transparent via-yellow-300/70 to-transparent",
    corner: "border-yellow-300/60",
  },
  orange: {
    spotlight: "rgba(255, 107, 26, 0.16)",
    rim: "rgba(255, 140, 66, 0.9)",
    borderHover: "hover:shadow-[0_0_38px_-12px_rgba(255,107,26,0.38)]",
    topLine: "from-transparent via-orange-500/75 to-transparent",
    corner: "border-orange-400/65",
  },
  purple: {
    spotlight: "rgba(168, 85, 247, 0.18)",
    rim: "rgba(216, 180, 254, 0.9)",
    borderHover: "hover:shadow-[0_0_40px_-12px_rgba(168,85,247,0.42)]",
    topLine: "from-transparent via-purple-400/75 to-transparent",
    corner: "border-purple-400/65",
  },
};

/**
 * Dark glass card with a pointer-tracking spotlight and a neon rim that lights
 * up the border nearest the cursor. Pointer position is written to CSS
 * variables directly, so moving the mouse never re-renders React.
 */
export function BentoCard({
  children,
  accent = "amber",
  className = "",
  interactive = true,
  style,
}: BentoCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const palette = accentStyles[accent];

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!interactive || !el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    el.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      style={
        {
          ...style,
          "--spot": palette.spotlight,
          "--rim": palette.rim,
        } as CSSProperties
      }
      className={[
        "bento-card group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0c0c14]/85 backdrop-blur-xl transition-shadow duration-300",
        interactive ? palette.borderHover : "",
        className,
      ].join(" ")}
    >
      {/* Top laser accent hairline */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r opacity-55 transition-opacity duration-300 group-hover:opacity-100 ${palette.topLine}`}
      />

      {interactive && (
        <>
          {/* Pointer-tracking neon spotlight */}
          <div aria-hidden="true" className="bento-spotlight" />
          {/* Neon rim that follows the pointer along the border */}
          <div aria-hidden="true" className="bento-rim" />
        </>
      )}

      {/* Subtle cyberpunk HUD corner ticks */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-2.5 top-2.5 z-20 h-2.5 w-2.5 border-l border-t opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${palette.corner}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-2.5 right-2.5 z-20 h-2.5 w-2.5 border-b border-r opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${palette.corner}`}
      />

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
