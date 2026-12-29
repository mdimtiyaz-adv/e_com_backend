"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, Check, Loader2 } from "lucide-react";
import Button from "./Button";
import styles from "./Forms.module.css";

interface ContactValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type ContactErrors = Partial<Record<keyof ContactValues, string>>;

const SUBJECT_OPTIONS = [
  "General Inquiry",
  "Private Dining & Events",
  "Dietary / Menu Question",
  "Press & Collaborations",
];

export default function ContactForm() {
  const [values, setValues] = useState<ContactValues>({
    name: "",
    email: "",
    subject: SUBJECT_OPTIONS[0],
    message: "",
  });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = (): ContactErrors => {
    const next: ContactErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      next.name = "Please enter your name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      next.message = "Please enter a message of at least 10 characters.";
    }
    return next;
  };

  const handleChange = (field: keyof ContactValues, val: string) => {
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
    await new Promise((resolve) => setTimeout(resolve, 900));
    setSubmitted(true);
    setSubmitting(false);
  };

  if (submitted) {
    return (
      <div className={styles.successCard} role="status" aria-live="polite">
        <span className={styles.successIcon} aria-hidden="true">
          <Check size={24} strokeWidth={1.8} />
        </span>
        <h2 className={styles.successTitle}>Demo Message Previewed</h2>
        <p className={styles.successLead}>
          Thank you, {values.name}. Your message has passed client-side
          validation, though <strong>nothing was actually sent</strong> because
          this is a demonstration website without an email backend.
        </p>

        <div className={styles.summaryBox}>
          <div>
            <div className={styles.summaryLabel}>Topic</div>
            <div className={styles.summaryValue}>{values.subject}</div>
          </div>
          <div>
            <div className={styles.summaryLabel}>Reply Email</div>
            <div className={styles.summaryValue}>{values.email}</div>
          </div>
          <div className={styles.fullSpan}>
            <div className={styles.summaryLabel}>Message Preview</div>
            <div className={styles.summaryValue}>{values.message}</div>
          </div>
        </div>

        <p className={styles.apiNote}>
          <strong>Backend Integration Note:</strong> Wire this form to a server
          action or <code className={styles.codeInline}>POST /api/contact</code>{" "}
          route using Resend, Postmark, or SendGrid to deliver live inquiries.
        </p>

        <div style={{ marginTop: "2rem" }}>
          <Button
            type="button"
            variant="outlineLight"
            onClick={() => {
              setSubmitted(false);
              setValues({
                name: "",
                email: "",
                subject: SUBJECT_OPTIONS[0],
                message: "",
              });
            }}
          >
            Send Another Demo Message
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
      aria-label="Demo contact inquiry form"
    >
      <div className={styles.formGrid}>
        <div className={styles.field}>
          <label htmlFor="ct-name" className={styles.label}>
            Your Name <span className={styles.required} aria-hidden="true">*</span>
          </label>
          <input
            id="ct-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Marcus Chen"
            value={values.name}
            onChange={(e) => handleChange("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "ct-name-err" : undefined}
            className={`${styles.input} ${errors.name ? styles.inputError : ""}`}
          />
          {errors.name && (
            <span id="ct-name-err" className={styles.errorText} role="alert">
              <AlertCircle size={14} aria-hidden="true" /> {errors.name}
            </span>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="ct-email" className={styles.label}>
            Email Address <span className={styles.required} aria-hidden="true">*</span>
          </label>
          <input
            id="ct-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@example.com"
            value={values.email}
            onChange={(e) => handleChange("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "ct-email-err" : undefined}
            className={`${styles.input} ${errors.email ? styles.inputError : ""}`}
          />
          {errors.email && (
            <span id="ct-email-err" className={styles.errorText} role="alert">
              <AlertCircle size={14} aria-hidden="true" /> {errors.email}
            </span>
          )}
        </div>

        <div className={`${styles.field} ${styles.fullSpan}`}>
          <label htmlFor="ct-subject" className={styles.label}>
            Subject
          </label>
          <select
            id="ct-subject"
            name="subject"
            value={values.subject}
            onChange={(e) => handleChange("subject", e.target.value)}
            className={styles.select}
          >
            {SUBJECT_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className={`${styles.field} ${styles.fullSpan}`}>
          <label htmlFor="ct-message" className={styles.label}>
            Message <span className={styles.required} aria-hidden="true">*</span>
          </label>
          <textarea
            id="ct-message"
            name="message"
            required
            placeholder="Tell us about your event, inquiry, or dining question..."
            value={values.message}
            onChange={(e) => handleChange("message", e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "ct-message-err" : undefined}
            className={`${styles.textarea} ${errors.message ? styles.inputError : ""}`}
          />
          {errors.message && (
            <span id="ct-message-err" className={styles.errorText} role="alert">
              <AlertCircle size={14} aria-hidden="true" /> {errors.message}
            </span>
          )}
        </div>
      </div>

      <div className={styles.demoCallout}>
        <strong>Demo Contact Form:</strong> Client-side validation runs locally
        and displays a simulated confirmation preview. Messages are not emailed
        or stored on any external server.
      </div>

      <div className={styles.submitRow}>
        <Button type="submit" variant="primary" disabled={submitting}>
          {submitting ? (
            <span style={{ display: "inline-flex", alignItems: "center", gap: "0.55rem" }}>
              <Loader2 size={15} className={styles.spinner} aria-hidden="true" />
              Preparing Preview...
            </span>
          ) : (
            "Preview Demo Message"
          )}
        </Button>
      </div>
    </form>
  );
}
