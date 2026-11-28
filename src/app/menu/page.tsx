import type { Metadata } from "next";
import { PageHero } from "@/components/pages/PageHero";
import { MenuExplorer } from "@/components/menu/MenuExplorer";
import { FloorChip } from "@/components/ui/FloorChip";
import { images, videos } from "@/data/media";
import { SmartVideo } from "@/components/ui/SmartVideo";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Full menu with prices at Shri Sagar Xpress, pure veg near Bengaluru Airport: dosa, idli, chaat, Chinese, North Indian curries, parathas, falooda and desserts. Ground floor serves everything except North Indian; first floor serves the full menu.",
  alternates: { canonical: "/menu" },
};

export default function MenuPage() {
  return (
    <>
      <PageHero image={images.dosaCrisp} title="What’s Your Craving Today?" lede="Fast food downstairs, dine-in upstairs. North Indian is served on the first floor."
        aside={
          <div className="relative aspect-[4/3] lg:aspect-[9/16] w-full lg:w-[min(22rem,calc(100svh-18rem)*9/16)] rounded-3xl overflow-hidden bg-charcoal shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7)] ring-1 ring-yellow/25">
            <SmartVideo video={videos.socialRajKachori} className="absolute inset-0 w-full h-full object-cover object-[50%_60%]" />
          </div>
        }
      >
        <div className="flex flex-wrap gap-2 text-cream">
          <FloorChip floor="ground" />
          <FloorChip floor="first" />
        </div>
      </PageHero>
      <div className="bg-cream text-charcoal on-cream">
        <MenuExplorer />
      </div>
    </>
  );
}
