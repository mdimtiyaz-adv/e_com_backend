"use client";

import { FormEvent, useState } from "react";

export default function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const errs: Record<string, string> = {};
    ["name", "email", "message"].forEach((k) => {
      if (!fd.get(k)) errs[k] = "Required.";
    });
    const email = String(fd.get("email") || "");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      errs.email = "Enter a valid email.";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setDone(true);
  };

  if (done) {
    return (
      <div className="form-card">
        <div className="form-success">
          <div className="big">💌</div>
          <h3>Message sent (demo)</h3>
          <p>
            This is a demonstration — nothing was actually sent. Wire this to
            an email API or form service in production.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={submit} noValidate>
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="c-name">Name</label>
          <input id="c-name" name="name" type="text" className={errors.name ? "error" : ""} />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </div>
        <div className="form-field">
          <label htmlFor="c-email">Email</label>
          <input id="c-email" name="email" type="email" className={errors.email ? "error" : ""} />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>
        <div className="form-field full">
          <label htmlFor="c-subject">Subject</label>
          <input id="c-subject" name="subject" type="text" />
        </div>
        <div className="form-field full">
          <label htmlFor="c-message">Message</label>
          <textarea id="c-message" name="message" rows={5} className={errors.message ? "error" : ""} />
          {errors.message && <span className="field-error">{errors.message}</span>}
        </div>
      </div>
      <button type="submit" className="btn btn-primary" style={{ marginTop: "1.2rem", width: "100%", justifyContent: "center" }}>
        Send Message
      </button>
    </form>
  );
}
