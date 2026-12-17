import type { Metadata, Viewport } from "next";
import { Fraunces, Outfit } from "next/font/google";
import Script from "next/script";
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
  themeColor: "#ffffff",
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
      "Motorcycle MOT testing, servicing and repairs at 12–14 The Vale, Acton. MOT £29.65.",
    locale: "en_GB",
    type: "website",
    images: [{ url: PHOTOS.logo.src, width: PHOTOS.logo.width, height: PHOTOS.logo.height, alt: PHOTOS.logo.alt }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${sans.variable} ${display.variable}`}>
      <body>
        <Script id="js-flag" strategy="beforeInteractive">
          {`document.documentElement.classList.add("js")`}
        </Script>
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
