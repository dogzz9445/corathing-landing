import { ArrowUpRight, Radio } from "lucide-react";
import { siteConfig } from "@/data/site";
import { BentoCard } from "./BentoCard";

export function ContactBanner() {
  const [primarySocial, ...otherSocials] = siteConfig.socials;

  return (
    <section id="contact" className="scroll-mt-24">
      <BentoCard accent="purple" className="overflow-hidden">
        <div className="relative px-6 py-10 sm:px-10 sm:py-14">
          {/* Dual Cyberpunk Nebula Halos */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-amber-500/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-20 h-80 w-80 rounded-full bg-purple-600/25 blur-3xl"
          />

          <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-3.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-purple-400/35 bg-purple-500/10 px-3 py-1 font-mono text-[11px] font-semibold tracking-widest text-purple-200">
                <Radio className="h-3.5 w-3.5 text-yellow-300" />
                OPEN CHANNEL // GITHUB
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Follow what comes next on{" "}
                <span className="text-neon-gradient">GitHub</span>.
              </h2>
              <div className="space-y-1.5">
                <p className="text-sm leading-relaxed text-zinc-300/90 sm:text-base">
                  Explore the flagship Corathing repository, open issues, or
                  follow new releases and mini tools directly on GitHub.
                </p>
                <p className="text-xs leading-relaxed text-zinc-400 sm:text-sm">
                  메인 프로젝트 Corathing 소스 코드와 업데이트, 피드백은
                  GitHub에서 확인하고 소통할 수 있습니다.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              {primarySocial && (
                <a
                  href={primarySocial.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-yellow-300 via-amber-400 to-orange-500 px-6 py-3.5 font-mono text-xs font-bold tracking-wider text-zinc-950 shadow-[0_0_32px_-6px_rgba(245,158,11,0.75)] transition-transform hover:scale-[1.02] active:scale-[0.99]"
                >
                  {primarySocial.label.toUpperCase()}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}

              {otherSocials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-purple-400/35 bg-purple-500/10 px-6 py-3 font-mono text-xs font-semibold tracking-wider text-purple-200 transition-colors hover:border-purple-300/70 hover:bg-purple-500/20 hover:text-white"
                >
                  {social.label.toUpperCase()} ({social.handle})
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </BentoCard>
    </section>
  );
}
