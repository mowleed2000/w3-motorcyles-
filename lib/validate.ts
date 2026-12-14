import type { ServiceKind } from "./slots";

export const SERVICE_DETAILS: Record<ServiceKind, readonly string[]> = {
  mot: ["Motorcycle MOT"],
  service: ["Have a look and advise", "Interim service", "Major service"],
  repair: ["Repair"],
};

export type BookingInput = {
  service: ServiceKind;
  serviceDetail: string;
  reg: string;
  make: string;
  model: string;
  rideable: boolean;
  notes: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  email: string;
};

const SERVICES = new Set<ServiceKind>(["mot", "service", "repair"]);

function text(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export function normaliseReg(input: string) {
  const value = input.toUpperCase().replace(/\s+/g, "");
  if (!/^[A-Z0-9]{2,8}$/.test(value)) return null;
  return value;
}

export function normalisePhone(input: string) {
  const trimmed = input.trim();
  const plus = trimmed.startsWith("+");
  const digits = trimmed.replace(/\D/g, "");
  if (plus) {
    if (digits.length < 10 || digits.length > 15) return null;
    return `+${digits}`;
  }
  if (digits.length < 10 || digits.length > 12) return null;
  return digits;
}

function cleanLine(input: string, max: number) {
  return input.replace(/\s+/g, " ").trim().slice(0, max);
}

export function validateBooking(raw: unknown): { ok: true; value: BookingInput } | { ok: false; error: string } {
  if (!raw || typeof raw !== "object") return { ok: false, error: "The booking was empty." };
  const body = raw as Record<string, unknown>;
  const service = text(body.service) as ServiceKind;
  if (!SERVICES.has(service)) return { ok: false, error: "Choose an MOT, a service, or a repair." };

  const serviceDetail = cleanLine(text(body.serviceDetail), 80);
  if (!SERVICE_DETAILS[service].includes(serviceDetail)) {
    return { ok: false, error: "Choose what you need done." };
  }

  const reg = normaliseReg(text(body.reg));
  if (!reg) {
    return { ok: false, error: "Enter the registration with letters and numbers only, for example AB12 CDE." };
  }
  const make = cleanLine(text(body.make), 40);
  const model = cleanLine(text(body.model), 40);
  if (make.length < 2) return { ok: false, error: "Enter the make of the bike." };
  if (model.length < 1) return { ok: false, error: "Enter the model." };

  if (body.rideable !== true && body.rideable !== false) {
    return { ok: false, error: "Tell us whether the bike can be ridden here." };
  }

  const notes = text(body.notes).replace(/\s+/g, " ").trim().slice(0, 800);
  if (service === "repair" && notes.length < 8) {
    return { ok: false, error: "Describe the fault in a sentence or two." };
  }
  if (body.rideable === false && notes.length < 8) {
    return { ok: false, error: "If it cannot be ridden here, tell us where it is and what is wrong." };
  }

  const date = text(body.date);
  const time = text(body.time);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(time)) {
    return { ok: false, error: "Choose a date and a time." };
  }

  const name = cleanLine(text(body.name), 80);
  if (name.length < 2 || !/[a-z]/i.test(name)) return { ok: false, error: "Enter your name." };

  const phone = normalisePhone(text(body.phone));
  if (!phone) return { ok: false, error: "Enter a phone number we can ring, including the dialling code." };

  const email = text(body.email).toLowerCase();
  if (email.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "Enter an email address." };
  }

  return {
    ok: true,
    value: {
      service,
      serviceDetail,
      reg,
      make,
      model,
      rideable: body.rideable,
      notes,
      date,
      time,
      name,
      phone,
      email,
    },
  };
}

export function validateEnquiry(raw: unknown) {
  if (!raw || typeof raw !== "object") return { ok: false as const, error: "The message was empty." };
  const body = raw as Record<string, unknown>;
  const name = cleanLine(text(body.name), 80);
  const message = text(body.message).trim().slice(0, 2000);
  const phone = normalisePhone(text(body.phone));
  const email = text(body.email).toLowerCase();
  if (name.length < 2) return { ok: false as const, error: "Enter your name." };
  if (!phone) return { ok: false as const, error: "Enter a phone number we can ring." };
  if (email.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false as const, error: "Enter an email address." };
  }
  if (message.length < 8) return { ok: false as const, error: "Write a short message." };
  return { ok: true as const, value: { name, phone, email, message } };
}
