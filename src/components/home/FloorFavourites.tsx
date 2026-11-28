"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { favourites } from "@/data/favourites";
import { business } from "@/data/business";
import { Button } from "@/components/ui/Button";

type FloorKey = "ground" | "first";

const FLOOR_LABEL: Record<FloorKey, string> = { ground: "GROUND FLOOR", first: "FIRST FLOOR" };
const PRICE_CELLS = 8; // "₹48 / 90"
const CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * One line of split-flap letters. When `text` changes, every cell spins through random letters
 * and settles on its new character, left to right, like an airport departures board.
 */
function Flap({ text, cells, align = "left", delay = 0, run }: { text: string; cells: number; align?: "left" | "right"; delay?: number; run: boolean }) {
  const target = (align === "right" ? text.toUpperCase().padStart(cells) : text.toUpperCase().padEnd(cells)).slice(0, cells);
  const [shown, setShown] = useState(" ".repeat(cells));

  useEffect(() => {
    if (!run) return;
    if (reducedMotion()) {
      const t = window.setTimeout(() => setShown(target), 0);
      return () => window.clearTimeout(t);
    }
    // Each cell spins a few times, staggered left to right, then lands.
    const spins = Array.from({ length: cells }, (_, i) => 3 + Math.floor(i * 0.55) + Math.floor(Math.random() * 3));
    let tick = 0;
    const start = window.setTimeout(() => {
      const id = window.setInterval(() => {
        tick++;
        let done = true;
        setShown(
          Array.from({ length: cells }, (_, i) => {
            if (tick >= spins[i]) return target[i];
            done = false;
            return target[i] === " " && tick > spins[i] - 2 ? " " : CHARSET[Math.floor(Math.random() * CHARSET.length)];
          }).join(""),
        );
        if (done) window.clearInterval(id);
      }, 55);
      cleanup = () => window.clearInterval(id);
    }, delay);
    let cleanup = () => {};
    return () => {
      window.clearTimeout(start);
      cleanup();
    };
  }, [target, cells, delay, run]);

  return (
    <span className="flap-row" aria-hidden="true">
      {Array.from(shown).map((c, i) => (
        <span key={i} className="flap-cell">
          {c === " " ? " " : c}
        </span>
      ))}
    </span>
  );
}

/** Live India time for the board's corner, like a real departures display. */
function BoardClock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const fmt = () =>
      setT(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: "Asia/Kolkata" }).format(new Date()));
    fmt();
    const id = window.setInterval(fmt, 15_000);
    return () => window.clearInterval(id);
  }, []);
  return <span className="tabular-nums">{t || "--:--"}</span>;
}

/**
 * Main picks as an airport "Now Serving" board. Each row is a dish with the time its menu section
 * opens and its price. The selected row's real photo shows beside the board. Switching floors
 * flips every letter over to the other floor's dishes.
 */
