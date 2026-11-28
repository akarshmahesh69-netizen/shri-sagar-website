"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { business } from "@/data/business";
import { images, videos, type ImageAsset } from "@/data/media";
import { FloorChip } from "@/components/ui/FloorChip";
import { Lightbox, type LightboxItem } from "@/components/ui/Lightbox";
import { SmartVideo } from "@/components/ui/SmartVideo";

type Tab = "all" | "food" | "kitchen" | "interiors" | "videos";

/** Same dish never sits next to itself: deal the photos out one dish at a time. */
function spreadByDish(list: ImageAsset[]) {
  const groups = new Map<string, ImageAsset[]>();
  for (const a of list) {
    const k = a.dish ?? a.src;
    groups.set(k, [...(groups.get(k) ?? []), a]);
  }
  const queues = [...groups.values()];
  const out: ImageAsset[] = [];
  while (out.length < list.length) for (const q of queues) if (q.length) out.push(q.shift()!);
  return out;
}

const food = spreadByDish(Object.values(images).filter((i) => i.kind === "food" && i.src !== images.heroPoster.src));
const kitchen = Object.values(images).filter((i) => i.kind === "kitchen");
// Owner's pick (2026-11-28): the team at the counter, coffee at the counter, the window table and the counter.
const ground = [images.groundTeamCounter, images.groundCounterStaff, images.groundWindowTable, images.groundCounterBar];
const first = Object.values(images).filter((i) => i.floor === "first");
// Owner (2026-11-29): no glasses, no daytime name board; the front only once each at sunset and at night.
const notAround = new Set(
  [images.logo, images.glasses, images.signageDay, images.frontPortrait, images.frontDayPortrait, images.frontDayLandscape, images.frontEveningPortrait].map((i) => i.src),
);
const around = Object.values(images).filter((i) => (i.floor === "interior" || i.kind === "exterior") && !notAround.has(i.src));
const reels = Object.values(videos).filter((v) => !v.src.includes("hero-cooking-mobile") && !v.src.includes("kitchen-"));

const tabs: { id: Tab; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "food", label: "Food" },
  { id: "kitchen", label: "Kitchen" },
  { id: "interiors", label: "Interiors" },
  { id: "videos", label: "Videos" },
];

export function GalleryGrid() {
  const [tab, setTab] = useState<Tab>("all");
  const [open, setOpen] = useState<number | null>(null);

  const sections = useMemo(() => {
    const s: { id: string; title: string; floor?: "ground" | "first"; intro?: string; items: LightboxItem[] }[] = [];
    const img = (arr: ImageAsset[]): LightboxItem[] => arr.map((a) => ({ kind: "image", asset: a, caption: a.alt }));
    if (tab === "all" || tab === "food") s.push({ id: "food", title: "Food", items: img(food) });
    if (tab === "all" || tab === "kitchen") s.push({ id: "kitchen", title: "Kitchen", items: img(kitchen) });
    if (tab === "all" || tab === "interiors") {
      s.push({ id: "ground", title: `${business.floors.ground.name} · ${business.floors.ground.service}`, floor: "ground", intro: "Counter, open pass and street-level tables.", items: img(ground) });
      s.push({ id: "first", title: `${business.floors.first.name} · ${business.floors.first.service}`, floor: "first", intro: "Brick, arches, chandeliers and the plate wall.", items: img(first) });
      s.push({ id: "around", title: "Around the restaurant", intro: "Exterior, signage and corners whose floor we have not labelled.", items: img(around) });
    }
    if (tab === "all" || tab === "videos") s.push({ id: "videos", title: "Videos", items: reels.map((v) => ({ kind: "video", asset: v, caption: v.alt })) });
    return s;
  }, [tab]);

  const flat = sections.flatMap((s) => s.items);
  let offset = 0;

  return (
    <div className="container section pt-12 md:pt-16">
      <div role="tablist" aria-label="Filter gallery" className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0 md:flex-wrap">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => {
              setTab(t.id);
              setOpen(null);
            }}
            className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold border-2 transition-colors ${tab === t.id ? "bg-charcoal text-cream border-charcoal" : "border-charcoal/20 hover:border-charcoal/60"}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-16">
        {sections.map((s) => {
          const start = offset;
          offset += s.items.length;
          return (
            <section key={s.id} id={`g-${s.id}`} aria-labelledby={`gh-${s.id}`} className="scroll-mt-28">
              <div className="border-b border-charcoal/15 pb-4">
                {s.floor && <FloorChip floor={s.floor} short className="mb-3" />}
                <h2 id={`gh-${s.id}`} className="display display-md">
                  {s.title}
                </h2>
                {s.intro && <p className="mt-1 text-charcoal/70">{s.intro}</p>}
              </div>
              <ul className="mt-6 columns-2 md:columns-3 xl:columns-4 gap-3 md:gap-4 [&>li]:mb-3 md:[&>li]:mb-4">
                {s.items.map((it, i) => (
                  <li key={it.asset.src} className="break-inside-avoid">
                    <button type="button" onClick={() => setOpen(start + i)} className="group relative block w-full overflow-hidden rounded-2xl bg-cream-deep text-left" aria-label={`Open ${it.caption}`}>
                      {it.kind === "image" ? (
                        <Image src={it.asset.src} alt={it.asset.alt} width={it.asset.width} height={it.asset.height} sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw" className="w-full h-auto transition-transform duration-700 group-hover:scale-[1.03]" />
                      ) : (
                        <div className="relative aspect-[9/16]">
                          <SmartVideo video={it.asset} className="absolute inset-0 w-full h-full object-cover" />
                          <span className="absolute top-3 left-3 rounded-full bg-charcoal/70 text-cream text-xs font-semibold px-2.5 py-1">Video</span>
                        </div>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      <Lightbox items={flat} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </div>
  );
}
