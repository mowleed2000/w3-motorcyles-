import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  generateSlots,
  londonCivilToUtc,
  londonParts,
  MOT_CAPACITY,
  WORKSHOP_CAPACITY,
} from "./slots";

describe("London time", () => {
  it("keeps winter times on GMT", () => {
    assert.equal(londonCivilToUtc("2026-12-15", "09:00").toISOString(), "2026-12-15T09:00:00.000Z");
  });

  it("shifts summer times back an hour for BST", () => {
    assert.equal(londonCivilToUtc("2026-07-15", "09:00").toISOString(), "2026-07-15T08:00:00.000Z");
    assert.equal(londonParts(new Date("2026-07-15T08:00:00Z")).iso, "2026-07-15");
    assert.equal(londonParts(new Date("2026-07-15T08:00:00Z")).hour, 9);
  });
});

describe("opening hours", () => {
  const tuesdayMorning = new Date("2026-12-15T08:00:00Z");

  it("offers MOT slots every half hour and stops an hour before close", () => {
    const slots = generateSlots("mot", tuesdayMorning).filter((slot) => slot.date === "2026-12-15");
    assert.equal(slots[0]?.time, "09:00");
    assert.equal(slots.at(-1)?.time, "17:00");
    assert.equal(slots.every((slot) => slot.capacity === MOT_CAPACITY), true);
    assert.equal(slots.some((slot) => slot.time === "17:30"), false);
  });

  it("gives Thursday a later last MOT", () => {
    const slots = generateSlots("mot", tuesdayMorning).filter((slot) => slot.date === "2026-12-17");
    assert.equal(slots.at(-1)?.time, "17:30");
  });

  it("closes the MOT diary earlier on Saturday", () => {
    const slots = generateSlots("mot", tuesdayMorning).filter((slot) => slot.date === "2026-12-19");
    assert.equal(slots[0]?.time, "09:00");
    assert.equal(slots.at(-1)?.time, "14:00");
  });

  it("does not offer Sunday", () => {
    const slots = generateSlots("mot", tuesdayMorning).filter((slot) => slot.date === "2026-12-20");
    assert.equal(slots.length, 0);
  });

  it("drops Monday evening slots once the shop has shut", () => {
    const mondayNight = new Date("2026-12-14T23:23:00Z");
    const monday = generateSlots("mot", mondayNight).filter((slot) => slot.date === "2026-12-14");
    const tuesday = generateSlots("mot", mondayNight).filter((slot) => slot.date === "2026-12-15");
    assert.equal(monday.length, 0);
    assert.equal(tuesday[0]?.time, "09:00");
  });

  it("shares two workshop drop-offs and skips a late Saturday slot", () => {
    const slots = generateSlots("service", tuesdayMorning);
    const tuesday = slots.filter((slot) => slot.date === "2026-12-15").map((slot) => slot.time);
    const saturday = slots.filter((slot) => slot.date === "2026-12-19").map((slot) => slot.time);
    assert.deepEqual(tuesday, ["09:00", "10:30", "13:00", "15:00"]);
    assert.deepEqual(saturday, ["09:00", "10:30", "13:00"]);
    assert.equal(slots[0]?.capacity, WORKSHOP_CAPACITY);
  });

  it("hides a slot that starts inside the next hour", () => {
    const now = new Date("2026-12-15T08:01:00Z");
    const times = generateSlots("mot", now)
      .filter((slot) => slot.date === "2026-12-15")
      .map((slot) => slot.time);
    assert.equal(times.includes("09:00"), false);
    assert.equal(times[0], "09:30");
  });
});
