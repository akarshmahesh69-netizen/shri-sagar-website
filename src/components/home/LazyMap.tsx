"use client";

import { useRef } from "react";
import { useNearScreen } from "@/lib/afterLoad";

/** Google Maps embed (about 400 KB of scripts), loaded only when the visitor scrolls close to it. */
export function LazyMap({ src, title }: { src: string; title: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useNearScreen(ref);
  return (
    <div ref={ref} className="absolute inset-0">
      {near && (
        <iframe
          title={title}
          src={src}
          className="absolute inset-0 w-full h-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      )}
    </div>
  );
}
