import { images, type ImageAsset } from "@/data/media";

/**
 * Times of day used by the hero and the "Through the day" section. Dishes are the restaurant's own
 * (see src/data/menu.ts). Which dishes are served at which hour is NOT confirmed by the owner yet,
 * so copy says "on the menu" and never promises a dish at a time.
 */
export type DaypartId = "morning" | "afternoon" | "evening" | "night";

export interface Daypart {
  id: DaypartId;
  /** Label shown on the section card, e.g. "6 AM". */
  time: string;
  name: string;
  greeting: string;
  /** One line under the hero headline. */
  line: string;
  /** Dishes for the section card. */
  dishes: string;
  img: ImageAsset;
  /** object-position for the hero crop. */
  pos?: string;
}

export const dayparts: Daypart[] = [
  {
    id: "morning",
    time: "6 AM",
    name: "Morning",
    greeting: "Good morning.",
    line: "Idli, dosa and hot coffee are on the menu.",
    dishes: "Idli, open masala dosa, hot coffee",
    img: images.morningTable,
  },
  {
    id: "afternoon",
    time: "12 PM",
    name: "Afternoon",
    greeting: "Good afternoon.",
    line: "Paneer butter masala, parathas and dosas are on the menu.",
    dishes: "Paneer butter masala, aloo paratha, roti, naan",
    img: images.afternoonPaneerBreads,
  },
  {
    id: "evening",
    time: "5 PM",
    name: "Evening",
    greeting: "Good evening.",
    line: "Chaats, Chinese and a cold faluda are on the menu.",
    dishes: "Raj kachori, dahi puri, kesar faluda",
    img: images.eveningChaatTable,
  },
  {
    id: "night",
    time: "10 PM",
    name: "Night",
    greeting: "Landing late?",
    line: "We’re open until 11:55 PM, every day.",
    dishes: "Butter garlic mushroom, paneer kofta, mushroom chilli, fried rice, noodles",
    img: images.nightTable,
  },
];

/** Hour (0-23) in India, whatever the visitor's own time zone. */
export function indiaHour(now = new Date()) {
  return Number(new Intl.DateTimeFormat("en-IN", { hour: "numeric", hourCycle: "h23", timeZone: "Asia/Kolkata" }).format(now));
}

/** Morning 6-11, afternoon 12-15, evening 16-19, night 20-5 (closed 12-6 AM). */
export function daypartAt(hour: number): DaypartId {
  if (hour >= 6 && hour < 12) return "morning";
  if (hour >= 12 && hour < 16) return "afternoon";
  if (hour >= 16 && hour < 20) return "evening";
  return "night";
}

/** The restaurant is closed between 11:55 PM and 6 AM. */
export const isClosedHour = (hour: number) => hour < 6;
