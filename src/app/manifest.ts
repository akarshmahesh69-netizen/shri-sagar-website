import type { MetadataRoute } from "next";
import { business } from "@/data/business";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: business.name,
    short_name: "Shri Sagar",
    description: "Pure-veg restaurant near Bengaluru Airport.",
    start_url: "/",
    display: "standalone",
    background_color: "#171715",
    theme_color: "#171715",
    icons: [
      { src: "/icon.png", sizes: "any", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
