"use client";

import { useRef, type ReactNode, type ElementType } from "react";
import { gsap, useGSAP, MQ, playOnceInView } from "@/lib/gsap";

/**
 * Section reveal: fades and lifts `.reveal` children once when the wrapper enters the viewport.
 * One tween per wrapper (not per element) keeps motion restrained and cheap.
 */
export function Reveal({
  children,
  as: Tag = "div",
  className = "",
  stagger = 0.08,
  y = 28,
  id,
}: {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  stagger?: number;
  y?: number;
  id?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MQ.desktop}, ${MQ.mobile}`, () => {
        const targets = gsap.utils.toArray<HTMLElement>(".reveal", ref.current!);
        if (!targets.length) return;
        gsap.set(targets, { opacity: 0, y });
        const tween = gsap.to(targets, { opacity: 1, y: 0, duration: 1, stagger, ease: "power3.out", paused: true });
        const stop = playOnceInView(ref.current, tween);
        return () => stop();
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return (
    <Tag ref={ref} className={className} id={id}>
      {children}
    </Tag>
  );
}
