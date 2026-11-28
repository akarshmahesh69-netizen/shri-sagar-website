"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { images } from "@/data/media";

// Each page is shown by one of the restaurant's own photos rather than an icon.
const pages = [
  { href: "/", label: "Home", img: images.frontLandscape },
  { href: "/menu", label: "Menu", img: images.morningTable },
  { href: "/gallery", label: "Gallery", img: images.eveningChaatTable },
  { href: "/about", label: "About", img: images.firstArches },
  { href: "/contact", label: "Contact", img: images.signageNight },
];

/**
 * Shows visitors the site has more pages than the one they landed on. A slim yellow "MORE" tab
 * (letters stacked upright) sits on the right edge above the back-to-top button; tapping it slides
 * a column of page links up out of it. It also opens by itself for a few seconds after each page
 * loads as a hint, and folds away on scroll or a tap elsewhere.
 */
export function PageRail() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLElement>(null);

  // Hint: open for a moment once the page has loaded.
  useEffect(() => {
    const show = window.setTimeout(() => setOpen(true), 900);
    const hide = window.setTimeout(() => setOpen(false), 4500);
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
    };
  }, [pathname]);

  // Fold away on scroll or a tap outside.
  useEffect(() => {
    if (!open) return;
    const start = window.scrollY;
    const onScroll = () => Math.abs(window.scrollY - start) > 24 && setOpen(false);
    const onDown = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <nav
      ref={root}
      aria-label="Pages"
      className="fixed right-0 z-40 bottom-[calc(var(--bottom-bar-h)+env(safe-area-inset-bottom)+5rem)] lg:bottom-24"
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="page-rail-list"
        aria-label={open ? "Hide pages" : "See more of the site"}
        className={`rail-nudge relative flex w-4 flex-col items-center gap-1 rounded-l-lg bg-yellow py-2.5 text-charcoal shadow-[0_4px_14px_rgba(0,0,0,0.3)] transition-[translate,opacity] duration-300 after:absolute after:-inset-y-1 after:-left-4 after:right-0 ${
          open ? "pointer-events-none translate-y-3 opacity-0" : "translate-y-0 opacity-100"
        }`}
      >
        <span aria-hidden className="flex flex-col items-center text-[8.5px] leading-[1.15] font-extrabold">
          {"MORE".split("").map((c, i) => (
            <span key={i}>{c}</span>
          ))}
        </span>
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
          <path d="m6 15 6-6 6 6" />
        </svg>
      </button>

      <ul
        id="page-rail-list"
        inert={!open}
        className={`absolute bottom-0 right-0 flex flex-col gap-0.5 rounded-l-2xl bg-charcoal/95 py-1.5 pl-1 pr-0.5 text-cream shadow-[0_8px_28px_rgba(0,0,0,0.35)] backdrop-blur-md transition-[translate,opacity] duration-300 ease-[var(--ease-out)] ${
          open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
        }`}
      >
        {pages.map((p) => {
          const current = p.href === pathname;
          return (
            <li key={p.href}>
              <Link
                href={p.href}
                onClick={() => setOpen(false)}
                aria-current={current ? "page" : undefined}
                className={`flex w-[56px] flex-col items-center gap-1 rounded-xl py-1.5 transition-colors ${current ? "bg-yellow text-charcoal" : "hover:bg-cream/10"}`}
              >
                <span className={`relative block size-9 overflow-hidden rounded-lg ring-2 ${current ? "ring-charcoal" : "ring-cream/20"}`}>
                  <Image src={p.img.src} alt="" fill sizes="36px" className="object-cover" />
                </span>
                <span className="text-[9.5px] leading-none font-semibold">{p.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
