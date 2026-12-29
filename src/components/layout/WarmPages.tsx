"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { getImageProps } from "next/image";
import { useAfterLoad } from "@/lib/afterLoad";

/**
 * Next.js already fetches the other pages' code ahead of time. This also downloads their top
 * photo once the current page has loaded, so a tap opens the next page with its photo already
 * there. Skipped when the visitor asks to save data or is on a slow (3G or worse) connection.
 */
/** `photos`: page path to the src of its top photo (must match what that page's PageHero renders). */
export function WarmPages({ photos }: { photos: Record<string, string> }) {
  const pathname = usePathname();
  const ready = useAfterLoad();
  useEffect(() => {
    if (!ready) return;
    const c = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (c?.saveData || /(^|-)2g|3g/.test(c?.effectiveType ?? "")) return;
    for (const [path, src] of Object.entries(photos)) {
      if (path === pathname) continue;
      // Same props as PageHero's <Image fill sizes="100vw">, so the browser picks the same file.
      const { props } = getImageProps({ src, alt: "", fill: true, sizes: "100vw" });
      const pre = new Image();
      pre.sizes = props.sizes ?? "100vw";
      if (props.srcSet) pre.srcset = props.srcSet;
      pre.src = props.src;
    }
  }, [ready, pathname, photos]);
  return null;
}
