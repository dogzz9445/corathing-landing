import {
  ArrowRight,
  BookOpen,
  Download,
  Flame,
  Layers,
  Radio,
  Sparkles,
} from "lucide-react";
import { BentoCard } from "@/components/BentoCard";
import { ContactBanner } from "@/components/ContactBanner";
import { Navbar } from "@/components/Navbar";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { Reveal } from "@/components/Reveal";
import { siteConfig, type NeonAccent } from "@/data/site";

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
                <Download className="h-4 w-4" />
                {siteConfig.hero.secondaryCta.label}
              </a>
            </div>
            <p className="-mt-4 font-mono text-[11px] tracking-wider text-zinc-500">
              {siteConfig.hero.downloadNote}
            </p>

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

          {/* PROJECTS BENTO SHOWCASE */}
          <ProjectShowcase />

          {/* STUDIO NOTES STRIP */}
          <section id="labs" className="scroll-mt-24 space-y-6">
            <Reveal className="space-y-2">
              <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-purple-300">
                <BookOpen className="h-3.5 w-3.5" />
                UPDATES // STUDIO NOTES
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Notes &amp; Releases
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {siteConfig.labNotes.map((note, index) => (
                <Reveal key={note.id} delay={index * 110}>
                  <BentoCard accent={note.accent} className="h-full">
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
                </Reveal>
              ))}
            </div>
          </section>

          {/* CONTACT CTA */}
          <Reveal>
            <ContactBanner />
          </Reveal>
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
