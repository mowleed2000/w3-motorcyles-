import { BUSINESS } from "./business";
import { addIsoDays, BOOKING_WINDOW_DAYS, generateSlots, londonParts, type ServiceKind, type Slot } from "./slots";
import { validateBooking, validateEnquiry, type BookingInput } from "./validate";

const KEY = "w3-demo-diary-v1";

export type DemoBooking = BookingInput & {
  id: number;
  ref: string;
  resource: "mot" | "workshop";
  priceNote: string;
  status: "confirmed" | "cancelled";
  createdAt: string;
};

export type DemoEnquiry = {
  id: number;
  name: string;
  phone: string;
  email: string;
  message: string;
  createdAt: string;
};

type Diary = { bookings: DemoBooking[]; enquiries: DemoEnquiry[] };

function empty(): Diary {
  return { bookings: [], enquiries: [] };
}

export function readDiary(): Diary {
  if (typeof window === "undefined") return empty();
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return empty();
    const parsed = JSON.parse(raw) as Diary;
    return {
      bookings: Array.isArray(parsed.bookings) ? parsed.bookings : [],
      enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
    };
  } catch {
    return empty();
  }
}

function writeDiary(diary: Diary) {
  window.localStorage.setItem(KEY, JSON.stringify(diary));
}

export function priceNote(service: ServiceKind) {
  if (service === "mot") return `£${BUSINESS.motPrice.toFixed(2)} payable at the workshop. No VAT on the test fee.`;
  return "Quoted at the workshop before any work starts. Nothing is paid online.";
}

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function makeRef(isoDate: string) {
  const [, month, day] = isoDate.split("-");
  const bytes = new Uint8Array(4);
  crypto.getRandomValues(bytes);
  let tail = "";
  for (const byte of bytes) tail += ALPHABET[byte % ALPHABET.length];
  return `W3-${day}${MONTHS[Number(month) - 1]}-${tail}`;
}

export function openDemoSlots(service: ServiceKind, now = new Date()) {
  const today = londonParts(now).iso;
  const generated = generateSlots(service, now);
  const taken = readDiary().bookings.filter((booking) => booking.status === "confirmed");
  const slots = generated
    .map((slot) => {
      const used = taken.filter(
        (booking) => booking.date === slot.date && booking.time === slot.time && booking.resource === slot.resource,
      ).length;
      return { ...slot, remaining: slot.capacity - used };
    })
    .filter((slot) => slot.remaining > 0);
  return {
    timezone: "Europe/London",
    today,
    until: addIsoDays(today, BOOKING_WINDOW_DAYS - 1),
    slots,
  };
}

export function createDemoBooking(raw: unknown, now = new Date()) {
  const parsed = validateBooking(raw);
  if (!parsed.ok) return { ...parsed, code: "invalid" as const };
  const value = parsed.value;
  const match = generateSlots(value.service, now).find((slot) => slot.date === value.date && slot.time === value.time);
  if (!match) {
    return {
      ok: false as const,
      code: "invalid" as const,
      error: "That time is outside opening hours, already passed, or too soon. Pick another slot.",
    };
  }
  const diary = readDiary();
  const used = diary.bookings.filter(
    (booking) =>
      booking.status === "confirmed" &&
      booking.date === value.date &&
      booking.time === value.time &&
      booking.resource === match.resource,
  ).length;
  if (used >= match.capacity) {
    return {
      ok: false as const,
      code: "slot_taken" as const,
      error: "That time has just been taken. Pick another slot.",
    };
  }
  const booking: DemoBooking = {
    ...value,
    id: Date.now(),
    ref: makeRef(value.date),
    resource: match.resource,
    priceNote: priceNote(value.service),
    status: "confirmed",
    createdAt: new Date().toISOString(),
  };
  diary.bookings.push(booking);
  writeDiary(diary);
  return { ok: true as const, booking };
}

export function cancelDemoBooking(id: number) {
  const diary = readDiary();
  const booking = diary.bookings.find((item) => item.id === id && item.status === "confirmed");
  if (!booking) return false;
  booking.status = "cancelled";
  writeDiary(diary);
  return true;
}

export function createDemoEnquiry(raw: unknown) {
  const parsed = validateEnquiry(raw);
  if (!parsed.ok) return parsed;
  const diary = readDiary();
  diary.enquiries.unshift({
    id: Date.now(),
    ...parsed.value,
    createdAt: new Date().toISOString(),
  });
  writeDiary(diary);
  return { ok: true as const };
}

export type OpenSlot = Slot & { remaining: number };
