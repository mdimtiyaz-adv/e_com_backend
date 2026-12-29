"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, Check, Loader2 } from "lucide-react";
import Button from "./Button";
import styles from "./Forms.module.css";

interface ReservationValues {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  requests: string;
}

type FormErrors = Partial<Record<keyof ReservationValues, string>>;

const TIME_SLOTS = [
  "5:00 PM",
  "5:30 PM",
  "6:00 PM",
  "6:30 PM",
  "7:00 PM",
  "7:30 PM",
  "8:00 PM",
  "8:30 PM",
  "9:00 PM",
];

const GUEST_OPTIONS = ["1 Guest", "2 Guests", "3 Guests", "4 Guests", "5 Guests", "6 Guests", "7 Guests", "8 Guests"];

function getTomorrowISO(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split("T")[0];
}

export default function ReservationForm() {
  const [values, setValues] = useState<ReservationValues>({
    name: "",
    email: "",
    phone: "",
    date: getTomorrowISO(),
    time: "7:00 PM",
    guests: "2 Guests",
    requests: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      next.name = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    const digits = values.phone.replace(/\D/g, "");
    if (digits.length < 7) {
      next.phone = "Please enter a valid contact phone number.";
    }
    if (!values.date) {
      next.date = "Please choose a preferred dining date.";
    } else {
      const selected = new Date(`${values.date}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selected < today) {
        next.date = "Please choose today or a future date.";
      }
      if (selected.getDay() === 1) {
        next.date = "We are closed on Mondays for private events. Please pick Tuesday–Sunday.";
      }
    }
    if (!values.time) {
      next.time = "Please select a seating time.";
    }
    if (!values.guests) {
      next.guests = "Please select your party size.";
    }
    return next;
  };

  const handleChange = (field: keyof ReservationValues, val: string) => {
    setValues((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    // Simulate async API call for demo UX
    await new Promise((resolve) => setTimeout(resolve, 1100));
    const refCode = `EH-DEMO-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refCode);
    setSubmitting(false);
  };

  if (submittedRef) {
    return (
      <div className={styles.successCard} role="status" aria-live="polite">
        <span className={styles.successIcon} aria-hidden="true">
          <Check size={24} strokeWidth={1.8} />
        </span>
        <h2 className={styles.successTitle}>Demo Request Recorded</h2>
        <p className={styles.successLead}>
          Thank you, {values.name}. This preview simulates how a confirmed table
          request appears — <strong>no real reservation has been sent</strong>{" "}
          to any restaurant.
        </p>

        <div className={styles.summaryBox}>
          <div>
            <div className={styles.summaryLabel}>Demo Reference</div>
            <div className={styles.summaryValue}>{submittedRef}</div>
          </div>
          <div>
            <div className={styles.summaryLabel}>Party Size</div>
            <div className={styles.summaryValue}>{values.guests}</div>
          </div>
          <div>
            <div className={styles.summaryLabel}>Requested Date</div>
            <div className={styles.summaryValue}>{values.date}</div>
          </div>
          <div>
            <div className={styles.summaryLabel}>Seating Time</div>
            <div className={styles.summaryValue}>{values.time}</div>
          </div>
          <div>
            <div className={styles.summaryLabel}>Email</div>
            <div className={styles.summaryValue}>{values.email}</div>
          </div>
          <div>
            <div className={styles.summaryLabel}>Phone</div>
            <div className={styles.summaryValue}>{values.phone}</div>
          </div>
          {values.requests.trim() && (
            <div className={styles.fullSpan}>
              <div className={styles.summaryLabel}>Special Requests</div>
              <div className={styles.summaryValue}>{values.requests}</div>
            </div>
          )}
        </div>

        <p className={styles.apiNote}>
          <strong>Production Integration Note:</strong> In a live deployment,
          this form would POST validated JSON to a server endpoint (for example,{" "}
          <code className={styles.codeInline}>POST /api/reservations</code>)
          connected to a booking platform such as Resy, OpenTable, SevenRooms,
          or a database-backed calendar with transactional email confirmation.
        </p>

        <div style={{ marginTop: "2rem" }}>
          <Button
            type="button"
            variant="outlineLight"
            onClick={() => {
              setSubmittedRef(null);
              setValues({
                name: "",
                email: "",
                phone: "",
                date: getTomorrowISO(),
                time: "7:00 PM",
                guests: "2 Guests",
                requests: "",
              });
            }}
          >
            Submit Another Demo Request
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      className={styles.formCard}
      onSubmit={handleSubmit}
      noValidate
      aria-label="Demo table reservation form"
    >
      <div className={styles.formGrid}>
        <div className={styles.field}>
          <label htmlFor="res-name" className={styles.label}>
            Full Name <span className={styles.required} aria-hidden="true">*</span>
          </label>
          <input
            id="res-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Elena Rostova"
            value={values.name}
            onChange={(e) => handleChange("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "res-name-err" : undefined}
            className={`${styles.input} ${errors.name ? styles.inputError : ""}`}
          />
          {errors.name && (
            <span id="res-name-err" className={styles.errorText} role="alert">
              <AlertCircle size={14} aria-hidden="true" /> {errors.name}
            </span>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="res-email" className={styles.label}>
            Email Address <span className={styles.required} aria-hidden="true">*</span>
          </label>
          <input
            id="res-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="guest@example.com"
            value={values.email}
            onChange={(e) => handleChange("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "res-email-err" : undefined}
            className={`${styles.input} ${errors.email ? styles.inputError : ""}`}
          />
          {errors.email && (
            <span id="res-email-err" className={styles.errorText} role="alert">
              <AlertCircle size={14} aria-hidden="true" /> {errors.email}
            </span>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="res-phone" className={styles.label}>
            Phone Number <span className={styles.required} aria-hidden="true">*</span>
          </label>
          <input
            id="res-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            placeholder="+1 (503) 555-0199"
            value={values.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "res-phone-err" : undefined}
            className={`${styles.input} ${errors.phone ? styles.inputError : ""}`}
          />
          {errors.phone && (
            <span id="res-phone-err" className={styles.errorText} role="alert">
              <AlertCircle size={14} aria-hidden="true" /> {errors.phone}
            </span>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="res-guests" className={styles.label}>
            Number of Guests <span className={styles.required} aria-hidden="true">*</span>
          </label>
          <select
            id="res-guests"
            name="guests"
            value={values.guests}
            onChange={(e) => handleChange("guests", e.target.value)}
            className={styles.select}
          >
            {GUEST_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.field}>
          <label htmlFor="res-date" className={styles.label}>
            Preferred Date <span className={styles.required} aria-hidden="true">*</span>
          </label>
          <input
            id="res-date"
            name="date"
            type="date"
            min={new Date().toISOString().split("T")[0]}
            required
            value={values.date}
            onChange={(e) => handleChange("date", e.target.value)}
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? "res-date-err" : undefined}
            className={`${styles.input} ${errors.date ? styles.inputError : ""}`}
          />
          {errors.date && (
            <span id="res-date-err" className={styles.errorText} role="alert">
              <AlertCircle size={14} aria-hidden="true" /> {errors.date}
            </span>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="res-time" className={styles.label}>
            Seating Time <span className={styles.required} aria-hidden="true">*</span>
          </label>
          <select
            id="res-time"
            name="time"
            value={values.time}
            onChange={(e) => handleChange("time", e.target.value)}
            className={styles.select}
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>

        <div className={`${styles.field} ${styles.fullSpan}`}>
          <label htmlFor="res-requests" className={styles.label}>
            Special Requests / Dietary Notes
          </label>
          <textarea
            id="res-requests"
            name="requests"
            placeholder="Allergies, tasting menu interest, hearth counter preference, or celebration notes..."
            value={values.requests}
            onChange={(e) => handleChange("requests", e.target.value)}
            className={styles.textarea}
          />
        </div>
      </div>

      <div className={styles.demoCallout}>
        <strong>Demo Reservation Experience:</strong> No backend booking service
        is connected. Submitting this form validates your input and shows a
        simulated confirmation state. To go live, connect the submit handler to{" "}
        <code className={styles.codeInline}>/api/reservations</code> with your
        preferred booking provider (OpenTable, Resy, or SevenRooms).
      </div>

      <div className={styles.submitRow}>
        <Button type="submit" variant="primary" disabled={submitting}>
          {submitting ? (
            <span style={{ display: "inline-flex", alignItems: "center", gap: "0.55rem" }}>
              <Loader2 size={15} className={styles.spinner} aria-hidden="true" />
              Checking Demo Availability...
            </span>
          ) : (
            "Preview Demo Reservation"
          )}
        </Button>
      </div>
    </form>
  );
}
