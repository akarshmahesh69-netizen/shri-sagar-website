"use client";

import { useEffect, useState } from "react";

/**
 * True once the page has loaded and the browser has a quiet moment. The scroll scenes and the
 * gold shine wait for this, so on a phone the first screen (hero photo and heading) is drawn
 * first, without competing with the animation setup that measures the whole page.
 */
let afterLoad = false;
const waiting = new Set<() => void>();
if (typeof window !== "undefined") {
  const go = () => {
    afterLoad = true;
    waiting.forEach((f) => f());
    waiting.clear();
  };
  const idle = () =>
    "requestIdleCallback" in window ? requestIdleCallback(go, { timeout: 1500 }) : setTimeout(go, 200);
  if (document.readyState === "complete") idle();
  else addEventListener("load", idle, { once: true });
}
export function useAfterLoad() {
  const [ready, setReady] = useState(afterLoad);
  useEffect(() => {
    if (afterLoad) return setReady(true);
    const f = () => setReady(true);
    waiting.add(f);
    return () => void waiting.delete(f);
  }, []);
  return ready;
}

/**
 * True once `ref` comes within `margin` of the screen, checked only after the page has loaded
 * (before that, the scroll scenes have not added their height yet, so everything looks "close").
 * Stays true after that. Use it to hold back heavy media far down the page.
 */
export function useNearScreen(ref: { current: Element | null }, margin = "1200px") {
  const ready = useAfterLoad();
  const [near, setNear] = useState(false);
  // Already on the first screen: show it straight away, without waiting for the page to load.
  useEffect(() => {
    const r = ref.current?.getBoundingClientRect();
    if (r && r.top < window.innerHeight && r.bottom > 0) setNear(true);
  }, [ref]);
  useEffect(() => {
    if (!ready || near || !ref.current) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: `${margin} 0px` },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ready, near, ref, margin]);
  return near;
}
