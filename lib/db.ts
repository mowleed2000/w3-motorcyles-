import { randomBytes } from "node:crypto";
import { mkdirSync } from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";
import { BUSINESS } from "./business";
import { capacityFor, generateSlots, resourceFor, type ServiceKind } from "./slots";
import { validateBooking, validateEnquiry, type BookingInput } from "./validate";

export type BookingRecord = BookingInput & {
  id: number;
  ref: string;
  resource: "mot" | "workshop";
  priceNote: string;
  status: "confirmed" | "cancelled";
  createdAt: string;
};

export type EnquiryRecord = {
  id: number;
  name: string;
  phone: string;
  email: string;
  message: string;
  createdAt: string;
};

type BookingRow = {
  id: number;
  ref: string;
  service: ServiceKind;
  service_detail: string;
  resource: "mot" | "workshop";
  reg: string;
  make: string;
  model: string;
  rideable: number;
  notes: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  email: string;
  price_note: string;
  status: "confirmed" | "cancelled";
  created_at: string;
};

let current: { file: string; db: Database.Database } | null = null;

export function databasePath() {
  return process.env.BOOKINGS_DB || path.join(process.cwd(), "data", "bookings.sqlite");
}

export function getDb() {
  const file = databasePath();
  if (current?.file === file) return current.db;
  if (current) current.db.close();
  mkdirSync(path.dirname(file), { recursive: true });
  const db = new Database(file);
  db.pragma("journal_mode = WAL");
  db.pragma("busy_timeout = 5000");
  db.exec(`
    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY,
      ref TEXT NOT NULL UNIQUE,
      service TEXT NOT NULL,
      service_detail TEXT NOT NULL,
      resource TEXT NOT NULL,
      reg TEXT NOT NULL,
      make TEXT NOT NULL,
      model TEXT NOT NULL,
      rideable INTEGER NOT NULL,
      notes TEXT NOT NULL DEFAULT '',
      date TEXT NOT NULL,
      time TEXT NOT NULL,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      price_note TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'confirmed',
      created_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_bookings_slot
      ON bookings(date, time, resource, status);
    CREATE TABLE IF NOT EXISTS enquiries (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
  `);
  current = { file, db };
  return db;
}

export function closeDb() {
  if (!current) return;
  current.db.close();
  current = null;
}

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

function makeRef(isoDate: string) {
  const [, month, day] = isoDate.split("-");
  const stamp = `${day}${MONTHS[Number(month) - 1]}`;
  const bytes = randomBytes(4);
  let tail = "";
  for (const byte of bytes) tail += ALPHABET[byte % ALPHABET.length];
  return `W3-${stamp}-${tail}`;
}

function priceNote(service: ServiceKind) {
  if (service === "mot") return `£${BUSINESS.motPrice.toFixed(2)} payable at the workshop. No VAT on the test fee.`;
  return "Quoted at the workshop before any work starts. Nothing is paid online.";
}

function rowToBooking(row: BookingRow): BookingRecord {
  return {
    id: row.id,
    ref: row.ref,
    service: row.service,
    serviceDetail: row.service_detail,
    resource: row.resource,
    reg: row.reg,
    make: row.make,
    model: row.model,
    rideable: row.rideable === 1,
    notes: row.notes,
    date: row.date,
    time: row.time,
    name: row.name,
    phone: row.phone,
    email: row.email,
    priceNote: row.price_note,
    status: row.status,
    createdAt: row.created_at,
  };
}

export function listOpenSlots(service: ServiceKind, now = new Date()) {
  const generated = generateSlots(service, now);
  if (generated.length === 0) return [];
  const resource = resourceFor(service);
  const rows = getDb()
    .prepare(
      `SELECT date, time, COUNT(*) AS n
       FROM bookings
       WHERE resource = ? AND status = 'confirmed' AND date >= ?
       GROUP BY date, time`,
    )
    .all(resource, generated[0].date) as { date: string; time: string; n: number }[];
  const taken = new Map(rows.map((row) => [`${row.date}|${row.time}`, row.n]));
  return generated
    .map((slot) => {
      const used = taken.get(`${slot.date}|${slot.time}`) ?? 0;
      return { ...slot, remaining: slot.capacity - used };
    })
    .filter((slot) => slot.remaining > 0);
}

