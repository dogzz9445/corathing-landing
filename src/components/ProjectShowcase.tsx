"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Layers, Sparkles } from "lucide-react";
import { siteConfig, type NeonAccent, type ProjectItem } from "@/data/site";
import { BentoCard } from "./BentoCard";

const categories = ["All", "Flagship", "Tools", "Web", "Lab"] as const;

const statusStyles: Record<ProjectItem["status"], string> = {
  LIVE: "border-yellow-300/40 bg-yellow-400/10 text-yellow-200",
  ACTIVE: "border-amber-400/45 bg-amber-500/15 text-amber-200",
  BUILDING: "border-orange-400/40 bg-orange-500/10 text-orange-200",
  CONCEPT: "border-purple-400/40 bg-purple-500/10 text-purple-200",
};

const statusDot: Record<ProjectItem["status"], string> = {
  LIVE: "bg-yellow-300 shadow-[0_0_8px_#fde047]",
  ACTIVE: "bg-amber-400 shadow-[0_0_8px_#f59e0b]",
  BUILDING: "bg-orange-400 shadow-[0_0_8px_#ff6b1a]",
  CONCEPT: "bg-purple-400 shadow-[0_0_8px_#a855f7]",
};

const subtitleAccent: Record<NeonAccent, string> = {
  amber: "text-amber-300",
  yellow: "text-yellow-300",
  orange: "text-orange-400",
  purple: "text-purple-300",
};

function getBentoSpan(
  project: ProjectItem,
  index: number,
  total: number,
): string {
  if (total === 1) return "md:col-span-2 lg:col-span-12";
  if (project.featured) return "md:col-span-2 lg:col-span-7";
  if (index === 1 && total >= 2) return "lg:col-span-5";
  return "lg:col-span-6";
}

export function ProjectShowcase() {
  const [selected, setSelected] = useState<(typeof categories)[number]>("All");

  const filtered =
    selected === "All"
      ? siteConfig.projects
      : siteConfig.projects.filter((project) => project.category === selected);

  return (
    <section id="projects" className="scroll-mt-24 space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-orange-400">
            <Layers className="h-3.5 w-3.5" />
            SHOWCASE // BENTO MODULES
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Projects &amp; <span className="text-neon-gradient">Launchpad</span>
          </h2>
          <p className="max-w-xl text-sm text-zinc-400 sm:text-base">
            Anchored by the flagship{" "}
            <span className="font-medium text-amber-300">Corathing</span>{" "}
            project, alongside live mini-tools and upcoming experiments.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#0c0c14]/90 p-1.5">
          {categories.map((cat) => {
            const active = selected === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelected(cat)}
                className={[
                  "rounded-lg px-3 py-1.5 font-mono text-xs font-medium tracking-wider transition-all",
                  active
                    ? "bg-gradient-to-r from-amber-500/25 via-orange-500/25 to-purple-500/25 text-yellow-200 shadow-[inset_0_0_0_1px_rgba(250,204,21,0.4)]"
                    : "text-zinc-400 hover:text-white",
                ].join(" ")}
              >
                {cat.toUpperCase()}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bento Grid of Projects */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
        {filtered.map((project, index) => {
          const isWide = Boolean(project.featured);
          const isInternal = Boolean(project.href?.startsWith("/"));
          const spanClass = getBentoSpan(project, index, filtered.length);

          return (
            <BentoCard
              key={project.id}
              accent={project.accent}
              className={spanClass}
            >
              <div className="relative flex h-full flex-col justify-between gap-6 p-6 sm:p-7">
                {isWide && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gradient-to-br from-amber-500/20 via-orange-500/15 to-purple-500/25 blur-3xl"
                  />
                )}

                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`font-mono text-[11px] font-semibold tracking-[0.18em] ${subtitleAccent[project.accent]}`}
                    >
                      {project.subtitle}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-widest ${statusStyles[project.status]}`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${statusDot[project.status]}`}
                      />
                      {project.status}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      <h3 className="flex items-center gap-2 text-xl font-bold text-white sm:text-2xl">
                        {isWide && (
                          <Sparkles className="h-5 w-5 text-amber-300" />
                        )}
                        {project.title}
                      </h3>
                      <span className="text-sm font-medium text-zinc-400">
                        · {project.titleKo}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-zinc-300/90">
                      {project.description}
                    </p>
                    <p className="text-xs leading-relaxed text-zinc-400">
                      {project.descriptionKo}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {project.href ? (
                    isInternal ? (
                      <Link
                        href={project.href}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-orange-400/35 bg-orange-500/10 px-3 py-1.5 font-mono text-xs font-semibold text-orange-200 transition-all hover:border-yellow-300/60 hover:bg-orange-500/20 hover:text-yellow-200"
                      >
                        {project.ctaLabel ?? "OPEN"}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    ) : (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-amber-300 transition-colors hover:text-yellow-200"
                      >
                        {project.ctaLabel ?? "OPEN"}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )
                  ) : (
                    <span className="font-mono text-[11px] tracking-wider text-zinc-500">
                      SLOT READY
                    </span>
                  )}
                </div>
              </div>
            </BentoCard>
          );
        })}
      </div>
    </section>
  );
}
