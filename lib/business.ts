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
  logo: {
    src: "/images/logo.png",
    width: 1080,
    height: 1080,
    alt: "W3 Motorcycles logo: a yellow circle with a grey W, a lime-green 3, and MOTORCYCLES underneath.",
  },
  shopfront: {
    src: "/images/shopfront.webp",
    width: 1440,
    height: 1080,
    alt: "The W3 Motorcycles shopfront on The Vale: yellow fascia, the DVSA vehicle testing station sign, and bikes in the window.",
  },
  earlier: {
    src: "/images/earlier-frontage.webp",
    width: 1360,
    height: 1020,
    alt: "The earlier West London Bikes & Scooters frontage, with scooters outside and an MOT while you wait banner.",
  },
} as const;

/** Small files, about 100 pixels wide. Display them at thumbnail size only. */
export const WINDOW_BIKES = [
  { src: "/images/bikes/ktm.jpg", width: 101, height: 84, alt: "Orange KTM RC in the shop" },
  { src: "/images/bikes/scooter.jpg", width: 101, height: 126, alt: "Blue scooter with L-plates in the shop" },
  { src: "/images/bikes/fazer.jpg", width: 101, height: 72, alt: "Red Yamaha Fazer in the shop" },
  { src: "/images/bikes/bandit.jpg", width: 101, height: 72, alt: "Red Suzuki Bandit in the shop" },
  { src: "/images/bikes/race.webp", width: 136, height: 135, alt: "A race bike on the workshop floor" },
] as const;