export function FloorFavourites() {
  const [floor, setFloor] = useState<FloorKey>("ground");
  const [sel, setSel] = useState(0);
  const [seen, setSeen] = useState(false);
  const [auto, setAuto] = useState(true);
  const root = useRef<HTMLElement>(null);
  const dishes = favourites[floor];

  // Start the board (first flip) when it comes into view, and only cycle while it is on screen.
  const [onScreen, setOnScreen] = useState(false);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      setOnScreen(e.isIntersecting);
      if (e.isIntersecting) setSeen(true);
    }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || !onScreen || reducedMotion()) return;
    const id = window.setInterval(() => setSel((s) => (s + 1) % dishes.length), 4200);
    return () => window.clearInterval(id);
  }, [auto, onScreen, dishes.length]);

  const pick = (i: number) => {
    setAuto(false);
    setSel(i);
  };
  const switchFloor = (k: FloorKey) => {
    if (k === floor) return;
    setFloor(k);
    setSel(0);
  };
  const current = dishes[sel];
  // Name width follows the longest name on this floor, so short lists get bigger letters on phones.
  const nameCells = Math.max(...dishes.map((d) => d.name.length));

  return (
    <section ref={root} id="favourites" className="bg-cream-deep text-charcoal on-cream py-14 lg:py-0 lg:pt-[72px]" aria-labelledby="fav-title">
      <div className="container lg:h-[calc(100svh-72px)] lg:max-h-[1000px] lg:flex lg:flex-col lg:justify-center lg:py-6">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <h2
            id="fav-title"
            className="text-shine [--shine-a:#9a6a12] [--shine-b:#e8b84a] font-display font-extrabold tracking-tight leading-[1.02] pb-1 text-[clamp(2rem,1.3rem+3vw,4rem)] [@media(min-width:1024px)_and_(max-height:800px)]:text-[2.5rem]"
          >
            Now Serving.
          </h2>
          <div role="tablist" aria-label="Choose a floor" className="inline-flex rounded-full bg-cream p-1">
            {(["ground", "first"] as const).map((k) => (
              <button
                key={k}
                role="tab"
                id={`fav-tab-${k}`}
                aria-selected={floor === k}
                aria-controls="fav-board"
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

        <div className="mt-6 lg:mt-5 grid gap-4 lg:gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-stretch lg:min-h-0">
          {/* The real photo of the selected dish. */}
          <div className="relative aspect-[4/3] w-full lg:w-auto lg:max-h-[calc(100svh-72px-12rem)] lg:justify-self-center lg:h-full rounded-3xl overflow-hidden bg-charcoal shadow-[0_24px_50px_-28px_rgba(40,25,10,0.6)]">
            {(["ground", "first"] as const).flatMap((k) =>
              favourites[k].map((d, i) => {
                const on = k === floor && i === sel;
                return (
                  <Image
                    key={`${k}-${d.name}`}
                    src={d.photo.src}
                    alt={on ? d.photo.alt : ""}
                    aria-hidden={!on}
                    fill
                    sizes="(min-width:1024px) 45vw, 100vw"
                    className={`object-cover transition-[opacity,transform] duration-700 ease-out ${on ? "opacity-100 scale-100" : "opacity-0 scale-[1.04]"}`}
                  />
                );
              }),
            )}
          </div>

          {/* The departures-style board. */}
          <div id="fav-board" role="tabpanel" aria-labelledby={`fav-tab-${floor}`} className="board rounded-3xl p-4 sm:p-5 lg:p-6 flex flex-col">
            <div className="flex items-center justify-between gap-3 text-[0.7rem] sm:text-xs font-semibold tracking-[0.18em] text-yellow/90">
              <span className="inline-flex items-center gap-2">
                <span className="board-led" aria-hidden="true" />
                NOW SERVING
              </span>
              <span className="text-cream/70">{FLOOR_LABEL[floor]}</span>
              <BoardClock />
            </div>

            <div className="mt-3 hidden sm:grid grid-cols-[1fr_auto_auto] gap-x-4 px-3 text-[0.65rem] font-semibold tracking-[0.18em] text-cream/45">
              <span>DISH</span>
              <span>FROM</span>
              <span className="text-right">PRICE</span>
            </div>

            <ul className="mt-2 flex-1 flex flex-col justify-center gap-1.5">
              {dishes.map((d, i) => (
                <li key={`${floor}-${i}`}>
                  <button
                    type="button"
                    onClick={() => pick(i)}
                    aria-pressed={i === sel}
                    aria-label={`${d.name}, served from ${d.from}, ${d.price}`}
                    style={{ ["--n" as string]: nameCells }}
                    className={`board-row w-full text-left rounded-xl px-3 py-2 sm:py-2.5 grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_auto_auto] items-center gap-x-4 gap-y-1 transition-colors ${
                      i === sel ? "is-on" : ""
                    }`}
                  >
                    <span className="col-span-2 sm:col-span-1 min-w-0 overflow-hidden">
                      <Flap text={d.name} cells={nameCells} delay={i * 120} run={seen} />
                    </span>
                    <span>
                      <Flap text={d.from} cells={5} delay={i * 120 + 200} run={seen} />
                    </span>
                    <span className="justify-self-end">
                      <Flap text={d.price} cells={PRICE_CELLS} align="right" delay={i * 120 + 300} run={seen} />
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            <p className="mt-3 text-xs text-cream/55" aria-live="polite">
              {current.name}, {current.price}. Times are when that part of the menu opens. Tap a dish to see it.
            </p>
          </div>
        </div>

        <div className="mt-5 lg:mt-4">
          <Button href="/menu" variant="dark" size="sm" arrow>
            See the full menu
          </Button>
        </div>
      </div>
    </section>
  );
}
