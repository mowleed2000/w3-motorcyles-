import type { Metadata, Viewport } from "next";
import { Fraunces, Outfit } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { MobileBar, SiteHeader } from "@/components/SiteHeader";
import { BUSINESS, PHOTOS } from "@/lib/business";
import { localBusinessJsonLd, siteOrigin } from "@/lib/schema";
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
  themeColor: "#5F6062",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin()),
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
    images: [{ url: PHOTOS.logo.src, width: PHOTOS.logo.width, height: PHOTOS.logo.height, alt: PHOTOS.logo.alt }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${sans.variable} ${display.variable}`}>
      <body>
        <a className="skip" href="#content">
          Skip to content
        </a>
        {process.env.NEXT_PUBLIC_DEMO_MODE === "1" ? (
          <p className="demo-banner">
            Demo preview. Bookings stay in this browser and are not sent to the workshop. The same
            repository still has the server diary and the staff desk for a real deployment.
          </p>
        ) : null}
        <SiteHeader />
        <main id="content">{children}</main>
        <SiteFooter />
        <MobileBar />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd()) }} />
      </body>
    </html>
  );
}
