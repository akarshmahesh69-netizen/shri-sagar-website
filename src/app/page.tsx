import { Hero } from "@/components/home/Hero";
import { ThroughTheDay } from "@/components/home/ThroughTheDay";
import { TwoFloors } from "@/components/home/TwoFloors";
import { FloorFavourites } from "@/components/home/FloorFavourites";
import { GuestReviews } from "@/components/home/GuestReviews";
import { Visit } from "@/components/home/Visit";

/** Six sections: arrive, through the day, choose a floor, now serving board, hear from guests, plan the visit. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <ThroughTheDay />
      <TwoFloors />
      <FloorFavourites />
      <GuestReviews />
      <Visit />
    </>
  );
}
