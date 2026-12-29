"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { favourites, tables, TABLE_W, TABLE_H, type Pick } from "@/data/favourites";
import { business } from "@/data/business";
import { gsap, useGSAP, MQ, ScrollTrigger, useAfterLoad } from "@/lib/gsap";
import { useNearScreen } from "@/lib/afterLoad";

type FloorKey = "ground" | "first";

const picks: (Pick & { floor: FloorKey })[] = [
  ...favourites.ground.map((p) => ({ ...p, floor: "ground" as const })),
  ...favourites.first.map((p) => ({ ...p, floor: "first" as const })),
];
const FIRST_AT = favourites.ground.length;

/**
 * Scale and transform-origin that zoom the full table photo onto `box`. With origin (fx, fy) and
 * scale s, a point x maps to fx + s(x - fx); solving x0 -> 0 gives fx = s * x0 / (s - 1).
 */
function zoomTo([x0, y0, x1]: Pick["box"]) {
  const s = TABLE_W / (x1 - x0);
  return { s, origin: `${((s * x0) / (s - 1) / TABLE_W) * 100}% ${((s * y0) / (s - 1) / TABLE_H) * 100}%` };
}

// Timeline units per dish: slide in for 1, then hold for HOLD.
const HOLD = 0.45;

/**
 * Main picks. The section pins and scrolling moves the dishes sideways: the ground floor's four,
 * then the first floor's four. Each one arrives as the owner's whole table photo and, as it slides
 * into place, zooms into that one dish. Without motion (or before scripts run) it is a plain
 * sideways-scrolling row of the dishes, already zoomed in.
 */
