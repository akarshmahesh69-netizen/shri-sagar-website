/**
 * Main picks per floor, shown in the homepage Main Picks section.
 *
 * Names and serving times are copied from the printed menu photos the owner supplied
 * (WhatsApp images dated 2026-11-17, saved in D:\Claude, read 2026-11-25). `from` is the opening
 * time of the menu section the dish belongs to. Floors confirmed by the owner on 2026-11-25: the
 * ground floor serves everything except North Indian; the first floor serves the full menu.
 *
 * Each pick starts on the owner's full table photo (all four are 1448 x 1086) and zooms into `box`,
 * a 4:3 rectangle in that photo's pixels framing the whole dish. No original media was changed.
 */
export type TableKey = "morning" | "afternoon" | "evening" | "night";

/** The owner's four table photos (supplied 2026-11-20), 1448 x 1086 each. */
export const tables: Record<TableKey, { src: string; alt: string }> = {
  morning: { src: "/media/img/food/morning-idli-dosa-coffee.webp", alt: "Breakfast table: idli, podi idli, an open dosa with butter, chutneys, sambar and two cups of coffee" },
  afternoon: { src: "/media/img/food/afternoon-paneer-breads.webp", alt: "Lunch table: paneer butter masala in a kadai with aloo paratha, roti and naan" },
  evening: { src: "/media/img/food/evening-chaat-table.webp", alt: "Evening table: raj kachori with chutney, dahi puri and a tall kesar falooda" },
  night: { src: "/media/img/food/night-dinner-table.webp", alt: "Dinner table: butter garlic mushroom, paneer kofta, mushroom chilli, fried rice and noodles" },
};
export const TABLE_W = 1448;
export const TABLE_H = 1086;

export interface Pick {
  name: string;
  /** Opening time of the dish's menu section, as printed on the menu. */
  from: string;
  table: TableKey;
  /** [x0, y0, x1, y1] in table-photo pixels, 4:3, framing the whole dish. */
  box: [number, number, number, number];
  source: string;
}

export const favourites: { ground: Pick[]; first: Pick[] } = {
  ground: [
    { name: "Open Dosa", from: "8 AM", table: "morning", box: [600, 420, 1448, 1056], source: "Menu page DOSA (8 AM to 12 noon, 4 PM to 11:30 PM)." },
    { name: "Idly", from: "8 AM", table: "morning", box: [0, 554, 666, 1053], source: "Menu page SOUTH INDIAN (8 AM to 12 noon, 4 PM to 11:30 PM)." },
    { name: "Raj Kachori", from: "10 AM", table: "evening", box: [620, 420, 1448, 1041], source: "Menu page SAB KI MANN PASAND (10 AM to 11:30 PM)." },
    { name: "Kesar Falooda", from: "8 AM", table: "evening", box: [110, 60, 890, 645], source: "Menu page THE FALOODA CORNER (8 AM to 11:30 PM)." },
  ],
  first: [
    { name: "Paneer Butter Masala", from: "12 noon", table: "afternoon", box: [420, 456, 1260, 1086], source: "Menu page CHOICE OF CURRIES (12 noon to 4 PM, 7 PM to 11:30 PM)." },
    { name: "Paneer Kofta", from: "12 noon", table: "night", box: [180, 300, 940, 870], source: "Menu page CHOICE OF CURRIES (12 noon to 4 PM, 7 PM to 11:30 PM)." },
    { name: "Aloo Paratha", from: "12 noon", table: "afternoon", box: [0, 260, 680, 770], source: "Menu page GARAM TAWA PARATHAS (12 noon to 4 PM, 7 PM to 11:30 PM)." },
    { name: "Mushroom Butter Garlic", from: "11 AM", table: "night", box: [0, 160, 560, 580], source: "Menu page CHINESE STARTERS (11 AM to 11:30 PM)." },
  ],
};
