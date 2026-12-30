"use client";

import { FormEvent, useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setDone(true);
  };

  if (done) {
    return (
      <div className="form-success">
        <div className="big">☕</div>
        <h3>Thanks for joining!</h3>
        <p>
          Demo mode — no email was actually sent. In production this would
          subscribe you to our newsletter.
        </p>
      </div>
    );
  }

  return (
    <form className="newsletter-form" onSubmit={submit} noValidate>
      <input
        type="email"
        placeholder="Your email address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className={error ? "error" : ""}
        aria-label="Email address"
      />
      <button type="submit" className="btn btn-dark">
        Subscribe
      </button>
      {error && <p className="field-error" style={{ width: "100%" }}>{error}</p>}
    </form>
  );
}
