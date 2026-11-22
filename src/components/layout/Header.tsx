"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { business, telHref } from "@/data/business";
import { images } from "@/data/media";
import { Button } from "@/components/ui/Button";
import { OpenStatus, VegMark } from "@/components/layout/BrandMark";

const nav = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  // Drawer is "open" only for the path it was opened on, so route changes close it without an effect.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;
  const setOpen = (v: boolean | ((o: boolean) => boolean)) => setOpenAt((prev) => ((typeof v === "function" ? v(prev === pathname) : v) ? pathname : null));
  const drawerRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const onHero = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = drawerRef.current?.querySelector<HTMLElement>("a, button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenAt(null);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = scrolled || !onHero || open;

  return (
    <header className="fixed inset-x-0 top-0 z-50 text-cream">
      {/* Background lives on its own layer: a backdrop-filter on <header> would turn it into the
          containing block for the fixed drawer below and collapse it. */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 transition-opacity duration-500 bg-charcoal/90 backdrop-blur-md shadow-[0_1px_0_rgba(246,235,221,0.08)] ${solid ? "opacity-100" : "opacity-0"}`}
      />
      <div className="container relative flex items-center justify-between gap-4" style={{ height: "var(--header-h)" }}>
        <Link href="/" className="flex items-center gap-3 shrink-0" aria-label={`${business.name} home`}>
          <Image src={images.logo.src} alt="" width={44} height={44} priority className="rounded-md w-10 h-10 sm:w-11 sm:h-11" />
          <span className="flex flex-col leading-tight">
            <span className="flex items-center gap-2">
              <span className="font-display font-bold text-base sm:text-lg tracking-tight whitespace-nowrap">Shri Sagar Xpress</span>
              <VegMark />
            </span>
            <OpenStatus className="text-xs text-cream/80 whitespace-nowrap" />
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
          {nav.map((n) => {
            const active = pathname === n.href;
            return (
              <Link
                key={n.href}
                href={n.href}
                aria-current={active ? "page" : undefined}
                className={`px-3.5 py-2 rounded-full text-sm font-semibold transition-colors hover:bg-cream/10 ${active ? "text-yellow" : ""}`}
              >
                {n.label}
              </Link>
            );
          })}
          <a href={telHref} className="px-3.5 py-2 rounded-full text-sm font-semibold hover:bg-cream/10">
            Call {business.phone.value.display}
          </a>
          <Button href={business.links.directions} size="sm" arrow className="ml-2">
            Get Directions
          </Button>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-cream/30"
          aria-expanded={open}
          aria-controls="mobile-drawer"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="relative block w-5 h-3.5" aria-hidden="true">
            <span className={`absolute left-0 top-0 h-0.5 w-full bg-current transition-transform ${open ? "translate-y-1.5 rotate-45" : ""}`} />
            <span className={`absolute left-0 top-1.5 h-0.5 w-full bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 bottom-0 h-0.5 w-full bg-current transition-transform ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      <div
        id="mobile-drawer"
        ref={drawerRef}
        hidden={!open}
        className="lg:hidden fixed inset-x-0 bottom-0 bg-charcoal text-cream overflow-y-auto"
        style={{ top: "var(--header-h)" }}
      >
        <nav aria-label="Mobile" className="container py-8 flex flex-col gap-1">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={pathname === n.href ? "page" : undefined}
              className={`display display-sm py-3 border-b border-cream/10 ${pathname === n.href ? "text-yellow" : ""}`}
            >
              {n.label}
            </Link>
          ))}
          <div className="mt-6 grid gap-3">
            <p className="text-cream/70 text-sm">
              Ground floor: fast food & self-service. First floor: dine-in restaurant. One address, two ways to eat.
            </p>
            <Button href={business.links.directions} arrow>
              Get Directions
            </Button>
            <Button href={telHref} variant="outline">
              Call {business.phone.value.display}
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
