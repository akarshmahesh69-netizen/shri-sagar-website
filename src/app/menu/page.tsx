import type { Metadata } from "next";
import { PageHero } from "@/components/pages/PageHero";
import { MenuExplorer } from "@/components/menu/MenuExplorer";
import { FloorChip } from "@/components/ui/FloorChip";
import { images } from "@/data/media";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "South Indian, North Indian, chaat, Chinese, drinks and desserts at Shri Sagar Xpress near Bengaluru Airport. Separate menus and prices on each floor: fast food on the ground floor, dine-in on the first floor.",
  alternates: { canonical: "/menu" },
};

export default function MenuPage() {
  return (
    <>
      <PageHero image={images.dosaCrisp} title="What’s Your Craving Today?" lede="Two floors, two menus. Fast food at the counter downstairs, a separate dine-in menu at your table upstairs.">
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
