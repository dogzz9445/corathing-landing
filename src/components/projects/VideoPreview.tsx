"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

interface VideoPreviewProps {
  src: string;
  webm?: string;
  poster: string;
  alt: string;
  title?: string;
}

/**
 * Product demo framed as a desktop app window. Plays muted while on screen,
 * pauses when scrolled away, and never autoplays for reduced-motion users.
 */
export function VideoPreview({
  src,
  webm,
  poster,
  alt,
  title,
}: VideoPreviewProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const userPaused = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduce) userPaused.current = true;
    if (typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !userPaused.current) {
          video.play().catch(() => undefined);
        } else if (!entry.isIntersecting) {
          video.pause();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPaused.current = false;
      video.play().catch(() => undefined);
    } else {
      userPaused.current = true;
      video.pause();
    }
  };

  return (
    <figure className="group/video relative overflow-hidden rounded-xl border border-white/10 bg-[#101018] shadow-[0_30px_80px_-30px_rgba(245,158,11,0.55)]">
      {/* Window chrome */}
      <div className="flex items-center gap-2 border-b border-white/[0.07] bg-white/[0.03] px-3.5 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-orange-500/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-300/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-purple-400/80" />
        {title && (
          <span className="ml-2 truncate font-mono text-[11px] text-zinc-400">
            {title}
          </span>
        )}
        <span className="ml-auto inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest text-zinc-500">
          <span
            className={[
              "h-1.5 w-1.5 rounded-full transition-colors",
              playing ? "bg-red-500 shadow-[0_0_6px_#ef4444]" : "bg-zinc-600",
            ].join(" ")}
          />
          {playing ? "LIVE DEMO" : "DEMO"}
        </span>
      </div>

      <div className="relative aspect-[1118/744] bg-white">
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          poster={poster}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={alt}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          {webm && <source src={webm} type="video/webm" />}
          <source src={src} type="video/mp4" />
        </video>

        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "데모 일시정지" : "데모 재생"}
          className={[
            "absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur transition-opacity",
            playing
              ? "opacity-0 focus-visible:opacity-100 group-hover/video:opacity-100"
              : "opacity-100",
          ].join(" ")}
        >
          {playing ? (
            <Pause className="h-4 w-4" />
          ) : (
            <Play className="h-4 w-4" />
          )}
        </button>
      </div>
      <figcaption className="sr-only">{alt}</figcaption>
    </figure>
  );
}
