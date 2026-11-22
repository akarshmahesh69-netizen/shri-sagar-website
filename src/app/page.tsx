import { Hero } from "@/components/home/Hero";
import { ThroughTheDay } from "@/components/home/ThroughTheDay";
import { TwoFloors } from "@/components/home/TwoFloors";
import { SignatureGallery } from "@/components/home/SignatureGallery";
import { Visit } from "@/components/home/Visit";

/** Five sections: arrive, through the day, choose a floor, see the food, plan the visit. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <ThroughTheDay />
      <TwoFloors />
      <SignatureGallery />
      <Visit />
    </>
  );
}
