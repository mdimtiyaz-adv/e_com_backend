import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import BookingForm from "@/components/BookingForm";
import { HOURS, ADDRESS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Visit Us",
  description:
    "Book a table at Brew & Bloom — find our address, opening hours and reserve your spot.",
};

export default function VisitPage() {
  return (
    <>
      <Navbar />
      <main>
        <div className="page-hero">
          <Reveal>
            <span className="kicker">See you soon</span>
            <h1>VISIT US</h1>
            <p>
              Reserve a table in under a minute, or just swing by — the door
              is always open.
            </p>
          </Reveal>
        </div>

        <section>
          <div className="visit-inner">
            <Reveal>
              <div className="visit-info">
                <h2>FIND US</h2>
                <ul className="visit-list">
                  <li>
                    <span className="ico">📍</span>
                    <div>
                      {ADDRESS.street}
                      <small>{ADDRESS.city}</small>
                    </div>
                  </li>
                  <li>
                    <span className="ico">📞</span>
                    <div>
                      {ADDRESS.phone}
                      <small>Call or text us</small>
                    </div>
                  </li>
                  <li>
                    <span className="ico">✉️</span>
                    <div>
                      {ADDRESS.email}
                      <small>We reply within a day</small>
                    </div>
                  </li>
                </ul>
                <div className="hours-card">
                  <h3>Opening hours</h3>
                  {HOURS.map(([d, t]) => (
                    <div className="hours-row" key={d}>
                      <span>{d}</span>
                      <b>{t}</b>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: "1.6rem" }}>
                  <a
                    href="https://maps.google.com/?q=42+Bloom+Street+Portland+OR"
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-dark"
                  >
                    Get Directions
                  </a>
                </div>
              </div>
            </Reveal>
            <Reveal delay={150}>
              <div className="map-placeholder">
                <span className="map-pin">📍 Brew &amp; Bloom</span>
              </div>
            </Reveal>
          </div>
        </section>

        <section style={{ paddingTop: 0 }}>
          <Reveal>
            <div className="section-head center">
              <span className="kicker">Reserve your spot</span>
              <h2 className="section-title">BOOK A TABLE</h2>
            </div>
          </Reveal>
          <BookingForm />
        </section>
      </main>
      <Footer />
    </>
  );
}
