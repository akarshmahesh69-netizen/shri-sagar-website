"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useAfterLoad } from "@/lib/afterLoad";

/**
 * The gold shine on headings (.text-shine) is a background animation the browser cannot hand to
 * the GPU, so every running copy costs main-thread work on every frame. CSS keeps them paused; this
 * runs only the ones currently on screen.
 */
export function ShineOnScreen() {
  const pathname = usePathname();
  // Starts after load, so the shine never slows the first screen on a phone.
  const ready = useAfterLoad();
  useEffect(() => {
    if (!ready) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) e.target.classList.toggle("shine-on", e.isIntersecting);
    });
    document.querySelectorAll(".text-shine").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname, ready]);
  return null;
}
