import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, before, describe, it } from "node:test";
import { closeDb, createBooking, listOpenSlots } from "./db";

const base = {
  reg: "AB12 CDE",
  make: "Honda",
  model: "CB125F",
  rideable: true,
  notes: "",
  name: "Sam Taylor",
  phone: "07700 900123",
  email: "sam@example.com",
};

describe("stored bookings", () => {
  before(() => {
    const dir = mkdtempSync(path.join(tmpdir(), "w3-bookings-"));
    process.env.BOOKINGS_DB = path.join(dir, "bookings.sqlite");
    process.env.ADMIN_PASSWORD = "test-password";
    closeDb();
  });

  after(() => {
    closeDb();
  });

  const now = new Date("2026-12-15T08:00:00Z");

  it("rejects a second MOT in the same slot and keeps the first", () => {
    const first = createBooking(
      { ...base, service: "mot", serviceDetail: "Motorcycle MOT", date: "2026-12-15", time: "09:00" },
      now,
    );
    const second = createBooking(
      {
        ...base,
        name: "Alex Kim",
        email: "alex@example.com",
        reg: "LK22 ABC",
        service: "mot",
        serviceDetail: "Motorcycle MOT",
        date: "2026-12-15",
        time: "09:00",
      },
      now,
    );
    assert.equal(first.ok, true);
    assert.equal(second.ok, false);
    if (!second.ok) assert.equal(second.code, "slot_taken");
    const open = listOpenSlots("mot", now).filter((slot) => slot.date === "2026-12-15" && slot.time === "09:00");
    assert.equal(open.length, 0);
  });

  it("allows two workshop drop-offs and refuses a third", () => {
    const payload = (name: string, reg: string) => ({
      ...base,
      name,
      reg,
      email: `${name}@example.com`,
      service: "service",
      serviceDetail: "Interim service",
      date: "2026-12-15",
      time: "10:30",
    });
    const a = createBooking(payload("Jamie", "BD13 FGH"), now);
    const b = createBooking(payload("Priya", "CE14 JKL"), now);
    const c = createBooking(payload("Owen", "DF15 MNO"), now);
    assert.equal(a.ok, true);
    assert.equal(b.ok, true);
    assert.equal(c.ok, false);
  });

  it("does not let a workshop booking block the MOT ramp", () => {
    const repair = createBooking(
      {
        ...base,
        name: "Noah",
        reg: "EG16 PQR",
        email: "noah@example.com",
        service: "repair",
        serviceDetail: "Repair",
        notes: "Rear brake lever is soft.",
        date: "2026-12-16",
        time: "09:00",
      },
      now,
    );
    const mot = createBooking(
      {
        ...base,
        name: "Imani",
        reg: "FH17 STU",
        email: "imani@example.com",
        service: "mot",
        serviceDetail: "Motorcycle MOT",
        date: "2026-12-16",
        time: "09:00",
      },
      now,
    );
    assert.equal(repair.ok, true);
    assert.equal(mot.ok, true);
  });

  it("refuses Sunday and a bad registration", () => {
    const sunday = createBooking(
      { ...base, service: "mot", serviceDetail: "Motorcycle MOT", date: "2026-12-20", time: "10:00" },
      now,
    );
    const reg = createBooking(
      { ...base, reg: "!!!", service: "mot", serviceDetail: "Motorcycle MOT", date: "2026-12-16", time: "11:00" },
      now,
    );
    assert.equal(sunday.ok, false);
    assert.equal(reg.ok, false);
  });
});
