"use client";

import { useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Download,
  Layers,
  MousePointerClick,
  Plus,
  Sparkles,
} from "lucide-react";
import { siteConfig, type NeonAccent, type ProjectItem } from "@/data/site";
import { BentoCard } from "./BentoCard";
import { Reveal } from "./Reveal";
import { ConfettiPreview } from "./projects/ConfettiPreview";
import { VideoPreview } from "./projects/VideoPreview";

const categories = ["All", "Flagship", "Tools", "Lab"] as const;
type Category = (typeof categories)[number];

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

function getSpan(project: ProjectItem, visible: ProjectItem[]): string {
  if (project.featured) return "lg:col-span-12";
  const regular = visible.filter((p) => !p.featured);
  if (regular.length === 1) return "lg:col-span-12";
  return project.media?.kind === "confetti-preview"
    ? "lg:col-span-7"
    : "lg:col-span-5";
}

/** Swap state inside a View Transition when the browser supports it. */
function withViewTransition(update: () => void) {
  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => unknown;
  };
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!doc.startViewTransition || reduce) {
    update();
    return;
  }
  doc.startViewTransition(() => flushSync(update));
}

export function ProjectShowcase() {
  const [selected, setSelected] = useState<Category>("All");
  const [interacted, setInteracted] = useState(false);

  const visible =
    selected === "All"
      ? siteConfig.projects
      : siteConfig.projects.filter((p) => p.category === selected);

  const select = (cat: Category) => {
    if (cat === selected) return;
    withViewTransition(() => {
      setInteracted(true);
      setSelected(cat);
    });
  };

  return (
    <section id="projects" className="scroll-mt-24 space-y-8">
      <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-orange-400">
            <Layers className="h-3.5 w-3.5" />
            SHOWCASE // PROJECTS
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Projects &amp; <span className="text-neon-gradient">Launchpad</span>
          </h2>
          <p className="max-w-xl text-sm text-zinc-400 sm:text-base">
            The flagship{" "}
            <span className="font-medium text-amber-300">Corathing</span>{" "}
            desktop app, plus mini tools you can open and use right now.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="프로젝트 카테고리"
          className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#0c0c14]/90 p-1.5"
        >
          {categories.map((cat) => {
            const active = selected === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => select(cat)}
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
      </Reveal>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {visible.map((project, index) => (
          <Reveal
            key={project.id}
            delay={index * 110}
            immediate={interacted}
            className={`min-w-0 ${getSpan(project, visible)}`}
          >
            {project.featured ? (
              <FlagshipCard project={project} />
            ) : project.media?.kind === "confetti-preview" ? (
              <ToolCard project={project} />
            ) : (
              <SlotCard project={project} />
            )}
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function CardHeader({ project }: { project: ProjectItem }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span
        className={`min-w-0 font-mono text-[11px] font-semibold tracking-[0.18em] ${subtitleAccent[project.accent]}`}
      >
        {project.subtitle}
      </span>
      <span
        className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-widest ${statusStyles[project.status]}`}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full ${statusDot[project.status]}`}
        />
        {project.status}
      </span>
    </div>
  );
}

function CardTitle({
  project,
  icon,
  size = "md",
}: {
  project: ProjectItem;
  icon?: ReactNode;
  size?: "md" | "lg";
}) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
      <h3
        className={[
          "flex items-center gap-2 font-bold text-white",
          size === "lg" ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl",
        ].join(" ")}
      >
        {icon}
        {project.title}
      </h3>
      <span className="text-sm font-medium text-zinc-400">
        · {project.titleKo}
      </span>
    </div>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <span
          key={tag}
          className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

function Cta({ project }: { project: ProjectItem }) {
  if (!project.href) {
    return (
      <span className="font-mono text-[11px] tracking-wider text-zinc-500">
        SLOT READY
      </span>
    );
  }
  if (project.href.startsWith("/")) {
    return (
      <Link
        href={project.href}
        className="inline-flex items-center gap-1.5 rounded-lg border border-orange-400/35 bg-orange-500/10 px-3 py-1.5 font-mono text-xs font-semibold text-orange-200 transition-all hover:border-yellow-300/60 hover:bg-orange-500/20 hover:text-yellow-200"
      >
        {project.ctaLabel ?? "OPEN"}
        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
      </Link>
    );
  }
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/35 bg-amber-500/10 px-3 py-1.5 font-mono text-xs font-semibold text-amber-200 transition-all hover:border-yellow-300/60 hover:bg-amber-500/20 hover:text-yellow-200"
    >
      {project.ctaLabel ?? "OPEN"}
      <ArrowUpRight className="h-3.5 w-3.5" />
    </a>
  );
}

function DownloadCta({ project }: { project: ProjectItem }) {
  const download = project.download;
  if (!download) return null;
  return (
    <div className="space-y-2.5 rounded-xl border border-amber-400/25 bg-amber-500/[0.06] p-4">
      <div className="flex flex-wrap items-center gap-3">
        <a
          href={download.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-yellow-300 via-amber-400 to-orange-500 px-5 py-3 font-mono text-xs font-bold tracking-wider text-zinc-950 shadow-[0_0_32px_-6px_rgba(245,158,11,0.75)] transition-transform hover:scale-[1.02] active:scale-[0.99]"
        >
          <Download className="h-4 w-4" />
          {download.label}
        </a>
        <span className="font-mono text-[11px] tracking-wider text-zinc-400">
          GITHUB RELEASES · LATEST
        </span>
      </div>
      <ul className="space-y-1 text-xs text-zinc-400">
        {download.requirements.map((line) => (
          <li key={line} className="flex items-center gap-2">
            <span className="h-1 w-1 shrink-0 rounded-full bg-amber-300/70" />
            {line}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Flagship: demo video + what it is ---------- */

function FlagshipCard({ project }: { project: ProjectItem }) {
  const media = project.media?.kind === "video" ? project.media : null;

  return (
    <BentoCard
      accent={project.accent}
      className="h-full"
      style={{ viewTransitionName: `project-${project.id}` }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-gradient-to-br from-amber-500/20 via-orange-500/10 to-transparent blur-3xl"
      />
      <div className="relative grid gap-7 p-5 sm:p-7 lg:grid-cols-12 lg:items-center lg:gap-9">
        {media && (
          <div className="min-w-0 lg:col-span-7">
            <VideoPreview
              src={media.src}
              webm={media.webm}
              poster={media.poster}
              alt={media.alt}
              title="Corathing — My Project / My Workflow"
            />
          </div>
        )}

        <div
          className={
            media
              ? "min-w-0 space-y-5 lg:col-span-5"
              : "min-w-0 space-y-5 lg:col-span-12"
          }
        >
          <CardHeader project={project} />
          <div className="space-y-3">
            <CardTitle
              project={project}
              size="lg"
              icon={<Sparkles className="h-6 w-6 text-amber-300" />}
            />
            <p className="text-sm leading-relaxed text-zinc-300/90 sm:text-[15px]">
              {project.description}
            </p>
            <p className="text-xs leading-relaxed text-zinc-400 sm:text-sm">
              {project.descriptionKo}
            </p>
          </div>

          <DownloadCta project={project} />

          {project.features && (
            <ul className="space-y-2">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-sm text-zinc-200"
                >
                  <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border border-amber-400/40 bg-amber-500/15">
                    <Check className="h-3 w-3 text-amber-300" />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-4">
            <Tags tags={project.stack ?? project.tags} />
            <Cta project={project} />
          </div>
        </div>
      </div>
    </BentoCard>
  );
}

/* ---------- Mini tool: live preview of the real renderer ---------- */

function ToolCard({ project }: { project: ProjectItem }) {
  const [active, setActive] = useState(false);

  return (
    <div
      className="h-full"
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onFocus={() => setActive(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setActive(false);
      }}
    >
      <BentoCard
        accent={project.accent}
        className="h-full"
        style={{ viewTransitionName: `project-${project.id}` }}
      >
        <div className="grid h-full gap-6 p-5 sm:grid-cols-[minmax(0,1fr)_200px] sm:p-7 xl:grid-cols-[minmax(0,1fr)_230px]">
          <div className="flex min-w-0 flex-col justify-between gap-6">
            <div className="space-y-4">
              <CardHeader project={project} />
              <div className="space-y-2.5">
                <CardTitle project={project} />
                <p className="text-sm leading-relaxed text-zinc-300/90">
                  {project.description}
                </p>
                <p className="text-xs leading-relaxed text-zinc-400">
                  {project.descriptionKo}
                </p>
              </div>
              <p className="hidden items-center gap-1.5 font-mono text-[10px] tracking-wider text-zinc-500 [@media(hover:hover)]:inline-flex">
                <MousePointerClick className="h-3 w-3" />
                카드에 마우스를 올리면 2컷 레이아웃으로 바뀌어요
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-4">
              <Tags tags={project.tags} />
              <Cta project={project} />
            </div>
          </div>

          {project.href && (
            <Link
              href={project.href}
              aria-label={`${project.title} 열기`}
              tabIndex={-1}
              className="order-first mx-auto block w-full max-w-[260px] sm:order-none transition-transform duration-500 ease-out hover:-rotate-1 sm:max-w-none"
            >
              <ConfettiPreview active={active} />
            </Link>
          )}
        </div>
      </BentoCard>
    </div>
  );
}

/* ---------- Upcoming slot ---------- */

function SlotCard({ project }: { project: ProjectItem }) {
  return (
    <BentoCard
      accent={project.accent}
      className="h-full"
      style={{ viewTransitionName: `project-${project.id}` }}
    >
      <div className="flex h-full flex-col justify-between gap-6 p-5 sm:p-7">
        <div className="space-y-4">
          <CardHeader project={project} />

          <div className="relative flex h-32 items-center justify-center overflow-hidden rounded-xl border border-dashed border-yellow-300/25 bg-[repeating-linear-gradient(135deg,rgba(250,204,21,0.04)_0_10px,transparent_10px_20px)]">
            <div
              aria-hidden="true"
              className="animate-slot-scan absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-transparent via-yellow-300/15 to-transparent"
            />
            <div className="relative flex flex-col items-center gap-2">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-yellow-300/40 bg-yellow-400/10 text-yellow-200 shadow-[0_0_24px_-6px_rgba(250,204,21,0.6)] transition-transform duration-300 group-hover:rotate-90">
                <Plus className="h-5 w-5" />
              </span>
              <span className="font-mono text-[11px] text-zinc-400">
                ~/lab/next-tool
                <span className="animate-caret text-yellow-300">_</span>
              </span>
            </div>
          </div>

          <div className="space-y-2.5">
            <CardTitle project={project} />
            <p className="text-sm leading-relaxed text-zinc-300/90">
              {project.description}
            </p>
            <p className="text-xs leading-relaxed text-zinc-400">
              {project.descriptionKo}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-4">
          <Tags tags={project.tags} />
          <Cta project={project} />
        </div>
      </div>
    </BentoCard>
  );
}
