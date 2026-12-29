"use client";

import { useEffect, useRef, useState, type VideoHTMLAttributes } from "react";
import type { VideoAsset } from "@/data/media";
import { useNearScreen } from "@/lib/afterLoad";

interface Props extends Omit<VideoHTMLAttributes<HTMLVideoElement>, "src" | "poster"> {
  video: VideoAsset;
  /** Alternate lighter source for narrow screens. */
  mobile?: VideoAsset;
  /** Start playing only when visible; pause when scrolled away. Default true. */
  lazy?: boolean;
  className?: string;
}

function prefersStill() {
  if (typeof window === "undefined") return false;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
  return reduced || !!nav.connection?.saveData;
}

/** How long a video must stay on screen before it starts downloading (skips fast scroll-past). */
const DWELL_MS = 350;

const fullyBuffered = (el: HTMLVideoElement) =>
  el.duration > 0 && el.buffered.length > 0 && el.buffered.end(el.buffered.length - 1) >= el.duration - 0.25;

/**
 * Muted, inline, poster-first video. Lazy videos have no source until they have stayed on screen
 * for a moment, so nothing downloads for videos the visitor only scrolls past. When one leaves
 * the screen it pauses, and if its download is not finished the download is cancelled (the poster
 * shows again). Reduced motion or data-saver: poster only.
 */
export function SmartVideo({ video, mobile, lazy = true, className = "", ...rest }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(!lazy);
  // A poster downloads at once wherever the video is on the page; for lazy videos, wait until close.
  const near = useNearScreen(ref);

  // Watch visibility: activate after a short dwell, pause (and cancel unfinished downloads) on leave.
  useEffect(() => {
    const el = ref.current;
    if (!el || !lazy || prefersStill()) return;
    let timer = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        window.clearTimeout(timer);
        if (e.isIntersecting) {
          timer = window.setTimeout(() => {
            setActive(true);
            if (el.currentSrc) el.play().catch(() => {});
          }, DWELL_MS);
        } else {
          el.pause();
          if (el.currentSrc && !fullyBuffered(el)) setActive(false);
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => {
      window.clearTimeout(timer);
      io.disconnect();
    };
  }, [lazy]);

  // Sources were just added or removed: (re)load so the browser starts or aborts the download.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (active && prefersStill()) return;
    el.load();
    if (active) el.play().catch(() => {});
  }, [active]);

  return (
    <video
      ref={ref}
      className={className}
      poster={!lazy || near ? video.poster : undefined}
      muted
      loop
      playsInline
      preload={lazy ? "none" : "metadata"}
      aria-label={video.alt}
      disablePictureInPicture
      {...rest}
    >
      {active && mobile && <source src={mobile.src} media="(max-width: 767px)" type="video/mp4" />}
      {active && <source src={video.src} type="video/mp4" />}
    </video>
  );
}
