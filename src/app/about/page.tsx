import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/pages/PageHero";
import { Button } from "@/components/ui/Button";
import { FloorChip } from "@/components/ui/FloorChip";
import { Reveal } from "@/components/ui/Reveal";
import { business, telHref } from "@/data/business";
import { images } from "@/data/media";

export const metadata: Metadata = {
  title: "About",
  description:
    "Shri Sagar Xpress is a pure-veg restaurant on Airport Road near Kempegowda International Airport, Bengaluru, with fast food and self-service on the ground floor and a dine-in restaurant on the first floor.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const g = business.floors.ground;
  const f = business.floors.first;
  return (
    <>
      <PageHero image={images.signageNight} title="A Delicious Pause in Every Journey." lede={business.tagline} />

      <div className="bg-cream text-charcoal on-cream">
        <Reveal className="container section grid gap-12 lg:grid-cols-[1.1fr_1fr] items-center">
          <div className="measure">
            <h2 className="display display-md reveal">Closer to the airport, closer to great taste.</h2>
            <p className="lede mt-6 text-charcoal/75 reveal">
              Shri Sagar Xpress sits on the airport corridor north of Bengaluru, where early flights, late landings and long drives all pass. It is a
              pure-veg kitchen serving South Indian breakfasts, North Indian gravies, chaat, Chinese plates, juices and desserts from six in the morning
              until just before midnight.
            </p>
            <p className="mt-5 text-charcoal/75 reveal">
              The food is made in view: idli batter ladled by hand, dosas spread to order, gravies finished over a live flame. The ground floor runs a fast food menu at the counter; the first floor
              has its own dine-in menu, with its own prices.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 reveal">
              <Button href="/menu" variant="dark" arrow>
                See the Menu
              </Button>
              <Button href={business.links.directions} variant="outline" onLight>
                Get Directions
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 reveal">
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden translate-y-8">
              <Image src={images.chefDosaTawa.src} alt={images.chefDosaTawa.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
            </div>
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden">
              <Image src={images.idliSteamPlate.src} alt={images.idliSteamPlate.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
            </div>
          </div>
        </Reveal>

        <section className="bg-cream-deep" aria-labelledby="two-floors">
          <Reveal className="container section">
            <h2 id="two-floors" className="display display-lg max-w-[14ch] reveal">
              Two floors. One restaurant.
            </h2>
            <p className="lede mt-6 text-charcoal/75 reveal">Choose the pace that suits your journey. Both are part of the same Shri Sagar Xpress, through the same door.</p>

            <div className="mt-12 grid gap-8 lg:grid-cols-2">
              <article className="reveal grid gap-5">
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden">
                  <Image src={images.groundTeamCounter.src} alt={images.groundTeamCounter.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
                </div>
                <FloorChip floor="ground" short />
                <h3 className="display display-sm">{g.service}</h3>
                <p className="text-charcoal/75">
                  {g.line} Walk in, order at the counter, find a seat and eat. Built for travellers between flights, drivers on the highway and anyone who
                  wants good food without the wait.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="relative aspect-square rounded-2xl overflow-hidden">
                    <Image src={images.groundCounterStaff.src} alt={images.groundCounterStaff.alt} fill sizes="25vw" className="object-cover" />
                  </div>
                  <div className="relative aspect-square rounded-2xl overflow-hidden">
                    <Image src={images.groundWindowTable.src} alt={images.groundWindowTable.alt} fill sizes="25vw" className="object-cover" />
                  </div>
                </div>
              </article>

              <article className="reveal grid gap-5">
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden">
                  <Image src={images.firstArches.src} alt={images.firstArches.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
                </div>
                <FloorChip floor="first" short />
                <h3 className="display display-sm">{f.service}</h3>
                <p className="text-charcoal/75">
                  {f.line} Upstairs is slower and softer: exposed brick, arched alcoves, chandeliers and a wall of plates. Families and groups settle in
                  here for a longer meal.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="relative aspect-square rounded-2xl overflow-hidden">
                    <Image src={images.firstBoothsPlateWall.src} alt={images.firstBoothsPlateWall.alt} fill sizes="25vw" className="object-cover" />
                  </div>
                  <div className="relative aspect-square rounded-2xl overflow-hidden">
                    <Image src={images.firstEvening.src} alt={images.firstEvening.alt} fill sizes="25vw" className="object-cover" />
                  </div>
                </div>
              </article>
            </div>
          </Reveal>
        </section>

        <Reveal className="container section grid gap-10 lg:grid-cols-[1fr_1.2fr] items-center">
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden reveal">
            <Image src={images.firstChefsPlateWall.src} alt={images.firstChefsPlateWall.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
          <div className="measure">
            <h2 className="display display-md reveal">Warmth, served daily.</h2>
            <p className="lede mt-6 text-charcoal/75 reveal">
              A team of chefs and servers who like feeding people well. Guests on Google mention quick service, kid-friendly plates and a late kitchen
              that still turns out idli after midnight flights land.
            </p>
            <p className="mt-5 text-charcoal/75 reveal">
              {business.hours.value.days}, {business.hours.value.display}. Call us on{" "}
              <a href={telHref} className="font-semibold underline-offset-4 hover:underline">
                {business.phone.value.display}
              </a>
              .
            </p>
          </div>
        </Reveal>
      </div>
    </>
  );
}
