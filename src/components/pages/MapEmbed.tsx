"use client";

import { useState } from "react";
import { business } from "@/data/business";

/** Google Maps iframe loaded on demand; coordinates are the verified listing's. */
export function MapEmbed() {
  const [on, setOn] = useState(false);
  return (
    <div className="relative rounded-3xl overflow-hidden bg-charcoal/5 aspect-[4/3]">
      {on ? (
        <iframe title="Map showing Shri Sagar Xpress" src={business.links.mapEmbed} className="absolute inset-0 w-full h-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      ) : (
        <button type="button" onClick={() => setOn(true)} className="absolute inset-0 w-full h-full grid place-items-center text-center p-6">
          <span>
            <span className="block font-display font-bold text-xl">Load the map</span>
            <span className="block text-sm text-charcoal/70 mt-1">Google Maps loads only when you ask for it.</span>
          </span>
        </button>
      )}
    </div>
  );
}
