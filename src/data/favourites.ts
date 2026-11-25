import { images, type ImageAsset } from "@/data/media";

/**
 * A short "main picks" list per floor for the homepage.
 *
 * Names and prices are copied exactly from the printed menu photos the owner supplied
 * (WhatsApp images dated 2026-11-17, saved in D:\Claude, read 2026-11-25). Floors confirmed by
 * the owner on 2026-11-25: the ground floor serves everything except North Indian; the first floor
 * serves the full menu. The picks are dishes that appear on the menu AND have a real photo.
 *
 * TODO(owner): the brief says each floor has its own prices, but only one printed price list was
 * supplied. These prices are that list. Confirm before launch.
 */
export interface Pick {
  name: string;
  price: string;
  note?: string;
  img: ImageAsset;
  source: string;
}

export const favourites: { ground: Pick[]; first: Pick[] } = {
  ground: [
    { name: "Masala Dosa", price: "₹147", img: images.masalaDosaRoll, source: "Menu page DOSA (14.52.37 (1))" },
    { name: "Idly", price: "₹48 / ₹90", note: "1 / 2 pcs", img: images.idliSambar, source: "Menu page SOUTH INDIAN (14.52.37 (2))" },
    { name: "Raj Kachori", price: "₹162", img: images.rajKachori, source: "Menu page SAB KI MANN PASAND (14.52.36 (1))" },
    { name: "Kesar Falooda", price: "₹228", img: images.kesarFaluda, source: "Menu page THE FALOODA CORNER (14.52.31)" },
  ],
  first: [
    { name: "Paneer Butter Masala", price: "₹375", img: images.paneerButterMasala, source: "Menu page CHOICE OF CURRIES (14.52.33)" },
    { name: "Paneer Kofta", price: "₹342", img: images.paneerKoftaKadai, source: "Menu page CHOICE OF CURRIES (14.52.33)" },
    { name: "Aloo Paratha", price: "₹200", note: "with black dal, chole, raitha and pickle", img: images.alooParatha, source: "Menu page GARAM TAWA PARATHAS (14.52.36)" },
    { name: "Mushroom Butter Garlic", price: "₹342", img: images.butterGarlicMushroom, source: "Menu page CHINESE STARTERS (14.52.34 (1)): MUSHROOM PEPPER DRY / BUTTER GARLIC 366 / 342" },
  ],
};
