"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ADDRESS_ONE_LINE, BUSINESS, formatHoursRange, HOURS } from "@/lib/business";
import { createDemoBooking, openDemoSlots } from "@/lib/demo-store";
import { formatClock, formatLongDate, formatMoney } from "@/lib/format";
import { SERVICE_DETAILS } from "@/lib/validate";

const isDemo = process.env.NEXT_PUBLIC_DEMO_MODE === "1";

type ServiceKind = "mot" | "service" | "repair";

type Slot = { date: string; time: string; remaining: number; capacity: number };

type Booking = {
  ref: string;
  service: ServiceKind;
  serviceDetail: string;
  reg: string;
  make: string;
  model: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  email: string;
  priceNote: string;
  rideable: boolean;
};

const STEPS = ["Service", "Bike", "Time", "Details"];

const SERVICE_COPY: Record<ServiceKind, { title: string; text: string; price: string }> = {
  mot: {
    title: "MOT",
    text: "Class 1 or 2, while you wait. About 45 minutes. One bike on the ramp at a time.",
    price: formatMoney(BUSINESS.motPrice),
  },
  service: {
    title: "Service",
    text: "Drop the bike off. Oil, brakes, chain and whatever it is due. The price comes before the work.",
    price: "Quoted first",
  },
  repair: {
    title: "Repair",
    text: "Tell us the fault. We look at it and ring you before anything is taken apart for money.",
    price: "Quoted first",
  },
};

function monthLabel(isoMonth: string) {
  const [year, month] = isoMonth.split("-").map(Number);
  return new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(year, month - 1, 1)),
  );
}

function monthGrid(isoMonth: string) {
  const [year, month] = isoMonth.split("-").map(Number);
  const first = new Date(Date.UTC(year, month - 1, 1));
  const offset = (first.getUTCDay() + 6) % 7;
  const days = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const cells: (string | null)[] = Array.from({ length: offset }, () => null);
  for (let day = 1; day <= days; day += 1) {
    cells.push(`${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`);
  }
  return cells;
}

