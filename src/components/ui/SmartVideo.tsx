"use client";

import { useEffect, useRef, type VideoHTMLAttributes } from "react";
import type { VideoAsset } from "@/data/media";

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

/**
 * Muted, inline, poster-first video that loads and plays only while on screen.
 * Shows its poster only when the visitor prefers reduced motion or reduced data.
 */
export function SmartVideo({ video, mobile, lazy = true, className = "", ...rest }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersStill()) {
      el.pause();
      el.preload = "none";
      return;
    }
    if (!lazy) {
      el.play().catch(() => {});
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            if (el.preload === "none") el.preload = "auto";
            el.play().catch(() => {});
          } else {
            el.pause();
          }
        }
      },
      { rootMargin: "240px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [lazy]);

  return (
    <video
      ref={ref}
      className={className}
      poster={video.poster}
      muted
      loop
      playsInline
      autoPlay={!lazy}
      preload={lazy ? "none" : "metadata"}
      aria-label={video.alt}
      disablePictureInPicture
      {...rest}
    >
      {mobile && <source src={mobile.src} media="(max-width: 767px)" type="video/mp4" />}
      <source src={video.src} type="video/mp4" />
    </video>
  );
}
