"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP, MQ, ScrollTrigger, useAfterLoad } from "@/lib/gsap";
import { business } from "@/data/business";
import { dayparts } from "@/lib/dayparts";
import { useDaypart } from "@/lib/useDaypart";

/**
 * Section 2, "Through the day". The section pins and, as you scroll, the four real photos (morning
 * to night) slide sideways, the sky behind them changes from sunrise to bright afternoon to dusk
 * to night, and a drawn car drives along the road to the restaurant, with the airport and a
 * departing plane beyond it. The card for the current time in India is marked "Now".
 * Reduced motion: no pin; the row swipes sideways and the morning sky stays.
 */

/** Sky for each time of day; each layer fades in over the one before it. */
const skies = [
  {
    id: "morning",
    bg: "linear-gradient(180deg,#fdf1dc 0%,#fde3b0 55%,#fbcf86 100%)",
  },
  {
    id: "afternoon",
    bg: "linear-gradient(180deg,#d9ecf8 0%,#eef6fb 55%,#fff8e8 100%)",
  },
  {
    id: "evening",
    bg: "linear-gradient(180deg,#f7c58e 0%,#ee9a63 50%,#c8644a 100%)",
  },
  {
    id: "night",
    bg: "linear-gradient(180deg,#0f1428 0%,#18203b 60%,#232a45 100%)",
  },
] as const;

