"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { favourites } from "@/data/favourites";
import { business } from "@/data/business";
import { Button } from "@/components/ui/Button";

type FloorKey = "ground" | "first";

const tabs: { key: FloorKey; label: string; line: string }[] = [
  { key: "ground", label: business.floors.ground.name, line: "Everything except North Indian" },
  { key: "first", label: business.floors.first.name, line: "The full menu, North Indian included" },
];

/** Geometry of the stage, as shares of its width / height (stage is 5:4). */
const PLATE_W = 0.88; // plate width / stage width
const DISH_BOTTOM = "22%"; // where a dish's base rests, from the stage bottom

/**
 * Main picks, served one at a time onto a fixed plate. The plate never moves; each swipe slides
 * the current dish off and lands the next one on the plate. Starts with an empty plate.
 */
export function FloorFavourites() {
  const [floor, setFloor] = useState<FloorKey>("ground");
  const [idx, setIdx] = useState(-1); // -1 = empty plate
  const stage = useRef<HTMLDivElement>(null);
  const plate = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const startX = useRef<number | null>(null);
  const dishes = favourites[floor];
  const current = idx >= 0 ? dishes[idx] : null;

  const { contextSafe } = useGSAP(
    () => {
      gsap.set(".dish", { xPercent: -50, autoAlpha: 0 });
    },
    { scope: stage, dependencies: [floor], revertOnUpdate: true },
  );

  const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // contextSafe is applied when a swipe happens (an event), so tweens are cleaned up with the section.
  const serve = (dir: 1 | -1) => contextSafe(() => {
    if (busy.current || !stage.current) return;
    const els = gsap.utils.toArray<HTMLElement>(".dish", stage.current);
    const n = els.length;
    const next = idx === -1 ? (dir === 1 ? 0 : n - 1) : (idx + dir + n) % n;
    const out = idx >= 0 ? els[idx] : null;
    const inn = els[next];
    const w = stage.current.offsetWidth;
    const h = stage.current.offsetHeight;
    busy.current = true;

    const tl = gsap.timeline({ onComplete: () => void (busy.current = false) });
    if (reduced()) {
      if (out) tl.to(out, { autoAlpha: 0, duration: 0.25 });
      tl.fromTo(inn, { x: 0, y: 0, rotation: 0, scale: 1, autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 });
    } else {
      if (out) tl.to(out, { x: -dir * w * 0.75, y: -h * 0.08, rotation: -dir * 10, autoAlpha: 0, duration: 0.45, ease: "power2.in" });
      tl.fromTo(
        inn,
        { x: dir * w * 0.75, y: -h * 0.3, rotation: dir * 12, scale: 1.08, autoAlpha: 0 },
        { x: 0, y: 0, rotation: 0, scale: 1, autoAlpha: 1, duration: 0.75, ease: "back.out(1.25)" },
        out ? "-=0.2" : 0,
      );
      // The plate takes the weight: a tiny squash as the dish lands.
      tl.to(plate.current, { scaleY: 0.965, duration: 0.1, yoyo: true, repeat: 1, ease: "power1.inOut" }, "-=0.3");
    }
    setIdx(next);
  })();

  const switchFloor = (k: FloorKey) => {
    if (k === floor) return;
    busy.current = false;
    setIdx(-1);
    setFloor(k);
  };

  return (
    <section id="favourites" className="bg-cream-deep text-charcoal on-cream py-14 lg:py-0 lg:pt-[72px] overflow-hidden" aria-labelledby="fav-title">
      <div className="container lg:h-[calc(100svh-72px)] lg:max-h-[1000px] grid gap-6 lg:gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-center lg:py-6">
        {/* Heading and floor switch: above the plate on phones, beside it on desktop. */}
        <div className="lg:order-2">
          <h2
            id="fav-title"
            className="text-shine [--shine-a:#9a6a12] [--shine-b:#e8b84a] font-display font-extrabold tracking-tight leading-[1.02] pb-1 text-[clamp(2rem,1.3rem+3vw,4rem)] [@media(min-width:1024px)_and_(max-height:800px)]:text-[2.5rem]"
          >
            Main Picks.
          </h2>

          <div role="tablist" aria-label="Choose a floor" className="mt-4 inline-flex rounded-full bg-cream p-1">
            {tabs.map((t) => (
              <button
                key={t.key}
                role="tab"
                id={`fav-tab-${t.key}`}
                aria-selected={floor === t.key}
                aria-controls="fav-stage"
                onClick={() => switchFloor(t.key)}
                className={`rounded-full px-4 sm:px-5 py-2.5 text-sm font-semibold transition-colors ${
                  floor === t.key ? "bg-charcoal text-yellow" : "text-charcoal/75 hover:text-charcoal"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <p className="mt-2 text-sm text-charcoal/70">{tabs.find((t) => t.key === floor)!.line}</p>

          {/* What is on the plate now. */}
          <div className="hidden lg:block mt-8 min-h-[7.5rem]" aria-live="polite">
            <DishInfo current={current} idx={idx} total={dishes.length} />
          </div>

          <div className="hidden lg:flex mt-6 items-center gap-4">
            <Controls idx={idx} total={dishes.length} onPrev={() => serve(-1)} onNext={() => serve(1)} />
          </div>

          <div className="hidden lg:block mt-8">
            <Button href="/menu" variant="dark" size="sm" arrow>
              See the full menu
            </Button>
          </div>
        </div>

        {/* The stage: a fixed plate, dishes land on it. */}
        <div className="lg:order-1 w-full lg:h-full lg:min-h-0 flex items-center justify-center">
          <div
            id="fav-stage"
            ref={stage}
            role="tabpanel"
            aria-labelledby={`fav-tab-${floor}`}
            aria-roledescription="carousel"
            aria-label={`${business.floors[floor].name} main picks. Swipe or use the arrow keys to serve the next dish.`}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") serve(1);
              if (e.key === "ArrowLeft") serve(-1);
            }}
            onPointerDown={(e) => (startX.current = e.clientX)}
            onPointerUp={(e) => {
              if (startX.current === null) return;
              const dx = e.clientX - startX.current;
              startX.current = null;
              if (Math.abs(dx) > 40) serve(dx < 0 ? 1 : -1);
              else if (idx === -1) serve(1); // a tap on the empty plate serves the first dish
            }}
            onPointerCancel={() => (startX.current = null)}
            className="relative w-full aspect-[5/4] lg:w-auto lg:h-full lg:max-h-[min(100%,calc((min(100vw-2rem,84rem)-3rem)*0.535*0.8))] select-none touch-pan-y cursor-grab active:cursor-grabbing outline-none focus-visible:ring-2 focus-visible:ring-charcoal/40 rounded-3xl"
          >
            {/* Plate: a plain white plate seen at a low angle. */}
            <div
              ref={plate}
              aria-hidden="true"
              className="absolute left-1/2 -translate-x-1/2 bottom-[8%] rounded-[50%] origin-bottom"
              style={{
                width: `${PLATE_W * 100}%`,
                aspectRatio: "2.4 / 1",
                background:
                  "radial-gradient(ellipse at 50% 46%, #ffffff 0 50%, #f4f0e9 51% 58%, #fdfcfa 60% 70%, #ece5d9 74% 88%, #ddd4c4 96% 100%)",
                boxShadow: "0 28px 40px -22px rgba(40,25,10,0.55), inset 0 -6px 14px rgba(120,95,60,0.18)",
              }}
            />

            {/* Empty plate hint. */}
            <div
              aria-hidden={idx !== -1}
              className={`absolute inset-x-0 bottom-[24%] text-center transition-opacity duration-300 pointer-events-none ${idx === -1 ? "opacity-100" : "opacity-0"}`}
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-charcoal/85 text-cream px-4 py-2 text-sm font-semibold">
                Swipe to serve
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M2 8h11M8.5 3.5 13 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </div>

            {/* Dishes: all stacked, only the served one is visible. */}
            {dishes.map((d) => (
              // eslint-disable-next-line @next/next/no-img-element -- transparent cutouts, already sized and compressed
              <img
                key={`${floor}-${d.name}`}
                src={d.plated.src}
                width={d.plated.width}
                height={d.plated.height}
                alt={d.plated.alt}
                draggable={false}
                decoding="async"
                className="dish absolute left-1/2 h-auto pointer-events-none invisible"
                style={{
                  bottom: DISH_BOTTOM,
                  width: `${d.scale * PLATE_W * 100}%`,
                  maxHeight: "74%",
                  objectFit: "contain",
                  filter: "drop-shadow(0 16px 12px rgba(40,25,10,0.35))",
                }}
              />
            ))}
          </div>
        </div>

        {/* Phones: name, price and controls under the plate. */}
        <div className="lg:hidden" aria-live="polite">
          <DishInfo current={current} idx={idx} total={dishes.length} />
          <div className="mt-5 flex items-center justify-between gap-4">
            <Controls idx={idx} total={dishes.length} onPrev={() => serve(-1)} onNext={() => serve(1)} />
          </div>
          <div className="mt-6">
            <Button href="/menu" variant="dark" size="sm" arrow>
              See the full menu
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function DishInfo({ current, idx, total }: { current: (typeof favourites)["ground"][number] | null; idx: number; total: number }) {
  if (!current)
    return (
      <p className="text-charcoal/75 leading-relaxed">
        {total} favourites, one plate. Swipe the plate to serve the first dish.
      </p>
    );
  return (
    <div key={current.name} className="animate-[fadeUp_0.5s_ease-out]">
      <p className="text-sm font-semibold text-charcoal/60 tabular-nums">
        {idx + 1} / {total}
      </p>
      <div className="mt-1 flex items-baseline justify-between gap-4 lg:justify-start lg:gap-5">
        <h3 className="font-display font-bold text-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)] leading-tight">{current.name}</h3>
        <p className="font-display font-bold text-[clamp(1.25rem,1.1rem+0.8vw,1.75rem)] whitespace-nowrap">{current.price}</p>
      </div>
      <p className="mt-1 text-charcoal/70 min-h-6">{current.note}</p>
    </div>
  );
}

function Controls({ idx, total, onPrev, onNext }: { idx: number; total: number; onPrev: () => void; onNext: () => void }) {
  const btn =
    "grid place-items-center w-12 h-12 rounded-full border border-charcoal/20 hover:bg-charcoal hover:text-yellow transition-colors focus-visible:outline-2 focus-visible:outline-charcoal";
  return (
    <>
      <div className="flex gap-2">
        <button type="button" className={btn} onClick={onPrev} aria-label="Previous dish">
          <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M14 8H3M7.5 3.5 3 8l4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button type="button" className={btn} onClick={onNext} aria-label="Next dish">
          <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M2 8h11M8.5 3.5 13 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
      <div className="flex gap-1.5" aria-hidden="true">
        {Array.from({ length: total }).map((_, i) => (
          <span key={i} className={`block h-2 rounded-full transition-all duration-300 ${i === idx ? "w-6 bg-charcoal" : "w-2 bg-charcoal/25"}`} />
        ))}
      </div>
    </>
  );
}
