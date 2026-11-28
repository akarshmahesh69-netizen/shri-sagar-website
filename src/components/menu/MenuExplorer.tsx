"use client";

import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { business } from "@/data/business";
import { menu, servedOn, type Dish, type Floor } from "@/data/menu";

const floorLine: Record<Floor, string> = {
  ground: "Fast food & self-service. Everything except North Indian.",
  first: "Dine-in. The full menu, North Indian included.",
};

function Mark({ flags }: { flags?: Dish[2] }) {
  if (!flags) return null;
  return (
    <span className="inline-flex gap-1 align-middle ml-1.5">
      {flags.includes("c") && (
        <span className="rounded-full bg-yellow/70 px-1.5 py-px text-[0.68rem] font-semibold text-charcoal" title="Chef's special">
          Chef&rsquo;s special
        </span>
      )}
      {flags.includes("s") && (
        <span className="rounded-full bg-terracotta/15 px-1.5 py-px text-[0.68rem] font-semibold text-terracotta" title="Spicy">
          Spicy
        </span>
      )}
    </span>
  );
}

/** The printed menu, per floor. Names and prices exactly as printed (see src/data/menu.ts). */
export function MenuExplorer() {
  const [floor, setFloor] = useState<Floor>("ground");
  const [q, setQ] = useState("");
  const query = useDeferredValue(q.trim().toLowerCase());

  // Deep links: /menu#ground or /menu#first.
  useEffect(() => {
    const read = () => {
      const h = window.location.hash.replace("#", "");
      if (h === "ground" || h === "first") setFloor(h);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  const choose = (next: Floor) => {
    setFloor(next);
    history.replaceState(null, "", `#${next}`);
  };

  const groups = useMemo(
    () =>
      menu
        .map((g) => ({
          ...g,
          sections: g.sections
            .filter((s) => servedOn(s, floor))
            .map((s) => ({ ...s, dishes: query ? s.dishes.filter((d) => d[0].toLowerCase().includes(query)) : s.dishes }))
            .filter((s) => s.dishes.length),
        }))
        .filter((g) => g.sections.length),
    [floor, query],
  );

  const count = groups.reduce((n, g) => n + g.sections.reduce((m, s) => m + s.dishes.length, 0), 0);

  return (
    <div className="container pt-10 pb-24 md:pt-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div role="tablist" aria-label="Choose a floor" className="inline-flex rounded-full bg-charcoal/8 p-1">
            {(["ground", "first"] as const).map((k) => (
              <button
                key={k}
                type="button"
                role="tab"
                id={`floor-tab-${k}`}
                aria-selected={floor === k}
                aria-controls="floor-panel"
                onClick={() => choose(k)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                  floor === k ? "bg-charcoal text-yellow" : "text-charcoal/75 hover:text-charcoal"
                }`}
              >
                {business.floors[k].name}
              </button>
            ))}
          </div>
          <p className="mt-3 text-charcoal/75">{floorLine[floor]}</p>
        </div>

        <label className="w-full sm:w-72">
          <span className="sr-only">Search the menu</span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search a dish, e.g. dosa"
            className="w-full rounded-full border border-charcoal/15 bg-white/70 px-5 py-3 text-base outline-none focus:border-charcoal/50"
          />
        </label>
      </div>

      {/* Jump to a category. Sticks under the header while scrolling. */}
      <nav aria-label="Menu categories" className="sticky top-[72px] z-20 -mx-4 px-4 mt-6 bg-cream/95 backdrop-blur py-3 border-b border-charcoal/10">
        <ul className="flex gap-2 overflow-x-auto [scrollbar-width:none]">
          {groups.map((g) => (
            <li key={g.id} className="shrink-0">
              <a href={`#cat-${g.id}`} className="block rounded-full border border-charcoal/15 px-4 py-2 text-sm font-semibold hover:bg-charcoal hover:text-yellow transition-colors">
                {g.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div id="floor-panel" role="tabpanel" aria-labelledby={`floor-tab-${floor}`} className="mt-8">
        {count === 0 && <p className="py-16 text-center text-charcoal/70">No dish matches “{q}” on the {business.floors[floor].name.toLowerCase()}. Try another word.</p>}

        {groups.map((g) => (
          <section key={g.id} id={`cat-${g.id}`} className="scroll-mt-[136px] pt-6 first:pt-0">
            <h2 className="text-shine [--shine-a:#7a4e05] [--shine-b:#d99a1e] font-display font-extrabold tracking-tight leading-tight pb-1 text-[clamp(2rem,1.4rem+2.4vw,3.25rem)]">
              {g.label}
            </h2>
            <span className="mt-1 block h-1 w-16 rounded-full bg-yellow" aria-hidden="true" />

            <div className="mt-4 grid gap-x-12 gap-y-8 md:grid-cols-2">
              {g.sections.map((s) => (
                <div key={s.id} className="break-inside-avoid">
                  <h3 className="font-display font-extrabold text-2xl tracking-tight">
                    <span className="box-decoration-clone bg-[linear-gradient(transparent_58%,rgba(253,199,45,0.6)_58%)] px-1 -mx-1">{s.title}</span>
                  </h3>
                  {(s.hours || s.note) && (
                    <p className="mt-1 text-sm font-medium text-charcoal/70">
                      {s.hours}
                      {s.hours && s.note ? ". " : ""}
                      {s.note}
                    </p>
                  )}
                  <ul className="mt-3 divide-y divide-charcoal/10">
                    {s.dishes.map(([name, price, flags]) => (
                      <li key={name} className="flex items-baseline justify-between gap-4 py-2.5">
                        <span className="min-w-0 font-semibold text-[1.05rem] text-charcoal">
                          {name}
                          <Mark flags={flags} />
                        </span>
                        <span className="font-bold whitespace-nowrap tabular-nums text-terracotta">₹{price}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        ))}

        <p className="mt-14 text-sm text-charcoal/65">
          Prices in rupees, as printed on our menu. Timings shown are when each section is served.
        </p>
      </div>
    </div>
  );
}