export function ThroughTheDay() {
  const ref = useRef<HTMLElement>(null);
  const now = useDaypart();

  const ready = useAfterLoad();
  useGSAP(
    () => {
      if (!ready) return;
      const root = ref.current!;
      const stage = root.querySelector<HTMLElement>(".day-stage")!;
      const track = root.querySelector<HTMLElement>(".day-track")!;
      const car = root.querySelector<HTMLElement>(".day-car")!;
      const rest = root.querySelector<HTMLElement>(".day-rest")!;
      const distance = () => Math.max(0, track.scrollWidth - track.clientWidth);

      /**
       * Desktop: size every card so its 4:3 photo plus the text under it fits exactly between the
       * heading and the road, whatever the screen height. Text height depends on card width (tags
       * wrap), so measure and refit a few times. All text blocks get the same height so the
       * "Check out the full menu" links line up.
       */
      const fit = () => {
        const cards = Array.from(
          track.querySelectorAll<HTMLElement>(":scope > li[data-card]"),
        );
        if (!window.matchMedia("(min-width: 1024px)").matches) {
          track.style.removeProperty("--cw");
          track.style.removeProperty("--caph");
          return;
        }
        for (let pass = 0; pass < 4; pass++) {
          track.style.setProperty("--caph", "0px");
          const capH = Math.max(
            ...cards.map(
              (li) => li.querySelector<HTMLElement>(".day-cap")!.offsetHeight,
            ),
          );
          const imgH = track.clientHeight - capH - 4;
          const w = Math.floor(
            Math.max(220, Math.min(window.innerWidth * 0.4, (imgH * 4) / 3)),
          );
          track.style.setProperty("--cw", `${w}px`);
          track.style.setProperty("--caph", `${capH}px`);
        }
      };
      fit();
      let raf = 0;
      // Re-measure only when the stage really changes size: the observer also fires once on
      // start, and a full ScrollTrigger refresh then would measure the whole page for nothing.
      let size = `${stage.clientWidth}x${stage.clientHeight}`;
      const ro = new ResizeObserver(() => {
        const now = `${stage.clientWidth}x${stage.clientHeight}`;
        if (now === size) return;
        size = now;
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          fit();
          ScrollTrigger.refresh();
        });
      });
      ro.observe(stage);

      const mm = gsap.matchMedia();
      mm.add(`${MQ.desktop}, ${MQ.mobile}`, () => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            // Enough scroll for four times of day, even when the cards nearly fit the screen.
            end: () => `+=${Math.max(distance(), window.innerHeight) * 1.6}`,
            pin: true,
            scrub: 0.5,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        // The car pulls up just before the restaurant at the end of the road.
        const carEnd = () => rest.offsetLeft - car.offsetWidth - 10;
        tl.to(track, { x: () => -distance(), duration: 1 }, 0)
          .fromTo(
            car,
            { x: () => -car.offsetWidth * 0.3 },
            { x: carEnd, duration: 0.92, ease: "power1.out" },
            0,
          )
          // Wheels spin about their own hubs (svgOrigin is in the car's viewBox units).
          .to(
            ".day-wheel-back",
            {
              rotation: 1800,
              svgOrigin: "58 74",
              duration: 0.92,
              ease: "power1.out",
            },
            0,
          )
          .to(
            ".day-wheel-front",
            {
              rotation: 1800,
              svgOrigin: "178 74",
              duration: 0.92,
              ease: "power1.out",
            },
            0,
          )
          .to(
            ".day-car-body",
            {
              y: -1.5,
              repeat: 13,
              yoyo: true,
              duration: 0.92 / 14,
              ease: "sine.inOut",
            },
            0,
          )
          .to(
            ".day-lane",
            {
              backgroundPositionX: "-500px",
              duration: 0.92,
              ease: "power1.out",
            },
            0,
          )
          // Sky: morning -> afternoon -> evening -> night as the cards pass.
          .to(".day-sky-afternoon", { opacity: 1, duration: 0.1 }, 0.2)
          .to(".day-sky-evening", { opacity: 1, duration: 0.1 }, 0.45)
          .to(".day-sky-night", { opacity: 1, duration: 0.1 }, 0.7)
          // Text turns light for the night sky.
          .to(
            stage,
            {
              "--ink": "#f6ebdd",
              "--ink-soft": "rgba(246,235,221,0.72)",
              "--shine-a": "#fdc72d",
              "--shine-b": "#fff3c8",
              duration: 0.1,
            },
            0.7,
          )
          .to(".day-rest-glow", { opacity: 1, duration: 0.08 }, 0.86)
          // The plane lifts off beyond the airport and climbs out of view, nose up.
          .fromTo(
            ".day-plane",
            { x: 0, y: 0, rotation: -6 },
            {
              x: () => root.clientWidth * 0.18,
              y: () => -root.clientHeight * 0.3,
              rotation: -16,
              duration: 0.6,
              ease: "power1.in",
            },
            0.35,
          );
      });
      return () => {
        ro.disconnect();
        cancelAnimationFrame(raf);
        mm.revert();
      };
    },
    { scope: ref, dependencies: [ready] },
  );

  return (
    <section
      ref={ref}
      id="day"
      className="bg-cream"
      aria-labelledby="day-title"
    >
      <div className="day-stage relative h-[100svh] overflow-hidden flex flex-col pt-20 text-(--ink) [--ink:#171715] [--ink-soft:rgba(23,23,21,0.68)] [--shine-a:#a94b24] [--shine-b:#f0a03a] motion-reduce:h-auto motion-reduce:pb-8">
        {/* Skies, stacked; later ones fade in as you scroll. */}
        <div className="absolute inset-0" aria-hidden="true">
          {skies.map((s, i) => (
            <div
              key={s.id}
              className={`day-sky-${s.id} absolute inset-0 ${i === 0 ? "" : "opacity-0"}`}
              style={{ background: s.bg }}
            >
              {s.id === "morning" && (
                <span className="absolute left-[8%] top-[18%] w-40 h-40 lg:w-64 lg:h-64 rounded-full bg-[radial-gradient(circle,#fff4d0_0%,#fdc72d_38%,rgba(253,199,45,0)_70%)]" />
              )}
              {s.id === "afternoon" && (
                <span className="absolute right-[18%] top-[6%] w-36 h-36 lg:w-56 lg:h-56 rounded-full bg-[radial-gradient(circle,#ffffff_0%,#fff3b0_30%,rgba(255,243,176,0)_70%)]" />
              )}
              {s.id === "evening" && (
                <span className="absolute right-[10%] bottom-[22%] w-40 h-40 lg:w-64 lg:h-64 rounded-full bg-[radial-gradient(circle,#ffd29a_0%,#f08a4b_40%,rgba(240,138,75,0)_70%)]" />
              )}
              {s.id === "night" && (
                <>
                  {[
                    [8, 12],
                    [22, 26],
                    [36, 8],
                    [48, 20],
                    [62, 6],
                    [74, 30],
                    [88, 18],
                    [16, 40],
                    [56, 38],
                    [94, 44],
                  ].map(([x, y]) => (
                    <span
                      key={`${x}-${y}`}
                      className="absolute w-1 h-1 rounded-full bg-white/80"
                      style={{ left: `${x}%`, top: `${y}%` }}
                    />
                  ))}
                </>
              )}
            </div>
          ))}
        </div>

        <div className="relative container grid gap-1 lg:grid-cols-[1fr_auto] lg:items-end">
          <h2
            id="day-title"
            className="text-shine font-display font-extrabold tracking-tight leading-[1.02] text-[clamp(1.75rem,1.2rem+2.2vw,3.25rem)] [@media(min-width:1024px)_and_(max-height:800px)]:text-[2.25rem] max-w-[18ch] lg:max-w-none pb-1"
          >
            From the First Flight to the Last Landing.
          </h2>
          <p className="text-(--ink-soft) lg:text-right">
            Open every day, {business.hours.value.display.replace(":00", "")}.
          </p>
        </div>

        {/* Cards: slide sideways with the scroll. */}
        <div className="relative mt-4 lg:mt-6 flex-1 min-h-0">
          <ol
            className="day-track h-full flex gap-3 lg:gap-5 px-4 lg:px-[max(2rem,calc((100vw-84rem)/2+2rem))] motion-reduce:overflow-x-auto motion-reduce:snap-x"
            aria-label="Through the day"
          >
            {dayparts.map((d) => {
              const isNow = now?.id === d.id && !now.closed;
              const dishes = d.dishes.split(", ");
              return (
                <li
                  key={d.id}
                  data-card
                  className="h-full shrink-0 w-[80vw] sm:w-[46vw] lg:w-[var(--cw,min(40vw,calc((100svh-31rem)*4/3)))] flex flex-col motion-reduce:snap-start motion-reduce:h-[64svh]"
                >
                  <div
                    className={`relative flex-1 min-h-0 lg:flex-none lg:aspect-[4/3] rounded-2xl overflow-hidden bg-cream-deep shadow-[0_12px_30px_-14px_rgba(23,23,21,0.45)] ${isNow ? "ring-4 ring-yellow" : ""}`}
                  >
                    <Image
                      src={d.img.src}
                      alt={d.img.alt}
                      fill
                      sizes="(min-width: 1024px) 40vw, 80vw"
                      className="object-cover"
                      style={{ objectPosition: d.pos ?? "50% 50%" }}
                    />
                    {isNow && (
                      <span className="absolute top-3 left-3 rounded-full bg-yellow px-3 py-1 text-xs font-bold text-charcoal">
                        Now
                      </span>
                    )}
                  </div>
                  <div className="day-cap flex flex-col lg:min-h-(--caph)">
                    <p className="mt-2.5 flex items-baseline gap-3">
                      <span className="text-shine font-display font-extrabold text-2xl lg:text-3xl">
                        {d.time}
                      </span>
                      <span className="rounded-full border border-current/30 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider text-(--ink-soft)">
                        {d.name}
                      </span>
                    </p>
                    {
                      <ul
                        className="mt-1.5 flex flex-wrap content-start gap-1.5"
                        aria-label={`${d.name} dishes`}
                      >
                        {dishes.map((x) => (
                          <li
                            key={x}
                            className="chip-shine first-letter:uppercase rounded-full bg-yellow px-2.5 py-1 text-xs font-bold text-charcoal shadow-[0_4px_12px_-4px_rgba(169,75,36,0.45)]"
                          >
                            {x}
                          </li>
                        ))}
                      </ul>
                    }
                    <Link
                      href="/menu"
                      className="mt-1.5 lg:mt-auto lg:pt-1.5 inline-flex w-fit items-center gap-1 text-sm font-semibold underline underline-offset-4 decoration-2 decoration-yellow hover:decoration-current"
                    >
                      Check out the full menu
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </li>
              );
            })}
            {/* Ends the strip 2rem from the right edge (gap 1.25rem + 0.75rem). */}
            <li
              aria-hidden="true"
              className="shrink-0 w-px lg:w-3"
            />
          </ol>
        </div>

        {/* Road: a drawn car drives to the restaurant; the airport and a departing plane sit beyond it. */}
        <div
          className="relative shrink-0 mt-3 h-28 lg:h-40 [@media(min-width:1024px)_and_(max-height:800px)]:h-32 mb-[var(--bottom-bar-h)] lg:mb-0 [--road:2.75rem] lg:[--road:3.25rem]"
          aria-hidden="true"
        >
          <div className="day-plane absolute right-[3%] bottom-[calc(var(--road)+4rem)] lg:bottom-[calc(var(--road)+4.5rem)] [@media(min-width:1024px)_and_(max-height:800px)]:bottom-[calc(var(--road)+3.25rem)] w-16 lg:w-24 [@media(min-width:1024px)_and_(max-height:800px)]:w-20 motion-reduce:hidden">
            <Plane />
          </div>
          <div className="absolute bottom-[var(--road)] right-[1%] w-[clamp(4.25rem,10vw,9rem)] lg:w-[6.5rem] [@media(min-width:1024px)_and_(max-height:800px)]:w-[4.75rem]">
            <Airport />
          </div>
          <div className="day-rest absolute bottom-[var(--road)] right-[calc(2%+clamp(4.25rem,10vw,9rem))] lg:right-[calc(2%+6.5rem)] [@media(min-width:1024px)_and_(max-height:800px)]:right-[calc(2%+4.75rem)] w-[clamp(5.25rem,14vw,11.5rem)] lg:w-36 [@media(min-width:1024px)_and_(max-height:800px)]:w-28">
            <span className="day-rest-glow absolute -inset-4 rounded-full bg-[radial-gradient(circle,rgba(253,199,45,0.55),rgba(253,199,45,0)_70%)] opacity-0" />
            <Restaurant />
          </div>
          <div className="absolute inset-x-0 bottom-0 h-[var(--road)] bg-[#3a3a37]">
            <div className="absolute inset-x-0 top-0 h-[3px] bg-[#cfc8bb]" />
            <div className="day-lane absolute inset-x-0 top-1/2 -translate-y-1/2 h-[3px] bg-[repeating-linear-gradient(90deg,#f4efe6_0_40px,transparent_40px_80px)]" />
            <div className="absolute inset-x-0 bottom-0 h-[3px] bg-[#cfc8bb]" />
          </div>
          <div className="day-car absolute left-0 bottom-[calc(var(--road)*0.35)] w-28 lg:w-44 will-change-transform motion-reduce:left-[30%]">
            <Car />
          </div>
        </div>
      </div>
    </section>
  );
}

