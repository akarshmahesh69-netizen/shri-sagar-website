"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const pages = [
  { href: "/", label: "Home", d: "M4 11.5 12 5l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1Z" },
  { href: "/menu", label: "Menu", d: "M6 3h12v18H6zM9 8h6M9 12h6M9 16h4" },
  { href: "/gallery", label: "Gallery", d: "M4 5h16v14H4zM4 15l4.5-4.5 4 4 3-3L20 16M15.5 9.5h.01" },
  { href: "/about", label: "About", d: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 11v5M12 8h.01" },
  { href: "/contact", label: "Contact", d: "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" },
];

/**
 * Shows visitors the site has more pages than the one they landed on. A slim yellow "PAGES" tab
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
        aria-label={open ? "Hide pages" : "Show all pages"}
        className={`rail-nudge relative flex w-4 flex-col items-center gap-1 rounded-l-lg bg-yellow py-2.5 text-charcoal shadow-[0_4px_14px_rgba(0,0,0,0.3)] transition-[translate,opacity] duration-300 after:absolute after:-inset-y-1 after:-left-4 after:right-0 ${
          open ? "pointer-events-none translate-y-3 opacity-0" : "translate-y-0 opacity-100"
        }`}
      >
        <span aria-hidden className="flex flex-col items-center text-[8.5px] leading-[1.15] font-extrabold">
          {"PAGES".split("").map((c, i) => (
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
                className={`flex w-[52px] flex-col items-center gap-0.5 rounded-xl py-1.5 transition-colors ${current ? "bg-yellow text-charcoal" : "hover:bg-cream/10"}`}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={p.d} />
                </svg>
                <span className="text-[9.5px] leading-none font-semibold">{p.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
