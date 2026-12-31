import Image from "next/image";
import Link from "next/link";
import { business, floorDescriptor, telHref } from "@/data/business";
import { images } from "@/data/media";
import { BackToTop } from "./BackToTop";

export function Footer() {
  const a = business.address.value;
  return (
    <footer className="bg-charcoal text-cream border-t border-cream/10">
      <div className="container py-14 grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-3" aria-label={`${business.name} home`}>
            <Image src={images.logo.src} alt="" width={56} height={56} className="rounded-lg" />
            <span className="font-display font-bold text-xl">Shri Sagar Xpress</span>
          </Link>
          <p className="mt-4 text-cream/70 max-w-xs">{business.tagline}</p>
          <p className="mt-3 text-sm text-yellow font-semibold">{floorDescriptor}</p>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-display font-bold mb-3">Explore</h2>
          <ul className="grid gap-2 text-cream/80">
            <li><Link href="/menu" className="inline-block py-1 hover:text-yellow">Menu</Link></li>
            <li><Link href="/gallery" className="inline-block py-1 hover:text-yellow">Gallery</Link></li>
            <li><Link href="/about" className="inline-block py-1 hover:text-yellow">About</Link></li>
            <li><Link href="/contact" className="inline-block py-1 hover:text-yellow">Contact</Link></li>
            <li><Link href="/menu#ground" className="inline-block py-1 hover:text-yellow">Ground floor · fast food menu</Link></li>
            <li><Link href="/menu#first" className="inline-block py-1 hover:text-yellow">First floor · dine-in menu</Link></li>
          </ul>
        </nav>

        <div>
          <h2 className="font-display font-bold mb-3">Find us</h2>
          <address className="not-italic text-cream/80 leading-relaxed">
            {a.roadHint}
            <br />
            {a.locality}, {a.city}
            <br />
            {a.region} {a.postalCode}
            <br />
            <span className="text-cream/50 text-sm">Plus code {a.plusCode}</span>
          </address>
          <a href={business.links.directions} target="_blank" rel="noopener noreferrer" className="inline-block mt-3 text-yellow font-semibold hover:underline">
            Open in Google Maps
          </a>
        </div>

        <div>
          <h2 className="font-display font-bold mb-3">Hours & contact</h2>
          <p className="text-cream/80">
            {business.hours.value.days}
            <br />
            {business.hours.value.display}
          </p>
          <a href={telHref} className="inline-block mt-3 text-yellow font-semibold hover:underline">
            {business.phone.value.display}
          </a>
          <br />
          <a href={business.links.instagram} target="_blank" rel="noopener noreferrer" className="inline-block mt-2 text-cream/80 hover:text-yellow">
            Instagram @shri_sagar_xpress
          </a>
        </div>
      </div>
      <div className="container pb-8 flex flex-wrap items-center justify-between gap-4 text-xs text-cream/50">
        <p>© {business.name}. Pure-veg restaurant near Bengaluru International Airport. <Link href="/privacy" className="underline hover:text-yellow">Privacy</Link></p>
        <BackToTop />
      </div>
    </footer>
  );
}
