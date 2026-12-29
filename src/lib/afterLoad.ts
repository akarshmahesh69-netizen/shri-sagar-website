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
