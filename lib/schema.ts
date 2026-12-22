import { ADDRESS_ONE_LINE, BUSINESS, HOURS, PHOTOS } from "./business";

export function siteOrigin() {
  return (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
}

export function publicBasePath() {
  return process.env.NEXT_PUBLIC_BASE_PATH || "";
}

export function siteUrl() {
  return `${siteOrigin()}${publicBasePath()}`;
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "MotorcycleRepair",
    name: BUSINESS.name,
    image: `${siteUrl()}${PHOTOS.shopfront.src}`,
    telephone: BUSINESS.mobileTel,
    url: `${siteUrl()}/`,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.streetLine,
      addressLocality: BUSINESS.locality,
      addressRegion: BUSINESS.region,
      postalCode: BUSINESS.postcode,
      addressCountry: BUSINESS.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.lat,
      longitude: BUSINESS.lng,
    },
    hasMap: BUSINESS.googleUrl,
    sameAs: [BUSINESS.facebookUrl, BUSINESS.googleUrl],
    areaServed: ["Acton", "East Acton", "Ealing", "Shepherd's Bush", "West London"],
    priceRange: "£",
    currenciesAccepted: "GBP",
    paymentAccepted: "Cash, card at the workshop",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: String(BUSINESS.rating),
      reviewCount: String(BUSINESS.reviewCount),
      bestRating: "5",
      worstRating: "1",
    },
    openingHoursSpecification: HOURS.filter((row) => row.open && row.close).map((row) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: row.label,
      opens: row.open,
      closes: row.close,
    })),
    makesOffer: [
      {
        "@type": "Offer",
        price: BUSINESS.motPrice.toFixed(2),
        priceCurrency: "GBP",
        description: "Motorcycle MOT test. The fee is paid at the workshop. VAT is not charged on the test fee.",
        url: `${siteUrl()}/book/`,
        itemOffered: {
          "@type": "Service",
          name: "Motorcycle MOT",
          serviceType: "MOT test",
          areaServed: "West London",
        },
      },
      {
        "@type": "Offer",
        price: BUSINESS.sidecarMotPrice.toFixed(2),
        priceCurrency: "GBP",
        description: "Motorcycle MOT with a sidecar. The fee is paid at the workshop.",
        url: `${siteUrl()}/book/`,
        itemOffered: {
          "@type": "Service",
          name: "Motorcycle MOT with sidecar",
          serviceType: "MOT test",
          areaServed: "West London",
        },
      },
    ],
    description: `Motorcycle MOT, servicing and repairs at ${ADDRESS_ONE_LINE}.`,
  };
}
