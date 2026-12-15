"use client";

import { useState } from "react";
import { Menu, X, Terminal, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#06060a]/80 backdrop-blur-xl">
      {/* Subtle neon top accent line */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-yellow-300/70 via-amber-500/80 via-orange-500/80 to-purple-500/80"
      />

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#overview" className="group flex items-center gap-3">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-amber-400/35 bg-gradient-to-br from-amber-500/20 via-orange-500/15 to-purple-500/25 shadow-[0_0_20px_-4px_rgba(245,158,11,0.55)] transition-transform duration-300 group-hover:scale-105">
            <Terminal className="h-4 w-4 text-amber-300" />
          </div>
          <div className="flex flex-col">
            <span className="font-mono text-sm font-bold tracking-[0.2em] text-white">
              {siteConfig.brand.name}
            </span>
            <span className="flex items-center gap-1.5 font-mono text-[10px] tracking-widest text-amber-300/80">
              <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-yellow-300 shadow-[0_0_8px_#fde047]" />
              {siteConfig.brand.version}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {siteConfig.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3.5 py-2 font-mono text-xs tracking-wider text-zinc-400 transition-colors hover:bg-white/[0.04] hover:text-amber-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Action */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={siteConfig.socials[0]?.href || "#contact"}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/40 bg-amber-500/10 px-4 py-2 font-mono text-xs font-semibold tracking-wider text-amber-200 shadow-[0_0_24px_-8px_rgba(245,158,11,0.65)] transition-all hover:border-amber-300/75 hover:bg-amber-500/20 hover:text-yellow-200"
          >
            CORATHING REPO
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-300 transition-colors hover:border-amber-400/40 hover:text-amber-300 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="border-t border-white/[0.07] bg-[#08080e]/95 px-4 py-4 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-1">
            {siteConfig.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 font-mono text-xs tracking-wider text-zinc-300 transition-colors hover:bg-amber-500/10 hover:text-amber-300"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
