import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Sparkles, Terminal } from "lucide-react";
import { KakaoConfettiFrame } from "@/components/tools/KakaoConfettiFrame";

export const metadata: Metadata = {
  title: "Kakao Confetti Frame",
  description:
    "100% browser-local KakaoTalk feed confetti frame generator — convert 1:1 square photos into 4:5, 3:4, 9:16, or custom sizes with 9 cute confetti themes and Korean fonts.",
};

export default function KakaoConfettiFramePage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#06060a]">
      {/* Cyberpunk ambient backdrop */}
      <div
        aria-hidden="true"
        className="cyber-grid pointer-events-none fixed inset-0 z-0 opacity-75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-32 left-1/2 z-0 h-[420px] w-[680px] -translate-x-1/2 rounded-full bg-gradient-to-r from-amber-500/15 via-orange-500/12 to-purple-600/18 blur-[130px]"
      />

      <div className="relative z-10 flex min-h-screen flex-col">
        {/* Compact Corathing Tool Header */}
        <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#06060a]/85 backdrop-blur-xl">
          <div
            aria-hidden="true"
            className="h-[2px] w-full bg-gradient-to-r from-yellow-300/70 via-amber-500/80 via-orange-500/80 to-purple-500/80"
          />
          <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs font-medium text-zinc-300 transition hover:border-amber-400/45 hover:text-amber-300"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                CORATHING
              </Link>
              <span className="hidden font-mono text-xs text-zinc-600 sm:inline">
                {"//"}
              </span>
              <span className="hidden items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-amber-300 sm:inline-flex">
                <Terminal className="h-3.5 w-3.5" />
                TOOLS / KAKAO-CONFETTI-FRAME
              </span>
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/30 bg-purple-500/10 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-purple-200">
              <Sparkles className="h-3.5 w-3.5 text-yellow-300" />
              MINI TOOL
            </div>
          </div>
        </header>

        {/* Workspace */}
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
          <KakaoConfettiFrame />
        </main>
      </div>
    </div>
  );
}