export function BookingWizard() {
  const params = useSearchParams();
  const initial = params.get("service");
  const [step, setStep] = useState(1);
  const [service, setService] = useState<ServiceKind | "">(
    initial === "mot" || initial === "service" || initial === "repair" ? initial : "",
  );
  const [serviceDetail, setServiceDetail] = useState(initial === "mot" ? "Motorcycle MOT" : "");
  const [reg, setReg] = useState("");
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [rideable, setRideable] = useState<"" | "yes" | "no">("");
  const [notes, setNotes] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [slots, setSlots] = useState<Slot[]>([]);
  const [today, setToday] = useState("");
  const [until, setUntil] = useState("");
  const [slotsError, setSlotsError] = useState("");
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [diaryTick, setDiaryTick] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [booking, setBooking] = useState<Booking | null>(null);
  const [month, setMonth] = useState("");

  useEffect(() => {
    if (!service) return;
    if (isDemo) {
      const data = openDemoSlots(service);
      setSlots(data.slots);
      setToday(data.today);
      setUntil(data.until);
      setMonth((current) => current || data.today.slice(0, 7));
      setLoadingSlots(false);
      setSlotsError("");
      return;
    }
    const controller = new AbortController();
    setLoadingSlots(true);
    setSlotsError("");
    fetch(`/api/slots?service=${service}`, { signal: controller.signal })
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Could not load times.");
        setSlots(data.slots);
        setToday(data.today);
        setUntil(data.until);
        setMonth((current) => current || data.today.slice(0, 7));
      })
      .catch((reason: unknown) => {
        if (reason instanceof DOMException && reason.name === "AbortError") return;
        setSlotsError("The diary did not load. Refresh the page, or call the shop.");
      })
      .finally(() => setLoadingSlots(false));
    return () => controller.abort();
  }, [service, diaryTick]);

  const byDate = useMemo(() => {
    const map = new Map<string, Slot[]>();
    for (const slot of slots) {
      const list = map.get(slot.date) ?? [];
      list.push(slot);
      map.set(slot.date, list);
    }
    return map;
  }, [slots]);

  const months = useMemo(() => {
    if (!today || !until) return [];
    const list: string[] = [];
    let cursor = today.slice(0, 7);
    const end = until.slice(0, 7);
    while (cursor <= end) {
      list.push(cursor);
      const [year, mon] = cursor.split("-").map(Number);
      const next = mon === 12 ? `${year + 1}-01` : `${year}-${String(mon + 1).padStart(2, "0")}`;
      cursor = next;
    }
    return list;
  }, [today, until]);

  function chooseService(next: ServiceKind) {
    setService(next);
    setServiceDetail(next === "mot" ? "Motorcycle MOT" : next === "repair" ? "Repair" : "");
    setDate("");
    setTime("");
    setError("");
  }

  function canLeave(current: number) {
    if (current === 1) return Boolean(service && serviceDetail);
    if (current === 2) return Boolean(reg.trim() && make.trim() && model.trim() && rideable);
    if (current === 3) return Boolean(date && time);
    return true;
  }

  async function submit() {
    setSubmitting(true);
    setError("");
    const payload = {
      service,
      serviceDetail,
      reg,
      make,
      model,
      rideable: rideable === "yes",
      notes,
      date,
      time,
      name,
      phone,
      email,
    };
    if (isDemo) {
      const result = createDemoBooking(payload);
      setSubmitting(false);
      if (!result.ok) {
        setError(result.error);
        if (result.code === "slot_taken") {
          setTime("");
          setStep(3);
          setDiaryTick((value) => value + 1);
        }
        return;
      }
      setBooking(result.booking);
      setDiaryTick((value) => value + 1);
      setStep(5);
      return;
    }
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error || "The booking was not saved.");
        if (data.code === "slot_taken") {
          setTime("");
          setStep(3);
          const fresh = await fetch(`/api/slots?service=${service}`);
          const body = await fresh.json();
          if (fresh.ok) setSlots(body.slots);
        }
        return;
      }
      setBooking(data.booking);
      setStep(5);
    } catch {
      setError("The booking was not saved. Check your connection, or call the shop.");
    } finally {
      setSubmitting(false);
    }
  }

  if (booking && step === 5) {
    return (
      <section className="confirm" aria-live="polite">
        <p className="kicker">Booked</p>
        <h2>You’re in the diary.</h2>
        <p className="ref">{booking.ref}</p>
        <p>
          {booking.serviceDetail} for {booking.make} {booking.model}, {booking.reg}, on{" "}
          {formatLongDate(booking.date)} at {formatClock(booking.time)}.
        </p>
        <p>{booking.priceNote}</p>
        <p>
          {isDemo
            ? "Demo only. This reference is saved in this browser and has not been sent to the workshop."
            : "This page does not email you or the workshop."}{" "}
          Keep the reference. If you need the shop to see it, ring {BUSINESS.mobileDisplay}. Come to{" "}
          {ADDRESS_ONE_LINE}.
        </p>
        {!booking.rideable ? (
          <p>You said the bike cannot be ridden here. The shop will ring before anyone promises to collect it.</p>
        ) : null}
        <p>
          <a className="btn btn-primary" href={`tel:${BUSINESS.mobileTel}`}>
            Call the workshop
          </a>
        </p>
      </section>
    );
  }

  const daySlots = date ? byDate.get(date) ?? [] : [];

  return (
    <div className="wizard">
      <ol className="steps">
        {STEPS.map((label, index) => {
          const number = index + 1;
          return (
            <li key={label} className={step === number ? "is-current" : step > number ? "is-done" : ""}>
              <button type="button" disabled={number > step} onClick={() => number < step && setStep(number)}>
                <span>{number}</span>
                {label}
              </button>
            </li>
          );
        })}
      </ol>

      {step === 1 ? (
        <fieldset className="panel">
          <legend>What do you need?</legend>
          <div className="choice-grid">
            {(Object.keys(SERVICE_COPY) as ServiceKind[]).map((key) => (
              <button
                key={key}
                type="button"
                className={service === key ? "choice is-selected" : "choice"}
                onClick={() => chooseService(key)}
              >
                <span>{SERVICE_COPY[key].price}</span>
                <strong>{SERVICE_COPY[key].title}</strong>
                <em>{SERVICE_COPY[key].text}</em>
              </button>
            ))}
          </div>
          {service === "service" ? (
            <label className="field">
              What sort of service?
              <select value={serviceDetail} onChange={(event) => setServiceDetail(event.target.value)}>
                <option value="">Choose one</option>
                {SERVICE_DETAILS.service.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
          ) : null}
          <div className="panel-actions">
            <button type="button" className="btn btn-primary" disabled={!canLeave(1)} onClick={() => setStep(2)}>
              Bike details
            </button>
          </div>
        </fieldset>
      ) : null}

      {step === 2 ? (
        <fieldset className="panel">
          <legend>The bike</legend>
          <div className="form-grid">
            <label className="field">
              Registration
              <input value={reg} onChange={(event) => setReg(event.target.value)} autoComplete="off" placeholder="AB12 CDE" />
            </label>
            <label className="field">
              Make
              <input value={make} onChange={(event) => setMake(event.target.value)} placeholder="Honda, Vespa, Triumph…" />
            </label>
            <label className="field">
              Model
              <input value={model} onChange={(event) => setModel(event.target.value)} placeholder="CB125F" />
            </label>
          </div>
          <p className="field-label">Can it be ridden here?</p>
          <div className="segment">
            <button type="button" className={rideable === "yes" ? "is-selected" : ""} onClick={() => setRideable("yes")}>
              Yes, I’ll ride it in
            </button>
            <button type="button" className={rideable === "no" ? "is-selected" : ""} onClick={() => setRideable("no")}>
              No, it needs collecting
            </button>
          </div>
          {rideable === "no" ? (
            <p className="note">Collection is not a promised service. Say where the bike is and the shop will ring you.</p>
          ) : null}
          <div className="panel-actions">
            <button type="button" className="btn btn-ghost" onClick={() => setStep(1)}>
              Back
            </button>
            <button type="button" className="btn btn-primary" disabled={!canLeave(2)} onClick={() => setStep(3)}>
              Choose a time
            </button>
          </div>
        </fieldset>
      ) : null}

      {step === 3 ? (
        <fieldset className="panel">
          <legend>When can you come?</legend>
          <p className="note">
            Times follow the published hours, in UK time. The last MOT starts an hour before close. You need at
            least an hour’s notice. A taken slot cannot be booked twice.
          </p>
          {loadingSlots ? <p>Loading the diary…</p> : null}
          {slotsError ? <p className="form-error">{slotsError}</p> : null}
          {months.length > 0 ? (
            <div className="month-switch">
              <button
                type="button"
                disabled={month === months[0]}
                onClick={() => setMonth(months[Math.max(0, months.indexOf(month) - 1)] ?? months[0])}
              >
                Previous
              </button>
              <strong>{month ? monthLabel(month) : ""}</strong>
              <button
                type="button"
                disabled={month === months.at(-1)}
                onClick={() =>
                  setMonth(months[Math.min(months.length - 1, months.indexOf(month) + 1)] ?? months[0])
                }
              >
                Next
              </button>
            </div>
          ) : null}
          <div className="cal" role="grid" aria-label="Booking calendar">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((label) => (
              <span key={label} className="cal-head">
                {label}
              </span>
            ))}
            {month
              ? monthGrid(month).map((iso, index) => {
                  if (!iso) return <span key={`empty-${index}`} />;
                  const open = HOURS.find((row) => row.weekday === new Date(`${iso}T00:00:00Z`).getUTCDay());
                  const inRange = today && until && iso >= today && iso <= until;
                  const available = byDate.get(iso);
                  const disabled = !inRange || !open?.open || !available?.length;
                  let hint = "";
                  if (!open?.open) hint = "Closed";
                  else if (iso < today) hint = "";
                  else if (iso === today && !available?.length) hint = "None";
                  else if (inRange && !available?.length) hint = "Full";
                  return (
                    <button
                      key={iso}
                      type="button"
                      role="gridcell"
                      disabled={disabled}
                      className={date === iso ? "is-selected" : ""}
                      onClick={() => {
                        setDate(iso);
                        setTime("");
                      }}
                    >
                      {Number(iso.slice(-2))}
                      {hint ? <small>{hint}</small> : null}
                    </button>
                  );
                })
              : null}
          </div>
          {date ? (
            <div className="times">
              <p>{formatLongDate(date)}</p>
              {daySlots.length === 0 ? (
                <p className="note">Nothing left that day.</p>
              ) : (
                <div className="time-grid">
                  {daySlots.map((slot) => (
                    <button
                      key={slot.time}
                      type="button"
                      className={time === slot.time ? "is-selected" : ""}
                      onClick={() => setTime(slot.time)}
                    >
                      {formatClock(slot.time)}
                      {slot.capacity > 1 ? <small>{slot.remaining} left</small> : null}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : null}
          <div className="panel-actions">
            <button type="button" className="btn btn-ghost" onClick={() => setStep(2)}>
              Back
            </button>
            <button type="button" className="btn btn-primary" disabled={!canLeave(3)} onClick={() => setStep(4)}>
              Your details
            </button>
          </div>
        </fieldset>
      ) : null}

      {step === 4 ? (
        <fieldset className="panel">
          <legend>Your details</legend>
          <aside className="summary">
            <p>
              <strong>{serviceDetail}</strong>
              <br />
              {make} {model}, {reg || "registration to follow"}
              <br />
              {date ? `${formatLongDate(date)} at ${time ? formatClock(time) : "a time to choose"}` : "Time still to choose"}
            </p>
            <p>{service === "mot" ? `${formatMoney(BUSINESS.motPrice)} at the shop. No VAT on the test.` : "Quoted before any work. Nothing to pay now."}</p>
          </aside>
          <div className="form-grid">
            <label className="field">
              Name
              <input value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" />
            </label>
            <label className="field">
              Mobile
              <input value={phone} onChange={(event) => setPhone(event.target.value)} autoComplete="tel" inputMode="tel" />
            </label>
            <label className="field">
              Email
              <input value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" inputMode="email" />
            </label>
          </div>
          <label className="field">
            {service === "repair" ? "What’s wrong?" : "Anything we should know?"}
            <textarea
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              rows={4}
              required={service === "repair" || rideable === "no"}
            />
          </label>
          {error ? <p className="form-error">{error}</p> : null}
          <div className="panel-actions">
            <button type="button" className="btn btn-ghost" onClick={() => setStep(3)}>
              Back
            </button>
            <button type="button" className="btn btn-primary" disabled={submitting} onClick={submit}>
              {submitting ? "Saving…" : "Confirm booking"}
            </button>
          </div>
        </fieldset>
      ) : null}

      <aside className="diary-note">
        <p className="footer-label">Opening hours</p>
        <ul>
          {HOURS.map((row) => (
            <li key={row.label}>
              <span>{row.label}</span>
              <span>{formatHoursRange(row.open, row.close)}</span>
            </li>
          ))}
        </ul>
        <p>Bank holidays are not listed on Google. Ring before you ride over.</p>
      </aside>
    </div>
  );
}
