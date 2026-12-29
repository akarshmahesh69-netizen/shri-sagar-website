"use client";

import Image, { getImageProps } from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import { gsap, useGSAP, MQ, ScrollTrigger, useAfterLoad } from "@/lib/gsap";
import { business } from "@/data/business";
import { images, videos, type ImageAsset, type VideoAsset } from "@/data/media";
import { Button } from "@/components/ui/Button";
import { SmartVideo } from "@/components/ui/SmartVideo";

/**
 * Section 3, "Two floors". A lift ride through the real building: the section pins on a close
 * view of the restaurant front, zooms into the lit first-floor windows and opens onto first-floor
 * photos, then glides down to the ground-floor counter and opens onto ground-floor photos. A lift
 * panel (01 / G) shows the floor and jumps to it when tapped.
 * Each floor shows one main tile (the first floor's own walk-through video, the ground floor counter)
 * plus a column of two photos, every tile at its own shape so nothing is cut away. None of these
 * photos are used elsewhere on the page, and none are food shots.
 * Reduced motion: no pin; the two floors are shown one after the other.
 */

type FloorKey = "first" | "ground";

const floors: {
  key: FloorKey;
  code: string;
  label: string;
  title: string;
  line: string;
  /** Main tile: a video (with its pixel size) or a photo. */
  big: { video: VideoAsset; width: number; height: number } | ImageAsset;
  small: [ImageAsset, ImageAsset];
  menu: string;
}[] = [
  {
    key: "first",
    code: business.floors.first.code,
    label: "First floor",
    title: "Family dine-in",
    line: "Sit down, slow down and eat together. Arched alcoves, warm light and table service.",
    big: { video: videos.firstFloorTour, width: 540, height: 960 },
    small: [images.firstEvening, images.firstChefsMural],
    menu: "First floor menu",
  },
  {
    key: "ground",
    code: business.floors.ground.code,
    label: "Ground floor",
    title: "Fast food",
    line: "Order at the counter, eat quickly and get back on the road.",
    big: images.groundWindowTable,
    small: [images.groundTeamCounter, images.dinersCeiling],
    menu: "Ground floor menu",
  },
];

/** Where each floor sits in the front photos, as transform-origin for the zoom. */
const ORIGIN = {
  landscape: { start: "50% 38%", first: "50% 27%", ground: "50% 74%" },
  portrait: { start: "50% 50%", first: "50% 42%", ground: "50% 70%" },
};

/** Scroll progress at which each floor is fully shown (used by the lift buttons). */
const STOP: Record<FloorKey, number> = { first: 0.42, ground: 0.9 };

// Low priority: this photo is further down the page and must not compete with the hero photo.
const common = { alt: images.frontLandscape.alt, fill: true, sizes: "100vw", fetchPriority: "low" } as const;
const { props: desk } = getImageProps({ ...common, src: images.frontLandscape.src });
const { props: phone } = getImageProps({ ...common, src: images.frontPortrait.src });

