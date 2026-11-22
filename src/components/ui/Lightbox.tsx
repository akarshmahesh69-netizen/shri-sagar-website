"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { ImageAsset, VideoAsset } from "@/data/media";

export type LightboxItem = { kind: "image"; asset: ImageAsset; caption?: string } | { kind: "video"; asset: VideoAsset; caption?: string };

interface Props {
  items: LightboxItem[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
}

export function Lightbox({ items, index, onClose, onIndex }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastActive = useRef<Element | null>(null);
  const open = index !== null;

  useEffect(() => {
    if (!open) return;
    lastActive.current = document.activeElement;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onIndex((index + 1) % items.length);
      if (e.key === "ArrowLeft") onIndex((index - 1 + items.length) % items.length);
      if (e.key === "Tab" && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll<HTMLElement>("button, [href], video");
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      (lastActive.current as HTMLElement | null)?.focus?.();
    };
  }, [open, index, items.length, onClose, onIndex]);

  if (!open) return null;
  const item = items[index];

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={item.caption ?? item.asset.alt}
      className="fixed inset-0 z-[90] bg-charcoal/95 text-cream flex flex-col"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex items-center justify-between p-4">
        <p className="text-sm text-cream/70">
          {index + 1} / {items.length}
        </p>
        <button ref={closeRef} type="button" onClick={onClose} className="btn btn-outline btn-sm" aria-label="Close (Escape)">
          Close
        </button>
      </div>
      <div className="relative flex-1 min-h-0 flex items-center justify-center px-4 pb-4">
        <button type="button" onClick={() => onIndex((index - 1 + items.length) % items.length)} aria-label="Previous" className="absolute left-3 md:left-6 z-10 w-11 h-11 rounded-full bg-cream/10 hover:bg-yellow hover:text-charcoal grid place-items-center">
          <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M14 8H3m4.5-4.5L3 8l4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <figure className="relative w-full h-full max-w-5xl flex flex-col items-center justify-center gap-3">
          <div className="relative w-full flex-1 min-h-0">
            {item.kind === "image" ? (
              <Image key={item.asset.src} src={item.asset.src} alt={item.asset.alt} fill sizes="100vw" className="object-contain" priority />
            ) : (
              <video key={item.asset.src} src={item.asset.src} poster={item.asset.poster} controls autoPlay muted playsInline loop className="w-full h-full object-contain" aria-label={item.asset.alt} />
            )}
          </div>
          <figcaption className="text-sm text-cream/75 text-center">{item.caption ?? item.asset.alt}</figcaption>
        </figure>
        <button type="button" onClick={() => onIndex((index + 1) % items.length)} aria-label="Next" className="absolute right-3 md:right-6 z-10 w-11 h-11 rounded-full bg-cream/10 hover:bg-yellow hover:text-charcoal grid place-items-center">
          <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2 8h11M8.5 3.5 13 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </div>
    </div>
  );
}
