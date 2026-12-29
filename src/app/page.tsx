import { cacheLife } from "next/cache";
import { Hero } from "@/components/home/Hero";
import { currentScene } from "@/lib/heroScenes";
import { ThroughTheDay } from "@/components/home/ThroughTheDay";
import { TwoFloors } from "@/components/home/TwoFloors";
import { FloorFavourites } from "@/components/home/FloorFavourites";
import { GuestReviews } from "@/components/home/GuestReviews";
import { Visit } from "@/components/home/Visit";

/** Six sections: arrive, through the day, choose a floor, now serving board, hear from guests, plan the visit. */
export default async function HomePage() {
  const scene = await heroSceneNow();
  return (
    <>
      <Hero initialScene={scene} />
      <ThroughTheDay />
      <TwoFloors />
      <FloorFavourites />
      <GuestReviews />
      <Visit />
    </>
  );
}

/** The hero photo for the time of day, worked out on the server and refreshed every 5 minutes. */
async function heroSceneNow() {
  "use cache";
  cacheLife({ stale: 300, revalidate: 300, expire: 86400 });
  return currentScene();
}