export function FloorFavourites() {
  const root = useRef<HTMLElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  // The table photos are full-size originals (about 680 KB for the four): fetch them only when close.
  const near = useNearScreen(root);
  const [active, setActive] = useState(0);
  const floor: FloorKey = active < FIRST_AT ? "ground" : "first";

  const ready = useAfterLoad();
  useGSAP(
    () => {
      if (!ready) return;
      const mm = gsap.matchMedia();
      mm.add(`${MQ.desktop}, ${MQ.mobile}`, () => {
        const wrap = root.current!.querySelector<HTMLElement>(".fav-wrap")!;
        const track = root.current!.querySelector<HTMLElement>(".fav-track")!;
        const panels = gsap.utils.toArray<HTMLElement>(".fav-panel", root.current);
        const shots = gsap.utils.toArray<HTMLElement>(".fav-shot", root.current);
        wrap.scrollLeft = 0;
        gsap.set(wrap, { overflow: "hidden", scrollSnapType: "none" });
        gsap.set(shots, { scale: 1 });

        // Never slide past the end: the last dish stops flush with the right margin.
        const offset = (i: number) => {
          const last = panels[panels.length - 1];
          const end = last.offsetLeft + last.offsetWidth + parseFloat(getComputedStyle(track).paddingRight) - wrap.clientWidth;
          return Math.min(panels[i].offsetLeft - panels[0].offsetLeft, end);
        };
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: ".fav-stage",
            start: "top top",
            end: () => `+=${panels.length * 0.75 * window.innerHeight}`,
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const i = Math.min(panels.length - 1, Math.max(0, Math.round((self.animation!.time() - 1) / (1 + HOLD) + 0.35)));
              setActive((cur) => (cur === i ? cur : i));
            },
          },
        });
        stRef.current = tl.scrollTrigger ?? null;

        // First dish: zoom in place, then each next dish slides in and zooms as it arrives.
        tl.to(shots[0], { scale: Number(shots[0].dataset.s), duration: 1, ease: "power1.inOut" }, 0);
        panels.forEach((_, i) => {
          if (i === 0) return;
          const at = 1 + HOLD + (i - 1) * (1 + HOLD);
          tl.to(track, { x: () => -offset(i), duration: 1, ease: "power1.inOut" }, at);
          tl.to(shots[i], { scale: Number(shots[i].dataset.s), duration: 0.75, ease: "power1.inOut" }, at + 0.25);
        });
        tl.to({}, { duration: HOLD });

        return () => {
          stRef.current = null;
        };
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [ready] },
  );

  // Jump to a floor: its first dish's resting point on the timeline.
  const goTo = (k: FloorKey) => {
    const i = k === "ground" ? 0 : FIRST_AT;
    const st = stRef.current;
    if (st) {
      const tl = st.animation!;
      const t = i === 0 ? 1 : 1 + HOLD + (i - 1) * (1 + HOLD) + 1;
      const y = st.start + (st.end - st.start) * (t / tl.duration());
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      gsap.to(window, { scrollTo: y, duration: reduce ? 0 : 0.9, ease: "power2.inOut" });
    } else {
      root.current?.querySelectorAll(".fav-panel")[i]?.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
    }
  };

  return (
    <section ref={root} id="favourites" className="bg-cream-deep text-charcoal on-cream" aria-labelledby="fav-title">
      <div className="fav-stage h-[100svh] pt-[72px] flex flex-col overflow-hidden">
        <div className="container shrink-0 pt-5 lg:pt-7 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <h2
            id="fav-title"
            className="text-shine [--shine-a:#9a6a12] [--shine-b:#e8b84a] font-display font-extrabold tracking-tight leading-[1.02] pb-1 text-[clamp(2rem,1.3rem+3vw,4rem)] [@media(min-width:1024px)_and_(max-height:800px)]:text-[2.75rem]"
          >
            Main Picks.
          </h2>
          <div className="inline-flex rounded-full bg-cream p-1" role="group" aria-label="Jump to a floor">
            {(["ground", "first"] as const).map((k) => (
              <button
                key={k}
                type="button"
                aria-pressed={floor === k}
                onClick={() => goTo(k)}
                className={`rounded-full px-4 sm:px-5 py-2.5 text-sm font-semibold transition-colors ${
                  floor === k ? "bg-charcoal text-yellow" : "text-charcoal/75 hover:text-charcoal"
                }`}
              >
                {business.floors[k].name}
              </button>
            ))}
          </div>
        </div>

        <div className="fav-wrap flex-1 min-h-0 mt-4 lg:mt-5 overflow-x-auto [scrollbar-width:none] snap-x snap-mandatory scroll-pl-[max(1rem,calc((100vw-84rem)/2))]">
          <ol className="fav-track flex h-full gap-5 lg:gap-10 pl-[max(1rem,calc((100vw-84rem)/2))] pr-[max(1rem,calc((100vw-84rem)/2))] will-change-transform">
            {picks.map((d, i) => {
              const z = zoomTo(d.box);
              const t = tables[d.table];
              const on = i === active;
              return (
                <li key={d.name} className="fav-panel shrink-0 snap-start flex flex-col justify-center lg:justify-start pb-16 lg:pb-0">
                  <div className="relative shrink-0 aspect-[4/3] w-[86vw] sm:w-[70vw] lg:w-[min(64vw,calc((100svh-72px-12.5rem)*4/3))] rounded-3xl overflow-hidden bg-charcoal shadow-[0_24px_50px_-28px_rgba(40,25,10,0.6)]">
                    <div className="fav-shot absolute inset-0" data-s={z.s} style={{ transform: `scale(${z.s})`, transformOrigin: z.origin }}>
                      {near && <Image
                        src={t.src}
                        alt={`${d.name}, on our table. ${t.alt}`}
                        fill
                        // Each dish is a zoomed-in crop of the table photo, so serve the original file
                        // untouched (no smaller copy, no re-compression); a resized copy looks soft once zoomed.
                        unoptimized
                        sizes="(min-width:1024px) 64vw, 86vw"
                        className="object-cover"
                      />}
                    </div>
                  </div>
                  <div className={`mt-3 lg:mt-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-x-4 gap-y-0.5 transition-opacity duration-500 ${on ? "opacity-100" : "opacity-60"}`}>
                    <p className="text-shine [--shine-a:#9a6a12] [--shine-b:#e8b84a] font-display font-extrabold tracking-tight leading-tight text-[clamp(1.5rem,1rem+1.6vw,2.4rem)] [@media(min-width:1024px)_and_(max-height:800px)]:text-[1.6rem]">
                      {d.name}
                    </p>
                    <p className="shrink-0 text-sm font-semibold text-charcoal/75">
                      From {d.from}, {business.floors[d.floor].name.toLowerCase()}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
