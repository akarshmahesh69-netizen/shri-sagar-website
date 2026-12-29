import { business } from "@/data/business";

/**
 * Restaurant structured data built only from verified fields.
 * No aggregateRating / reviews are emitted (Google treats self-served LocalBusiness ratings as self-serving).
 * The two floors are two experiences at ONE location: a single LocalBusiness node, no extra places.
 */
export function JsonLd() {
  const a = business.address.value;
  const data = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${business.siteUrl}/#restaurant`,
    name: business.name,
    url: business.siteUrl,
    image: `${business.siteUrl}/og.jpg`,
    logo: `${business.siteUrl}/media/img/brand/logo.png`,
    slogan: business.tagline,
    description:
      "Pure-veg restaurant near Kempegowda International Airport, Bengaluru, with fast food and self-service on the ground floor and a dine-in restaurant on the first floor.",
    telephone: business.phone.value.e164,
    servesCuisine: business.cuisines.value,
    priceRange: "₹200–1,000", // per person, as on the Google Business Profile (checked 2026-12-29)
    address: {
      "@type": "PostalAddress",
      addressLocality: a.locality,
      addressRegion: a.region,
      postalCode: a.postalCode,
      addressCountry: a.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: business.geo.value.lat, longitude: business.geo.value.lng },
    hasMap: business.links.googleMaps,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: business.hours.value.open,
        closes: business.hours.value.close,
      },
    ],
    sameAs: [business.links.instagram, business.links.googleMaps],
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Ground floor: fast food and self-service", value: true },
      { "@type": "LocationFeatureSpecification", name: "First floor: dine-in restaurant", value: true },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
