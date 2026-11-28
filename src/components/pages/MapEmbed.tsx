import { business } from "@/data/business";

/** Google Maps iframe; the browser loads it when it nears the screen. Coordinates are the verified listing's. */
export function MapEmbed() {
  return (
    <div className="relative rounded-3xl overflow-hidden bg-charcoal/5 aspect-[4/3]">
      <iframe
        title="Map showing Shri Sagar Xpress"
        src={business.links.mapEmbed}
        className="absolute inset-0 w-full h-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}
