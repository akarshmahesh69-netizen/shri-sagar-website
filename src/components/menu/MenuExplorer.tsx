"use client";

import Image from "next/image";
import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { business, telHref } from "@/data/business";
import { floorHasPrices, itemsForFloor, menuCategories, unassignedItems, type Floor, type MenuCategoryId, type MenuItem } from "@/data/menu";
import { Button } from "@/components/ui/Button";

type Filter = "all" | MenuCategoryId;

const floorCopy: Record<Floor, { title: string; how: string }> = {
  ground: { title: "Fast food menu", how: "Order and pay at the counter, then pick a table or take it with you." },
  first: { title: "Dine-in menu", how: "Take a table upstairs and order with your server." },
};

/**
 * Two separate menus, one per floor, each with its own prices. Dishes whose floor is not confirmed
 * yet are listed under "From our kitchen" without a price, so nothing implies availability that has
 * not been verified.
 */
export function MenuExplorer() {
  const [floor, setFloor] = useState<Floor>("ground");

  // Deep links from the homepage: /menu#ground or /menu#first.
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

  const floorItems = itemsForFloor(floor);
  const f = business.floors[floor];

  return (
    <div className="container section pt-12 md:pt-16">
      <div role="tablist" aria-label="Choose a floor menu" className="grid grid-cols-2 gap-1.5 rounded-[2rem] bg-charcoal/8 p-1.5 max-w-xl">
        {(["ground", "first"] as const).map((k) => {
          const on = floor === k;
          return (
            <button
              key={k}
              type="button"
              role="tab"
              id={`floor-tab-${k}`}
              aria-selected={on}
              aria-controls="floor-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => choose(k)}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                  const next = k === "ground" ? "first" : "ground";
                  choose(next);
                  document.getElementById(`floor-tab-${next}`)?.focus();
                }
              }}
              className={`rounded-[1.6rem] px-4 py-3 text-left transition-colors ${on ? "bg-charcoal text-cream" : "text-charcoal/75 hover:bg-charcoal/5"}`}
            >
              <span className="block font-display font-extrabold text-base sm:text-lg leading-tight">
                {business.floors[k].code} · {business.floors[k].name}
              </span>
              <span className={`block text-sm ${on ? "text-cream/75" : "text-charcoal/60"}`}>{floorCopy[k].title}</span>
            </button>
          );
        })}
      </div>

      <section id="floor-panel" role="tabpanel" aria-labelledby={`floor-tab-${floor}`} className="mt-10">
        <h2 className="display display-md">
          {f.name}: {floorCopy[floor].title}
        </h2>
        <p className="mt-2 text-charcoal/70 max-w-xl">{floorCopy[floor].how}</p>

        {floorItems.length ? (
          <DishGrid items={floorItems} floor={floor} />
        ) : (
          <div className="mt-8 rounded-3xl bg-cream-deep p-8 md:p-10 grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="font-display font-bold text-2xl">The {f.name.toLowerCase()} menu is being added.</p>
              <p className="mt-2 text-charcoal/70 max-w-xl">
                The {f.name.toLowerCase()} has its own dishes and its own prices. Until the full list is online, call us and we will tell you what is on today.
              </p>
            </div>
            <Button href={telHref} variant="dark">
              Call {business.phone.value.display}
            </Button>
          </div>
        )}
      </section>

      {unassignedItems.length > 0 && <KitchenList />}

      <div className="mt-20 rounded-3xl bg-charcoal text-cream p-8 md:p-12 grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <p className="display display-sm">Two floors, two menus.</p>
          <p className="mt-2 text-cream/75 max-w-xl">
            Fast food at the counter on the ground floor. A separate dine-in menu at your table on the first floor. Each floor has its own prices.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button href={telHref} arrow>
            Call {business.phone.value.display}
          </Button>
          <Button href={business.links.directions} variant="outline">
            Get Directions
          </Button>
        </div>
      </div>
    </div>
  );
}

