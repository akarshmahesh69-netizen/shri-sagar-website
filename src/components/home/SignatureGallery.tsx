"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, useGSAP, MQ, ScrollTrigger } from "@/lib/gsap";
import { images } from "@/data/media";
import { Button } from "@/components/ui/Button";

const slides = [
  { img: images.dahiPuri, name: "Dahi Puri", text: "One bite, endless flavour: cool curd, crunchy puri, sweet and tangy chutneys." },
  { img: images.openMasalaDosa, name: "Open Masala Dosa", text: "Crisp, golden and served open so every fold is on show." },
  { img: images.pavBhajiCover, name: "Pav Bhaji", text: "Mashed on the tawa with butter, piled high with onion and coriander." },
  { img: images.rajKachori, name: "Raj Kachori", text: "Royal, crunchy, irresistible: a chaat worth missing a boarding call for." },
  { img: images.paneerButterMasala, name: "Paneer Butter Masala", text: "Rich, creamy and made for tearing roti into." },
  { img: images.kesarFaluda, name: "Kesar Faluda", text: "Saffron, ice cream and falooda layered in a tall glass." },
];

export function SignatureGallery() {
  const ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const [index, setIndex] = useState(0);
  const [desktop, setDesktop] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.desktop, () => {
        setDesktop(true);
        const track = trackRef.current!;
        const panels = gsap.utils.toArray<HTMLElement>(".sig-slide", track);
        const distance = () => track.scrollWidth - window.innerWidth;
        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: ".sig-stage",
            pin: true,
            scrub: 0.8,
            start: "top top",
            end: () => `+=${distance()}`,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => setIndex(Math.min(panels.length - 1, Math.round(self.progress * (panels.length - 1)))),
          },
        });
        tweenRef.current = tween;
        panels.forEach((p) => {
          gsap.fromTo(
            p.querySelector(".sig-img"),
            { xPercent: -8 },
            { xPercent: 8, ease: "none", scrollTrigger: { trigger: p, containerAnimation: tween, start: "left right", end: "right left", scrub: true } },
          );
        });
        return () => {
          tweenRef.current = null;
          setDesktop(false);
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  const goTo = useCallback(
    (i: number) => {
      const n = ((i % slides.length) + slides.length) % slides.length;
      if (desktop && tweenRef.current?.scrollTrigger) {
        const st = tweenRef.current.scrollTrigger as ScrollTrigger;
        const y = st.start + (st.end - st.start) * (n / (slides.length - 1));
        gsap.to(window, { scrollTo: y, duration: 0.8, ease: "power2.inOut" });
      } else if (mobileRef.current) {
        const el = mobileRef.current.children[n] as HTMLElement | undefined;
        el?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
      setIndex(n);
    },
    [desktop],
  );

  // Track the active slide on mobile from native scroll.
  useEffect(() => {
    const el = mobileRef.current;
    if (!el) return;
    const onScroll = () => {
      const w = el.clientWidth;
      setIndex(Math.round(el.scrollLeft / (w * 0.86)));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      ref={ref}
      id="signature"
      className="relative bg-cream text-charcoal on-cream"
      aria-labelledby="signature-title"
    >
      <div className="sig-stage min-h-[100svh] flex flex-col justify-center overflow-hidden pt-28 pb-10 lg:pt-20">
        <div className="container flex flex-wrap items-end justify-between gap-6 text-charcoal">
          <div>
            <p className="text-terracotta font-semibold mb-3">Signature plates</p>
            <h2 id="signature-title" className="display display-lg max-w-[12ch]">
              One Stop. So Many Cravings.
            </h2>
          </div>
          <div className="flex items-center gap-3" role="group" aria-label="Gallery controls">
            <button type="button" onClick={() => goTo(index - 1)} aria-label="Previous dish" className="w-12 h-12 rounded-full border-2 border-current grid place-items-center hover:bg-yellow hover:border-yellow hover:text-charcoal transition-colors">
              <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M14 8H3m4.5-4.5L3 8l4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <button type="button" onClick={() => goTo(index + 1)} aria-label="Next dish" className="w-12 h-12 rounded-full border-2 border-current grid place-items-center hover:bg-yellow hover:border-yellow hover:text-charcoal transition-colors">
              <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2 8h11M8.5 3.5 13 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </div>
        </div>

        {/* Desktop: pinned horizontal track */}
        <div className="hidden lg:block mt-10">
          <div ref={trackRef} className="flex gap-10 pl-[max(2rem,calc((100vw-84rem)/2))] pr-[12vw] will-change-transform">
            {slides.map((s, i) => (
              <article key={s.name} className="sig-slide relative flex-none w-[min(78vw,1180px)] grid grid-cols-[1.25fr_1fr] gap-8 items-end">
                <div className="relative h-[62vh] rounded-3xl overflow-hidden bg-charcoal/5">
                  <div className="sig-img absolute -inset-x-[10%] inset-y-0">
                    <Image src={s.img.src} alt={s.img.alt} fill sizes="60vw" className="object-cover" priority={i === 0} />
                  </div>
                </div>
                <div className="pb-6">
                  <p className="font-display font-extrabold text-[clamp(3rem,6.5vw,7rem)] leading-[0.9] tracking-tight text-balance">{s.name}</p>
                  <p className="mt-6 lede text-charcoal/70">{s.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Mobile / tablet: native swipe carousel, no scroll trapping */}
        <div ref={mobileRef} className="snap-x-track lg:hidden mt-10" aria-label="Signature dishes" role="region">
          {slides.map((s, i) => (
            <article key={s.name} className="w-[86vw] max-w-md">
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden">
                <Image src={s.img.src} alt={s.img.alt} fill sizes="86vw" className="object-cover" priority={i === 0} />
              </div>
              <p className="mt-5 font-display font-extrabold text-4xl leading-none text-charcoal">{s.name}</p>
              <p className="mt-2 text-charcoal/70">{s.text}</p>
            </article>
          ))}
        </div>

        <div className="container mt-8 flex flex-wrap items-center justify-between gap-6">
          <div className="flex gap-2" role="tablist" aria-label="Dish position">
            {slides.map((s, i) => (
              <button
                key={s.name}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Go to ${s.name}`}
                onClick={() => goTo(i)}
                className="group grid place-items-center h-11 min-w-11 px-1"
              >
                <span className={`block h-2.5 rounded-full transition-all ${i === index ? "w-8 bg-charcoal" : "w-2.5 bg-charcoal/30 group-hover:bg-charcoal/60"}`} />
              </button>
            ))}
          </div>
          <Button href="/menu" variant="dark" arrow>
            Explore Full Menu
          </Button>
        </div>
      </div>
    </section>
  );
}
