import { getImageProps } from "next/image";
import { images, type ImageAsset } from "@/data/media";
import { daypartAt, indiaHour, type DaypartId } from "./dayparts";

/**
 * The hero's front photo follows the time of day in India (owner's photos, 2026-11-28):
 * the day photo for morning and afternoon, the sunset photo for the evening, the lit night photo
 * for night. Landscape on wide screens, portrait on phones.
 *
 * The server picks the scene (home page, re-rendered every 5 minutes) and the page carries only that
 * one photo, loaded first at high priority. If a visitor's clock is past a change, the browser
 * swaps to the right scene after load.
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
  getImageProps({ src: img.src, alt: img.alt, fill: true, sizes: "100vw", loading: "eager", fetchPriority: "high" }).props;

export const heroScenes = (Object.keys(photos) as HeroScene[]).map((scene) => ({
  scene,
  desk: props(photos[scene].desk),
  phone: props(photos[scene].phone),
}));

/** Scene for the current hour in India. */
export const currentScene = (): HeroScene => sceneFor(daypartAt(indiaHour()));
