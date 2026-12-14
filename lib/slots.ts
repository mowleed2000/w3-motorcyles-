import { HOURS, hoursFor } from "./business";

export type ServiceKind = "mot" | "service" | "repair";

export const MOT_INTERVAL_MINUTES = 30;
export const MOT_LAST_START_BEFORE_CLOSE = 60;
export const WORKSHOP_DROP_OFFS = ["09:00", "10:30", "13:00", "15:00"] as const;
export const WORKSHOP_MINUTES_BEFORE_CLOSE = 120;
export const NOTICE_MINUTES = 60;
export const BOOKING_WINDOW_DAYS = 42;
export const MOT_CAPACITY = 1;
export const WORKSHOP_CAPACITY = 2;

export type Slot = {
  date: string;
  time: string;
  resource: "mot" | "workshop";
  capacity: number;
};

export function resourceFor(service: ServiceKind): Slot["resource"] {
  return service === "mot" ? "mot" : "workshop";
}

export function capacityFor(service: ServiceKind) {
  return service === "mot" ? MOT_CAPACITY : WORKSHOP_CAPACITY;
}

type LondonParts = {
  iso: string;
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  weekday: number;
};

const WEEKDAY_INDEX: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

export function londonParts(date: Date): LondonParts {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    weekday: "short",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  const weekday = WEEKDAY_INDEX[get("weekday")];
  if (weekday === undefined) {
    throw new Error(`Unrecognised London weekday: ${get("weekday")}`);
  }
  const year = Number(get("year"));
  const month = Number(get("month"));
  const day = Number(get("day"));
  return {
    iso: `${get("year")}-${get("month")}-${get("day")}`,
    year,
    month,
    day,
    hour: Number(get("hour")),
    minute: Number(get("minute")),
    weekday,
  };
}

/** Interpret a London civil date and time as an absolute instant. */
export function londonCivilToUtc(isoDate: string, hm: string): Date {
  const [year, month, day] = isoDate.split("-").map(Number);
  const [hour, minute] = hm.split(":").map(Number);
  let utc = Date.UTC(year, month - 1, day, hour, minute, 0);
  const seen = londonParts(new Date(utc));
  const seenAsUtc = Date.UTC(seen.year, seen.month - 1, seen.day, seen.hour, seen.minute, 0);
  const intended = Date.UTC(year, month - 1, day, hour, minute, 0);
  utc -= seenAsUtc - intended;
  return new Date(utc);
}

export function addIsoDays(iso: string, days: number) {
  const [year, month, day] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

export function weekdayOf(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day)).getUTCDay();
}

function minutes(hm: string) {
  const [hour, minute] = hm.split(":").map(Number);
  return hour * 60 + minute;
}

function fromMinutes(total: number) {
  const hour = Math.floor(total / 60);
  const minute = total % 60;
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

/**
 * MOT: one ramp, a slot every 30 minutes. The last test starts an hour
 * before closing so it is finished before the shutters come down.
 * Service and repair: shared drop-off times, two bikes per time, and the
 * drop-off has to be at least two hours before close.
 * Nothing is offered inside the next hour, or on Sunday.
 */
export function generateSlots(service: ServiceKind, now = new Date()): Slot[] {
  const today = londonParts(now).iso;
  const earliest = now.getTime() + NOTICE_MINUTES * 60 * 1000;
  const resource = resourceFor(service);
  const capacity = capacityFor(service);
  const slots: Slot[] = [];

  for (let offset = 0; offset < BOOKING_WINDOW_DAYS; offset += 1) {
    const date = addIsoDays(today, offset);
    const hours = hoursFor(weekdayOf(date));
    if (!hours?.open || !hours.close) continue;

    const times =
      service === "mot" ? motTimes(hours.open, hours.close) : workshopTimes(hours.open, hours.close);

    for (const time of times) {
      if (londonCivilToUtc(date, time).getTime() < earliest) continue;
      slots.push({ date, time, resource, capacity });
    }
  }

  return slots;
}

function motTimes(open: string, close: string) {
  const start = minutes(open);
  const last = minutes(close) - MOT_LAST_START_BEFORE_CLOSE;
  const times: string[] = [];
  for (let cursor = start; cursor <= last; cursor += MOT_INTERVAL_MINUTES) {
    times.push(fromMinutes(cursor));
  }
  return times;
}

function workshopTimes(open: string, close: string) {
  const openMin = minutes(open);
  const closeMin = minutes(close);
  return WORKSHOP_DROP_OFFS.filter((time) => {
    const value = minutes(time);
    return value >= openMin && closeMin - value >= WORKSHOP_MINUTES_BEFORE_CLOSE;
  });
}

export function slotKey(date: string, time: string) {
  return `${date}|${time}`;
}

export { HOURS };
