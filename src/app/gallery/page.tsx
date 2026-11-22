import type { Metadata } from "next";
import { PageHero } from "@/components/pages/PageHero";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { images } from "@/data/media";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos and videos from Shri Sagar Xpress near Bengaluru Airport: dishes, the kitchen, the ground floor self-service area and the first floor dine-in restaurant.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero image={images.firstArches} title="Look Around Before You Arrive." lede="Real photos and reels from the restaurant: food, the kitchen, and both floors." />
      <div className="bg-cream text-charcoal on-cream">
        <GalleryGrid />
      </div>
    </>
  );
}
