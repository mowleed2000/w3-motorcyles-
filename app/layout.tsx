import type { Metadata, Viewport } from "next";
import { Fraunces, Outfit } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { MobileBar, SiteHeader } from "@/components/SiteHeader";
import { BUSINESS } from "@/lib/business";
import { localBusinessJsonLd, siteUrl } from "@/lib/schema";
import "./globals.css";

const sans = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#1b3330",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "Motorcycle MOT in Acton, W3 | W3 Motorcycles",
    template: "%s",
  },
  description:
    "Book a Class 1 or 2 motorcycle MOT, service or repair at W3 Motorcycles, 12–14 The Vale, Acton, London W3 7SB. MOT £29.65. 4.6 from 318 Google reviews.",
  applicationName: BUSINESS.name,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Motorcycle MOT in Acton, W3 | W3 Motorcycles",
    description:
      "Workshop on The Vale, Acton. Motorcycle MOTs at the DVSA maximum of £29.65, plus servicing and repairs. Book a slot online.",
    locale: "en_GB",
    type: "website",
    images: [{ url: "/images/workshop.jpg", width: 1800, height: 1200, alt: "Mechanic working on a motorcycle engine" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${sans.variable} ${display.variable}`}>
      <body>
        <a className="skip" href="#content">
          Skip to content
        </a>
        <SiteHeader />
        <main id="content">{children}</main>
        <SiteFooter />
        <MobileBar />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd()) }} />
      </body>
    </html>
  );
}
