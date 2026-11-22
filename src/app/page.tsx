import { Hero } from "@/components/home/Hero";
import { ThroughTheDay } from "@/components/home/ThroughTheDay";
import { TwoFloors } from "@/components/home/TwoFloors";
import { GuestReviews } from "@/components/home/GuestReviews";
import { Visit } from "@/components/home/Visit";

/** Five sections: arrive, through the day, choose a floor, hear from guests, plan the visit. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <ThroughTheDay />
      <TwoFloors />
      <GuestReviews />
      <Visit />
    </>
  );
}
