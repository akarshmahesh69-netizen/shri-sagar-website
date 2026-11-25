"use client";

import Image from "next/image";
import { useState } from "react";
import { favourites } from "@/data/favourites";
import { business } from "@/data/business";
import { Button } from "@/components/ui/Button";

type FloorKey = "ground" | "first";

const tabs: { key: FloorKey; label: string; line: string }[] = [
  { key: "ground", label: business.floors.ground.name, line: "Everything except North Indian" },
  { key: "first", label: business.floors.first.name, line: "The full menu, North Indian included" },
];

/** A few main picks per floor, with the printed menu price. Desktop: one row of four on one screen. */
export function FloorFavourites() {
  const [floor, setFloor] = useState<FloorKey>("ground");
  const active = tabs.find((t) => t.key === floor)!;

  return (
    <section id="favourites" className="bg-cream-deep text-charcoal on-cream py-14 lg:py-0 lg:pt-[72px]" aria-labelledby="fav-title">
      <div className="container lg:h-[calc(100svh-72px)] lg:max-h-[1000px] lg:flex lg:flex-col lg:py-8">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <div>
            <h2
              id="fav-title"
              className="text-shine [--shine-a:#9a6a12] [--shine-b:#e8b84a] font-display font-extrabold tracking-tight leading-[1.02] pb-1 text-[clamp(2rem,1.3rem+3vw,4rem)] [@media(min-width:1024px)_and_(max-height:800px)]:text-[2.5rem]"
            >
              Main Picks.
            </h2>
            <p className="mt-1 text-charcoal/70">{active.line}</p>
          </div>

          <div role="tablist" aria-label="Choose a floor" className="inline-flex rounded-full bg-cream p-1">
            {tabs.map((t) => (
              <button
                key={t.key}
                role="tab"
                id={`fav-tab-${t.key}`}
                aria-selected={floor === t.key}
                aria-controls="fav-panel"
                onClick={() => setFloor(t.key)}
                className={`rounded-full px-4 sm:px-5 py-2.5 text-sm font-semibold transition-colors ${
                  floor === t.key ? "bg-charcoal text-yellow" : "text-charcoal/75 hover:text-charcoal"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <ul
          id="fav-panel"
          role="tabpanel"
          aria-labelledby={`fav-tab-${floor}`}
          className="mt-6 lg:mt-5 lg:flex-1 lg:min-h-0 flex lg:grid lg:grid-cols-4 gap-3 lg:gap-4 overflow-x-auto lg:overflow-visible snap-x snap-mandatory scroll-px-4 -mx-4 px-4 lg:mx-0 lg:px-0 pb-1 [scrollbar-width:none]"
        >
          {favourites[floor].map((d) => (
            <li key={`${floor}-${d.name}`} className="snap-start shrink-0 w-[68vw] sm:w-[40vw] lg:w-auto lg:min-h-0 flex flex-col lg:justify-center">
              <div className="relative aspect-[4/5] lg:aspect-auto lg:flex-1 lg:min-h-0 lg:max-h-[calc((min(100vw-2rem,84rem)-3rem)/4*1.25)] rounded-3xl overflow-hidden bg-charcoal/5">
                <Image src={d.img.src} alt={d.img.alt} fill sizes="(min-width:1024px) 22vw, 68vw" className="object-cover" />
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-3">
                <h3 className="font-display font-bold text-lg leading-tight">{d.name}</h3>
                <p className="font-semibold whitespace-nowrap">{d.price}</p>
              </div>
              <p className="text-sm text-charcoal/65 leading-5 min-h-5">{d.note}</p>
            </li>
          ))}
        </ul>

        <div className="mt-5 lg:mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-charcoal/65">Prices in rupees, from the printed menu.</p>
          <Button href="/menu" variant="dark" size="sm" arrow>
            See the full menu
          </Button>
        </div>
      </div>
    </section>
  );
}
