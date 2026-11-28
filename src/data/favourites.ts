/**
 * Main picks per floor, shown on the homepage "Now Serving" board.
 *
 * Names, prices and serving times are copied from the printed menu photos the owner supplied
 * (WhatsApp images dated 2026-11-17, saved in D:\Claude, read 2026-11-25). `from` is the opening
 * time of the menu section the dish belongs to. Floors confirmed by the owner on 2026-11-25: the
 * ground floor serves everything except North Indian; the first floor serves the full menu.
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
      source: "Menu page DOSA (8 AM to 12 noon, 4 PM to 11:30 PM). Photo: owner breakfast table.",
    },
    {
      name: "Idly",
      price: "₹48 / 90",
      from: "08:00",
      photo: p("idli", 1160, 870, "Idly on a banana leaf with sambar and two chutneys"),
      source: "Menu page SOUTH INDIAN (8 AM to 12 noon, 4 PM to 11:30 PM). 1 / 2 pcs.",
    },
    {
      name: "Raj Kachori",
      price: "₹162",
      from: "10:00",
      photo: p("raj-kachori", 828, 621, "Tamarind chutney poured over a raj kachori with green chutney"),
      source: "Menu page SAB KI MANN PASAND / cold chat (10 AM to 11:30 PM). Photo: owner evening table.",
    },
    {
      name: "Kesar Falooda",
      price: "₹228",
      from: "08:00",
      photo: p("kesar-falooda", 780, 585, "Tall glass of kesar falooda with basil seeds, fruit and a cherry"),
      source: "Menu page THE FALOODA CORNER (8 AM to 11:30 PM). Photo: owner evening table.",
    },
  ],
  first: [
    {
      name: "Paneer Butter Masala",
      price: "₹375",
      from: "12:00",
      photo: p("paneer-butter-masala", 840, 630, "Paneer butter masala in a kadai with a swirl of cream"),
      source: "Menu page CHOICE OF CURRIES (12 noon to 4 PM, 7 PM to 11:30 PM). Photo: owner afternoon table.",
    },
    {
      name: "Paneer Kofta",
      price: "₹342",
      from: "12:00",
      photo: p("paneer-kofta", 760, 570, "Paneer kofta in a copper kadai with cream, among other dishes"),
      source: "Menu page CHOICE OF CURRIES (12 noon to 4 PM, 7 PM to 11:30 PM). Photo: owner dinner table.",
    },
    {
      name: "Aloo Paratha",
      price: "₹200",
      from: "12:00",
      photo: p("aloo-paratha", 680, 510, "Golden aloo paratha in a steel basket"),
      source: "Menu page GARAM TAWA PARATHAS (12 noon to 4 PM, 7 PM to 11:30 PM). Photo: owner afternoon table.",
    },
    {
      name: "Mushroom Butter Garlic",
      price: "₹342",
      from: "11:00",
      photo: p("mushroom-butter-garlic", 560, 420, "Mushrooms in a creamy butter garlic sauce"),
      source: "Menu page CHINESE STARTERS (11 AM to 11:30 PM): MUSHROOM PEPPER DRY / BUTTER GARLIC 366 / 342. Photo: owner dinner table.",
    },
  ],
};