export function TwoFloors() {
  const ref = useRef<HTMLElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const [floor, setFloor] = useState<FloorKey | null>(null);

  const ready = useAfterLoad();
  useGSAP(
    () => {
      if (!ready) return;
      const mm = gsap.matchMedia();
      mm.add(`${MQ.desktop}, ${MQ.mobile}`, () => {
        const o = window.matchMedia("(min-aspect-ratio: 1/1)").matches ? ORIGIN.landscape : ORIGIN.portrait;
        gsap.set(".fl-front", { scale: 1.65, transformOrigin: o.start });
        gsap.set([".fl-layer-first", ".fl-layer-ground"], { autoAlpha: 0 });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: ".fl-stage",
            start: "top top",
            end: "+=220%",
            pin: true,
            scrub: 0.5,
            anticipatePin: 1,
            onUpdate: (self) => {
              const next: FloorKey | null = self.progress < 0.24 ? null : self.progress < 0.62 ? "first" : "ground";
              setFloor((cur) => (cur === next ? cur : next));
            },
          },
        });
        stRef.current = tl.scrollTrigger ?? null;

        // Up to the first floor.
        tl.to(".fl-intro", { autoAlpha: 0, y: -20, duration: 0.1 }, 0.04)
          .to(".fl-front", { scale: 2.3, transformOrigin: o.first, duration: 0.24, ease: "power1.inOut" }, 0)
          .to(".fl-layer-first", { autoAlpha: 1, duration: 0.08 }, 0.2)
          .fromTo(".fl-layer-first .fl-pic", { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.03, duration: 0.08 }, 0.22)
          // Down to the ground floor.
          .to(".fl-layer-first", { autoAlpha: 0, duration: 0.08 }, 0.52)
          .to(".fl-front", { transformOrigin: o.ground, duration: 0.18, ease: "power1.inOut" }, 0.52)
          .to(".fl-layer-ground", { autoAlpha: 1, duration: 0.08 }, 0.68)
          .fromTo(".fl-layer-ground .fl-pic", { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.03, duration: 0.08 }, 0.7)
          // Hold on the ground floor.
          .to({}, { duration: 0.2 }, 0.8);

        return () => {
          stRef.current = null;
          setFloor(null);
        };
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [ready] },
  );

  const goTo = (k: FloorKey) => {
    const st = stRef.current;
    if (st) {
      const y = st.start + (st.end - st.start) * STOP[k];
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      gsap.to(window, { scrollTo: y, duration: reduce ? 0 : 0.9, ease: "power2.inOut" });
    } else {
      document.getElementById(`floor-${k}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section ref={ref} id="floors" className="bg-charcoal text-cream" aria-labelledby="floors-title">
      <div className="fl-stage relative h-[100svh] overflow-hidden motion-reduce:h-auto motion-reduce:overflow-visible">
        {/* The real front of the restaurant, zoomed in; it moves up to the first floor and down to the ground floor. */}
        <div className="absolute inset-0 overflow-hidden motion-reduce:relative motion-reduce:h-[70svh]" aria-hidden="true">
          <div className="fl-front absolute inset-0 will-change-transform">
            <picture>
              <source media="(min-aspect-ratio: 1/1)" srcSet={desk.srcSet} sizes="100vw" />
              <img {...phone} alt="" className="absolute inset-0 h-full w-full object-cover" />
            </picture>
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,23,21,0.55)_0%,rgba(23,23,21,0.15)_40%,rgba(23,23,21,0.7)_100%)]" />
        </div>

        {/* Opening words over the building. */}
        <div className="fl-intro absolute inset-x-0 bottom-0 pb-[calc(var(--bottom-bar-h)+2rem)] lg:pb-16 motion-reduce:relative motion-reduce:pb-10 motion-reduce:-mt-40">
          <div className="container">
            <h2 id="floors-title" className="text-shine [--shine-a:#fdc72d] [--shine-b:#fff4d6] font-display font-extrabold tracking-tight leading-[1.02] pb-1 text-[clamp(2rem,1.3rem+3vw,4rem)] max-w-[14ch] drop-shadow-[0_2px_12px_rgba(0,0,0,0.4)]">
              Two Floors. Two Ways to Eat.
            </h2>
            <p className="mt-2 text-cream/85 motion-reduce:hidden">Scroll to step inside, or tap a floor.</p>
          </div>
        </div>

        {floors.map((f) => (
          <FloorLayer key={f.key} f={f} />
        ))}

        {/* Lift panel. */}
        <nav
          aria-label="Choose a floor"
          className="absolute z-20 right-4 top-[4.9rem] lg:right-[max(1.5rem,calc((100vw-84rem)/2))] lg:top-1/2 lg:-translate-y-1/2 flex flex-row lg:flex-col items-center gap-2 rounded-full border border-yellow/40 bg-charcoal/75 backdrop-blur-sm p-1.5 lg:px-1.5 lg:py-2.5 motion-reduce:hidden"
        >
          {(["first", "ground"] as const).map((k) => {
            const on = floor === k;
            return (
              <button
                key={k}
                type="button"
                onClick={() => goTo(k)}
                aria-pressed={on}
                aria-label={k === "first" ? "Go to the first floor" : "Go to the ground floor"}
                className={`grid place-items-center w-10 h-10 lg:w-12 lg:h-12 rounded-full border-2 font-display font-extrabold text-sm transition-colors ${
                  on ? "bg-yellow border-yellow text-charcoal shadow-[0_0_18px_rgba(253,199,45,0.6)]" : "border-cream/40 text-cream hover:border-yellow"
                }`}
              >
                {k === "first" ? business.floors.first.code : business.floors.ground.code}
              </button>
            );
          })}
        </nav>
      </div>
    </section>
  );
}

function FloorLayer({ f }: { f: (typeof floors)[number] }) {
  // Photo block: main tile (aspect a) beside a column of two tiles stacked to the same height.
  // The column is as wide as the two stacked tiles allow: c = 1 / (1/a1 + 1/a2) per unit height.
  const a = f.big.width / f.big.height;
  const a1 = f.small[0].width / f.small[0].height;
  const a2 = f.small[1].width / f.small[1].height;
  const c = 1 / (1 / a1 + 1 / a2);
  const ratio = a + c;
  return (
    <div
      id={`floor-${f.key}`}
      className={`fl-layer-${f.key} absolute inset-0 z-10 bg-charcoal/88 backdrop-blur-[2px] motion-reduce:relative motion-reduce:bg-charcoal`}
      aria-labelledby={`floor-${f.key}-title`}
      role="group"
    >
      <div className="container h-full flex flex-col lg:grid lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:items-center gap-5 lg:gap-12 pt-20 lg:pt-24 pb-[calc(var(--bottom-bar-h)+1.25rem)] lg:pb-10 lg:pr-24 motion-reduce:py-14">
        <div className="shrink-0">
          <p className="inline-flex items-center gap-2 rounded-full border border-yellow/50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-yellow">
            <span className="grid place-items-center min-w-6 h-6 px-1 rounded-full bg-yellow text-charcoal">{f.code}</span>
            {f.label}
          </p>
          <h3 id={`floor-${f.key}-title`} className="text-shine [--shine-a:#fdc72d] [--shine-b:#fff4d6] mt-3 font-display font-extrabold tracking-tight leading-none pb-1 text-[clamp(2rem,1.4rem+2.4vw,3.5rem)]">
            {f.title}
          </h3>
          <p className="mt-3 text-cream/80 max-w-sm">{f.line}</p>
          <div className="mt-5">
            <Button href={`/menu#${f.key}`} arrow>
              {f.menu}
            </Button>
          </div>
        </div>

        {/* Photos, each at its own shape. */}
        {/* Phones: the photo block is a size container, so it can shrink to the height left on screen
            without changing shape. Desktop: it is limited by the screen height instead. */}
        <div className="min-h-0 flex-1 lg:flex-none flex items-start justify-center lg:items-center lg:justify-end [container-type:size] lg:[container-type:normal] motion-reduce:[container-type:normal]">
          <div
            className="fl-photos grid gap-2 lg:gap-3 w-[min(100cqw,calc(100cqh*var(--r)))] lg:w-full lg:max-w-[calc((100svh-13rem)*var(--r))] motion-reduce:w-full"
            style={
              {
                "--r": ratio,
                aspectRatio: `${ratio} / 1`,
                gridTemplateColumns: `${a}fr ${c}fr`,
                gridTemplateRows: `${1 / a1}fr ${1 / a2}fr`,
              } as CSSProperties
            }
          >
            {"video" in f.big ? (
              <div className="fl-pic relative min-h-0 row-span-2 rounded-2xl overflow-hidden bg-charcoal-soft shadow-[0_14px_30px_-12px_rgba(0,0,0,0.6)]">
                <SmartVideo video={f.big.video} className="absolute inset-0 h-full w-full object-cover" aria-label={f.big.video.alt} />
              </div>
            ) : (
              <Pic img={f.big} className="row-span-2" sizes="(min-width: 1024px) 40vw, 60vw" />
            )}
            <Pic img={f.small[0]} sizes="(min-width: 1024px) 20vw, 30vw" />
            <Pic img={f.small[1]} sizes="(min-width: 1024px) 20vw, 30vw" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Pic({ img, className = "", sizes }: { img: ImageAsset; className?: string; sizes: string }) {
  return (
    <div className={`fl-pic relative min-h-0 rounded-2xl overflow-hidden bg-charcoal-soft shadow-[0_14px_30px_-12px_rgba(0,0,0,0.6)] ${className}`}>
      <Image src={img.src} alt={img.alt} fill sizes={sizes} className="object-cover" />
    </div>
  );
}