/** Dishes the restaurant has featured whose floor is not confirmed yet. Searchable, never priced. */
function KitchenList() {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [view, setView] = useState<"grid" | "list">("grid");
  const dq = useDeferredValue(q.trim().toLowerCase());

  const visible = useMemo(
    () => unassignedItems.filter((m) => (filter === "all" || m.category === filter) && (!dq || m.name.toLowerCase().includes(dq) || m.description?.toLowerCase().includes(dq))),
    [filter, dq],
  );

  const groups = menuCategories.map((c) => ({ ...c, items: visible.filter((m) => m.category === c.id) })).filter((g) => g.items.length);

  return (
    <section aria-labelledby="kitchen-title" className="mt-20 border-t border-charcoal/15 pt-12">
      <h2 id="kitchen-title" className="display display-md">
        From our kitchen
      </h2>
      <p className="mt-2 mb-8 text-charcoal/70 max-w-xl">Dishes we have shared on Instagram. Ask at the counter or call to check which floor is serving them today.</p>

      <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
        <label className="relative block">
          <span className="sr-only">Search dishes</span>
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/50" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
            <path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search dishes, e.g. dosa, paneer, faluda"
            className="w-full rounded-full border-2 border-charcoal/15 bg-white pl-11 pr-4 py-3 focus:border-charcoal outline-none"
          />
        </label>
        <div className="inline-flex rounded-full bg-charcoal/8 p-1 justify-self-start md:justify-self-end" role="group" aria-label="Layout">
          {(["grid", "list"] as const).map((v) => (
            <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)} className={`px-4 py-2 rounded-full text-sm font-semibold capitalize ${view === v ? "bg-charcoal text-cream" : "text-charcoal/70"}`}>
              {v}
            </button>
          ))}
        </div>
      </div>

      <nav aria-label="Dish categories" className="mt-6 flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0 md:flex-wrap">
        {[{ id: "all" as const, label: "Everything" }, ...menuCategories].map((c) => (
          <a
            key={c.id}
            href={c.id === "all" ? "#kitchen-top" : `#cat-${c.id}`}
            onClick={() => setFilter(c.id)}
            aria-current={filter === c.id ? "true" : undefined}
            className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold border-2 transition-colors ${filter === c.id ? "bg-charcoal text-cream border-charcoal" : "border-charcoal/20 hover:border-charcoal/60"}`}
          >
            {c.label}
          </a>
        ))}
      </nav>

      <p id="kitchen-top" className="mt-6 text-sm text-charcoal/70 scroll-mt-28" aria-live="polite">
        {visible.length} {visible.length === 1 ? "dish" : "dishes"}
        {dq ? ` matching “${q.trim()}”` : ""}.
      </p>

      {groups.length === 0 && (
        <div className="mt-10 rounded-3xl bg-cream-deep p-8 text-center">
          <p className="font-display font-bold text-2xl">Nothing matches that yet.</p>
          <p className="mt-2 text-charcoal/70">Try a shorter word, or call us and ask. Both printed menus have more than we have photographed so far.</p>
          <div className="mt-5">
            <Button href={telHref} variant="dark">
              Call {business.phone.value.display}
            </Button>
          </div>
        </div>
      )}

      <div className="mt-10 grid gap-16">
        {groups.map((g) => (
          <section key={g.id} id={`cat-${g.id}`} aria-labelledby={`h-${g.id}`} className="scroll-mt-28">
            <div className="flex items-end justify-between gap-4 border-b border-charcoal/15 pb-4">
              <div>
                <h3 id={`h-${g.id}`} className="display display-sm">
                  {g.label}
                </h3>
                <p className="mt-1 text-charcoal/70">{g.blurb}</p>
              </div>
              <span className="text-sm text-charcoal/50">{g.items.length}</span>
            </div>

            {view === "grid" ? (
              <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {g.items.map((m) => (
                  <li key={m.id}>
                    <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-cream-deep">
                      {m.image ? (
                        <Image src={m.image.src} alt={m.image.alt} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                      ) : (
                        <span className="absolute inset-0 grid place-items-center text-sm text-charcoal/50">Photo coming soon</span>
                      )}
                    </div>
                    <h4 className="mt-4 font-display font-bold text-2xl leading-tight">{m.name}</h4>
                    {m.description && <p className="mt-1 text-charcoal/70">{m.description}</p>}
                    <Tags tags={m.tags} />
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="mt-6 divide-y divide-charcoal/10">
                {g.items.map((m) => (
                  <li key={m.id} className="py-4 flex gap-4 items-center">
                    <div className="relative w-20 h-20 shrink-0 rounded-2xl overflow-hidden bg-cream-deep">
                      {m.image && <Image src={m.image.src} alt={m.image.alt} fill sizes="80px" className="object-cover" />}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="font-display font-bold text-xl leading-tight">{m.name}</h4>
                      {m.description && <p className="mt-1 text-sm text-charcoal/70">{m.description}</p>}
                      <Tags tags={m.tags} />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </section>
  );
}

function DishGrid({ items, floor }: { items: MenuItem[]; floor: Floor }) {
  const showPrice = floorHasPrices(floor);
  return (
    <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((m) => {
        const price = m.price?.[floor];
        return (
          <li key={m.id}>
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-cream-deep">
              {m.image && <Image src={m.image.src} alt={m.image.alt} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />}
            </div>
            <div className="mt-4 flex items-baseline justify-between gap-3">
              <h3 className="font-display font-bold text-2xl leading-tight">{m.name}</h3>
              {showPrice && <span className="font-semibold shrink-0">{price !== undefined ? `₹${price}` : "Ask"}</span>}
            </div>
            {m.description && <p className="mt-1 text-charcoal/70">{m.description}</p>}
            <Tags tags={m.tags} />
          </li>
        );
      })}
    </ul>
  );
}

function Tags({ tags }: { tags?: string[] }) {
  if (!tags?.length) return null;
  const label: Record<string, string> = { new: "New on the menu", signature: "Guest favourite", breakfast: "Good for breakfast" };
  return (
    <p className="mt-2 flex flex-wrap gap-2">
      {tags.map((t) => (
        <span key={t} className={`text-xs font-semibold rounded-full px-2.5 py-1 ${t === "new" ? "bg-herb/15 text-herb" : t === "signature" ? "bg-yellow/40 text-charcoal" : "bg-charcoal/8 text-charcoal/70"}`}>
          {label[t] ?? t}
        </span>
      ))}
    </p>
  );
}
