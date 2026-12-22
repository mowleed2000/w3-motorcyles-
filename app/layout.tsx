import type { Metadata, Viewport } from "next";
import { Fraunces, Outfit } from "next/font/google";
import Script from "next/script";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { MobileBar, SiteHeader } from "@/components/SiteHeader";
import { BUSINESS } from "@/lib/business";
import { localBusinessJsonLd, publicBasePath, siteOrigin } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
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

const base = publicBasePath();

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

const home = pageMeta({
  title: "Motorcycle MOT in Acton, W3 | W3 Motorcycles",
  description:
    "Book a Class 1 or 2 motorcycle MOT, service or repair at W3 Motorcycles, 12–14 The Vale, Acton, London W3 7SB. MOT £29.65. 4.6 from 318 Google reviews.",
  path: "/",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin()),
  title: {
    default: "Motorcycle MOT in Acton, W3 | W3 Motorcycles",
    template: "%s",
  },
  description: home.description ?? undefined,
  applicationName: BUSINESS.name,
  alternates: home.alternates,
  openGraph: home.openGraph,
  twitter: home.twitter,
  manifest: `${base}/manifest.webmanifest`,
  icons: {
    icon: [{ url: `${base}/favicon.ico` }],
    apple: [{ url: `${base}/apple-touch-icon.png`, sizes: "180x180" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${sans.variable} ${display.variable}`}>
      <head>
        <meta name="color-scheme" content="light" />
      </head>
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
        <JsonLd data={localBusinessJsonLd()} />
      </body>
    </html>
  );
}
