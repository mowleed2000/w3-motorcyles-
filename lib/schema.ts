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
    alternateName: BUSINESS.alsoKnownAs,
    image: `${siteUrl()}${PHOTOS.shopfront.src}`,
    telephone: BUSINESS.mobileTel,
    url: siteUrl(),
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
    makesOffer: {
      "@type": "Offer",
      price: BUSINESS.motPrice.toFixed(2),
      priceCurrency: "GBP",
      description: "Maximum DVSA fee for a Class 1 or Class 2 motorcycle MOT. VAT is not charged on the test fee.",
      url: `${siteUrl()}/book`,
      itemOffered: {
        "@type": "Service",
        name: "Motorcycle MOT",
        serviceType: "MOT test",
        areaServed: "West London",
      },
    },
    description: `Motorcycle MOT, servicing and repairs at ${ADDRESS_ONE_LINE}.`,
  };
}
