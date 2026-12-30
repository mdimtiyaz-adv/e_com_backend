"use client";

import { FormEvent, useState } from "react";

type Errors = Partial<Record<string, string>>;

export default function BookingForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const errs: Errors = {};
    const req = ["name", "email", "phone", "date", "time", "guests"];
    req.forEach((k) => {
      if (!fd.get(k)) errs[k] = "This field is required.";
    });
    const email = String(fd.get("email") || "");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      errs.email = "Enter a valid email.";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setDone(true);
    }, 1400);
  };

  if (done) {
    return (
      <div className="form-card">
        <div className="form-success">
          <div className="big">🌸</div>
          <h3>Demo booking received!</h3>
          <p>
            This is a demonstration — no real reservation was made. In
            production, this form would connect to a booking API.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={submit} noValidate>
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="b-name">Name</label>
          <input id="b-name" name="name" type="text" className={errors.name ? "error" : ""} />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </div>
        <div className="form-field">
          <label htmlFor="b-email">Email</label>
          <input id="b-email" name="email" type="email" className={errors.email ? "error" : ""} />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>
        <div className="form-field">
          <label htmlFor="b-phone">Phone</label>
          <input id="b-phone" name="phone" type="tel" className={errors.phone ? "error" : ""} />
          {errors.phone && <span className="field-error">{errors.phone}</span>}
        </div>
        <div className="form-field">
          <label htmlFor="b-guests">Guests</label>
          <select id="b-guests" name="guests" defaultValue="">
            <option value="" disabled>
              Select
            </option>
            {[1, 2, 3, 4, 5, 6, 8, 10].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
          {errors.guests && <span className="field-error">{errors.guests}</span>}
        </div>
        <div className="form-field">
          <label htmlFor="b-date">Date</label>
          <input id="b-date" name="date" type="date" className={errors.date ? "error" : ""} />
          {errors.date && <span className="field-error">{errors.date}</span>}
        </div>
        <div className="form-field">
          <label htmlFor="b-time">Preferred time</label>
          <input id="b-time" name="time" type="time" className={errors.time ? "error" : ""} />
          {errors.time && <span className="field-error">{errors.time}</span>}
        </div>
        <div className="form-field full">
          <label htmlFor="b-notes">Special requests</label>
          <textarea id="b-notes" name="notes" rows={3} placeholder="Allergies, occasions, anything we should know…" />
        </div>
      </div>
      <button type="submit" className="btn btn-primary" style={{ marginTop: "1.2rem", width: "100%", justifyContent: "center" }} disabled={loading}>
        {loading ? "Sending…" : "Request Booking"}
      </button>
      <p className="form-note">
        Demo flow — connect a booking service (e.g. Calendly, TableCheck) to
        make reservations real.
      </p>
    </form>
  );
}
