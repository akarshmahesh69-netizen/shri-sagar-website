"use client";

import { useEffect } from "react";
import { business } from "@/data/business";
import { dayparts } from "@/lib/dayparts";
import { DESK_MEDIA, heroScenes, sceneFor } from "@/lib/heroScenes";
import { useDaypart } from "@/lib/useDaypart";

/**
 * Photo of the restaurant front (owner's photos), matched to the time of day in India (day, sunset
 * or night; see src/lib/heroScenes.ts): portrait on phones, landscape on larger screens, served with
 * <picture> so each device downloads only its own crop of the one matching photo. On phones the photo is shown
 * whole (width-fitted, top-aligned) so the full signboard is visible, and it fades into the text
 * below; on larger screens it fills the screen. Words: greeting that follows the clock in India,
 * the headline, and the floors, hours and parking.
 */
const facts = [
  { badge: "G", label: "Ground floor", value: "Fast food" },
  { badge: "01", label: "First floor", value: "Family dine-in" },
  { badge: "clock", label: "Open daily", value: business.hours.value.display.replace(":00", "") },
  { badge: "P", label: "Parking", value: "Available" },
];

export function Hero() {
  const now = useDaypart();
  const greeting = !now ? "Welcome." : now.closed ? "Up early?" : dayparts.find((d) => d.id === now.id)!.greeting;

  // Keep the photo in step if the visitor stays past a change (the layout script sets it on load).
  useEffect(() => {
    if (now) document.documentElement.dataset.hero = sceneFor(now.id);
  }, [now]);

  return (
    <section className="relative h-[100svh] flex flex-col bg-charcoal text-cream overflow-hidden" aria-labelledby="hero-title">
      <div className="relative flex-1 min-h-0 md:absolute md:inset-0">
        {heroScenes.map(({ scene, desk, phone }) => (
          <picture key={scene}>
            <source media={DESK_MEDIA} srcSet={desk.srcSet} sizes="100vw" />
            {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps */}
            <img
              {...phone}
              data-scene={scene}
              className="hero-photo absolute inset-0 h-full w-full object-cover object-[55%_45%] [@media(min-aspect-ratio:1/1)]:object-[50%_40%]"
            />
          </picture>
        ))}
        <div className="absolute inset-x-0 top-0 h-32 bg-[linear-gradient(180deg,rgba(23,23,21,0.85),rgba(23,23,21,0.45)_55%,rgba(23,23,21,0))]" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 h-[30%] md:h-[45%] bg-[linear-gradient(180deg,rgba(23,23,21,0)_0%,rgba(23,23,21,0.75)_55%,var(--charcoal)_100%)] md:bg-[linear-gradient(180deg,rgba(23,23,21,0)_0%,rgba(23,23,21,0.7)_50%,rgba(23,23,21,0.9)_100%)]" aria-hidden="true" />
      </div>

      <div className="relative shrink-0 container -mt-16 md:mt-auto pb-[calc(var(--bottom-bar-h)+1rem)] lg:pb-12">
        <p className="text-cream font-semibold text-lg" aria-live="polite">
          {greeting}
        </p>
        <h1
          id="hero-title"
          className="text-shine [--shine-a:#fdc72d] [--shine-b:#fff4d6] mt-1 pb-1 font-display font-extrabold leading-[1] tracking-tight text-[clamp(2rem,1.3rem+2.6vw,3.75rem)] max-w-[16ch] drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)]"
        >
          <span className="sr-only">{business.name}: </span>
          Last Delicious Stop Before the Airport Toll.
        </h1>

        <ul className="mt-4 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap max-w-3xl" aria-label="Before you visit">
          {facts.map((f) => (
            <li key={f.label} className="flex items-center gap-2 rounded-xl border border-yellow/40 bg-charcoal/60 backdrop-blur-sm px-3 py-2">
              <span className="grid place-items-center min-w-7 h-7 px-1 rounded-lg bg-yellow text-charcoal text-xs font-extrabold" aria-hidden="true">
                {f.badge === "clock" ? (
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                ) : (
                  f.badge
                )}
              </span>
              <span className="leading-tight">
                <span className="block text-[0.7rem] uppercase tracking-wider text-yellow font-bold">{f.label}</span>
                <span className="block text-sm font-semibold text-cream">{f.value}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
