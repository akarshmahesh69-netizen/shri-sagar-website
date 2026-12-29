/**
 * Central business configuration for Shri Sagar Xpress.
 *
 * Every field carries a verification status:
 *  - VERIFIED:    observed on the Google Business Profile (checked 2026-11-15) or in the supplied
 *                 Instagram export / business brief.
 *  - PROVISIONAL: stated by the business on Instagram or inferred, but not confirmed by a second source.
 *  - UNAVAILABLE: not supplied. UI must render a "not available" state, never a guess.
 *
 * See docs/content-verification.md for the full audit trail.
 */

export type Verification = "VERIFIED" | "PROVISIONAL" | "UNAVAILABLE";

export interface Verified<T> {
  value: T;
  status: Verification;
  source: string;
}

export const business = {
  name: "Shri Sagar Xpress",
  legalDescriptor: "Pure-veg restaurant near Bengaluru International Airport",
  tagline: "Closer to the airport, closer to great taste.",
  concept: "A Delicious Pause in Every Journey.",

  cuisines: {
    value: ["South Indian", "North Indian", "Chaat", "Chinese", "Juices & Desserts"],
    status: "VERIFIED",
    source: "Street signage photo 2026-08-09_04-37-38_UTC_3.jpg reads SOUTH / NORTH / CHINESE / CHATS / JUICE; Instagram bio.",
  } satisfies Verified<string[]>,

  pureVeg: {
    value: true,
    status: "VERIFIED",
    source: "Street signage reads VEG RESTAURANT; Google reviewers note the menu is all vegetarian.",
  } satisfies Verified<boolean>,

  phone: {
    value: { display: "080885 28755", e164: "+918088528755" },
    status: "VERIFIED",
    source: "Google Business Profile, checked 2026-11-15 and again 2026-11-29 (Maps listing shows 080885 28755).",
  } satisfies Verified<{ display: string; e164: string }>,

  email: { value: null, status: "UNAVAILABLE", source: "Not supplied." } satisfies Verified<null>,

  hours: {
    value: { open: "06:00", close: "23:55", display: "6:00 AM – 11:55 PM", days: "Open every day" },
    status: "VERIFIED",
    source:
      "Google Business Profile lists 6 am – 11:55 pm Sunday to Saturday (checked 2026-11-15). Instagram bio advertises 6:00 AM – 12:00 AM; Google's closing time is used as the published value.",
  } satisfies Verified<{ open: string; close: string; display: string; days: string }>,

  address: {
    value: {
      plusCode: "5JRW+655",
      locality: "Meenakunte",
      city: "Bengaluru",
      region: "Karnataka",
      postalCode: "562157",
      country: "IN",
      // TODO(owner): confirm door number / street line. Google shows only a plus code.
      street: null as string | null,
      roadHint: "On Airport Road (NH 44)",
    },
    status: "PROVISIONAL",
    source:
      "Plus code, locality, PIN and city VERIFIED from Google Business Profile. Street line UNAVAILABLE. 'Airport Road' is from the restaurant's own Instagram captions.",
  },

  /** Owner statement, 2026-11-20. Shown in the hero and the drive section. */
  tollNote: {
    value: "Before the first airport toll",
    status: "VERIFIED",
    source: "Owner, 2026-11-20, reconfirmed 2026-11-22: the restaurant comes before the first toll on the road to the airport.",
  } satisfies Verified<string>,

  /** Owner statement, 2026-11-20. Washrooms and flight packing are offered but the owner asked not to advertise them. */
  parking: {
    value: true,
    status: "VERIFIED",
    source: "Owner, 2026-11-20, reconfirmed 2026-11-22: parking is available.",
  } satisfies Verified<boolean>,

  geo: {
    value: { lat: 13.1905625, lng: 77.6454375 },
    status: "VERIFIED",
    source: "Coordinates embedded in the official Google Maps place URL for this listing (place /g/11st8dv07p).",
  } satisfies Verified<{ lat: number; lng: number }>,

  links: {
    instagram: "https://www.instagram.com/shri_sagar_xpress",
    /** Official short link from the Instagram bio. Resolves to Google Maps directions to this exact outlet. */
    directions: "https://maps.app.goo.gl/KzpfCNCDMNvvDZFV8",
    /** Supplied Google share link. Resolves to the same listing. */
    googleShare: "https://share.google/99LQEky6lRQmj3Is1",
    /** Stable Google Maps place link (CID of the verified listing). */
    googleMaps: "https://maps.google.com/?cid=9410589292218464884",
    googleReviews: "https://maps.google.com/?cid=9410589292218464884",
    mapEmbed:
      "https://www.google.com/maps?q=13.1905625,77.6454375(Shri%20Sagar%20Xpress)&z=16&output=embed",
    // TODO(owner): supply an approved ordering platform URL before enabling /order.
    ordering: null as string | null,
  },

  rating: {
    value: { value: 4.1, count: 1182, checkedOn: "2026-11-15" },
    status: "VERIFIED",
    source: "Google Business Profile. Displayed with attribution only; not emitted as structured data.",
  } satisfies Verified<{ value: number; count: number; checkedOn: string }>,

  floors: {
    ground: {
      code: "G",
      name: "Ground Floor",
      service: "Fast Food & Self-Service",
      line: "For when you want a quick, casual stop.",
      mood: "energetic, casual, convenient",
    },
    first: {
      code: "01",
      name: "First Floor",
      service: "Dine-In Restaurant",
      line: "For when you want to sit back and enjoy your meal.",
      mood: "welcoming, comfortable, relaxed",
    },
    status: "VERIFIED" as Verification,
    source:
      "Business brief. Corroborated by a Google reviewer describing 'the setup upstairs for family' and the owner's reply mentioning the 'upstairs family section'.",
    /**
     * Each floor has its own menu and its own prices (owner confirmed 2026-11-16). The dishes and
     * prices on each floor are not supplied yet, so neither floor menu is published.
     */
    separateMenus: true,
  },

  siteUrl: "https://www.shrisagarxpress.com", // Custom domain (Hostinger, hosted on Vercel), 2026-12-29. Vercel redirects shrisagarxpress.com to www.
} as const;

export const floorDescriptor = `${business.floors.ground.name}: Self-Service | ${business.floors.first.name}: Dine-In`;

export const telHref = `tel:${business.phone.value.e164}`;
