/**
 * Main picks per floor, shown on the homepage "Now Serving" board.
 *
 * Names, prices and serving times are copied from the printed menu photos the owner supplied
 * (WhatsApp images dated 2026-11-17, saved in D:\Claude, read 2026-11-25). `from` is the opening
 * time of the menu section the dish belongs to. Floors confirmed by the owner on 2026-11-25: the
 * ground floor serves everything except North Indian; the first floor serves the full menu.
 *
 * `desc` is copied word for word from the same menu pages; pointer labels only use its words.
 *
 * Photos are 4:3 crops (made 2026-11-28) of photos already in public/media/img, framed so the whole
 * dish stays in view. No original media was changed.
 *
 * TODO(owner): only one printed price list was supplied, so both floors show these prices. Confirm.
 */
export interface Pick {
  name: string;
  price: string;
  /** Opening time of the dish's menu section, 24 h, as on a departures board. */
  from: string;
  photo: { src: string; width: number; height: number; alt: string };
  /** The dish's description, word for word from the printed menu. */
  desc: string;
  /**
   * Pointers on the photo: x and y are percentages of the 4:3 photo, placed by hand on the real
   * part of the dish. Labels use only words from `desc`. `side` is where the label sits.
   */
  points: { x: number; y: number; label: string; side: "l" | "r" }[];
  source: string;
}

const p = (file: string, width: number, height: number, alt: string) => ({ src: `/media/img/picks/${file}.webp`, width, height, alt });

export const favourites: { ground: Pick[]; first: Pick[] } = {
  ground: [
    {
      name: "Open Dosa",
      price: "₹162",
      from: "08:00",
      photo: p("open-dosa", 848, 636, "Open dosa with red pudi, potato masala and butter, with two chutneys"),
      desc: "Thick, soft, and \"open-faced.\" Dusted with spicy pudi and topped with a dollop of fresh, melting butter.",
      points: [{ x: 22, y: 60, label: "Spicy pudi", side: "r" }, { x: 54, y: 39, label: "Melting butter", side: "r" }],
      source: "Menu page DOSA (8 AM to 12 noon, 4 PM to 11:30 PM). Photo: owner breakfast table.",
    },
    {
      name: "Idly",
      price: "₹48 / 90",
      from: "08:00",
      photo: p("idli", 1160, 870, "Idly on a banana leaf with sambar and two chutneys"),
      desc: "Steamed rice cakes. Served with sambar and coconut chutney",
      points: [{ x: 56, y: 76, label: "Steamed rice cake", side: "l" }, { x: 12, y: 58, label: "Sambar", side: "r" }, { x: 66, y: 55, label: "Coconut chutney", side: "l" }],
      source: "Menu page SOUTH INDIAN (8 AM to 12 noon, 4 PM to 11:30 PM). 1 / 2 pcs.",
    },
    {
      name: "Raj Kachori",
      price: "₹162",
      from: "10:00",
      photo: p("raj-kachori", 828, 621, "Tamarind chutney poured over a raj kachori with green chutney"),
      desc: "The King of Chats. A majestic, oversized kachori overflowing with a treasure hunt of sprouts, dahi, sev, and pomegranate pearls.",
      points: [{ x: 42, y: 62, label: "Oversized kachori", side: "l" }, { x: 38, y: 78, label: "Sprouts", side: "r" }],
      source: "Menu page SAB KI MANN PASAND / cold chat (10 AM to 11:30 PM). Photo: owner evening table.",
    },
    {
      name: "Kesar Falooda",
      price: "₹228",
      from: "08:00",
      photo: p("kesar-falooda", 780, 585, "Tall glass of kesar falooda with basil seeds, fruit and a cherry"),
      desc: "Infused with the shahi aroma of saffron. A cooling, golden delight layered with sweet basil seeds and chilled milk.",
      points: [{ x: 50, y: 50, label: "Sweet basil seeds", side: "r" }, { x: 50, y: 77, label: "Golden saffron", side: "r" }],
      source: "Menu page THE FALOODA CORNER (8 AM to 11:30 PM). Photo: owner evening table.",
    },
  ],
  first: [
    {
      name: "Paneer Butter Masala",
      price: "₹375",
      from: "12:00",
      photo: p("paneer-butter-masala", 840, 630, "Paneer butter masala in a kadai with a swirl of cream"),
      desc: "Soft paneer cubes simmered in a rich, velvety tomato gravy with loads of butter and cream.",
      points: [{ x: 34, y: 40, label: "Butter and cream", side: "r" }, { x: 58, y: 62, label: "Velvety tomato gravy", side: "l" }],
      source: "Menu page CHOICE OF CURRIES (12 noon to 4 PM, 7 PM to 11:30 PM). Photo: owner afternoon table.",
    },
    {
      name: "Paneer Kofta",
      price: "₹342",
      from: "12:00",
      photo: p("paneer-kofta", 760, 570, "Paneer kofta in a copper kadai with cream, among other dishes"),
      desc: "Melt-in-the-mouth paneer dumplings simmered in a smooth, aromatic sauce.",
      points: [{ x: 50, y: 42, label: "Paneer dumplings", side: "r" }, { x: 38, y: 60, label: "Smooth, aromatic sauce", side: "r" }],
      source: "Menu page CHOICE OF CURRIES (12 noon to 4 PM, 7 PM to 11:30 PM). Photo: owner dinner table.",
    },
    {
      name: "Aloo Paratha",
      price: "₹200",
      from: "12:00",
      photo: p("aloo-paratha", 680, 510, "Golden aloo paratha in a steel basket"),
      desc: "The golden classic stuffed with seasoned mashed potatoes.",
      points: [{ x: 42, y: 52, label: "The golden classic", side: "r" }],
      source: "Menu page GARAM TAWA PARATHAS (12 noon to 4 PM, 7 PM to 11:30 PM). Photo: owner afternoon table.",
    },
    {
      name: "Mushroom Butter Garlic",
      price: "₹342",
      from: "11:00",
      photo: p("mushroom-butter-garlic", 560, 420, "Mushrooms in a creamy butter garlic sauce"),
      desc: "Simple and sophisticated. Sautéed mushrooms finished with a heavy hand of pepper or silky garlic butter.",
      points: [{ x: 47, y: 36, label: "Sautéed mushrooms", side: "r" }, { x: 26, y: 56, label: "Silky garlic butter", side: "r" }],
      source: "Menu page CHINESE STARTERS (11 AM to 11:30 PM): MUSHROOM PEPPER DRY / BUTTER GARLIC 366 / 342. Photo: owner dinner table.",
    },
  ],
};
