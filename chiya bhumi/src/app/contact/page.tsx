import type { Metadata } from "next";
import { Clock, Facebook, Instagram, Mail, MapPin, Phone, Share2 } from "lucide-react";
import { SITE_INFO } from "@/data/restaurant";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach The Ember House concierge for private dining, press, or general questions. Includes fictional demo address, hours, and interactive inquiry form.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="We'd love to hear from you."
        subtitle="Reach our hospitality desk regarding private dining, cellar inquiries, or dietary questions. All contact information shown below is fictional demonstration data."
        image="/images/atmosphere-interior.jpg"
        imageAlt="The Ember House restaurant interior"
      />

      <section className="section section-ivory">
        <div className="container">
          <div className={styles.layout}>
            <div className={styles.detailsCol}>
              <div className={styles.detailBlock}>
                <div className={styles.detailHeader}>
                  <MapPin size={15} strokeWidth={1.7} aria-hidden="true" />
                  <span>Address (Demo)</span>
                </div>
                <p className={styles.detailValue}>
                  {SITE_INFO.address.street}
                  <br />
                  {SITE_INFO.address.city}
                  <br />
                  {SITE_INFO.address.country}
                </p>
              </div>

              <div className={styles.detailBlock}>
                <div className={styles.detailHeader}>
                  <Phone size={15} strokeWidth={1.7} aria-hidden="true" />
                  <span>Telephone</span>
                </div>
                <p className={styles.detailValue}>
                  <a href={`tel:${SITE_INFO.phone}`} className={styles.detailLink}>
                    {SITE_INFO.phone}
                  </a>
                </p>
              </div>

              <div className={styles.detailBlock}>
                <div className={styles.detailHeader}>
                  <Mail size={15} strokeWidth={1.7} aria-hidden="true" />
                  <span>Email</span>
                </div>
                <p className={styles.detailValue}>
                  <a href={`mailto:${SITE_INFO.email}`} className={styles.detailLink}>
                    {SITE_INFO.email}
                  </a>
                </p>
              </div>

              <div className={styles.detailBlock}>
                <div className={styles.detailHeader}>
                  <Clock size={15} strokeWidth={1.7} aria-hidden="true" />
                  <span>Opening Hours</span>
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

              <div className={styles.detailBlock}>
                <div className={styles.detailHeader}>
                  <span>Follow Along (Demo Links)</span>
                </div>
                <div className={styles.socialRow}>
                  <a
                    href={SITE_INFO.socials[0].href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialPill}
                  >
                    <Instagram size={14} aria-hidden="true" /> Instagram
                  </a>
                  <a
                    href={SITE_INFO.socials[1].href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialPill}
                  >
                    <Facebook size={14} aria-hidden="true" /> Facebook
                  </a>
                  <a
                    href={SITE_INFO.socials[2].href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialPill}
                  >
                    <Share2 size={14} aria-hidden="true" /> X / Twitter
                  </a>
                </div>
              </div>
            </div>

            <div>
              <ContactForm />
            </div>
          </div>

          <div className={styles.mapSection}>
            <div className={styles.mapCard} role="region" aria-label="Demo location map placeholder">
              <div className={styles.mapGrid} aria-hidden="true" />
              <div className={styles.mapOverlayCard}>
                <span className={styles.pinCircle} aria-hidden="true">
                  <MapPin size={22} strokeWidth={1.6} />
                </span>
                <h2 className={styles.mapTitle}>Demo Location Map</h2>
                <p className={styles.mapCoords}>
                  45.5266° N, 122.6830° W · Pearl District (Fictional)
                </p>
                <p className={styles.mapNote}>
                  {SITE_INFO.address.full}. Replace this styled placeholder with
                  an embedded Mapbox, Leaflet, or Google Maps iframe in production.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
