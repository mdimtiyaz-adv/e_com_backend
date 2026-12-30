import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Marquee from "@/components/Marquee";
import ProductCard from "@/components/ProductCard";
import Gallery from "@/components/Gallery";
import NewsletterForm from "@/components/NewsletterForm";
import { MENU_ITEMS, TESTIMONIALS, JOURNAL_POSTS, HOURS, ADDRESS } from "@/lib/data";

const featured = MENU_ITEMS.filter((i) => i.badge).slice(0, 6);
const specials = MENU_ITEMS.filter((i) => i.badge === "POPULAR").slice(0, 3);

const whyUs = [
  { icon: "☕", title: "Freshly Brewed Coffee", desc: "Beans roasted weekly, pulled to order.", cls: "c1" },
  { icon: "🌿", title: "Quality Ingredients", desc: "Local, seasonal, always fresh.", cls: "c2" },
  { icon: "🧁", title: "Made Fresh Every Day", desc: "Bakery and kitchen start at dawn.", cls: "c3" },
  { icon: "🛋️", title: "Cozy Atmosphere", desc: "Warm lights, soft playlists, good vibes.", cls: "c4" },
  { icon: "😊", title: "Friendly People", desc: "Baristas who remember your order.", cls: "c5" },
  { icon: "✨", title: "Something for Every Mood", desc: "Quiet corner or lively table — your call.", cls: "c6" },
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        {/* HERO */}
        <section className="hero">
          <div className="hero-inner">
            <div>
              <Reveal>
                <span className="hero-badge">
                  <i></i> Now pouring: Mango Cold Foam
                </span>
              </Reveal>
              <Reveal delay={100}>
                <h1 className="hero-title">
                  <span className="line">GOOD COFFEE.</span>
                  <span className="line">GREAT FOOD.</span>
                  <span className="line">
                    <span className="tomato">GOOD MOOD.</span>
                  </span>
                </h1>
              </Reveal>
              <Reveal delay={200}>
                <p className="hero-sub">
                  Freshly brewed coffee, delicious bites and little moments
                  worth slowing down for.
                </p>
              </Reveal>
              <Reveal delay={300}>
                <div className="hero-btns">
                  <Link href="/menu" className="btn btn-primary">
                    Explore Our Menu
                  </Link>
                  <Link href="/visit" className="btn btn-ghost">
                    Visit Our Cafe
                  </Link>
                </div>
              </Reveal>
            </div>
            <Reveal delay={200} className="hero-visual">
              <div className="hero-img-wrap">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/landing image-Photoroom.png"
                  alt="Brew & Bloom cafe interior"
                />
              </div>
              <div className="float-card fc1">
                <span className="emoji">☕</span>
                <div>
                  Single Origin
                  <small>Rotating weekly</small>
                </div>
              </div>
              <div className="float-card fc2">
                <span className="emoji">🧁</span>
                <div>
                  Fresh Bakery
                  <small>Out of the oven 7AM</small>
                </div>
              </div>
              <div className="spin-badge">
                <svg viewBox="0 0 100 100">
                  <defs>
                    <path id="circ" d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" />
                  </defs>
                  <text fontSize="10.5" fontWeight="800" fill="#34231D" letterSpacing="2">
                    <textPath href="#circ">
                      FRESHLY BREWED • SMALL BATCH • FRESHLY BREWED •
                    </textPath>
                  </text>
                </svg>
              </div>
            </Reveal>
          </div>
        </section>

        <Marquee
          items={[
            "FRESH COFFEE",
            "GOOD FOOD",
            "HAPPY PEOPLE",
            "EVERY SINGLE DAY",
            "SLOW MORNINGS",
          ]}
        />

        {/* FEATURED MENU */}
        <section>
          <Reveal>
            <div className="section-head center">
              <span className="kicker">This week&apos;s favorites</span>
              <h2 className="section-title">
                GOOD THINGS ARE <span className="hl">BREWING.</span>
              </h2>
              <p className="section-desc">
                Signature drinks and bites our regulars can&apos;t stop
                ordering.
              </p>
            </div>
          </Reveal>
          <div className="product-grid">
            {featured.map((item, i) => (
              <Reveal key={item.slug} delay={i * 80}>
                <ProductCard item={item} />
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div style={{ textAlign: "center", marginTop: "3rem" }}>
              <Link href="/menu" className="btn btn-dark">
                Explore Full Menu
              </Link>
            </div>
          </Reveal>
        </section>

        {/* PHILOSOPHY */}
        <section className="philosophy">
          <div className="phil-inner">
            <Reveal>
              <div className="phil-text">
                <span className="kicker" style={{ color: "var(--mustard)" }}>
                  Our philosophy
                </span>
                <h2>
                  NOT JUST COFFEE. <span className="hl">IT&apos;S A WHOLE VIBE.</span>
                </h2>
                <p className="section-desc">
                  We believe a cafe should be more than a place to grab a
                  drink. It&apos;s where mornings slow down, friends catch up
                  and every cup feels a little special.
                </p>
                <ul className="phil-list">
                  {[
                    "Quality ingredients, always",
                    "Coffee prepared with care",
                    "Food made fresh, never frozen",
                    "A room that feels like home",
                    "Hospitality that remembers names",
                  ].map((t) => (
                    <li key={t}>
                      <span className="dot">✓</span> {t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={150}>
              <div className="phil-visual">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/coffee 1.jfif" alt="Coffee being poured" />
                <div className="tag">Est. 2023 — Arts District</div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* WHY US */}
        <section>
          <Reveal>
            <div className="section-head center">
              <span className="kicker">Why people love us</span>
              <h2 className="section-title">
                LITTLE THINGS, <span className="hl">DONE RIGHT.</span>
              </h2>
            </div>
          </Reveal>
          <div className="why-grid">
            {whyUs.map((w, i) => (
              <Reveal key={w.title} delay={i * 70}>
                <div className="why-card">
                  <div className={`why-icon ${w.cls}`}>{w.icon}</div>
                  <h3>{w.title}</h3>
                  <p>{w.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* SPECIALS */}
        <section className="specials">
          <div className="special-row">
            <Reveal>
              <div className="section-head">
                <span className="kicker">Signature specials</span>
                <h2 className="section-title">
                  THE ONES EVERYONE <span className="hl">ORDERS TWICE.</span>
                </h2>
              </div>
            </Reveal>
            {specials.map((s, i) => (
              <Reveal key={s.slug}>
                <div className={`special-item ${i % 2 ? "flip" : ""}`}>
                  <div className="special-media">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s.image} alt={s.name} />
                  </div>
                  <div className="special-info">
                    <h3>{s.name}</h3>
                    <div className="price">${s.price.toFixed(2)}</div>
                    <p>{s.description}</p>
                    <Link href={`/menu/${s.slug}`} className="btn btn-primary btn-sm">
                      Order / Explore
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* GALLERY */}
        <section>
          <Reveal>
            <div className="section-head center">
              <span className="kicker">Cafe experience</span>
              <h2 className="section-title">
                TAKE A LOOK <span className="hl">AROUND.</span>
              </h2>
              <p className="section-desc">
                Click any photo to view it up close.
              </p>
            </div>
          </Reveal>
          <Reveal>
            <Gallery />
          </Reveal>
        </section>

        {/* TESTIMONIALS */}
        <section style={{ background: "var(--white)" }}>
          <Reveal>
            <div className="section-head center">
              <span className="kicker">Word on the street</span>
              <h2 className="section-title">
                GOOD COFFEE. <span className="hl">EVEN BETTER COMPANY.</span>
              </h2>
            </div>
          </Reveal>
          <div className="testi-grid">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delay={i * 70}>
                <figure className="testi-card">
                  <div className="testi-stars">
                    {"★".repeat(t.rating)}
                    {"☆".repeat(5 - t.rating)}
                  </div>
                  <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
                  <figcaption>
                    <strong>{t.name}</strong>
                    <span>{t.role}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
          <p className="testi-note">
            Demo reviews shown for illustration — not real customer feedback.
          </p>
        </section>

        {/* JOURNAL PREVIEW */}
        <section>
          <Reveal>
            <div className="section-head">
              <span className="kicker">From the journal</span>
              <h2 className="section-title">
                STORIES &amp; <span className="hl">SIPS.</span>
              </h2>
            </div>
          </Reveal>
          <div className="journal-grid">
            {JOURNAL_POSTS.slice(0, 3).map((p, i) => (
              <Reveal key={p.slug} delay={i * 80}>
                <article className="journal-card">
                  <div className="journal-img">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.image} alt={p.title} />
                  </div>
                  <div className="journal-body">
                    <div className="journal-meta">
                      <span>{p.category}</span>
                      <span>{p.readTime}</span>
                    </div>
                    <h3>{p.title}</h3>
                    <p>{p.excerpt}</p>
                    <Link href={`/journal/${p.slug}`} className="journal-link">
                      Read story →
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* VISIT */}
        <section style={{ background: "var(--peach)" }}>
          <div className="visit-inner">
            <Reveal>
              <div className="visit-info">
                <span className="kicker">Come say hi</span>
                <h2>VISIT US</h2>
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
                <div style={{ display: "flex", gap: "1rem", marginTop: "1.6rem", flexWrap: "wrap" }}>
                  <Link
                    href="https://maps.google.com/?q=42+Bloom+Street+Portland+OR"
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-dark"
                  >
                    Get Directions
                  </Link>
                  <Link href="/visit" className="btn btn-primary">
                    Book a Table
                  </Link>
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

        {/* NEWSLETTER */}
        <section>
          <Reveal>
            <div className="newsletter">
              <h2>GET THE GOOD STUFF FIRST.</h2>
              <p>
                Seasonal menus, brewing tips and subscriber-only perks — once a
                month, never spammy.
              </p>
              <NewsletterForm />
            </div>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
