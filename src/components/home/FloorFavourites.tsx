"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { favourites } from "@/data/favourites";
import { business } from "@/data/business";
import { Button } from "@/components/ui/Button";

type FloorKey = "ground" | "first";

const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Main picks, "up close". Each dish fills a big 4:3 photo (never cropped), the photo slowly leans in,
 * and pointers appear one by one on real parts of the dish, labelled with words from the printed menu.
 * Swipe on phones, or pick a dish from the list. Cycles on its own until someone interacts.
 */
export function FloorFavourites() {
  const [floor, setFloor] = useState<FloorKey>("ground");
  const [sel, setSel] = useState(0);
  const [auto, setAuto] = useState(true);
  const [onScreen, setOnScreen] = useState(false);
  const root = useRef<HTMLElement>(null);
  const touchX = useRef<number | null>(null);
  const dishes = favourites[floor];
  const current = dishes[sel];
  const long = current.price.length > 5; // "₹48 / 90" needs smaller type to fit the stamp

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || !onScreen || reducedMotion()) return;
    const id = window.setInterval(() => setSel((s) => (s + 1) % dishes.length), 6500);
    return () => window.clearInterval(id);
  }, [auto, onScreen, dishes.length]);

  const pick = (i: number) => {
    setAuto(false);
    setSel((i + dishes.length) % dishes.length);
  };
  const switchFloor = (k: FloorKey) => {
    if (k === floor) return;
    setAuto(false);
    setFloor(k);
    setSel(0);
  };

  return (
    <section ref={root} id="favourites" className="bg-cream-deep text-charcoal on-cream py-14 lg:py-0 lg:pt-[72px]" aria-labelledby="fav-title">
      <div className="container lg:h-[calc(100svh-72px)] lg:max-h-[1000px] lg:grid lg:grid-cols-[minmax(0,0.85fr)_auto] lg:gap-10 lg:items-center lg:py-6">
        {/* Text side. */}
        <div className="lg:min-w-0">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
            <h2 id="fav-title" className="font-display font-bold text-lg tracking-tight text-charcoal/70">
              Main picks
            </h2>
            <div role="tablist" aria-label="Choose a floor" className="inline-flex rounded-full bg-cream p-1">
              {(["ground", "first"] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  role="tab"
                  id={`fav-tab-${k}`}
                  aria-selected={floor === k}
                  aria-controls="fav-panel"
                  onClick={() => switchFloor(k)}
                  className={`rounded-full px-4 sm:px-5 py-2.5 text-sm font-semibold transition-colors ${
                    floor === k ? "bg-charcoal text-yellow" : "text-charcoal/75 hover:text-charcoal"
                  }`}
                >
                  {business.floors[k].name}
                </button>
              ))}
            </div>
          </div>

          <div key={`${floor}-${sel}`} className="uc-text mt-4 lg:mt-6 hidden lg:block" aria-live="polite">
            <p
              className="text-shine [--shine-a:#9a6a12] [--shine-b:#e8b84a] font-display font-extrabold tracking-tight leading-[1.02] pb-1 text-[clamp(2.25rem,1rem+3.2vw,4.5rem)] [@media(max-height:800px)]:text-[2.75rem]"
            >
              {current.name}
            </p>
            <div className="mt-4 flex items-center gap-4">
              <span className={`grid place-items-center size-[5.25rem] shrink-0 rounded-full bg-charcoal text-yellow font-display font-bold text-xl tabular-nums rotate-[-8deg] shadow-[0_10px_24px_-12px_rgba(40,25,10,0.7)] [@media(max-height:800px)]:size-[4.5rem] [@media(max-height:800px)]:text-lg ${long ? "!text-sm" : ""}`}>
                {current.price}
              </span>
              <p className="text-charcoal/80 leading-snug max-w-[34ch]">{current.desc}</p>
            </div>
          </div>

          {/* Dish list (desktop). */}
          <ol className="mt-8 [@media(max-height:800px)]:mt-5 hidden lg:grid gap-1 border-t border-charcoal/10 pt-3" aria-label="Dishes on this floor">
            {dishes.map((d, i) => (
              <li key={d.name}>
                <button
                  type="button"
                  onClick={() => pick(i)}
                  aria-pressed={i === sel}
                  className={`group w-full flex items-baseline gap-3 py-1.5 text-left font-semibold transition-colors ${i === sel ? "text-charcoal" : "text-charcoal/50 hover:text-charcoal/80"}`}
                >
                  <span className="tabular-nums text-sm w-5">{i + 1}</span>
                  <span className="flex-1">{d.name}</span>
                  <span className={`h-[2px] rounded-full bg-terracotta transition-all duration-500 ${i === sel ? "w-10" : "w-0"}`} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ol>

          <div className="mt-6 [@media(max-height:800px)]:mt-4 hidden lg:block">
            <Button href="/menu" variant="dark" size="sm" arrow>
              See the full menu
            </Button>
          </div>
        </div>

        {/* The photo, up close. */}
        <div id="fav-panel" role="tabpanel" aria-labelledby={`fav-tab-${floor}`} className="mt-6 lg:mt-0">
          <div
            className="relative aspect-[4/3] w-full lg:w-[min(58vw,calc((100svh-72px-3rem)*4/3),1240px)] rounded-3xl overflow-hidden bg-charcoal shadow-[0_24px_50px_-28px_rgba(40,25,10,0.6)] touch-pan-y"
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              touchX.current = null;
              if (Math.abs(dx) > 40) pick(sel + (dx < 0 ? 1 : -1));
            }}
          >
            {(["ground", "first"] as const).flatMap((k) =>
              favourites[k].map((d, i) => {
                const on = k === floor && i === sel;
                const ox = d.points.reduce((n, p) => n + p.x, 0) / d.points.length;
                const oy = d.points.reduce((n, p) => n + p.y, 0) / d.points.length;
                return (
                  <div
                    key={`${k}-${d.name}`}
                    className={`uc-shot absolute inset-0 ${on ? "is-on" : ""}`}
                    style={{ transformOrigin: `${ox}% ${oy}%` }}
                    aria-hidden={!on}
                  >
                    <Image src={d.photo.src} alt={on ? d.photo.alt : ""} fill sizes="(min-width:1024px) 58vw, 100vw" className="object-cover" />
                    {d.points.map((p, j) => (
                      <span
                        key={p.label}
                        className={`uc-pt absolute flex items-center ${p.side === "l" ? "flex-row-reverse" : ""}`}
                        style={{
                          left: `${p.x}%`,
                          top: `${p.y}%`,
                          ["--i" as string]: j,
                          translate: p.side === "l" ? "calc(-100% + 6px) -50%" : "-6px -50%",
                        }}
                      >
                        <span className="uc-dot shrink-0" />
                        <span className="uc-line shrink-0" />
                        <span className="whitespace-nowrap rounded-full bg-cream/95 text-charcoal px-2.5 py-1 text-[0.7rem] sm:text-xs lg:text-sm font-semibold shadow-[0_4px_14px_-4px_rgba(0,0,0,0.5)]">
                          {p.label}
                        </span>
                      </span>
                    ))}
                  </div>
                );
              }),
            )}
          </div>

          {/* Phone: name, price and dots under the photo. */}
          <div className="lg:hidden">
            <div key={`${floor}-${sel}`} className="uc-text mt-4 flex items-start justify-between gap-4" aria-live="polite">
              <div className="min-w-0">
                <p className="text-shine [--shine-a:#9a6a12] [--shine-b:#e8b84a] font-display font-extrabold tracking-tight leading-[1.05] pb-1 text-[clamp(1.9rem,1.2rem+3vw,2.75rem)]">
                  {current.name}
                </p>
                <p className="mt-1 text-sm text-charcoal/75 leading-snug">{current.desc}</p>
              </div>
              <span className={`grid place-items-center size-[4.25rem] shrink-0 rounded-full bg-charcoal text-yellow font-display font-bold text-[0.95rem] tabular-nums rotate-[-8deg] ${long ? "!text-xs" : ""}`}>
                {current.price}
              </span>
            </div>
            <div className="mt-5 flex items-center justify-between gap-4">
              <div className="flex gap-2" aria-label="Dishes on this floor">
                {dishes.map((d, i) => (
                  <button
                    key={d.name}
                    type="button"
                    onClick={() => pick(i)}
                    aria-label={d.name}
                    aria-pressed={i === sel}
                    className={`size-10 rounded-full text-sm font-semibold tabular-nums transition-colors ${i === sel ? "bg-charcoal text-yellow" : "bg-cream text-charcoal/70"}`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
              <Button href="/menu" variant="dark" size="sm" arrow>
                Full menu
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
