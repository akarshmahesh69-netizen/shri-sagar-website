"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/**
 * Round "back to top" button, bottom right on every page. It appears once the visitor has scrolled
 * past the page's second section (the top of the third block reaches mid-screen), or past two
 * screens on pages with fewer blocks.
 */
export function ScrollTopButton() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      // Top-level blocks of the page; pinned sections sit inside a pin-spacer, which counts as one.
      const blocks = document.querySelectorAll<HTMLElement>("main#main > *");
      const second = blocks[1];
      const past = second ? second.getBoundingClientRect().bottom < window.innerHeight / 2 : window.scrollY > window.innerHeight * 2;
      setShow(past && window.scrollY > window.innerHeight * 0.8);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      className={`fixed z-40 right-4 lg:right-6 bottom-[calc(var(--bottom-bar-h)+env(safe-area-inset-bottom)+1rem)] lg:bottom-6 grid place-items-center size-12 rounded-full bg-charcoal text-yellow ring-1 ring-yellow/40 shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-[opacity,translate] duration-300 hover:bg-charcoal-soft ${
        show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"
      }`}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}
