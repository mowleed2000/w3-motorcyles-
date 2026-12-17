"use client";

import { useState } from "react";

export function Newsletter({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const list = JSON.parse(window.localStorage.getItem("w3-newsletter") || "[]") as { email: string }[];
    list.push({ email });
    window.localStorage.setItem("w3-newsletter", JSON.stringify(list));
    setDone(true);
  }

  if (done) {
    return <p className={compact ? "news-done" : "news-done news-done-block"}>Thank you. You are signed up.</p>;
  }

  return (
    <form className={compact ? "news news-compact" : "news"} onSubmit={submit}>
      <div>
        <p className="news-title">Riding tips and offers</p>
        <p className="note">No spam.</p>
      </div>
      <div className="news-row">
        <label className="sr-only" htmlFor={compact ? "news-email-foot" : "news-email"}>
          Email address
        </label>
        <input
          id={compact ? "news-email-foot" : "news-email"}
          type="email"
          required
          autoComplete="email"
          placeholder="Email address"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <button className="btn btn-primary" type="submit">
          Subscribe
        </button>
      </div>
    </form>
  );
}
