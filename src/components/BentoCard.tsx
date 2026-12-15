"use client";

import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import type { NeonAccent } from "@/data/site";

interface BentoCardProps {
  children: ReactNode;
  accent?: NeonAccent;
  className?: string;
  interactive?: boolean;
}

const accentStyles: Record<
  NeonAccent,
  {
    spotlight: string;
    borderHover: string;
    topLine: string;
    corner: string;
  }
> = {
  amber: {
    spotlight: "rgba(245, 158, 11, 0.16)",
    borderHover: "hover:border-amber-400/45 hover:shadow-[0_0_38px_-12px_rgba(245,158,11,0.38)]",
    topLine: "from-transparent via-amber-400/70 to-transparent",
    corner: "border-amber-400/60",
  },
  yellow: {
    spotlight: "rgba(250, 204, 21, 0.15)",
    borderHover: "hover:border-yellow-300/45 hover:shadow-[0_0_38px_-12px_rgba(250,204,21,0.34)]",
    topLine: "from-transparent via-yellow-300/70 to-transparent",
    corner: "border-yellow-300/60",
  },
  orange: {
    spotlight: "rgba(255, 107, 26, 0.16)",
    borderHover: "hover:border-orange-500/45 hover:shadow-[0_0_38px_-12px_rgba(255,107,26,0.38)]",
    topLine: "from-transparent via-orange-500/75 to-transparent",
    corner: "border-orange-400/65",
  },
  purple: {
    spotlight: "rgba(168, 85, 247, 0.18)",
    borderHover: "hover:border-purple-400/45 hover:shadow-[0_0_40px_-12px_rgba(168,85,247,0.42)]",
    topLine: "from-transparent via-purple-400/75 to-transparent",
    corner: "border-purple-400/65",
  },
};

export function BentoCard({
  children,
  accent = "amber",
  className = "",
  interactive = true,
}: BentoCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0, visible: false });
  const palette = accentStyles[accent];

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!interactive || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      visible: true,
    });
  };

  const handleMouseLeave = () => {
    setCoords((prev) => ({ ...prev, visible: false }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={[
        "group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0c0c14]/85 backdrop-blur-xl transition-all duration-300",
        interactive ? palette.borderHover : "",
        className,
      ].join(" ")}
    >
      {/* Top laser accent hairline */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r opacity-55 transition-opacity duration-300 group-hover:opacity-100 ${palette.topLine}`}
      />

      {/* Mouse-tracking neon spotlight */}
      {interactive && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: coords.visible ? 1 : 0,
            background: `radial-gradient(420px circle at ${coords.x}px ${coords.y}px, ${palette.spotlight}, transparent 65%)`,
          }}
        />
      )}

      {/* Subtle cyberpunk HUD corner ticks */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-2.5 top-2.5 h-2.5 w-2.5 border-l border-t opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${palette.corner}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-2.5 right-2.5 h-2.5 w-2.5 border-b border-r opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${palette.corner}`}
      />

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
