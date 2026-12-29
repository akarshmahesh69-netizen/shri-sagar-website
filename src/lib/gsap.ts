"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { useGSAP } from "@gsap/react";

let registered = false;
if (typeof window !== "undefined" && !registered) {
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, useGSAP);
  gsap.defaults({ ease: "power3.out", duration: 0.9 });
  ScrollTrigger.config({ ignoreMobileResize: true });
  registered = true;
  // Development only: lets browser tests step animations while the tab is in the background.
  if (process.env.NODE_ENV !== "production") Object.assign(window, { gsap, ScrollTrigger });
  // Fonts swap after first paint; re-measure trigger positions once they are in.
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}

/**
 * Plays a paused animation the first time `el` is on screen. Uses IntersectionObserver rather
 * than a one-shot ScrollTrigger so a jump past the element (deep link, restored scroll, fast
 * scroll before layout settles) can never leave the content hidden. Returns a cleanup.
 */
export function playOnceInView(el: Element | null, anim: { play: () => unknown }, rootMargin = "0px 0px -12% 0px") {
  if (!el) return () => {};
  if (typeof IntersectionObserver === "undefined") {
    anim.play();
    return () => {};
  }
  const io = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        anim.play();
        io.disconnect();
      }
    },
    { rootMargin },
  );
  io.observe(el);
  return () => io.disconnect();
}

/** Media queries shared by every matchMedia() call so behaviour is consistent site-wide. */
export const MQ = {
  desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
  mobile: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
  reduced: "(prefers-reduced-motion: reduce)",
} as const;

export { gsap, ScrollTrigger, useGSAP };
export { useAfterLoad } from "./afterLoad";
