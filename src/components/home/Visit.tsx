import { business, telHref } from "@/data/business";
import { Button } from "@/components/ui/Button";
import { OpenStatus } from "@/components/layout/BrandMark";

function Stars({ value }: { value: number }) {
  return (
    <span className="inline-flex gap-0.5 text-terracotta" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => {
        const fill = Math.max(0, Math.min(1, value - i));
        return (
          <svg key={i} width="18" height="18" viewBox="0 0 24 24">
            <defs>
              <linearGradient id={`vs${i}`}>
                <stop offset={`${fill * 100}%`} stopColor="currentColor" />
                <stop offset={`${fill * 100}%`} stopColor="transparent" />
              </linearGradient>
            </defs>
            <path d="m12 3 2.8 5.9 6.4.8-4.7 4.4 1.2 6.3L12 17.3 6.3 20.4l1.2-6.3L2.8 9.7l6.4-.8L12 3Z" fill={`url(#vs${i})`} stroke="currentColor" strokeWidth="1.6" />
          </svg>
        );
      })}
    </span>
  );
}

function Fact({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 grid place-items-center w-9 h-9 rounded-full bg-charcoal text-yellow shrink-0" aria-hidden="true">
        {icon}
      </span>
      <span className="leading-snug pt-1.5">{children}</span>
    </li>
  );
}

const ic = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** Where we are and how to get here: landmark, parking, hours, rating, map. Fits one screen on desktop. */
export function Visit() {
  const a = business.address.value;
  const r = business.rating.value.value;

  return (
    <section id="visit" className="bg-cream-deep text-charcoal on-cream py-14 lg:py-0 lg:pt-[72px] lg:min-h-[100svh] lg:flex lg:items-center" aria-labelledby="visit-title">
      <div className="container w-full grid gap-8 lg:grid-cols-[1fr_1.25fr] lg:gap-12 lg:items-center lg:py-12">
        <div>
          <h2
            id="visit-title"
            className="text-shine [--shine-a:#9a6a12] [--shine-b:#e8b84a] font-display font-extrabold tracking-tight leading-[1.02] pb-1 text-[clamp(2rem,1.3rem+3vw,4rem)] max-w-[13ch]"
          >
            On Your Way to the Airport.
          </h2>

          <ul className="mt-6 grid gap-3.5 text-[1.05rem]">
            <Fact icon={<svg {...ic}><path d="M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6" /></svg>}>
              <strong>Before the first airport toll</strong>
              <br />
              <span className="text-charcoal/75">{a.roadHint}, {a.locality}, {a.city} {a.postalCode}</span>
            </Fact>
            {business.parking.value && (
              <Fact icon={<svg {...ic}><rect x="4" y="3" width="16" height="18" rx="3" /><path d="M10 17V7h3a3 3 0 0 1 0 6h-3" /></svg>}>
                <strong>Parking available</strong>
              </Fact>
            )}
            <Fact icon={<svg {...ic}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>}>
              <strong>{business.hours.value.days}, <span className="whitespace-nowrap">{business.hours.value.display}</span></strong>
              <br />
              <OpenStatus className="text-sm text-charcoal/75" />
            </Fact>
          </ul>

          <a
            href={business.links.googleReviews}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-3 rounded-full bg-cream px-4 py-2 hover:bg-white transition-colors"
            aria-label={`Rated ${r} out of 5 on Google. Read reviews on Google Maps.`}
          >
            <span className="font-display font-extrabold text-2xl leading-none">{r.toFixed(1)}</span>
            <Stars value={r} />
            <span className="text-sm text-charcoal/75">on Google</span>
          </a>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button href={business.links.directions} variant="dark" arrow>
              Get Directions
            </Button>
            <Button href={telHref} variant="outline" onLight>
              Call {business.phone.value.display}
            </Button>
          </div>
        </div>

        <div className="relative rounded-3xl overflow-hidden bg-charcoal/5 aspect-[4/3] lg:aspect-auto lg:h-[min(72svh,640px)] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.35)]">
          <iframe
            title="Map showing Shri Sagar Xpress on Airport Road"
            src={business.links.mapEmbed}
            className="absolute inset-0 w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
