import Image from "next/image";
import { images, type ImageAsset } from "@/data/media";
import { reviews, type Review } from "@/data/reviews";
import { business } from "@/data/business";

/** Which real Google reviews to show, each beside a photo of what it talks about. */
const picks: { id: string; img: ImageAsset }[] = [
  { id: "aravind", img: images.idliChutneys },
  { id: "adhoksh", img: images.firstBoothsPlateWall },
  { id: "rishab", img: images.masalaDosaRoll },
];

const items = picks
  .map((p) => ({ ...p, review: reviews.find((r) => r.id === p.id) }))
  .filter((p): p is { id: string; img: ImageAsset; review: Review } => Boolean(p.review));

function Stars({ n }: { n: number }) {
  return (
    <span className="inline-flex gap-0.5 text-terracotta" role="img" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="15" height="15" viewBox="0 0 24 24" aria-hidden="true" fill={i < n ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.6">
          <path d="m12 3 2.8 5.9 6.4.8-4.7 4.4 1.2 6.3L12 17.3 6.3 20.4l1.2-6.3L2.8 9.7l6.4-.8L12 3Z" />
        </svg>
      ))}
    </span>
  );
}

/**
 * Three real Google reviews, each with a square photo of what the guest mentions.
 * Desktop: three rows that share one screen; the photo is as tall as its row, never cropped.
 */
export function GuestReviews() {
  return (
    <section id="reviews" className="bg-cream text-charcoal on-cream py-14 lg:py-0 lg:pt-[72px]" aria-labelledby="reviews-title">
      <div className="container lg:h-[calc(100svh-72px)] lg:max-h-[980px] lg:flex lg:flex-col lg:py-8">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <h2
            id="reviews-title"
            className="text-shine [--shine-a:#9a6a12] [--shine-b:#e8b84a] font-display font-extrabold tracking-tight leading-[1.02] pb-1 text-[clamp(2rem,1.3rem+3vw,4rem)] [@media(min-width:1024px)_and_(max-height:800px)]:text-[2.5rem]"
          >
            What Guests Say.
          </h2>
          <a
            href={business.links.googleReviews}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold underline underline-offset-4 decoration-charcoal/30 hover:decoration-charcoal pb-2"
          >
            More reviews on Google
          </a>
        </div>

        <ul className="mt-6 lg:mt-5 grid gap-4 lg:flex-1 lg:min-h-0 lg:grid-rows-3" aria-label="Guest reviews from Google">
          {items.map(({ id, img, review }) => (
            <li
              key={id}
              className="rounded-3xl bg-cream-deep overflow-hidden grid grid-cols-[88px_1fr] sm:grid-cols-[120px_1fr] gap-x-4 p-4 lg:p-0 lg:gap-x-0 lg:grid-cols-[auto_1fr] lg:min-h-0 items-center"
            >
              <div className="relative aspect-square w-full rounded-2xl lg:rounded-none overflow-hidden lg:w-auto lg:h-full lg:self-stretch">
                <Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 30svh, 120px" className="object-cover" />
              </div>
              <div className="contents lg:block lg:px-8 lg:py-4 lg:min-w-0">
                <div>
                  <Stars n={review.rating} />
                  <p className="mt-1 text-sm text-charcoal/70">
                    <span className="font-semibold text-charcoal">{review.name}</span>, Google review, {review.when}
                  </p>
                </div>
                <blockquote className="col-span-2 mt-3 lg:mt-2 leading-snug text-charcoal/90 text-base lg:text-[clamp(1rem,0.55rem+1.15vh,1.35rem)] max-w-[60ch]">
                  “{review.excerpt}”
                </blockquote>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
