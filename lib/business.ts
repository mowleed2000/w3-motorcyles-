/**
 * Facts used on the site. Each one is sourced in README.md.
 * Do not add prices, brands, or services that are not listed here.
 */

export const BUSINESS = {
  name: "W3 Motorcycles",
  alsoKnownAs: "West London Bikes & Scooters",
  category: "Motorcycle workshop",
  street: "12–14 The Vale",
  streetLine: "12–14 The Vale, Uxbridge Road",
  locality: "Acton",
  region: "London",
  postcode: "W3 7SB",
  country: "GB",
  lat: 51.506896,
  lng: -0.245965,
  mobileDisplay: "07747 987017",
  mobileTel: "+447747987017",
  landlineDisplay: "020 8743 9698",
  landlineTel: "+442087439698",
  rating: 4.6,
  reviewCount: 318,
  motPrice: 29.65,
  sidecarMotPrice: 37.8,
  vts: "S001762",
  vtsRegister: "February 2026",
  googleUrl:
    "https://www.google.com/maps/search/?api=1&query=W3+Motorcycles+12-14+The+Vale+Acton+London+W3+7SB",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=12-14%20The%20Vale%2C%20Acton%2C%20London%20W3%207SB",
  facebookUrl: "https://www.facebook.com/1499026887087137",
  govMotFeesUrl: "https://www.gov.uk/getting-an-mot/mot-test-fees",
  stationNote:
    "East Acton station on the Central line is about 0.6 miles away.",
} as const;

export const ADDRESS_ONE_LINE = `${BUSINESS.streetLine}, ${BUSINESS.locality}, ${BUSINESS.region} ${BUSINESS.postcode}`;

/** Google Business Profile hours, also listed the same way on ReviewBritain. Sunday closed. */
export const HOURS = [
  { weekday: 1, label: "Monday", open: "09:00", close: "18:00" },
  { weekday: 2, label: "Tuesday", open: "09:00", close: "18:00" },
  { weekday: 3, label: "Wednesday", open: "09:00", close: "18:00" },
  { weekday: 4, label: "Thursday", open: "09:00", close: "18:30" },
  { weekday: 5, label: "Friday", open: "09:00", close: "18:00" },
  { weekday: 6, label: "Saturday", open: "09:00", close: "15:00" },
  { weekday: 0, label: "Sunday", open: null, close: null },
] as const;

export type Weekday = (typeof HOURS)[number]["weekday"];

export function hoursFor(weekday: number) {
  return HOURS.find((row) => row.weekday === weekday) ?? null;
}

export function formatClock(hm: string) {
  const [hRaw, mRaw] = hm.split(":").map(Number);
  const suffix = hRaw >= 12 ? "pm" : "am";
  const hour = hRaw % 12 === 0 ? 12 : hRaw % 12;
  if (mRaw === 0) return `${hour}${suffix}`;
  return `${hour}:${String(mRaw).padStart(2, "0")}${suffix}`;
}

export function formatHoursRange(open: string | null, close: string | null) {
  if (!open || !close) return "Closed";
  return `${formatClock(open)}–${formatClock(close)}`;
}

export const PHOTOS = {
  workshop: {
    src: "/images/workshop.jpg",
    width: 1800,
    height: 1200,
    alt: "A mechanic working on a Suzuki motorcycle engine in a cluttered garage.",
    credit: "Mick Haupt",
    creditUrl: "https://www.pexels.com/photo/a-man-fixing-a-motorcycle-11890959/",
    licence: "Pexels",
  },
  engine: {
    src: "/images/engine.jpg",
    width: 1600,
    height: 1067,
    alt: "Greasy hands holding a motorcycle carburettor in a workshop.",
    credit: "Mick Haupt",
    creditUrl: "https://www.pexels.com/photo/close-up-shot-of-a-person-fixing-the-engine-of-a-motorcycle-11890960/",
    licence: "Pexels",
  },
  scooter: {
    src: "/images/scooter.jpg",
    width: 1600,
    height: 1069,
    alt: "A blue Vespa scooter parked at the edge of a street.",
    credit: "Wendy Wei",
    creditUrl: "https://www.pexels.com/photo/parked-blue-motor-scooter-1662556/",
    licence: "Pexels",
  },
} as const;
