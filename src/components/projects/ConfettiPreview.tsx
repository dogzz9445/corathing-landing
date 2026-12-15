"use client";

import { useEffect, useRef, useState } from "react";
import { Jua } from "next/font/google";
import {
  BASIC_THEMES,
  BG_MAP,
  CHUBBY_THEMES,
  createRandom,
  drawBear,
  drawFullConfetti,
  drawMochi,
  drawPeach,
  type ThemeKey,
} from "@/lib/confetti";

const juaFont = Jua({ weight: "400", subsets: ["latin"], display: "swap" });

const THEMES = [...BASIC_THEMES, ...CHUBBY_THEMES];
const FRAME_W = 600;
const FRAME_H = 750; // 4:5 KakaoTalk feed ratio
const CYCLE_MS = 2200;

type Layout = "one" | "two";

/** Soft pastel "photo" with a chubby character, standing in for a user photo. */
function drawSamplePhoto(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  variant: 0 | 1
) {
  const radius = size * 0.06;
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.12)";
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 6;
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.roundRect(x - 10, y - 10, size + 20, size + 20, radius + 6);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, size, size, radius);
  ctx.clip();
  const grad = ctx.createLinearGradient(x, y, x + size, y + size);
  if (variant === 0) {
    grad.addColorStop(0, "#FFE3EC");
    grad.addColorStop(1, "#FFF6D6");
  } else {
    grad.addColorStop(0, "#DFF1FF");
    grad.addColorStop(1, "#EFE4FF");
  }
  ctx.fillStyle = grad;
  ctx.fillRect(x, y, size, size);

  // soft ground shadow
  ctx.fillStyle = "rgba(0,0,0,0.06)";
  ctx.beginPath();
  ctx.ellipse(
    x + size / 2,
    y + size * 0.8,
    size * 0.3,
    size * 0.05,
    0,
    0,
    Math.PI * 2
  );
  ctx.fill();

  ctx.translate(x + size / 2, y + size * 0.52);
  if (variant === 0) {
    drawBear(ctx, size * 0.26);
  } else {
    drawPeach(ctx, size * 0.22);
    ctx.translate(size * 0.26, size * 0.14);
    drawMochi(ctx, size * 0.11);
  }
  ctx.restore();
}

function drawFrame(
  canvas: HTMLCanvasElement,
  theme: ThemeKey,
  layout: Layout,
  fontFamily: string
) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cssW = canvas.clientWidth || 300;
  const scale = (cssW * dpr) / FRAME_W;
  canvas.width = Math.round(FRAME_W * scale);
  canvas.height = Math.round(FRAME_H * scale);

  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = BG_MAP[theme];
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  drawFullConfetti(ctx, canvas.width, canvas.height, theme, createRandom(7));

  ctx.scale(scale, scale);
  if (layout === "one") {
    drawSamplePhoto(ctx, 90, 120, 420, 0);
  } else {
    drawSamplePhoto(ctx, 46, 190, 244, 0);
    drawSamplePhoto(ctx, 310, 190, 244, 1);
  }

  const caption =
    layout === "one" ? "말랑말랑 모찌볼 🧸" : "살이 뚠뚠 볼이 통통 🍑";
  ctx.save();
  ctx.font = `400 46px ${fontFamily}, "Apple SD Gothic Neo", sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineJoin = "round";
  ctx.shadowColor = "rgba(0,0,0,0.14)";
  ctx.shadowBlur = 6;
  ctx.shadowOffsetY = 2;
  ctx.strokeStyle = "#FFFFFF";
  ctx.lineWidth = 10;
  const cy = layout === "one" ? 640 : 560;
  ctx.strokeText(caption, FRAME_W / 2, cy);
  ctx.shadowColor = "transparent";
  ctx.fillStyle = "#5C3D2E";
  ctx.fillText(caption, FRAME_W / 2, cy);
  ctx.restore();
}

/**
 * A live, self-running miniature of the Kakao Confetti Frame tool: it cycles
 * through the real confetti themes and switches to the 2-cut layout on hover.
 */
export function ConfettiPreview({ active }: { active?: boolean }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasA = useRef<HTMLCanvasElement>(null);
  const canvasB = useRef<HTMLCanvasElement>(null);
  const [themeIndex, setThemeIndex] = useState(0);
  const [front, setFront] = useState<"a" | "b">("a");
  const [inView, setInView] = useState(false);
  const [fontReady, setFontReady] = useState(false);
  const layout: Layout = active ? "two" : "one";
  const theme = THEMES[themeIndex];

  // Wait for the Korean display font so the caption doesn't flash a fallback.
  useEffect(() => {
    let cancelled = false;
    const family = juaFont.style.fontFamily;
    document.fonts
      .load(`46px ${family}`, "말랑모찌볼뚠통")
      .catch(() => undefined)
      .finally(() => !cancelled && setFontReady(true));
    return () => {
      cancelled = true;
    };
  }, []);

  // Only animate while on screen.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {
      threshold: 0.2,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setThemeIndex((i) => (i + 1) % THEMES.length);
    }, CYCLE_MS);
    return () => window.clearInterval(id);
  }, [inView]);

  // Draw the next frame on the hidden canvas, then cross-fade to it.
  useEffect(() => {
    if (!fontReady) return;
    const target = front === "a" ? canvasB.current : canvasA.current;
    if (!target) return;
    drawFrame(target, theme.key, layout, juaFont.style.fontFamily);
    setFront((f) => (f === "a" ? "b" : "a"));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `front` is flipped here
  }, [theme.key, layout, fontReady]);

  // Keep both canvases crisp on resize.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof ResizeObserver === "undefined" || !fontReady) return;
    const ro = new ResizeObserver(() => {
      const visible = front === "a" ? canvasA.current : canvasB.current;
      if (visible)
        drawFrame(visible, theme.key, layout, juaFont.style.fontFamily);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [front, theme.key, layout, fontReady]);

  return (
    <div className="relative">
      <div
        ref={wrapRef}
        className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#FFFDF7] shadow-[0_20px_60px_-20px_rgba(255,107,26,0.45)] ring-1 ring-white/10"
      >
        {(["a", "b"] as const).map((key) => (
          <canvas
            key={key}
            ref={key === "a" ? canvasA : canvasB}
            aria-hidden="true"
            className="absolute inset-0 h-full w-full transition-opacity duration-500 ease-out"
            style={{ opacity: front === key ? 1 : 0 }}
          />
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 font-mono text-[10px] tracking-wider text-zinc-400">
        <span aria-live="polite" className="truncate text-orange-200">
          THEME {theme.label}
        </span>
        <span className="shrink-0 rounded border border-white/10 px-1.5 py-0.5 text-zinc-400">
          {layout === "one" ? "1-CUT" : "2-CUT"} · 4:5
        </span>
      </div>

      <div className="mt-2 flex gap-1" aria-hidden="true">
        {THEMES.map((t, i) => (
          <span
            key={t.key}
            className={[
              "h-1 flex-1 rounded-full transition-colors duration-500",
              i === themeIndex
                ? "bg-gradient-to-r from-amber-300 to-orange-500"
                : "bg-white/10",
            ].join(" ")}
          />
        ))}
      </div>
    </div>
  );
}
