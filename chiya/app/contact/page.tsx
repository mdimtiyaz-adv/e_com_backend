import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { HOURS, ADDRESS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Brew & Bloom — questions, feedback or catering inquiries.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        <div className="page-hero">
          <Reveal>
            <span className="kicker">Say hello</span>
            <h1>CONTACT US</h1>
            <p>
              Questions, feedback or a catering inquiry — we&apos;d love to
              hear from you.
            </p>
          </Reveal>
        </div>

        <section>
          <div className="visit-inner">
            <Reveal>
              <div className="visit-info">
                <h2>GET IN TOUCH</h2>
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
              </div>
            </Reveal>
            <Reveal delay={150}>
              <ContactForm />
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
