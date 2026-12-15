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
        {isDemo
        ? "Saved in this browser only. The workshop has not received it. If it is urgent, call 07747 987017."
        : "Saved for the workshop. This form does not send an email. If it is urgent, call 07747 987017."}
      </p>
    );
  }

  return (
    <form className="panel" onSubmit={submit}>
      <div className="form-grid">
        <label className="field">
          Name
          <input value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" required />
        </label>
        <label className="field">
          Phone
          <input value={phone} onChange={(event) => setPhone(event.target.value)} autoComplete="tel" required />
        </label>
        <label className="field">
          Email
          <input value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" required />
        </label>
      </div>
      <label className="field">
        Message
        <textarea value={message} onChange={(event) => setMessage(event.target.value)} rows={5} required />
      </label>
      {error ? <p className="form-error">{error}</p> : null}
      <button className="btn btn-primary" type="submit" disabled={sending}>
        {sending ? "Saving…" : "Send to the workshop desk"}
      </button>
    </form>
  );
}
