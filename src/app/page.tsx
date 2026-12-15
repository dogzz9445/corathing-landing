import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Flame,
  Layers,
  Palette,
  Radio,
  Sparkles,
  TerminalSquare,
  Zap,
} from "lucide-react";
import { BentoCard } from "@/components/BentoCard";
import { ContactBanner } from "@/components/ContactBanner";
import { IdentityModule } from "@/components/IdentityModule";
import { Navbar } from "@/components/Navbar";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { siteConfig, type NeonAccent } from "@/data/site";

const metricTextAccent: Record<NeonAccent, string> = {
  amber: "text-amber-300",
  yellow: "text-yellow-300",
  orange: "text-orange-400",
  purple: "text-purple-300",
};

const chipAccent: Record<NeonAccent, string> = {
  amber:
    "border-amber-400/25 bg-amber-500/[0.08] text-amber-200 hover:border-amber-300/60 hover:bg-amber-500/15",
  yellow:
    "border-yellow-300/25 bg-yellow-400/[0.08] text-yellow-200 hover:border-yellow-300/60 hover:bg-yellow-400/15",
  orange:
    "border-orange-400/25 bg-orange-500/[0.08] text-orange-200 hover:border-orange-400/60 hover:bg-orange-500/15",
  purple:
    "border-purple-400/25 bg-purple-500/[0.09] text-purple-200 hover:border-purple-400/60 hover:bg-purple-500/15",
};

