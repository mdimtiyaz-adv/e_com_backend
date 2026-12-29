import type { Metadata } from "next";
import { Clock, Info, Users } from "lucide-react";
import { SITE_INFO } from "@/data/restaurant";
import PageHeader from "@/components/PageHeader";
import ReservationForm from "@/components/ReservationForm";
import styles from "./reservations.module.css";

export const metadata: Metadata = {
  title: "Reservations",
  description:
    "Request a demo table reservation at The Ember House. Choose your preferred date, seating time, party size, and dietary requests.",
};

export default function ReservationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Reservations"
        title="Join us by the fire."
        subtitle="Select your preferred evening, seating time, and party size. This is a front-end demonstration interface—no real booking is submitted."
        image="/images/private-table.jpg"
        imageAlt="Guests raising wine glasses at a candlelit dinner table"
      />

      <section className="section section-soft">
        <div className="container">
          <div className={styles.layout}>
            <div className={styles.formCol}>
              <ReservationForm />
            </div>

            <aside className={styles.sideCol} aria-label="Dining notes and hours">
              <div className={styles.infoCard}>
                <div className={styles.cardHeader}>
                  <Clock size={18} strokeWidth={1.6} className={styles.icon} aria-hidden="true" />
                  <h2 className={styles.cardTitle}>Dining Hours</h2>
                </div>
                <div className={styles.hoursList}>
                  {SITE_INFO.hours.map((entry) => (
                    <div key={entry.days} className={styles.hoursRow}>
                      <span>{entry.days}</span>
                      <span className={styles.hoursTime}>{entry.time}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className={styles.infoCard}>
                <div className={styles.cardHeader}>
                  <Users size={18} strokeWidth={1.6} className={styles.icon} aria-hidden="true" />
                  <h2 className={styles.cardTitle}>Seating &amp; Large Parties</h2>
                </div>
                <p className={styles.cardText}>
                  Our main room accommodates parties of one to eight guests. For
                  private hearth buyouts or celebrations of nine or more, please
                  send a note through our Contact page.
                </p>
              </div>

              <div className={styles.infoCard}>
                <div className={styles.cardHeader}>
                  <Info size={18} strokeWidth={1.6} className={styles.icon} aria-hidden="true" />
                  <h2 className={styles.cardTitle}>Demo Notice</h2>
                </div>
                <p className={styles.cardText}>
                  All booking slots, availability checks, and confirmation codes
                  are simulated locally in your browser. Contact details shown
                  are fictional sample information.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