/** A modern red hatchback, side view. Body and wheels are separate so the wheels can spin. */
function Car() {
  return (
    <svg
      viewBox="0 0 236 92"
      className="w-full h-auto overflow-visible"
      aria-hidden="true"
    >
      <ellipse cx="118" cy="88" rx="104" ry="4" fill="#171715" opacity="0.25" />
      <g className="day-car-body">
        {/* body */}
        <path
          d="M12 64c0-8 4-13 12-15l40-10 30-22c6-4 12-6 19-6h40c9 0 17 4 23 11l18 21 24 4c9 2 15 8 15 16v8c0 4-3 7-7 7H19c-4 0-7-3-7-7z"
          fill="#b8322a"
        />
        <path d="M12 68h220v4c0 4-3 7-7 7H19c-4 0-7-3-7-7z" fill="#8e241e" />
        {/* shoulder highlight */}
        <path
          d="M30 52c50-8 130-9 186-2"
          stroke="#e46a5c"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
        {/* glass */}
        <path d="M100 21h36v25H70z" fill="#22303a" />
        <path d="M142 21h18c6 0 11 2 15 7l14 18h-47z" fill="#22303a" />
        <path d="M104 25h10L88 42h-9z" fill="#ffffff" opacity="0.2" />
        <path d="M146 25h7l-6 17h-5z" fill="#ffffff" opacity="0.16" />
        {/* pillars, doors, handles, mirror */}
        <path d="M139 19v52M90 46v25" stroke="#7d1f19" strokeWidth="2" />
        <rect x="116" y="52" width="13" height="3" rx="1.5" fill="#e9e4dc" />
        <rect x="166" y="52" width="13" height="3" rx="1.5" fill="#e9e4dc" />
        <path d="M184 44h10l-2 6h-8z" fill="#7d1f19" />
        {/* lower trim */}
        <path
          d="M44 72h28M100 72h56M196 72h22"
          stroke="#2b2a26"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {/* lights */}
        <path d="M218 54c5 1 9 4 11 9h-12z" fill="#fff6d8" />
        <path d="M12 54h8v10h-8z" fill="#ffb199" />
      </g>
      {(
        [
          ["day-wheel-back", 58],
          ["day-wheel-front", 178],
        ] as const
      ).map(([cls, cx]) => (
        <g key={cls} className={cls}>
          <circle cx={cx} cy="74" r="15" fill="#171715" />
          <circle cx={cx} cy="74" r="9.5" fill="#d7dadc" />
          <circle cx={cx} cy="74" r="3" fill="#6b7074" />
          <path
            d={`M${cx} 65v18M${cx - 9} 74h18M${cx - 6.4} 67.6l12.8 12.8M${cx + 6.4} 67.6l-12.8 12.8`}
            stroke="#8d9296"
            strokeWidth="1.8"
          />
        </g>
      ))}
    </svg>
  );
}

