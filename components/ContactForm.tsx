"use client";

import { useState } from "react";
import { createDemoEnquiry } from "@/lib/demo-store";

const isDemo = process.env.NEXT_PUBLIC_DEMO_MODE === "1";

export function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setSending(true);
    setError("");
    if (isDemo) {
      const result = createDemoEnquiry({ name, phone, email, message });
      setSending(false);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setDone(true);
      return;
    }
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email, message }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error || "The message was not saved.");
        return;
      }
      setDone(true);
    } catch {
      setError("The message was not saved. Call the shop instead.");
    } finally {
      setSending(false);
    }
  }

  if (done) {
    return (
      <p className="confirm-inline" aria-live="polite">
        Thank you. Your message has been received. For an urgent enquiry, please call 07747 987017.
      </p>
    );
  }

  return (
    <form className="panel" onSubmit={submit}>
      <div className="form-grid">
        <label className="field">
          Name
          <input id="contact-name" name="name" type="text" value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" required />
        </label>
        <label className="field">
          Phone
          <input id="contact-phone" name="phone" type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} autoComplete="tel" required />
        </label>
        <label className="field">
          Email
          <input id="contact-email" name="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" required />
        </label>
      </div>
      <label className="field">
        Message
        <textarea id="contact-message" name="message" value={message} onChange={(event) => setMessage(event.target.value)} rows={5} required />
      </label>
      {error ? <p className="form-error">{error}</p> : null}
      <button className="btn btn-primary" type="submit" disabled={sending}>
        {sending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
