"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, Radio } from "lucide-react";
import { siteConfig } from "@/data/site";
import { BentoCard } from "./BentoCard";

export function ContactBanner() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.brand.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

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
            <div className="max-w-2xl space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-purple-400/35 bg-purple-500/10 px-3 py-1 font-mono text-[11px] font-semibold tracking-widest text-purple-200">
                <Radio className="h-3.5 w-3.5 text-yellow-300" />
                OPEN CHANNEL // DIRECT CONTACT
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Launch what comes next on{" "}
                <span className="text-neon-gradient">corathing.com</span>.
              </h2>
              <p className="text-sm leading-relaxed text-zinc-400 sm:text-base">
                Have feedback, ideas, or a collaboration in mind? Copy the
                contact email below or jump straight into GitHub.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-yellow-300 via-amber-400 to-orange-500 px-5 py-3.5 font-mono text-xs font-bold tracking-wider text-zinc-950 shadow-[0_0_32px_-6px_rgba(245,158,11,0.75)] transition-transform hover:scale-[1.02] active:scale-[0.99]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" />
                    COPIED TO CLIPBOARD
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    {siteConfig.brand.email}
                  </>
                )}
              </button>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={`mailto:${siteConfig.brand.email}`}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 font-mono text-xs text-zinc-200 transition-colors hover:border-amber-400/45 hover:text-amber-300"
                >
                  <Mail className="h-3.5 w-3.5" />
                  MAIL
                </a>
                {siteConfig.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 font-mono text-xs text-zinc-200 transition-colors hover:border-purple-400/50 hover:text-purple-300"
                  >
                    {social.label.toUpperCase()}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </BentoCard>
    </section>
  );
}