/** The restaurant front, drawn after the owner's photo: lit arches upstairs, open counter below. */
function Restaurant() {
  return (
    <svg
      viewBox="0 0 200 130"
      className="relative w-full h-auto"
      aria-hidden="true"
    >
      <rect x="4" y="8" width="192" height="122" fill="#6f6a61" />
      <rect x="4" y="8" width="192" height="4" fill="#fdc72d" opacity="0.85" />
      {[14, 52, 90, 128, 166].map((x) => (
        <g key={x}>
          <path
            d={`M${x} 52V28a10 10 0 0 1 20 0v24z`}
            fill="#24231f"
            stroke="#fdc72d"
            strokeWidth="1.5"
          />
          <rect x={x} y="56" width="20" height="16" fill="#fbe7bf" />
          <circle cx={x + 10} cy="61" r="2.5" fill="#d23b2a" />
        </g>
      ))}
      <rect x="4" y="76" width="192" height="16" fill="#171715" />
      <text
        x="100"
        y="88"
        textAnchor="middle"
        fontSize="11"
        fontWeight="800"
        fill="#fdc72d"
        fontStyle="italic"
        fontFamily="var(--font-display), sans-serif"
      >
        Shri Sagar Xpress
      </text>
      <rect x="10" y="94" width="180" height="36" fill="#d9d5cc" />
      <rect
        x="14"
        y="98"
        width="172"
        height="28"
        fill="#f4efe6"
        opacity="0.9"
      />
      {[30, 60, 90, 120, 150].map((x) => (
        <rect key={x} x={x} y="110" width="10" height="16" fill="#9a958d" />
      ))}
      <rect x="84" y="126" width="32" height="4" fill="#b8323a" />
    </svg>
  );
}

