/**
 * Registry of every optimised asset used by the site.
 * Source filenames refer to the read-only export in C:\Users\Admin\shri_sagar_xpress.
 * Floor assignments: "ground" / "first" only where the photograph is identifiable;
 * "interior" where the floor cannot be confirmed (never labelled as a floor in UI).
 */

export type Floor = "ground" | "first" | "interior";
export type MediaKind = "food" | "kitchen" | "exterior" | "interior" | "people";

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  source: string;
  kind: MediaKind;
  floor?: Floor;
  /** Dish name verified from an Instagram caption, when applicable. */
  dish?: string;
}

export interface VideoAsset {
  src: string;
  poster: string;
  alt: string;
  source: string;
  /** Seconds into the original reel. */
  clip: [number, number];
  floor?: Floor;
}

const i = (
  src: string,
  alt: string,
  width: number,
  height: number,
  source: string,
  kind: MediaKind,
  extra: Partial<Pick<ImageAsset, "floor" | "dish">> = {},
): ImageAsset => ({ src: `/media/img/${src}`, alt, width, height, source, kind, ...extra });

export const images = {
  logo: i("brand/logo.png", "Shri Sagar Xpress logo", 150, 150, "2026-06-26_09-29-40_UTC_profile_pic.jpg", "exterior"),

  // Exterior
  signageNight: i("exterior/signage-night.webp", "Illuminated Shri Sagar Xpress signage at night", 1440, 1440, "2026-07-30_05-21-31_UTC_1.jpg", "exterior"),
  frontPortrait: i("exterior/front-portrait.webp", "Shri Sagar Xpress at night: lit two-storey front with arched windows, red chandeliers upstairs and the open ground floor counter", 1086, 1448, "Supplied by the owner, 2026-11-20 (portrait)", "exterior"),
  frontLandscape: i("exterior/front-landscape.webp", "Shri Sagar Xpress at night: lit two-storey front with arched windows, red chandeliers upstairs and the open ground floor counter", 1448, 1086, "Supplied by the owner, 2026-11-20 (landscape)", "exterior"),
  frontDayPortrait: i("exterior/front-day-portrait.webp", "Shri Sagar Xpress by day: two-storey front with arched windows, red chandeliers upstairs and the open ground floor counter", 941, 1672, "Supplied by the owner, 2026-11-28 (morning, 9:16)", "exterior"),
  frontDayLandscape: i("exterior/front-day-landscape.webp", "Shri Sagar Xpress by day: two-storey front with arched windows, red chandeliers upstairs and the open ground floor counter", 1672, 941, "Supplied by the owner, 2026-11-28 (morning, 16:9)", "exterior"),
  frontEveningPortrait: i("exterior/front-evening-portrait.webp", "Shri Sagar Xpress at sunset: lit two-storey front with arched windows, red chandeliers upstairs and the open ground floor counter", 941, 1672, "Supplied by the owner, 2026-11-28 (evening, 9:16)", "exterior"),
  frontEveningLandscape: i("exterior/front-evening-landscape.webp", "Shri Sagar Xpress at sunset: lit two-storey front with arched windows, red chandeliers upstairs and the open ground floor counter", 1672, 941, "Supplied by the owner, 2026-11-28 (evening, 16:9)", "exterior"),
  signageDay: i("exterior/signage-day.webp", "Shri Sagar Xpress Veg Restaurant street sign listing South, North, Chinese, Chats and Juice", 1440, 1440, "2026-08-09_04-37-38_UTC_3.jpg", "exterior"),

  // Ground floor — self-service area (counter, open kitchen pass, street-level windows)
  groundTeamCounter: i("ground/team-counter.webp", "Ground floor service counter with the team under a shelf of pineapples", 1440, 1440, "2026-08-09_04-37-38_UTC_5.jpg", "people", { floor: "ground" }),
  groundCounterStaff: i("ground/counter-staff.webp", "Staff in yellow uniforms behind the ground floor counter with a glass of coffee", 1440, 1440, "2026-07-30_05-21-31_UTC_4.jpg", "people", { floor: "ground" }),
  groundWindowTable: i("ground/window-table-guests.webp", "Two monks sharing a meal at a street-level window table on the ground floor", 1440, 1440, "2026-07-30_05-21-31_UTC_3.jpg", "interior", { floor: "ground" }),

  // First floor — dine-in restaurant (brick walls, arches, chandeliers, plate wall, booths)
  firstFamilyTable: i("first/family-table-brick.webp", "A family dining at a table against the exposed brick wall of the first floor restaurant", 1170, 2080, "2026-08-04_12-00-06_UTC.jpg", "interior", { floor: "first" }),
  firstBoothsPlateWall: i("first/booths-plate-wall.webp", "First floor booths beneath a wall of decorative plates", 1440, 1440, "2026-08-14_03-55-53_UTC_1.jpg", "interior", { floor: "first" }),
  firstArches: i("first/arches-lounge.webp", "Arched alcoves and soft lighting in the first floor dining room", 1440, 1440, "2026-08-14_03-55-53_UTC_2.jpg", "interior", { floor: "first" }),
  firstChefsMural: i("first/chefs-mural.webp", "Chefs in front of the floral mural in the first floor dining room", 1440, 1440, "2026-08-14_03-55-53_UTC_4.jpg", "people", { floor: "first" }),
  firstChefsPlateWall: i("first/chefs-plate-wall.webp", "Four chefs standing before the first floor plate wall", 1440, 1440, "2026-08-06_07-20-23_UTC_4.jpg", "people", { floor: "first" }),
  firstEvening: i("first/evening-chandelier.webp", "Guests talking under a chandelier in the first floor restaurant at night", 1440, 1440, "2026-08-19_05-27-59_UTC_5.jpg", "interior", { floor: "first" }),
  firstMuralTable: i("first/mural-table.webp", "Table set beneath the floral mural on the first floor", 720, 1280, "2026-06-09_09-35-18_UTC.mp4 @ 0.2s", "interior", { floor: "first" }),
  firstArchedBooth: i("first/arched-window-booth.webp", "Guests dining beside the arched windows on the first floor", 720, 1280, "2026-06-09_09-35-18_UTC.mp4 @ 4.0s", "interior", { floor: "first" }),

  // Interiors where the floor is not confirmed
  // Ground floor stills cut from the walk-through reel 2026-07-28_05-56-30_UTC.mp4. The reel has a caption
  // burned into the middle of every frame, so each still is the band above or below it.
  groundCounterBar: i("ground/counter-coffee-bar.webp", "The ground floor counter with its Coffee Bar and Billing signs, pendant lamps and triangle tiles", 720, 601, "2026-07-28_05-56-30_UTC.mp4 @ 14s (top band)", "interior", { floor: "ground" }),
  groundGuestsEating: i("ground/guests-eating.webp", "Two guests eating at a table on the ground floor", 720, 564, "2026-07-28_05-56-30_UTC.mp4 @ 8s (bottom band)", "people", { floor: "ground" }),
  groundSeatingHall: i("ground/seating-hall.webp", "Rows of tables in the ground floor seating hall", 720, 564, "2026-07-28_05-56-30_UTC.mp4 @ 18s (bottom band)", "interior", { floor: "ground" }),
  seatingBooths: i("interior/seating-booths.webp", "Green booths, yellow chairs and patterned tiles inside Shri Sagar Xpress", 540, 960, "2026-06-09_09-35-18_UTC.jpg", "interior", { floor: "interior" }),
  dinersCeiling: i("interior/diners-ceiling.webp", "Guests eating on the ground floor, with the counter and pendant lights behind them", 1440, 1440, "2026-08-09_04-37-38_UTC_4.jpg", "interior", { floor: "ground" }),
  glasses: i("interior/glasses.webp", "Stacked glass tumblers catching the light", 1440, 1440, "2026-08-09_04-37-38_UTC_2.jpg", "interior", { floor: "interior" }),

  // Kitchen
  chefPortrait: i("kitchen/chef-portrait.webp", "Chef in a striped apron standing in the kitchen", 540, 960, "2026-07-14_04-38-41_UTC.jpg", "kitchen"),
  chefDosaTawa: i("kitchen/chef-dosa-tawa.webp", "Chef spreading dosa batter on the tawa", 1440, 1440, "2026-07-16_05-21-07_UTC_1.jpg", "kitchen"),
  masalaPrep: i("kitchen/masala-prep.webp", "Potato masala being prepared in a steel bowl", 1440, 1440, "2026-07-16_05-21-07_UTC_2.jpg", "kitchen"),
  temperingPan: i("kitchen/tempering-pan.webp", "Tempering of mustard seeds and curry leaves in a small pan", 1440, 1440, "2026-08-02_03-59-32_UTC_1.jpg", "kitchen"),
  idliSteamPlate: i("kitchen/idli-steam-plate.webp", "Freshly steamed idlis being lifted from the plate", 1440, 1440, "2026-08-02_03-59-32_UTC_2.jpg", "kitchen"),
  wokFlame: i("kitchen/wok-flame.webp", "Flames leaping around a wok on the stove", 1440, 1440, "2026-08-06_07-20-23_UTC_3.jpg", "kitchen"),
  wokFire: i("kitchen/wok-fire.webp", "Vegetables tossed over an open flame", 1440, 1440, "2026-08-19_05-27-59_UTC_3.jpg", "kitchen"),
  skewerGrill: i("kitchen/skewer-grill.webp", "A skewer resting over the grill", 1440, 1440, "2026-08-19_05-27-59_UTC_2.jpg", "kitchen"),
  koftaPour: i("kitchen/kofta-pour.webp", "Gravy poured over paneer kofta in the kitchen", 640, 1136, "2026-08-22_13-06-45_UTC.jpg", "kitchen", { dish: "Paneer Kofta" }),
  batterLadle: i("kitchen/batter-ladle.webp", "Idli batter ladled onto the steaming plate", 720, 1280, "2026-08-01_05-19-29_UTC.mp4 @ 6.0s", "kitchen"),

  // Food
  morningTable: i("food/morning-idli-dosa-coffee.webp", "Idli and podi idli on banana leaves with chutneys and sambar, an open masala dosa with butter, and two steel cups of hot coffee", 1448, 1086, "Supplied by the owner, 2026-11-20", "food", { dish: "Idli" }),
  paneerKoftaKadai: i("food/paneer-kofta-kadai.webp", "Paneer Kofta in a copper kadai with a swirl of cream", 640, 600, "Crop of the owner-supplied dinner table photo (night-dinner-table.webp), 2026-11-25", "food", { dish: "Paneer Kofta" }),
  nightTable: i("food/night-dinner-table.webp", "Dinner spread: butter garlic mushroom, paneer kofta in a copper kadai, mushroom chilli, vegetable fried rice and hakka noodles", 1448, 1086, "Supplied by the owner, 2026-11-20", "food", { dish: "Paneer Kofta" }),
  eveningChaatTable: i("food/evening-chaat-table.webp", "Chutney poured over a Raj Kachori, with dahi puri and a tall kesar faluda on the table", 1448, 1086, "Supplied by the owner, 2026-11-20", "food", { dish: "Raj Kachori" }),
  afternoonPaneerBreads: i("food/afternoon-paneer-breads.webp", "Paneer butter masala in a kadai with aloo paratha, roti and naan in steel baskets, in afternoon sunlight", 1448, 1086, "Supplied by the owner, 2026-11-20", "food", { dish: "Paneer Butter Masala" }),
  openMasalaDosa: i("food/open-masala-dosa.webp", "Open Masala Dosa topped with grated carrot and paneer", 2000, 2000, "2026-07-16_05-21-07_UTC_5.jpg", "food", { dish: "Open Masala Dosa" }),
  dosaCrisp: i("food/dosa-crisp-closeup.webp", "Close-up of a crisp golden dosa", 1440, 1440, "2026-07-16_05-21-07_UTC_3.jpg", "food", { dish: "Open Masala Dosa" }),
  dosaOnTawa: i("food/dosa-on-tawa.webp", "Open masala dosa on the tawa with a mound of potato masala", 1440, 1440, "2026-07-16_05-21-07_UTC_4.jpg", "food", { dish: "Open Masala Dosa" }),
  masalaDosaRoll: i("food/masala-dosa-roll.webp", "Rolled masala dosa with three chutneys", 1440, 1440, "2026-08-19_05-27-59_UTC_1.jpg", "food"),
  idliSambar: i("food/idli-sambar-chutney.webp", "Idli with sambar and chutneys on a banana leaf", 1440, 1440, "2026-08-02_03-59-32_UTC_3.jpg", "food", { dish: "Idli" }),
  idliPodi: i("food/idli-podi.webp", "Soft idli dusted with podi", 540, 960, "2026-08-01_05-19-29_UTC.jpg", "food", { dish: "Idli" }),
  idliCloseup: i("food/idli-closeup.webp", "Idli with chilli powder and curry leaves", 1440, 1440, "2026-07-30_05-21-31_UTC_2.jpg", "food", { dish: "Idli" }),
  idliChutneys: i("food/idli-chutneys-plate.webp", "Idli served with sambar and three chutneys", 1440, 1440, "2026-08-09_04-37-38_UTC_1.jpg", "food", { dish: "Idli" }),
  pavBhajiCover: i("food/pav-bhaji-cover.webp", "Pav Bhaji topped with onion and coriander", 540, 960, "2026-06-13_05-26-56_UTC.jpg", "food", { dish: "Pav Bhaji" }),
  pavBhajiPlated: i("food/pav-bhaji-plated.webp", "Pav Bhaji plated on a marble table", 720, 1280, "2026-06-13_05-26-56_UTC.mp4 @ 25.0s", "food", { dish: "Pav Bhaji" }),
  rajKachori: i("food/raj-kachori-chutney.webp", "Chutney being poured over a Raj Kachori", 640, 1136, "2026-06-16_04-35-09_UTC.jpg", "food", { dish: "Raj Kachori" }),
  dahiPuri: i("food/dahi-puri.webp", "Dahi Puri topped with sev and pomegranate", 1440, 1440, "2026-07-18_05-01-07_UTC_1.jpg", "food", { dish: "Dahi Puri" }),
  dahiPuriSide: i("food/dahi-puri-side.webp", "Dahi Puri on the counter", 1440, 1440, "2026-07-18_05-01-07_UTC_2.jpg", "food", { dish: "Dahi Puri" }),
  paneerButterMasala: i("food/paneer-butter-masala.webp", "Paneer Butter Masala with a swirl of cream, served with roti", 1440, 1440, "2026-08-06_07-20-23_UTC_2.jpg", "food", { dish: "Paneer Butter Masala" }),
  paneerButterMasalaKadai: i("food/paneer-butter-masala-kadai.webp", "Paneer Butter Masala in a copper kadai", 540, 960, "2026-07-17_05-36-23_UTC.jpg", "food", { dish: "Paneer Butter Masala" }),
  alooParatha: i("food/aloo-paratha.webp", "Aloo Paratha with curd and chole", 540, 960, "2026-07-02_03-34-51_UTC.jpg", "food", { dish: "Aloo Paratha" }),
  alooParathaPlated: i("food/aloo-paratha-plated.webp", "Aloo Paratha quarters with curd and gravy", 720, 1280, "2026-07-02_03-34-51_UTC.mp4 @ 42.0s", "food", { dish: "Aloo Paratha" }),
  butterGarlicMushroom: i("food/butter-garlic-mushroom.webp", "Butter Garlic Mushroom with purple cabbage", 720, 1280, "2026-06-23_05-08-50_UTC.jpg", "food", { dish: "Butter Garlic Mushroom" }),
  butterGarlicMushroomPlated: i("food/butter-garlic-mushroom-plated.webp", "Butter Garlic Mushroom plated", 720, 1280, "2026-06-23_05-08-50_UTC.mp4 @ 42.0s", "food", { dish: "Butter Garlic Mushroom" }),
  mushroomChilli: i("food/mushroom-chilli.webp", "Mushroom Chilli garnished with cabbage", 720, 1280, "2026-06-28_12-54-31_UTC.jpg", "food", { dish: "Mushroom Chilli" }),
  mushroomChilliPlated: i("food/mushroom-chilli-plated.webp", "Mushroom Chilli on a white plate", 720, 1280, "2026-06-28_12-54-31_UTC.mp4 @ 37.0s", "food", { dish: "Mushroom Chilli" }),
  kumbhKhazana: i("food/kumbh-khazana.webp", "Kumbh Khazana stuffing being prepared", 720, 1280, "2026-07-19_04-32-23_UTC.mp4 @ 34.0s", "food", { dish: "Kumbh Khazana" }),
  paneerKofta: i("food/paneer-kofta.webp", "Paneer Kofta in a copper pot", 720, 1280, "2026-08-22_13-06-45_UTC.mp4 @ 0.8s", "food", { dish: "Paneer Kofta" }),
  filterCoffee: i("food/filter-coffee.webp", "Frothy hot coffee in a glass mug", 720, 1280, "2026-06-20_07-50-35_UTC.mp4 @ 22.0s", "food", { dish: "Coffee" }),
  coffeePour: i("food/coffee-pour.webp", "Coffee being poured from a height into a glass", 540, 960, "2026-06-20_07-50-35_UTC.jpg", "food", { dish: "Coffee" }),
  kesarFaluda: i("food/kesar-faluda.webp", "Kesar Faluda layered with ice cream and cherry", 720, 1280, "2026-07-22_06-16-52_UTC.mp4 @ 27.5s", "food", { dish: "Kesar Faluda" }),
  kesarFaludaMaking: i("food/kesar-faluda-making.webp", "Kesar Faluda being assembled", 540, 960, "2026-07-22_06-16-52_UTC.jpg", "food", { dish: "Kesar Faluda" }),
  riceBowl: i("food/rice-bowl.webp", "A bowl of fried rice from the kitchen", 1440, 1440, "2026-08-06_07-20-23_UTC_1.jpg", "food"),
  noodles: i("food/noodles.webp", "A bowl of stir-fried noodles", 1440, 1440, "2026-08-14_03-55-53_UTC_3.jpg", "food"),
  platedDishTable: i("food/plated-dish-table.webp", "A plated dish on a table in the dining room", 1440, 1440, "2026-08-19_05-27-59_UTC_4.jpg", "food"),
  heroPoster: i("hero-poster.webp", "Vegetables tossed in a pan in the Shri Sagar Xpress kitchen", 720, 1280, "2026-06-09_09-35-18_UTC.mp4 @ 12.0s", "kitchen"),
} as const satisfies Record<string, ImageAsset>;

