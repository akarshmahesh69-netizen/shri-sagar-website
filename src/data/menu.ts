import { images, type ImageAsset } from "./media";

/**
 * Menu data.
 *
 * VERIFIED dish names come from the restaurant's own Instagram captions (June–August 2026 export)
 * or from on-screen titles inside its reels. Prices were NOT supplied and are not published.
 *
 * The ground floor (fast food) and first floor (dine-in) have SEPARATE menus with SEPARATE prices
 * (owner confirmed 2026-11-16). Which floor serves each dish is not known yet, so every item has
 * `floors: null`. Set `floors` and `price` only from the printed menus; never guess.
 */

export type Floor = "ground" | "first";

export type MenuCategoryId = "south-indian" | "north-indian" | "chaat" | "chinese" | "drinks-desserts";

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  blurb: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategoryId;
  /** Only copy supported by the restaurant's own captions. */
  description?: string;
  image?: ImageAsset;
  /** Floors this dish is confirmed on. null = not confirmed yet (shown under "From our kitchen"). */
  floors: Floor[] | null;
  /** Confirmed price in INR, per floor. Floors may price the same dish differently. */
  price: Partial<Record<Floor, number>> | null;
  tags?: ("new" | "signature" | "breakfast")[];
  source: string;
}

export const menuCategories: MenuCategory[] = [
  { id: "south-indian", label: "South Indian", blurb: "Dosas, idlis and the breakfast classics." },
  { id: "north-indian", label: "North Indian", blurb: "Rich gravies, stuffed parathas and tandoor-side favourites." },
  { id: "chaat", label: "Chaat & Snacks", blurb: "Crunchy, tangy, sweet and spicy in one bite." },
  { id: "chinese", label: "Chinese", blurb: "Indo-Chinese plates from the wok." },
  { id: "drinks-desserts", label: "Drinks & Desserts", blurb: "Coffee, faluda and something cold to finish." },
];

export const menuItems: MenuItem[] = [
  {
    id: "open-masala-dosa",
    name: "Open Masala Dosa",
    category: "south-indian",
    description: "Crisp golden dosa served open, with potato masala on top.",
    image: images.openMasalaDosa,
    floors: null,
    price: null,
    tags: ["signature", "breakfast"],
    source: "Instagram captions 2026-07-14 and 2026-07-16.",
  },
  {
    id: "idli",
    name: "Idli",
    category: "south-indian",
    description: "Steamed fresh through the day; soft, hot and straight from the kitchen.",
    image: images.idliSambar,
    floors: null,
    price: null,
    tags: ["breakfast"],
    source: "Instagram captions 2026-08-01 and 2026-08-02.",
  },
  {
    id: "masala-dosa",
    name: "Masala Dosa",
    category: "south-indian",
    image: images.masalaDosaRoll,
    floors: null,
    price: null,
    tags: ["breakfast"],
    source: "Photo 2026-08-19_05-27-59_UTC_1.jpg; dish frequently named in Google reviews.",
  },
  {
    id: "paneer-butter-masala",
    name: "Paneer Butter Masala",
    category: "north-indian",
    description: "Rich and creamy, where every bite is pure comfort.",
    image: images.paneerButterMasala,
    floors: null,
    price: null,
    tags: ["signature"],
    source: "Instagram caption 2026-07-17.",
  },
  {
    id: "aloo-paratha",
    name: "Aloo Paratha",
    category: "north-indian",
    description: "Golden, buttery and stuffed to perfection; freshly made and served hot.",
    image: images.alooParatha,
    floors: null,
    price: null,
    tags: ["breakfast"],
    source: "Instagram caption 2026-07-02.",
  },
  {
    id: "paneer-kofta",
    name: "Paneer Kofta",
    category: "north-indian",
    description: "Rich flavours, indulgence and pure comfort in every bite.",
    image: images.paneerKofta,
    floors: null,
    price: null,
    source: "Instagram caption 2026-08-22.",
  },
  {
    id: "kumbh-khazana",
    name: "Kumbh Khazana",
    category: "north-indian",
    description: "A rich, flavour-packed stuffed mushroom speciality.",
    image: images.kumbhKhazana,
    floors: null,
    price: null,
    tags: ["new"],
    source: "Instagram caption 2026-07-19.",
  },
  {
    id: "butter-garlic-mushroom",
    name: "Butter Garlic Mushroom",
    category: "north-indian",
    description: "Mushrooms sautéed in butter and aromatic garlic.",
    image: images.butterGarlicMushroom,
    floors: null,
    price: null,
    tags: ["new"],
    source: "Instagram caption 2026-06-23.",
  },
  {
    id: "raj-kachori",
    name: "Raj Kachori",
    category: "chaat",
    description: "Royal, crunchy, irresistible; sweet, spicy and tangy in one shell.",
    image: images.rajKachori,
    floors: null,
    price: null,
    tags: ["signature"],
    source: "Instagram captions 2026-06-16 and 2026-06-26.",
  },
  {
    id: "dahi-puri",
    name: "Dahi Puri",
    category: "chaat",
    description: "One bite, endless flavour.",
    image: images.dahiPuri,
    floors: null,
    price: null,
    source: "Instagram captions 2026-07-18 and 2026-08-11.",
  },
  {
    id: "pav-bhaji",
    name: "Pav Bhaji",
    category: "chaat",
    description: "Buttery bhaji mashed on the tawa, served with toasted pav.",
    image: images.pavBhajiCover,
    floors: null,
    price: null,
    tags: ["signature"],
    source: "Instagram caption 2026-06-13.",
  },
  {
    id: "mushroom-chilli",
    name: "Mushroom Chilli",
    category: "chinese",
    image: images.mushroomChilli,
    floors: null,
    price: null,
    tags: ["new"],
    source: "Instagram caption 2026-06-28.",
  },
  {
    id: "coffee",
    name: "Bisi Bisi Coffee",
    category: "drinks-desserts",
    description: "Hot coffee, poured from a height and served frothy.",
    image: images.filterCoffee,
    floors: null,
    price: null,
    tags: ["breakfast"],
    source: "Instagram caption 2026-06-20; on-screen title in the reel.",
  },
  {
    id: "kesar-faluda",
    name: "Kesar Faluda",
    category: "drinks-desserts",
    description: "One sip, and you’ll be coming back for more.",
    image: images.kesarFaluda,
    floors: null,
    price: null,
    source: "Instagram caption 2026-07-22.",
  },
  {
    id: "ice-cream",
    name: "Ice Cream",
    category: "drinks-desserts",
    floors: null,
    price: null,
    source: "Instagram caption 2026-08-08.",
  },
];

/** Dishes confirmed on a given floor's menu. */
export const itemsForFloor = (floor: Floor) => menuItems.filter((m) => m.floors?.includes(floor));

/** Dishes the restaurant has featured but whose floor is not confirmed yet. */
export const unassignedItems = menuItems.filter((m) => !m.floors);

/** True when a floor has at least one confirmed price. Used to decide whether to show prices. */
export const floorHasPrices = (floor: Floor) => itemsForFloor(floor).some((m) => m.price?.[floor] !== undefined);
