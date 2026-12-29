"use client";

import { useRef, type ReactNode } from "react";

/**
 * A tel: link that dials as soon as the finger lifts. Phones only fire the normal "click" when
 * they are sure the touch was a tap, and they drop it in some cases (the page still settling
 * from a scroll, Safari's bottom-edge toolbar zone). Here a touch that started and ended on the
 * button without moving counts as the tap. Mouse clicks and keyboard use the normal link.
 */
export function CallLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  const start = useRef<{ x: number; y: number } | null>(null);
  const dialedAt = useRef(0);
  return (
    <a
      href={href}
      className={className}
      onPointerDown={(e) => {
        start.current = e.pointerType === "mouse" ? null : { x: e.clientX, y: e.clientY };
      }}
      onPointerCancel={() => (start.current = null)}
      onPointerUp={(e) => {
        const s = start.current;
        start.current = null;
        if (!s || Math.hypot(e.clientX - s.x, e.clientY - s.y) > 12) return;
        dialedAt.current = Date.now();
        window.location.href = href;
      }}
      onClick={(e) => {
        // The phone may still send its own click after we dialled: don't open the dialer twice.
        if (Date.now() - dialedAt.current < 1000) e.preventDefault();
      }}
    >
      {children}
    </a>
  );
}
