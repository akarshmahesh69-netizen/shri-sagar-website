import type { Metadata } from "next";
import { PageHero } from "@/components/pages/PageHero";
import { MenuExplorer } from "@/components/menu/MenuExplorer";
import { FloorChip } from "@/components/ui/FloorChip";
import { images } from "@/data/media";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Full menu with prices at Shri Sagar Xpress, pure veg near Bengaluru Airport: dosa, idli, chaat, Chinese, North Indian curries, parathas, falooda and desserts. Ground floor serves everything except North Indian; first floor serves the full menu.",
  alternates: { canonical: "/menu" },
};

export default function MenuPage() {
  return (
    <>
      <PageHero image={images.dosaCrisp} title="What’s Your Craving Today?" lede="Fast food downstairs, dine-in upstairs. North Indian is served on the first floor.">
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
