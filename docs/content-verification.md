# Content verification

Audit of every business fact used on the site. Checked 2026-11-15. The single source of truth in code is `src/data/business.ts`; fields marked PROVISIONAL or UNAVAILABLE carry `TODO(owner)` comments there.

## VERIFIED

| Fact | Value used | Source |
|---|---|---|
| Business name | Shri Sagar Xpress | Google Business Profile (GBP), street signage photo, Instagram |
| Google listing | place `/g/11st8dv07p`, CID 9410589292218464884 | The supplied Instagram bio link `maps.app.goo.gl/KzpfCNCDMNvvDZFV8` redirects to directions for exactly this listing; `share.google/99LQEky6lRQmj3Is1` is a Google share stub for the same name |
| Coordinates | 13.1905625, 77.6454375 | Embedded in the GBP place URL; the point sits on the NH 44 corridor north of Bengaluru, near Kempegowda International Airport |
| Phone | 080885 28755 (`tel:+918088528755`) | GBP |
| Hours | 6:00 AM – 11:55 PM, every day | GBP shows 6 am – 11:55 pm Sunday to Saturday. Instagram bio says "6:00 AM - 12:00 AM"; the Google value is published, the five-minute gap is noted below |
| Locality / PIN | Meenakunte, Bengaluru, Karnataka 562157; plus code 5JRW+655 | GBP |
| Cuisine categories | South Indian, North Indian, Chinese, Chaat, Juice | Street signage ("SOUTH / NORTH / CHINESE / CHATS / JUICE"), Instagram captions |
| Pure vegetarian | yes | Signage reads "VEG RESTAURANT"; reviewer notes "menu is all vegetarian" |
| Rating | 4.1 from 1,182 reviews | GBP; shown in the UI with attribution only, **not** emitted as JSON-LD `aggregateRating` |
| Reviews quoted | Adhoksh R. (4★), Aravind R. (4★), Rajii V. (5★), Rishab J. (5★) | GBP, shortened excerpts, first name + initial |
| Two floors | Ground: Fast Food & Self-Service. First: Dine-In Restaurant | Business brief (stated as verified). Corroborated by a reviewer ("the setup upstairs for family is very nice") and the owner's reply ("upstairs family section") |
| Before the airport toll | owner | Owner, 2026-11-20: the restaurant comes before the first toll on the road to the airport. Used in the hero headline and the drive section. |
| Parking available | owner | Owner, 2026-11-20. Washrooms and flight packing are offered, but the owner asked not to advertise them. |
| Google review count | hidden | Owner asked to show the 4.1 star rating only, not the number of reviews. |
| Separate menu and prices on each floor | yes | Owner confirmed 2026-11-16: the ground floor fast food menu and the first floor dine-in menu differ, with different prices. Dishes per floor and all prices are still pending, so every item has `floors: null` and `price: null`, and both floor tabs show a "being added" state. |
| Dish names | Open Masala Dosa, Idli, Masala Dosa, Paneer Butter Masala, Aloo Paratha, Paneer Kofta, Kumbh Khazana, Butter Garlic Mushroom, Raj Kachori, Dahi Puri, Pav Bhaji, Mushroom Chilli, Bisi Bisi Coffee, Kesar Faluda, Ice Cream | Instagram captions / on-screen reel titles (Masala Dosa: photo + Google review topic) |
| Tagline | "Closer to the airport, closer to great taste." | Instagram bio and captions |
| Instagram | https://www.instagram.com/shri_sagar_xpress | supplied |

## PROVISIONAL (published with care, confirm before launch)

| Fact | How it is shown | What to confirm |
|---|---|---|
| Street address | "On Airport Road (NH 44), Meenakunte, Bengaluru 562157" | GBP shows only a plus code. "Airport Road" comes from the restaurant's own captions. Supply the door number / street line. |
| Closing time | 11:55 PM | Instagram says 12:00 AM. Confirm which is correct and update `business.hours`. |
| Floor assignment of photographs | Counter/menu-board photos = ground; brick/arches/chandelier photos = first | Visual inference, see `docs/asset-manifest.md`. Confirm each. |
| Ground-floor ordering flow | "Order at the counter" | Implied by "self-service" in the brief. Confirm wording. |
| First-floor ordering flow | "Order at the table" | Implied by "dine-in" and a reviewer naming their server. Confirm; no reservations are advertised. |
| "Near Kempegowda International Airport" | used without distance or travel time | Coordinates place it on the airport corridor; no km / minutes are claimed. |

## UNAVAILABLE (not published; UI shows a "not available" state)

| Field | Where it appears |
|---|---|
| Menu prices | Menu shows "Prices are shared at the counter and at the table". Set `price` per item in `src/data/menu.ts` once a priced menu is supplied; the price column appears automatically. |
| Full menu | Only 15 caption-verified dishes are listed. Supply the printed menu to complete `menuItems`. |
| Email address | Contact page: "Not available yet" |
| Online ordering link | Contact page: "Not available yet. Call to ask." `/order` is intentionally not built. Set `business.links.ordering` when an approved platform URL exists. |
| Website domain | `business.siteUrl` is a placeholder (`https://shrisagarxpress.example`); replace before deploy so canonical URLs, sitemap, robots and JSON-LD resolve. |
| Vector logo | Only the 150px Instagram avatar exists. |
| Per-floor menus, hours, seating capacity, amenities, parking, takeaway, reservations | Not claimed anywhere. Reviewers mention parking; it is not advertised. |
| Founding date, owner names, awards, history | Not claimed anywhere. |

## Structured data

`Restaurant` JSON-LD in `src/components/layout/JsonLd.tsx` contains only VERIFIED fields plus the plus-code locality. One location node; the two floors appear as `amenityFeature` entries, not as separate places. No `aggregateRating`, no `review`, no `menu` URL.