function Airport() {
  return (
    <svg viewBox="0 0 120 120" className="w-full h-auto" aria-hidden="true">
      <rect
        x="16"
        y="22"
        width="14"
        height="98"
        fill="#d9d4cc"
        stroke="#171715"
        strokeWidth="2"
      />
      <path
        d="M6 22h34l-5-14H11z"
        fill="#7fb3c8"
        stroke="#171715"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <rect x="21" y="2" width="4" height="7" fill="#171715" />
      <path
        d="M40 120V76c22-16 52-16 78 0v44z"
        fill="#e9e4dc"
        stroke="#171715"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M46 84h68M46 96h68" stroke="#7fb3c8" strokeWidth="6" />
      <text
        x="79"
        y="113"
        textAnchor="middle"
        fontSize="8"
        fontWeight="800"
        fill="#171715"
        fontFamily="var(--font-display), sans-serif"
      >
        AIRPORT
      </text>
    </svg>
  );
}

/** Airliner, nose to the right, drawn level; the timeline tilts it nose-up as it climbs. */
function Plane() {
  return (
    <svg
      viewBox="0 0 140 52"
      className="w-full h-auto overflow-visible"
      aria-hidden="true"
    >
      <path
        d="M8 30c0-4 4-7 9-7h96c10 0 19 3 23 7-4 4-13 7-23 7H17c-5 0-9-3-9-7Z"
        fill="#ffffff"
        stroke="#171715"
        strokeWidth="2"
      />
      <path
        d="M14 23 4 6h10l18 17Z"
        fill="#a94b24"
        stroke="#171715"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M58 33 40 50h12l30-17ZM62 25 50 13h10l22 12Z"
        fill="#d9d4cc"
        stroke="#171715"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M120 27c4 0 8 1 11 3h-11z" fill="#2c3a44" />
      {[34, 46, 58, 70, 82, 94, 106].map((x) => (
        <circle key={x} cx={x} cy="28.5" r="1.8" fill="#2c3a44" />
      ))}
    </svg>
  );
}
