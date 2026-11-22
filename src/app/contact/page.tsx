import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/pages/PageHero";
import { Button } from "@/components/ui/Button";
import { FloorGuide } from "@/components/ui/FloorChip";
import { MapEmbed } from "@/components/pages/MapEmbed";
import { business, telHref } from "@/data/business";
import { images } from "@/data/media";

export const metadata: Metadata = {
  title: "Contact & Directions",
  description: "Directions, hours and phone for Shri Sagar Xpress, Airport Road, Meenakunte, Bengaluru 562157. Open daily 6 AM to 11:55 PM. Self-service on the ground floor, dine-in on the first floor.",
  alternates: { canonical: "/contact" },
};

function Unavailable({ children }: { children: React.ReactNode }) {
  return <span className="text-charcoal/50 italic">{children}</span>;
}

export default function ContactPage() {
  const a = business.address.value;
  return (
    <>
      <PageHero image={images.signageDay} title="Find Us on the Way." lede="On Airport Road near Kempegowda International Airport. One address, two ways to eat.">
        <div className="flex flex-wrap gap-3">
          <Button href={business.links.directions} arrow>
            Get Directions
          </Button>
          <Button href={telHref} variant="outline">
            Call {business.phone.value.display}
          </Button>
        </div>
      </PageHero>

      <div className="bg-cream text-charcoal on-cream">
        <div className="container section grid gap-12 lg:grid-cols-[1fr_1fr]">
          <div className="grid gap-8 content-start">
            <dl className="grid gap-6 sm:grid-cols-2">
              <div>
                <dt className="text-sm text-charcoal/70">Address</dt>
                <dd className="mt-1 font-semibold leading-relaxed">
                  {business.name}
                  <br />
                  {a.street ?? <Unavailable>Street line to be confirmed</Unavailable>}
                  <br />
                  {a.roadHint}
                  <br />
                  {a.locality}, {a.city}, {a.region} {a.postalCode}
                  <br />
                  <span className="text-sm font-normal text-charcoal/70">Google plus code {a.plusCode}</span>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-charcoal/70">Hours</dt>
                <dd className="mt-1 font-semibold">
                  {business.hours.value.days}
                  <br />
                  {business.hours.value.display}
                </dd>
              </div>
              <div>
                <dt className="text-sm text-charcoal/70">Phone</dt>
                <dd className="mt-1 font-semibold">
                  <a href={telHref} className="hover:underline">
                    {business.phone.value.display}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-charcoal/70">Email</dt>
                <dd className="mt-1 font-semibold">{business.email.value ?? <Unavailable>Not available yet</Unavailable>}</dd>
              </div>
              <div>
                <dt className="text-sm text-charcoal/70">Online ordering</dt>
                <dd className="mt-1 font-semibold">{business.links.ordering ?? <Unavailable>Not available yet. Call to ask.</Unavailable>}</dd>
              </div>
              <div>
                <dt className="text-sm text-charcoal/70">Instagram</dt>
                <dd className="mt-1 font-semibold">
                  <a href={business.links.instagram} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    @shri_sagar_xpress
                  </a>
                </dd>
              </div>
            </dl>

            <div className="rounded-3xl bg-cream-deep p-6 md:p-8">
              <p className="font-display font-bold text-xl">Inside the building</p>
              <p className="text-sm text-charcoal/70 mt-1 mb-5">Both experiences share this one location and entrance. Pick the floor that suits your stop.</p>
              <FloorGuide />
            </div>

            <div className="flex flex-wrap gap-3">
              <Button href={business.links.directions} arrow>
                Open in Google Maps
              </Button>
              <Button href={business.links.googleMaps} variant="outline" onLight>
                View listing & reviews
              </Button>
            </div>
          </div>

          <div className="grid gap-4">
            <MapEmbed />
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden">
              <Image src={images.signageNight.src} alt={images.signageNight.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
