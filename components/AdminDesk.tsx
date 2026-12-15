"use client";

import { useEffect, useState } from "react";
import { cancelDemoBooking, readDiary } from "@/lib/demo-store";
import { formatClock, formatLongDate } from "@/lib/format";

const isDemo = process.env.NEXT_PUBLIC_DEMO_MODE === "1";

type Booking = {
  id: number;
  ref: string;
  service: string;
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
  priceNote: string;
  status: "confirmed" | "cancelled";
  createdAt: string;
};

type Enquiry = {
  id: number;
  name: string;
  phone: string;
  email: string;
  message: string;
  createdAt: string;
};

export function AdminDesk() {
  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState(false);
  const [error, setError] = useState("");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    const response = await fetch("/api/admin/bookings", { cache: "no-store" });
    if (response.status === 401) {
      setAuthed(false);
      setLoading(false);
      return;
    }
    const data = await response.json();
    setBookings(data.bookings);
    setEnquiries(data.enquiries);
    setAuthed(true);
    setLoading(false);
  }

  useEffect(() => {
    if (isDemo) {
      const diary = readDiary();
      setBookings(diary.bookings);
      setEnquiries(diary.enquiries);
      setAuthed(true);
      setLoading(false);
      return;
    }
    load().catch(() => setLoading(false));
  }, []);

  async function login(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const data = await response.json();
    if (!response.ok) {
      setError(data.error || "Could not sign in.");
      return;
    }
    setPassword("");
    await load();
  }

  async function cancel(id: number) {
    if (isDemo) {
      cancelDemoBooking(id);
      setBookings(readDiary().bookings);
      return;
    }
    const response = await fetch("/api/admin/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    if (!response.ok) return;
    const data = await response.json();
    setBookings(data.bookings);
  }

  async function logout() {
    await fetch("/api/admin/login", { method: "DELETE" });
    setAuthed(false);
    setBookings([]);
    setEnquiries([]);
  }

  if (loading) return <p>Checking the desk…</p>;

  if (!authed) {
    return (
      <form className="panel desk-login" onSubmit={login}>
        <h2>Workshop desk</h2>
        <p>Bookings and messages saved by this site. The password is in the project README.</p>
        <label className="field">
          Password
          <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" />
        </label>
        {error ? <p className="form-error">{error}</p> : null}
        <button className="btn btn-primary" type="submit">
          Open the diary
        </button>
      </form>
    );
  }

  return (
    <div className="desk">
      <div className="desk-head">
        <h2>{isDemo ? "Demo diary" : "Diary"}</h2>
        {isDemo ? null : (
          <button type="button" className="btn btn-ghost" onClick={logout}>
            Sign out
          </button>
        )}
      </div>
      {isDemo ? (
        <p>
          These bookings are saved in this browser. The workshop cannot see them. On a real
          deployment this page asks for the staff password and reads the server diary.
        </p>
      ) : null}
      {bookings.length === 0 ? <p>No bookings yet.</p> : null}
      <div className="desk-list">
        {bookings.map((booking) => (
          <article key={booking.id} className={booking.status === "cancelled" ? "desk-card is-cancelled" : "desk-card"}>
            <header>
              <strong>{booking.ref}</strong>
              <span>{booking.status}</span>
            </header>
            <p>
              {formatLongDate(booking.date)} at {formatClock(booking.time)} · {booking.serviceDetail}
            </p>
            <p>
              {booking.make} {booking.model}, {booking.reg}
              {booking.rideable ? "" : " · cannot be ridden in"}
            </p>
            <p>
              {booking.name}
              <br />
              <a href={`tel:${booking.phone}`}>{booking.phone}</a> · {booking.email}
            </p>
            {booking.notes ? <p>{booking.notes}</p> : null}
            <p className="note">{booking.priceNote}</p>
            {booking.status === "confirmed" ? (
              <button type="button" className="btn btn-ghost" onClick={() => cancel(booking.id)}>
                Cancel and free the slot
              </button>
            ) : null}
          </article>
        ))}
      </div>
      <h2>Messages</h2>
      {enquiries.length === 0 ? <p>No messages yet.</p> : null}
      <div className="desk-list">
        {enquiries.map((enquiry) => (
          <article key={enquiry.id} className="desk-card">
            <header>
              <strong>{enquiry.name}</strong>
              <span>{new Date(enquiry.createdAt).toLocaleString("en-GB", { timeZone: "Europe/London" })}</span>
            </header>
            <p>
              <a href={`tel:${enquiry.phone}`}>{enquiry.phone}</a> · {enquiry.email}
            </p>
            <p>{enquiry.message}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
