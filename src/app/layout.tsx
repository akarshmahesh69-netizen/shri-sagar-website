import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBar } from "@/components/layout/MobileBar";
import { PageRail } from "@/components/layout/PageRail";
import { ScrollTopButton } from "@/components/layout/ScrollTopButton";
import { ShineOnScreen } from "@/components/layout/ShineOnScreen";
import { WarmPages } from "@/components/layout/WarmPages";
import { images } from "@/data/media";
import { JsonLd } from "@/components/layout/JsonLd";
import { Analytics } from "@/components/layout/Analytics";
import { business } from "@/data/business";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  // Only the optical-size axis is used (globals.css sets "wdth" 100, the default); the width axis
  // made the font file about twice as big.
  axes: ["opsz"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  title: {
    default: `${business.name} · Restaurant near Bengaluru Airport`,
    template: `%s · ${business.name}`,
  },
  description:
    "Pure-veg South Indian, North Indian and chaat near Kempegowda International Airport, Bengaluru. Fast food and self-service on the ground floor, a relaxed dine-in restaurant on the first floor. Open daily 6 AM to 11:55 PM.",
  keywords: [
    "restaurant near Bengaluru airport",
    "veg restaurant Airport Road Bengaluru",
    "dosa near Kempegowda airport",
    "Shri Sagar Xpress",
    "breakfast near Bangalore airport",
  ],
  openGraph: {
    type: "website",
    siteName: business.name,
    title: `${business.name} · Closer to the airport, closer to great taste`,
    description:
      "Self-service on the ground floor, dine-in on the first floor. Fresh dosas, idlis, North Indian gravies and chaat near Bengaluru Airport.",
    // Link previews (WhatsApp, Instagram, Google) show the restaurant's own logo, as in the header.
    images: [{ url: "/og-logo.jpg", width: 1200, height: 630, alt: "Shri Sagar Xpress logo" }],
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", images: ["/og-logo.jpg"] },
  icons: {
    // favicon.ico is added automatically from src/app; this adds the larger logo for Google and phones.
    icon: [{ url: "/icon.png", type: "image/png", sizes: "192x192" }],
    apple: [{ url: "/apple-icon.png", sizes: "180x180" }],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

// 0) removes the comment (and line break) Netlify inserts into <head>: React cannot match it and errors;
// 1) moves Netlify's badge script from the end of <body> into <head>;
// 2) holds back the badge frame that script adds to <body> until the page has loaded and React is done,
//    then adds it as normal. Only elements with Netlify's own frame ids are affected.
const NETLIFY_BADGE_FIX = `(function(){for(var n=document.head.firstChild;n;){var x=n.nextSibling;if(n.nodeType===8||(n.nodeType===3&&!n.data.trim()))n.remove();n=x;}var move=function(){var b=document.body,s=document.querySelectorAll('body>script[src^="/.netlify/"]');for(var i=0;i<s.length;i++){var t=s[i].nextSibling;document.head.appendChild(s[i]);if(t&&t.nodeType===3&&!t.data.trim())t.remove();}if(s.length)moved=true;if(moved&&b&&b.lastChild&&b.lastChild.nodeType===3&&!b.lastChild.data.trim())b.lastChild.remove();},moved=false;var o=new MutationObserver(move);o.observe(document.documentElement,{childList:true,subtree:true});document.addEventListener("DOMContentLoaded",function(){move();o.disconnect();});var add=Node.prototype.appendChild,held=[],ready=false;Node.prototype.appendChild=function(n){if(!ready&&this===document.body&&n&&/^nl-(badge|hud)-frame$/.test(n.id||"")){held.push(n);return n;}return add.call(this,n);};addEventListener("load",function(){setTimeout(function(){ready=true;Node.prototype.appendChild=add;for(var i=0;i<held.length;i++)document.body.appendChild(held[i]);},1500);});})();`;

export const viewport: Viewport = {
  themeColor: "#171715",
  width: "device-width",
  initialScale: 1,
  // Lets env(safe-area-inset-bottom) report the iPhone home-indicator strip, so the bottom
  // action bar sits above it instead of in the edge zone where Safari takes the first tap.
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${bricolage.variable} ${manrope.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        {/* Netlify's free plan appends its badge script after </html>, so the browser puts it at the end of
            <body>. React then sees a node it did not render and rebuilds the whole page (error #418).
            Moving that one script into <head> as it arrives keeps <body> exactly as React rendered it. */}
        <script dangerouslySetInnerHTML={{ __html: NETLIFY_BADGE_FIX }} />
      </head>
      <body className="min-h-full flex flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] btn btn-primary btn-sm"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer />
        <MobileBar />
        <PageRail />
        <ScrollTopButton />
        <Analytics />
        <ShineOnScreen />
        <WarmPages
          photos={{
            "/menu": images.dosaCrisp.src,
            "/gallery": images.firstArches.src,
            "/about": images.frontLandscape.src,
            "/contact": images.frontEveningLandscape.src,
          }}
        />
        <JsonLd />
      </body>
    </html>
  );
}
