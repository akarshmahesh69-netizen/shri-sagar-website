/**
 * Google reviews observed on the verified Google Business Profile on 2026-11-15.
 * Excerpts are shortened; names are shown as first name + initial. Nothing here is invented.
 */
export interface Review {
  id: string;
  name: string;
  rating: 1 | 2 | 3 | 4 | 5;
  when: string;
  excerpt: string;
  /** Mentions a specific floor, so it may be highlighted beside that experience. */
  floor?: "first" | "ground";
}

export const reviews: Review[] = [
  {
    id: "adhoksh",
    name: "Adhoksh R.",
    rating: 4,
    when: "2 months ago",
    excerpt:
      "The setup upstairs for family is very nice. The interior is very similar to a proper fine dining restaurant. The food was good, the service was very quick.",
    floor: "first",
  },
  {
    id: "aravind",
    name: "Aravind R.",
    rating: 4,
    when: "4 months ago",
    excerpt:
      "Landing late at Bangalore airport T1, we stopped by for a quick light dinner. They are open until midnight and still serve many dishes including idli and rava idli.",
  },
  {
    id: "rajii",
    name: "Rajii V.",
    rating: 5,
    when: "2 months ago",
    excerpt:
      "The absolute star was the Rava Idli with Sagu. The Medu Vada was crispy outside, soft inside. A wonderful place to bring kids.",
  },
  {
    id: "rishab",
    name: "Rishab J.",
    rating: 5,
    when: "a month ago",
    excerpt:
      "Dosa was good. Food taste and hygiene is most important for a food lover. They also have North Indian, South Indian and chaat sections, so plenty of range.",
  },
];
