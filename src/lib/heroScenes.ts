import { getImageProps } from "next/image";
import { images, type ImageAsset } from "@/data/media";
import { daypartAt, type DaypartId } from "./dayparts";

/**
 * The hero's front photo follows the time of day in India (owner's photos, 2026-11-28):
 * the day photo for morning and afternoon, the sunset photo for the evening, the lit night photo
 * for night. Landscape on wide screens, portrait on phones.
 *
 * Only one photo downloads per visit: all three are rendered as lazy images and CSS shows the one
 * that matches `html[data-hero]`, which a tiny inline script in the layout sets before the page
 * paints (hidden lazy images are never fetched). Without scripts the night photo shows.
 */
export type HeroScene = "day" | "evening" | "night";

export const sceneFor = (id: DaypartId): HeroScene => (id === "evening" ? "evening" : id === "night" ? "night" : "day");

const photos: Record<HeroScene, { desk: ImageAsset; phone: ImageAsset }> = {
  day: { desk: images.frontDayLandscape, phone: images.frontDayPortrait },
  evening: { desk: images.frontEveningLandscape, phone: images.frontEveningPortrait },
  night: { desk: images.frontLandscape, phone: images.frontPortrait },
};

export const DESK_MEDIA = "(min-aspect-ratio: 1/1)";

const props = (img: ImageAsset) =>
  getImageProps({ src: img.src, alt: img.alt, fill: true, sizes: "100vw", loading: "lazy", fetchPriority: "high" }).props;

export const heroScenes = (Object.keys(photos) as HeroScene[]).map((scene) => ({
  scene,
  desk: props(photos[scene].desk),
  phone: props(photos[scene].phone),
}));

/**
 * Inline script for the root layout: picks the scene from the hour in India, marks <html> with it,
 * and on the home page preloads that one photo so it arrives as fast as an eager image would.
 */
export function heroSceneScript() {
  const hours = Array.from({ length: 24 }, (_, h) => sceneFor(daypartAt(h)));
  const srcsets = Object.fromEntries(heroScenes.map((s) => [s.scene, [s.desk.srcSet, s.phone.srcSet]]));
  return `(function(){try{var h=+new Intl.DateTimeFormat("en-IN",{hour:"numeric",hourCycle:"h23",timeZone:"Asia/Kolkata"}).format(new Date());var s=${JSON.stringify(hours)}[h%24];document.documentElement.setAttribute("data-hero",s);if(location.pathname!=="/")return;var p=${JSON.stringify(srcsets)}[s];[["${DESK_MEDIA}",p[0]],["not all and ${DESK_MEDIA}",p[1]]].forEach(function(m){var l=document.createElement("link");l.rel="preload";l.as="image";l.setAttribute("imagesrcset",m[1]);l.setAttribute("imagesizes","100vw");l.media=m[0];l.setAttribute("fetchpriority","high");document.head.appendChild(l);});}catch(e){}})();`;
}