const noteTagAccent: Record<NeonAccent, string> = {
  amber: "text-amber-300 border-amber-400/30 bg-amber-500/10",
  yellow: "text-yellow-200 border-yellow-300/30 bg-yellow-400/10",
  orange: "text-orange-300 border-orange-400/30 bg-orange-500/10",
  purple: "text-purple-300 border-purple-400/30 bg-purple-500/10",
};

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#06060a]">
      {/* Cyberpunk Architectural Grid & Ambient Neon Plasma */}
      <div
        aria-hidden="true"
        className="cyber-grid pointer-events-none fixed inset-0 z-0 opacity-80"
      />
      <div
        aria-hidden="true"
        className="cyber-scanlines pointer-events-none fixed inset-0 z-0 opacity-70"
      />
      <div
        aria-hidden="true"
        className="animate-pulse-glow pointer-events-none fixed -top-40 left-1/2 z-0 h-[520px] w-[780px] -translate-x-1/2 rounded-full bg-gradient-to-r from-amber-500/18 via-orange-500/14 to-purple-600/22 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 right-[-120px] z-0 h-[420px] w-[420px] rounded-full bg-purple-600/15 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-[-140px] top-1/2 z-0 h-[360px] w-[360px] rounded-full bg-amber-500/12 blur-[130px]"
      />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />

        <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-20 px-4 pb-24 pt-14 sm:px-6 sm:pt-20 lg:px-8">
          {/* HERO SECTION */}
          <section id="overview" className="scroll-mt-24 space-y-8">
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-500/10 px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.18em] text-amber-200 shadow-[0_0_24px_-6px_rgba(245,158,11,0.65)]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-yellow-300 shadow-[0_0_10px_#fde047]" />
                {siteConfig.hero.badge}
              </div>
              <span className="font-mono text-xs tracking-widest text-zinc-500">
                {siteConfig.brand.location}
              </span>
            </div>

            <div className="max-w-4xl space-y-5">
              <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
                <span className="block">{siteConfig.hero.headlineTop}</span>
                <span className="text-neon-gradient block">
                  {siteConfig.hero.headlineAccent}
                </span>
              </h1>
              <div className="max-w-2xl space-y-2.5">
                <p className="text-base leading-relaxed text-zinc-300 sm:text-lg">
                  {siteConfig.hero.description}
                </p>
                <p className="text-sm leading-relaxed text-zinc-400 sm:text-base">
                  {siteConfig.hero.descriptionKo}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href={siteConfig.hero.primaryCta.href}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-yellow-300 via-amber-400 to-orange-500 px-6 py-3.5 font-mono text-xs font-bold tracking-wider text-zinc-950 shadow-[0_0_36px_-6px_rgba(245,158,11,0.8)] transition-all hover:scale-[1.02] hover:shadow-[0_0_46px_-4px_rgba(255,107,26,0.85)]"
              >
                {siteConfig.hero.primaryCta.label}
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={siteConfig.hero.secondaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-purple-400/35 bg-purple-500/10 px-6 py-3.5 font-mono text-xs font-semibold tracking-wider text-purple-200 shadow-[0_0_28px_-10px_rgba(168,85,247,0.65)] transition-all hover:border-purple-300/70 hover:bg-purple-500/20 hover:text-white"
              >
                {siteConfig.hero.secondaryCta.label}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            {/* Studio HUD Status Strip */}
            <div className="grid grid-cols-2 gap-2.5 rounded-2xl border border-white/[0.07] bg-[#0a0a11]/80 p-3 backdrop-blur-md sm:grid-cols-4">
              <div className="flex items-center gap-2.5 rounded-xl bg-white/[0.02] px-3 py-2">
                <Radio className="h-4 w-4 shrink-0 text-amber-400" />
                <div className="min-w-0">
                  <p className="font-mono text-[10px] tracking-widest text-zinc-500">
                    STATUS
                  </p>
                  <p className="truncate font-mono text-xs font-semibold text-zinc-200">
                    ONLINE
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl bg-white/[0.02] px-3 py-2">
                <Sparkles className="h-4 w-4 shrink-0 text-yellow-300" />
                <div className="min-w-0">
                  <p className="font-mono text-[10px] tracking-widest text-zinc-500">
                    FLAGSHIP
                  </p>
                  <p className="truncate font-mono text-xs font-semibold text-zinc-200">
                    CORATHING
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl bg-white/[0.02] px-3 py-2">
                <Layers className="h-4 w-4 shrink-0 text-orange-400" />
                <div className="min-w-0">
                  <p className="font-mono text-[10px] tracking-widest text-zinc-500">
                    PLAYGROUND
                  </p>
                  <p className="truncate font-mono text-xs font-semibold text-zinc-200">
                    MINI TOOLS
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl bg-white/[0.02] px-3 py-2">
                <Flame className="h-4 w-4 shrink-0 text-purple-400" />
                <div className="min-w-0">
                  <p className="font-mono text-[10px] tracking-widest text-zinc-500">
                    DOMAIN
                  </p>
                  <p className="truncate font-mono text-xs font-semibold text-zinc-200">
                    {siteConfig.brand.domain.toUpperCase()}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* MAIN CYBERPUNK BENTO GRID */}
          <section id="bento" className="scroll-mt-24 space-y-6">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-amber-300">
                <TerminalSquare className="h-3.5 w-3.5" />
                BENTO MATRIX // STUDIO HIGHLIGHTS
              </div>
              <span className="hidden font-mono text-[11px] text-zinc-500 sm:inline">
                HOVER CARDS FOR NEON HIGHLIGHTS
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              {/* Row 1 Left: 7-col Interactive Studio Manifest */}
              <IdentityModule />

              {/* Row 1 Right: 5-col Hub Snapshot */}
              <BentoCard accent="purple" className="lg:col-span-5">
                <div className="flex h-full flex-col justify-between gap-5 p-6 sm:p-7">
                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/10 px-3 py-1 font-mono text-[11px] font-medium tracking-widest text-purple-200">
                      <Activity className="h-3.5 w-3.5 text-purple-300" />
                      HUB SNAPSHOT
                    </div>
                    <span className="font-mono text-[11px] text-yellow-300/90">
                      ● ACTIVE
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {siteConfig.telemetry.map((item) => (
                      <div
                        key={item.label}
                        className="rounded-xl border border-white/[0.07] bg-black/40 p-4 transition-colors hover:border-white/15"
                      >
                        <p className="font-mono text-[10px] tracking-[0.16em] text-zinc-500">
                          {item.label}
                        </p>
                        <p
                          className={`mt-2 font-mono text-xl font-bold tracking-tight sm:text-2xl ${metricTextAccent[item.accent]}`}
                        >
                          {item.value}
                        </p>
                        <p className="mt-1.5 text-xs leading-snug text-zinc-400">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </BentoCard>

              {/* Row 2 Left: 5-col Focus Areas */}
              <BentoCard accent="yellow" className="lg:col-span-5">
                <div className="flex h-full flex-col justify-between gap-5 p-6 sm:p-7">
                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.18em] text-yellow-300">
                      <Zap className="h-3.5 w-3.5" />
                      FOCUS AREAS
                    </div>
                    <h3 className="text-xl font-bold text-white">
                      What Gets Built Here
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {siteConfig.focusAreas.map((area) => (
                      <span
                        key={area.name}
                        className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition-colors ${chipAccent[area.accent]}`}
                      >
                        {area.name}
                      </span>
                    ))}
                  </div>
                </div>
              </BentoCard>

              {/* Row 2 Middle: 4-col Active Signal / Now Building */}
              <BentoCard accent="orange" className="lg:col-span-4">
                <div className="flex h-full flex-col justify-between gap-5 p-6 sm:p-7">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-400/35 bg-orange-500/10 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-widest text-orange-300">
                        <Flame className="h-3 w-3" />
                        {siteConfig.nowBuilding.badge}
                      </span>
                      <span className="font-mono text-xs font-bold text-yellow-300">
                        {siteConfig.nowBuilding.progress}%
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white">
                      {siteConfig.nowBuilding.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-zinc-400">
                      {siteConfig.nowBuilding.description}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-yellow-300 via-amber-400 via-orange-500 to-purple-500 shadow-[0_0_16px_rgba(255,107,26,0.85)]"
                        style={{ width: `${siteConfig.nowBuilding.progress}%` }}
                      />
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {siteConfig.nowBuilding.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[10px] tracking-wider text-zinc-400"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </BentoCard>

              {/* Row 2 Right: 3-col Neon Spectrum Palette Card */}
              <BentoCard accent="purple" className="lg:col-span-3">
                <div className="flex h-full flex-col justify-between gap-5 p-6 sm:p-7">
                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-[0.18em] text-purple-300">
                      <Palette className="h-3.5 w-3.5" />
                      NEON SPECTRUM
                    </div>
                    <h3 className="text-lg font-bold text-white">
                      Visual Signature
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="rounded-xl border border-amber-400/30 bg-amber-500/15 p-2.5">
                      <span className="block h-3 w-full rounded bg-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.8)]" />
                      <span className="mt-2 block font-mono text-[10px] text-amber-200">
                        AMBER
                      </span>
                    </div>
                    <div className="rounded-xl border border-yellow-300/30 bg-yellow-400/15 p-2.5">
                      <span className="block h-3 w-full rounded bg-yellow-300 shadow-[0_0_12px_rgba(250,204,21,0.8)]" />
                      <span className="mt-2 block font-mono text-[10px] text-yellow-200">
                        YELLOW
                      </span>
                    </div>
                    <div className="rounded-xl border border-orange-400/30 bg-orange-500/15 p-2.5">
                      <span className="block h-3 w-full rounded bg-orange-500 shadow-[0_0_12px_rgba(255,107,26,0.85)]" />
                      <span className="mt-2 block font-mono text-[10px] text-orange-200">
                        ORANGE
                      </span>
                    </div>
                    <div className="rounded-xl border border-purple-400/30 bg-purple-500/15 p-2.5">
                      <span className="block h-3 w-full rounded bg-purple-500 shadow-[0_0_12px_rgba(168,85,247,0.85)]" />
                      <span className="mt-2 block font-mono text-[10px] text-purple-200">
                        PURPLE
                      </span>
                    </div>
                  </div>
                </div>
              </BentoCard>
            </div>
          </section>

          {/* PROJECTS BENTO SHOWCASE */}
          <ProjectShowcase />

          {/* STUDIO NOTES STRIP */}
          <section id="labs" className="scroll-mt-24 space-y-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-purple-300">
                <BookOpen className="h-3.5 w-3.5" />
                UPDATES // STUDIO NOTES
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Notes &amp; Releases
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {siteConfig.labNotes.map((note) => (
                <BentoCard key={note.id} accent={note.accent}>
                  <article className="flex h-full flex-col justify-between gap-4 p-6">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-widest ${noteTagAccent[note.accent]}`}
                        >
                          {note.tag}
                        </span>
                        <span className="font-mono text-[11px] text-zinc-500">
                          {note.date}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold leading-snug text-white">
                        {note.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-zinc-400">
                        {note.summary}
                      </p>
                    </div>
                    <div className="border-t border-white/[0.06] pt-3 font-mono text-[11px] text-zinc-500">
                      CORATHING LOG
                    </div>
                  </article>
                </BentoCard>
              ))}
            </div>
          </section>

          {/* CONTACT CTA */}
          <ContactBanner />
        </main>

        {/* FOOTER */}
        <footer className="relative border-t border-white/[0.07] bg-[#050508]/90">
          <div
            aria-hidden="true"
            className="h-px w-full bg-gradient-to-r from-transparent via-amber-400/50 via-orange-500/50 to-purple-500/50"
          />
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 font-mono text-xs text-zinc-400">
              <span className="font-bold tracking-[0.2em] text-white">
                {siteConfig.brand.name}
              </span>
              <span className="text-zinc-600">{"//"}</span>
              <span>
                © {new Date().getFullYear()} {siteConfig.brand.domain}
              </span>
            </div>
            <div className="flex items-center gap-5 font-mono text-xs text-zinc-500">
              <span>DIGITAL STUDIO &amp; PLAYGROUND</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
