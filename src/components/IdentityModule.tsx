"use client";

import { useState } from "react";
import { Compass } from "lucide-react";
import { siteConfig } from "@/data/site";
import { BentoCard } from "./BentoCard";

export function IdentityModule() {
  const [activeId, setActiveId] = useState(siteConfig.identityTabs[0].id);

  const activeTab =
    siteConfig.identityTabs.find((t) => t.id === activeId) ??
    siteConfig.identityTabs[0];

  return (
    <BentoCard accent="amber" className="lg:col-span-7">
      <div className="flex h-full flex-col justify-between gap-6 p-6 sm:p-7">
        {/* Top Row: Label + Interactive Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 font-mono text-[11px] font-medium tracking-widest text-amber-300">
            <Compass className="h-3.5 w-3.5 text-yellow-300" />
            STUDIO MANIFEST
          </div>

          <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/[0.08] bg-black/40 p-1">
            {siteConfig.identityTabs.map((tab) => {
              const isActive = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveId(tab.id)}
                  className={[
                    "rounded-lg px-2.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider transition-all",
                    isActive
                      ? "bg-gradient-to-r from-amber-500/30 via-orange-500/25 to-purple-500/30 text-yellow-200 shadow-[inset_0_0_0_1px_rgba(245,158,11,0.45)]"
                      : "text-zinc-400 hover:text-zinc-200",
                  ].join(" ")}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Description */}
        <div className="space-y-2.5">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {activeTab.title}
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            {activeTab.description}
          </p>
        </div>

        {/* Neon Manifest Panel */}
        <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#07070c]/95 shadow-inner">
          <div className="flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.02] px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-orange-500/80 shadow-[0_0_8px_rgba(255,107,26,0.7)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-300/80 shadow-[0_0_8px_rgba(250,204,21,0.7)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-purple-400/80 shadow-[0_0_8px_rgba(168,85,247,0.7)]" />
            <span className="ml-2 font-mono text-xs text-zinc-400">
              {activeTab.manifestTitle}
            </span>
          </div>
          <dl className="divide-y divide-white/[0.05] px-4 py-1 font-mono text-xs sm:text-[13px]">
            {activeTab.manifestLines.map((line) => (
              <div
                key={line.key}
                className="flex flex-col justify-between gap-1 py-2.5 sm:flex-row sm:items-center sm:gap-4"
              >
                <dt className="tracking-wider text-amber-300/90">{line.key}</dt>
                <dd className="text-zinc-200 sm:text-right">{line.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </BentoCard>
  );
}
