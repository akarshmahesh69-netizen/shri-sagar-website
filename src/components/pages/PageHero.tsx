import Image from "next/image";
import type { ReactNode } from "react";
import type { ImageAsset } from "@/data/media";

/** Compact dark hero for inner pages: keeps the sticky header readable without a video. */
export function PageHero({ title, lede, image, children, aside }: { title: ReactNode; lede?: ReactNode; image: ImageAsset; children?: ReactNode; aside?: ReactNode }) {
  return (
    <section className="relative bg-charcoal text-cream overflow-hidden grain pt-32 pb-16 md:pt-40 md:pb-24">
      <div className="absolute inset-0">
        <Image src={image.src} alt="" fill sizes="100vw" priority className="object-cover opacity-50" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,23,21,0.5),rgba(23,23,21,0.95))]" aria-hidden="true" />
      </div>
      <div className={`relative container z-[2] ${aside ? "grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end" : ""}`}>
        <div>
          <h1 className="display display-xl max-w-[12ch] text-shine [--shine-a:#fdc72d] [--shine-b:#fff4d6] pb-1">{title}</h1>
          {lede && <p className="lede mt-6 text-cream/85">{lede}</p>}
          {children && <div className="mt-8">{children}</div>}
        </div>
        {aside}
      </div>
    </section>
  );
}
