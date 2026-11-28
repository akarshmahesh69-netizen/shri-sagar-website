/**
 * A short "main picks" list per floor for the homepage plate.
 *
 * Names and prices are copied exactly from the printed menu photos the owner supplied
 * (WhatsApp images dated 2026-11-17, saved in D:\Claude, read 2026-11-25). Floors confirmed by
 * the owner on 2026-11-25: the ground floor serves everything except North Indian; the first floor
 * serves the full menu.
 *
 * `plated` images are background-free cutouts made 2026-11-28 (rembg, isnet-general-use) from photos
 * already in public/media/img; the source photo is named per dish. No original media was changed.
 *
 * TODO(owner): only one printed price list was supplied, so both floors show these prices. Confirm.
 */
export interface Pick {
  name: string;
  price: string;
  note?: string;
  /** Background-free cutout, served onto the plate. */
  plated: { src: string; width: number; height: number; alt: string };
  /** How wide the dish sits on the plate, as a share of the plate width. */
  scale: number;
  source: string;
}

const p = (file: string, width: number, height: number, alt: string) => ({ src: `/media/img/plated/${file}.webp`, width, height, alt });

export const favourites: { ground: Pick[]; first: Pick[] } = {
  ground: [
    {
      name: "Open Dosa",
      price: "₹162",
      note: "Chef’s special",
      plated: p("open-dosa", 741, 522, "Open dosa with red pudi, potato masala and butter, with two chutneys"),
      scale: 0.86,
      source: "Menu page DOSA (14.52.37 (1)). Photo: owner breakfast table (morning-idli-dosa-coffee.webp).",
    },
    {
      name: "Idly",
      price: "₹48 / ₹90",
      note: "1 / 2 pcs, with sambar and chutney",
      plated: p("idli", 900, 336, "Idly on a banana leaf with sambar and two chutneys"),
      scale: 0.92,
      source: "Menu page SOUTH INDIAN (14.52.37 (2)). Photo: idli-sambar-chutney.webp.",
    },
    {
      name: "Raj Kachori",
      price: "₹162",
      note: "Chef’s special",
      plated: p("raj-kachori", 378, 285, "Raj kachori topped with green and tamarind chutney"),
      scale: 0.52,
      source: "Menu page SAB KI MANN PASAND (14.52.36 (1)). Photo: owner evening table (evening-chaat-table.webp).",
    },
    {
      name: "Kesar Falooda",
      price: "₹228",
      note: "Mini ₹160",
      plated: p("kesar-falooda", 261, 553, "Tall glass of kesar falooda with basil seeds, fruit and a cherry"),
      scale: 0.36,
      source: "Menu page THE FALOODA CORNER (14.52.31). Photo: owner evening table (evening-chaat-table.webp).",
    },
  ],
  first: [
    {
      name: "Paneer Butter Masala",
      price: "₹375",
      plated: p("paneer-butter-masala", 606, 416, "Paneer butter masala in a kadai with a swirl of cream"),
      scale: 0.8,
      source: "Menu page CHOICE OF CURRIES (14.52.33). Photo: owner afternoon table (afternoon-paneer-breads.webp).",
    },
    {
      name: "Paneer Kofta",
      price: "₹342",
      note: "Chef’s special",
      plated: p("paneer-kofta", 420, 336, "Paneer kofta in a copper kadai with cream"),
      scale: 0.66,
      source: "Menu page CHOICE OF CURRIES (14.52.33). Photo: owner dinner table (night-dinner-table.webp).",
    },
    {
      name: "Aloo Paratha",
      price: "₹200",
      note: "With black dal, chole, raitha and pickle",
      plated: p("aloo-paratha", 535, 444, "Golden aloo paratha"),
      scale: 0.7,
      source: "Menu page GARAM TAWA PARATHAS (14.52.36). Photo: owner afternoon table (afternoon-paneer-breads.webp).",
    },
    {
      name: "Mushroom Butter Garlic",
      price: "₹342",
      plated: p("mushroom-butter-garlic", 359, 184, "Mushrooms tossed in butter garlic sauce"),
      scale: 0.66,
      source: "Menu page CHINESE STARTERS (14.52.34 (1)): MUSHROOM PEPPER DRY / BUTTER GARLIC 366 / 342. Photo: owner dinner table (night-dinner-table.webp).",
    },
  ],
};
