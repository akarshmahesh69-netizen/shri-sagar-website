import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/pages/PageHero";
import { Button } from "@/components/ui/Button";
import { FloorChip } from "@/components/ui/FloorChip";
import { business } from "@/data/business";
import { images } from "@/data/media";

export const metadata: Metadata = {
  title: "About",
  description:
    "Shri Sagar Xpress is a pure-veg restaurant on Airport Road near Kempegowda International Airport, Bengaluru, with fast food and self-service on the ground floor and a dine-in restaurant on the first floor.",
  alternates: { canonical: "/about" },
};

const floors = [
  { key: "ground", img: images.groundTeamCounter },
  { key: "first", img: images.firstArches },
] as const;

/** Short on purpose: who we are, where, when, and the two floors. */
export default function AboutPage() {
  return (
    <>
      <PageHero
        image={images.frontLandscape}
        title="A Delicious Pause in Every Journey."
        lede={business.tagline}
        aside={
          <div className="relative aspect-square w-full max-w-md lg:w-[min(26rem,calc(100svh-18rem))] rounded-3xl overflow-hidden ring-1 ring-yellow/25 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7)]">
            <Image src={images.signageNight.src} alt={images.signageNight.alt} fill priority sizes="(min-width: 1024px) 26rem, 100vw" className="object-cover" />
          </div>
        }
      />

      <div className="bg-cream text-charcoal on-cream">
        <section className="container section grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-center" aria-labelledby="about-title">
          <div className="measure">
            <h2 id="about-title" className="text-shine [--shine-a:#9a6a12] [--shine-b:#e8b84a] font-display font-extrabold tracking-tight leading-[1.05] pb-1 text-[clamp(2rem,1.3rem+2.6vw,3.5rem)]">
              Pure veg, on your way to the airport.
            </h2>
            <p className="lede mt-5 text-charcoal/80">
              Shri Sagar Xpress is on Airport Road, before the first airport toll. South Indian breakfasts, chaat, Chinese, North Indian, juices and
              desserts. {business.hours.value.days}, {business.hours.value.display}.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/menu" variant="dark" arrow>
                See the Menu
              </Button>
              <Button href={business.links.directions} variant="outline" onLight>
                Get Directions
              </Button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {floors.map(({ key, img }) => (
              <article key={key} className="rounded-3xl bg-cream-deep overflow-hidden">
                <div className="relative aspect-[4/3]">
                  <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 28vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                </div>
                <div className="p-5">
                  <FloorChip floor={key} short />
                  <h3 className="mt-3 font-display font-extrabold text-xl">{business.floors[key].service}</h3>
                  <p className="mt-1 text-charcoal/75">{business.floors[key].line}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
