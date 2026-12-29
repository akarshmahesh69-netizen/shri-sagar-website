import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBar } from "@/components/layout/MobileBar";
import { PageRail } from "@/components/layout/PageRail";
import { ScrollTopButton } from "@/components/layout/ScrollTopButton";
import { JsonLd } from "@/components/layout/JsonLd";
import { business } from "@/data/business";
import { heroSceneScript } from "@/lib/heroScenes";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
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

const NETLIFY_BADGE_FIX = `(function(){var o=new MutationObserver(function(){var s=document.querySelectorAll('body>script[src^="/.netlify/"]');for(var i=0;i<s.length;i++)document.head.appendChild(s[i]);});o.observe(document.documentElement,{childList:true,subtree:true});document.addEventListener("DOMContentLoaded",function(){o.takeRecords();var s=document.querySelectorAll('body>script[src^="/.netlify/"]');for(var i=0;i<s.length;i++)document.head.appendChild(s[i]);o.disconnect();});})();`;

export const viewport: Viewport = {
  themeColor: "#171715",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${bricolage.variable} ${manrope.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        {/* Sets html[data-hero] (time of day in India) before paint; see src/lib/heroScenes.ts. */}
        <script dangerouslySetInnerHTML={{ __html: heroSceneScript() }} />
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
        <JsonLd />
      </body>
    </html>
  );
}