export function createBooking(raw: unknown, now = new Date()) {
  const parsed = validateBooking(raw);
  if (!parsed.ok) return { ...parsed, code: "invalid" as const };
  const value = parsed.value;
  const match = generateSlots(value.service, now).find(
    (slot) => slot.date === value.date && slot.time === value.time,
  );
  if (!match) {
    return {
      ok: false as const,
      code: "invalid" as const,
      error: "That time is outside opening hours, already passed, or too soon. Pick another slot.",
    };
  }

  const db = getDb();
  const count = db.prepare(
    `SELECT COUNT(*) AS n FROM bookings
     WHERE date = ? AND time = ? AND resource = ? AND status = 'confirmed'`,
  );
  const insert = db.prepare(
    `INSERT INTO bookings (
      ref, service, service_detail, resource, reg, make, model, rideable, notes,
      date, time, name, phone, email, price_note, status, created_at
    ) VALUES (
      @ref, @service, @serviceDetail, @resource, @reg, @make, @model, @rideable, @notes,
      @date, @time, @name, @phone, @email, @priceNote, 'confirmed', @createdAt
    )`,
  );

  for (let attempt = 0; attempt < 5; attempt += 1) {
    const ref = makeRef(value.date);
    db.exec("BEGIN IMMEDIATE");
    try {
      const used = (count.get(value.date, value.time, match.resource) as { n: number }).n;
      if (used >= capacityFor(value.service)) {
        db.exec("ROLLBACK");
        return {
          ok: false as const,
          code: "slot_taken" as const,
          error: "That time has just been taken. Pick another slot.",
        };
      }
      const createdAt = new Date().toISOString();
      const info = insert.run({
        ref,
        service: value.service,
        serviceDetail: value.serviceDetail,
        resource: match.resource,
        reg: value.reg,
        make: value.make,
        model: value.model,
        rideable: value.rideable ? 1 : 0,
        notes: value.notes,
        date: value.date,
        time: value.time,
        name: value.name,
        phone: value.phone,
        email: value.email,
        priceNote: priceNote(value.service),
        createdAt,
      });
      db.exec("COMMIT");
      const row = db.prepare("SELECT * FROM bookings WHERE id = ?").get(info.lastInsertRowid) as BookingRow;
      return { ok: true as const, booking: rowToBooking(row) };
    } catch (error) {
      try {
        db.exec("ROLLBACK");
      } catch {
        /* already closed */
      }
      const code = error && typeof error === "object" && "code" in error ? String(error.code) : "";
      if (code.includes("SQLITE_CONSTRAINT") && attempt < 4) continue;
      throw error;
    }
  }
  return { ok: false as const, code: "invalid" as const, error: "Could not save the booking. Try again." };
}

export function listBookings(): BookingRecord[] {
  const rows = getDb().prepare("SELECT * FROM bookings ORDER BY date ASC, time ASC, id DESC").all() as BookingRow[];
  return rows.map(rowToBooking);
}

export function cancelBooking(id: number) {
  const info = getDb()
    .prepare("UPDATE bookings SET status = 'cancelled' WHERE id = ? AND status = 'confirmed'")
    .run(id);
  return info.changes > 0;
}

export function createEnquiry(raw: unknown) {
  const parsed = validateEnquiry(raw);
  if (!parsed.ok) return parsed;
  const createdAt = new Date().toISOString();
  const info = getDb()
    .prepare(
      `INSERT INTO enquiries (name, phone, email, message, created_at)
       VALUES (@name, @phone, @email, @message, @createdAt)`,
    )
    .run({ ...parsed.value, createdAt });
  return {
    ok: true as const,
    enquiry: { id: Number(info.lastInsertRowid), ...parsed.value, createdAt },
  };
}

export function listEnquiries(): EnquiryRecord[] {
  return getDb()
    .prepare("SELECT id, name, phone, email, message, created_at AS createdAt FROM enquiries ORDER BY id DESC")
    .all() as EnquiryRecord[];
}
