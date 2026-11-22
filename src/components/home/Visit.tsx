"use client";

import { useState } from "react";
import { business, telHref } from "@/data/business";
import { reviews } from "@/data/reviews";
import { Button } from "@/components/ui/Button";

function Stars({ n }: { n: number }) {
  return (
    <span className="inline-flex gap-0.5 text-terracotta" aria-label={`${n} out of 5 stars`} role="img">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="15" height="15" viewBox="0 0 24 24" aria-hidden="true" fill={i < n ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.6">
          <path d="m12 3 2.8 5.9 6.4.8-4.7 4.4 1.2 6.3L12 17.3 6.3 20.4l1.2-6.3L2.8 9.7l6.4-.8L12 3Z" />
        </svg>
      ))}
    </span>
  );
}

/** Everything needed to visit, on one screen: rating, a few reviews, address, hours, map and actions. */
export function Visit() {
  const [mapOn, setMapOn] = useState(false);
  const r = business.rating.value;
  const a = business.address.value;

  return (
    <section id="visit" className="bg-cream-deep text-charcoal on-cream section" aria-labelledby="visit-title">
      <div className="container grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <h2 id="visit-title" className="display display-lg max-w-[12ch]">
            Your Next Stop Awaits.
          </h2>

          <dl className="mt-10 grid gap-6 sm:grid-cols-2">
            <div>
              <dt className="text-sm text-charcoal/70">Address</dt>
              <dd className="mt-1 font-semibold leading-relaxed">
                {a.roadHint}
                <br />
                {a.locality}, {a.city} {a.postalCode}
                <br />
                <span className="text-charcoal/70 font-normal text-sm">Plus code {a.plusCode}</span>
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
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={business.links.directions} variant="dark" arrow>
              Get Directions
            </Button>
            <Button href={telHref} variant="outline" onLight>
              Call {business.phone.value.display}
            </Button>
          </div>

          <div className="mt-10 relative rounded-3xl overflow-hidden bg-charcoal/5 aspect-[16/10]">
            {mapOn ? (
              <iframe
                title="Map showing Shri Sagar Xpress"
                src={business.links.mapEmbed}
                className="absolute inset-0 w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            ) : (
              <button type="button" onClick={() => setMapOn(true)} className="absolute inset-0 w-full h-full grid place-items-center text-center p-6 hover:bg-charcoal/5 transition-colors">
                <span>
                  <span className="block font-display font-bold text-xl">Show the map</span>
                  <span className="block text-sm text-charcoal/70 mt-1">Loads Google Maps only when you ask.</span>
                </span>
              </button>
            )}
          </div>
        </div>

        <div>
          <div className="flex items-end gap-4">
            <p className="font-display font-extrabold text-6xl leading-none">{r.value.toFixed(1)}</p>
            <div className="pb-1">
              <Stars n={Math.round(r.value)} />
              <p className="text-sm text-charcoal/70 mt-1">
                Google rating, seen {new Date(r.checkedOn).toLocaleDateString("en-IN", { month: "short", year: "numeric" })}
              </p>
            </div>
          </div>

          <ul className="mt-8 grid gap-4" aria-label="Guest reviews from Google">
            {reviews.slice(0, 3).map((rv) => (
              <li key={rv.id} className="rounded-3xl bg-cream p-6">
                <Stars n={rv.rating} />
                <blockquote className="mt-3 text-charcoal/85 leading-relaxed">“{rv.excerpt}”</blockquote>
                <p className="mt-3 text-sm text-charcoal/70">
                  <span className="font-semibold text-charcoal">{rv.name}</span>, {rv.when}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-6">
            <Button href={business.links.googleReviews} variant="outline" onLight size="sm" arrow>
              Read all reviews on Google
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