const v = (name: string, alt: string, source: string, clip: [number, number], floor?: Floor): VideoAsset => ({
  src: `/media/video/${name}.mp4`,
  poster: `/media/img/posters/${name}.webp`,
  alt,
  source,
  clip,
  floor,
});

export const videos = {
  heroCooking: v("hero-cooking", "Fried rice tossed over flames in the kitchen", "2026-06-09_09-35-18_UTC.mp4", [9, 24]),
  heroCookingMobile: v("hero-cooking-mobile", "Fried rice tossed over flames in the kitchen", "2026-06-09_09-35-18_UTC.mp4", [11, 18]),
  firstFloorTour: v("first-floor-tour", "A walk through the first floor: chandelier windows, the floral mural, guests at the brick wall, arched windows and the plate-wall booths", "2026-06-09_09-35-18_UTC.mp4", [0, 8.6], "first"),
  floorFirst: v("floor-first", "A slow pan across the first floor dining room: mural, arched windows and booths", "2026-06-09_09-35-18_UTC.mp4", [0, 9], "first"),
  kitchenBatter: v("kitchen-batter", "Idli batter ladled onto steaming plates", "2026-08-01_05-19-29_UTC.mp4", [2, 11]),
  kitchenDosa: v("kitchen-dosa", "Open masala dosa spread and topped on the tawa", "2026-07-14_04-38-41_UTC.mp4", [12, 24]),
  kitchenFlame: v("kitchen-flame", "Flames under the pan as paneer butter masala comes together", "2026-07-17_05-36-23_UTC.mp4", [1, 10]),
  kitchenPlating: v("kitchen-plating", "Dahi puri finished with sev and pomegranate", "2026-08-11_04-39-00_UTC.mp4", [9, 23]),
  socialCoffee: v("social-coffee", "Coffee poured from a height", "2026-06-20_07-50-35_UTC.mp4", [3, 17]),
  socialPavBhaji: v("social-pav-bhaji", "Pav bhaji mashed on the tawa", "2026-06-13_05-26-56_UTC.mp4", [0, 12]),
  socialFaluda: v("social-faluda", "Kesar faluda layered in a glass", "2026-07-22_06-16-52_UTC.mp4", [6, 20]),
  socialRajKachori: v("social-raj-kachori", "Raj kachori filled and finished", "2026-06-16_04-35-09_UTC.mp4", [0, 12]),
  socialWhatsToday: v("social-whats-today", "A quick tour of the ground floor counter and tables", "2026-07-28_05-56-30_UTC.mp4", [0, 20], "ground"),
  socialIntro: v("social-intro", "Chandeliers, plate wall and dishes from the restaurant", "2026-08-04_12-00-06_UTC.mp4", [0, 22], "first"),
} as const satisfies Record<string, VideoAsset>;

export type ImageKey = keyof typeof images;
export type VideoKey = keyof typeof videos;
