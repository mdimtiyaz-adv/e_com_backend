import type { Metadata } from "next";
import { ArrowRight, Clock, Flame, MapPin, Phone, Star, UtensilsCrossed } from "lucide-react";
import {
  DIETARY_LABELS,
  PHILOSOPHY_PILLARS,
  SIGNATURE_DISHES,
  SITE_INFO,
  TESTIMONIALS,
} from "@/data/restaurant";
import Button from "@/components/Button";
import Reveal from "@/components/Reveal";
import ScrollBadge from "@/components/ScrollBadge";
import ReservationBanner from "@/components/ReservationBanner";
import styles from "./home.module.css";

export const metadata: Metadata = {
  title: "The Ember House | Wood-Fired Contemporary Restaurant",
  description:
    "Experience modern wood-fired cuisine, handmade pasta, craft cocktails, and warm candlelit hospitality at The Ember House. (Fictional demonstration website.)",
};

const RIBBON_PHRASES = [
  "White-Oak Open Hearth",
  "Seasonal Tasting Menu",
  "Handmade Pasta Daily",
  "180-Label Cellar",
  "Intimate 42-Seat Dining Room",
  "Warm Evening Hospitality",
];

const TASTING_COURSES = [
  { num: "01", name: "Hamachi Crudo", note: "Blood orange aguachile, green apple, coriander oil" },
  { num: "02", name: "Ember-Blistered Baby Leeks", note: "Hazelnut ricotta, black garlic, buckwheat crunch" },
  { num: "03", name: "Black Truffle Tagliolini", note: "Aged Parmigiano emulsion, winter black truffle" },
  { num: "04", name: "45-Day Dry-Aged Ribeye", note: "Roasted garlic thyme butter, charred shallots" },
  { num: "05", name: "Smoked Dark Chocolate Tart", note: "Salted caramel quenelle, toasted hazelnut praline" },
];

export default function HomePage() {
  return (
    <>
      {/* 1. Full-Screen Hero */}
      <section className={styles.hero} aria-label="Welcome to The Ember House">
        <img
          src="/images/hero-dining.jpg"
          alt="Candlelit walnut dining table overlooking the glowing wood-fired hearth kitchen at The Ember House"
          className={styles.heroMedia}
        />
        <div className={styles.heroScrim} aria-hidden="true" />
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroContent}>
            <span className={styles.heroScript}>
              Welcome to The Ember House
            </span>
            <h1 className={styles.heroTitle}>
              <span className={styles.heroMask}>
                <span className={styles.heroTitleLine}>Crafted by Ember,</span>
              </span>
              <span className={styles.heroMask}>
                <span className={`${styles.heroTitleLine} ${styles.heroTitleAccent}`}>
                  Served with Grace.
                </span>
              </span>
            </h1>
            <p className={styles.heroCopy}>
              Wood-fired contemporary dining, fresh handmade pasta, and rare
              wines—served in a warm, candlelit 42-seat dining room.
            </p>
            <div className={styles.heroActions}>
              <Button
                href="/reservations"
                variant="primary"
                icon={<ArrowRight size={15} aria-hidden="true" />}
              >
                Book a Table
              </Button>
              <Button href="/menu" variant="outlineLight">
                View Full Menu
              </Button>
            </div>
          </div>
          <div className={styles.heroBadgeWrap}>
            <ScrollBadge href="#philosophy" />
          </div>
        </div>
      </section>

      {/* 1B. Quick-Glance Info Strip (Crystal-Clear Visitor Orientation) */}
      <section className={styles.quickBar} aria-label="Restaurant highlights at a glance">
        <div className="container">
          <div className={styles.quickGrid}>
            <div className={styles.quickItem}>
              <span className={styles.quickIcon} aria-hidden="true">
                <Clock size={18} strokeWidth={1.8} />
              </span>
              <div>
                <div className={styles.quickLabel}>Dinner Hours</div>
                <div className={styles.quickValue}>Tue–Sun · From 5 PM</div>
              </div>
            </div>

            <div className={styles.quickItem}>
              <span className={styles.quickIcon} aria-hidden="true">
                <Flame size={18} strokeWidth={1.8} />
              </span>
              <div>
                <div className={styles.quickLabel}>Signature Style</div>
                <div className={styles.quickValue}>White-Oak Wood Fire</div>
              </div>
            </div>

            <div className={styles.quickItem}>
              <span className={styles.quickIcon} aria-hidden="true">
                <UtensilsCrossed size={18} strokeWidth={1.8} />
              </span>
              <div>
                <div className={styles.quickLabel}>Winter Tasting</div>
                <div className={styles.quickValue}>5 Courses · $115</div>
              </div>
            </div>

            <div className={styles.quickItem}>
              <span className={styles.quickIcon} aria-hidden="true">
                <MapPin size={18} strokeWidth={1.8} />
              </span>
              <div>
                <div className={styles.quickLabel}>Location (Demo)</div>
                <div className={styles.quickValue}>Pearl District, OR</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Ticker Ribbon */}
      <div className={styles.ribbon} aria-hidden="true">
        <div className={styles.ribbonTrack}>
          {[...RIBBON_PHRASES, ...RIBBON_PHRASES].map((phrase, idx) => (
            <span key={`${phrase}-${idx}`} className={styles.ribbonItem}>
              <span>{phrase}</span>
              <span className={styles.ribbonDot} />
            </span>
          ))}
        </div>
      </div>

      {/* 2. Introduction & Philosophy */}
      <section id="philosophy" className="section section-ivory">
        <div className="container">
          <div className={styles.philosophyGrid}>
            <Reveal variant="curtain">
              <div className={styles.philosophyVisuals}>
                <div className={`img-frame ${styles.philMainImg}`}>
                  <img
                    src="/images/kitchen-fire.jpg"
                    alt="Chef tending open flames inside The Ember House kitchen"
                  />
                </div>
                <div className={`img-frame ${styles.philSubImg}`}>
                  <img
                    src="/images/cocktail-bar.jpg"
                    alt="Amber smoked whiskey cocktail beside glowing hearth embers"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delay={1}>
              <div className={styles.philosophyBody}>
                <span className="eyebrow">Our Philosophy</span>
                <h2 className="section-title">
                  Honest Ingredients. Real Live Fire.
                </h2>
                <p className="section-lead">
                  Every evening begins hours before the doors open—seasoning
                  white oak, rolling fresh egg pasta by hand, and prepping
                  produce delivered straight from nine local partner farms.
                </p>
                <p className="section-lead">
                  No gimmicks or rushed turns. Just bright flavors, crisp
                  wood-fired crusts, thoughtful pairings, and a calm room made
                  for sharing meals with the people you love.
                </p>
                <blockquote className={styles.quoteBlock}>
                  &ldquo;Fire strips away the unnecessary, leaving only warmth,
                  aroma, and the true character of the harvest.&rdquo;
                </blockquote>

                <div className={styles.statsRow}>
                  <div>
                    <div className={styles.statNum}>42</div>
                    <div className={styles.statLabel}>Seats Nightly</div>
                  </div>
                  <div>
                    <div className={styles.statNum}>9</div>
                    <div className={styles.statLabel}>Partner Farms</div>
                  </div>
                  <div>
                    <div className={styles.statNum}>180+</div>
                    <div className={styles.statLabel}>Cellar Labels</div>
                  </div>
                </div>

                <div style={{ marginTop: "0.75rem" }}>
                  <Button
                    href="/about"
                    variant="ghostDark"
                    icon={<ArrowRight size={15} aria-hidden="true" />}
                  >
                    Read Our Story
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Signature Dishes */}
      <section className="section section-soft section-divider">
        <div className="container">
          <Reveal>
            <div className={styles.sectionHeaderRow}>
              <div>
                <span className="eyebrow">Popular Taste</span>
                <h2 className="section-title">Must-Try Dishes</h2>
              </div>
              <Button
                href="/menu"
                variant="outlineDark"
                icon={<ArrowRight size={15} aria-hidden="true" />}
              >
                Explore Full Menu
              </Button>
            </div>
          </Reveal>

          <div className={styles.dishGrid}>
            {SIGNATURE_DISHES.map((dish, idx) => (
              <Reveal key={dish.id} delay={((idx % 2) + 1) as 1 | 2}>
                <article className={styles.dishCard}>
                  <div className={`img-frame ${styles.dishImageWrap}`}>
                    {dish.badge && (
                      <span className={styles.dishBadge}>{dish.badge}</span>
                    )}
                    <span className={styles.dishRating} aria-label="Rated 5.0 out of 5">
                      <Star size={12} fill="var(--color-ember)" color="var(--color-ember)" aria-hidden="true" />
                      5.0
                    </span>
                    <img src={dish.image} alt={dish.name} />
                  </div>
                  <div className={styles.dishBody}>
                    <div className={styles.dishMeta}>
                      <h3 className={styles.dishName}>{dish.name}</h3>
                      <span className={styles.dishPrice}>${dish.price}</span>
                    </div>
                    <p className={styles.dishDesc}>{dish.description}</p>
                    <div className={styles.dishFooter}>
                      <span className={styles.dishCategory}>{dish.category}</span>
                      {dish.dietary && (
                        <div className="dietary-list" aria-label="Dietary notes">
                          {dish.dietary.map((tag) => (
                            <span
                              key={tag}
                              className="dietary-tag"
                              title={DIETARY_LABELS[tag]}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Chef's Special / Seasonal Tasting Menu */}
      <section className="section section-dark">
        <div className="container">
          <div className={styles.specialGrid}>
            <Reveal>
              <div className={styles.tastingPanel}>
                <div className={styles.tastingHeader}>
                  <div>
                    <span className="eyebrow eyebrow-gold">Chef&apos;s Special</span>
                    <h2 className={styles.tastingTitle}>Winter Hearth Tasting</h2>
                  </div>
                  <div className={styles.tastingPriceWrap}>
                    <span className={styles.tastingPrice}>$115</span>
                    <span className={styles.tastingPriceSub}>Per Guest</span>
                  </div>
                </div>

                <ol className={styles.courseList}>
                  {TASTING_COURSES.map((course) => (
                    <li key={course.num} className={styles.courseItem}>
                      <span className={styles.courseNum}>{course.num}</span>
                      <div>
                        <div className={styles.courseName}>{course.name}</div>
                        <div className={styles.courseNote}>{course.note}</div>
                      </div>
                    </li>
                  ))}
                </ol>

                <div className={styles.tastingActions}>
                  <Button
                    href="/reservations"
                    variant="primary"
                    icon={<ArrowRight size={15} aria-hidden="true" />}
                  >
                    Book Tasting Menu
                  </Button>
                  <Button href="/menu?category=Chef's%20Specials" variant="ghostLight">
                    Add Wine Pairing (+$68)
                  </Button>
                </div>
              </div>
            </Reveal>

            <Reveal delay={1} variant="curtain">
              <div className={styles.specialVisual}>
                <span className="eyebrow eyebrow-gold">Seasonal Feature</span>
                <h2 className="section-title">
                  Five Courses Written By Winter.
                </h2>
                <p className="section-lead">
                  An effortless way to experience our kitchen&apos;s signature
                  flavors in one evening. Vegetarian menus available on request.
                  Prices shown are demonstration examples.
                </p>
                <div className={`img-frame ${styles.specialImageLarge}`}>
                  <img
                    src="/images/dish-burrata.jpg"
                    alt="Lineup of seasonal tasting small plates plated in a dimly lit contemporary kitchen"
                  />
                </div>
                <div className={styles.specialCaption}>
                  <span>Chef Julian Vance (Fictional)</span>
                  <span>Tuesday – Sunday Evenings</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. Restaurant Atmosphere & Pillars */}
      <section className="section section-ivory">
        <div className="container">
          <Reveal>
            <div className={styles.sectionHeaderRow}>
              <div>
                <span className="eyebrow">Our Restaurant</span>
                <h2 className="section-title">A Place for Good Food</h2>
              </div>
              <p className="section-lead">
                Warm oak tables, soft pendant glow, creamy plaster tones, and
                the crackle of the open hearth—built to make every dinner feel
                like an occasion.
              </p>
            </div>
          </Reveal>

          <Reveal delay={1} variant="curtain">
            <div className={`img-frame ${styles.atmosphereHero}`}>
              <img
                src="/images/atmosphere-interior.jpg"
                alt="Architectural interior of The Ember House featuring deep charcoal walls, oak tables, woven leather chairs, and glowing hearth"
              />
            </div>
          </Reveal>

          <div className={styles.pillarsGrid}>
            {PHILOSOPHY_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.index} delay={((idx % 4) + 1) as 1 | 2 | 3 | 4}>
                <div className={styles.pillarCard}>
                  <span className={styles.pillarIndex}>{pillar.index}</span>
                  <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                  <p className={styles.pillarDesc}>{pillar.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Guest Testimonials (Clearly Fictional Sample Content) */}
      <section className="section section-soft section-divider">
        <div className="container">
          <Reveal>
            <div className={styles.sectionHeaderRow}>
              <div>
                <span className="eyebrow">Guest Voices</span>
                <h2 className="section-title">Our Guests Love It</h2>
              </div>
              <span className="demo-note">
                Clearly fictional sample reviews for demonstration.
              </span>
            </div>
          </Reveal>

          <div className={styles.testimonialsGrid}>
            {TESTIMONIALS.map((item, idx) => (
              <Reveal key={item.id} delay={((idx % 2) + 1) as 1 | 2}>
                <article className={styles.testimonialCard}>
                  <div className={styles.stars} aria-label={`${item.rating} out of 5 stars`}>
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star
                        key={i}
                        size={15}
                        fill="currentColor"
                        strokeWidth={1.2}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className={styles.testimonialQuote}>
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <div>
                    <div className={styles.testimonialAuthor}>{item.author}</div>
                    <div className={styles.testimonialRole}>{item.role}</div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Opening Hours & Location */}
      <section className="section section-ivory section-divider">
        <div className="container">
          <div className={styles.visitGrid}>
            <Reveal>
              <div className={styles.visitContent}>
                <span className="eyebrow">Visit Us</span>
                <h2 className="section-title">Hours &amp; Location</h2>
                <p className="section-lead" style={{ marginTop: "0.75rem" }}>
                  Located on Mercer Row in Portland&apos;s Pearl District. All
                  contact and street details below are fictional demo
                  information.
                </p>

                <div className={styles.infoBlock}>
                  <div className={styles.infoRow}>
                    <MapPin size={20} strokeWidth={1.7} className={styles.infoIcon} aria-hidden="true" />
                    <div className={styles.infoBody}>
                      <div className={styles.infoLabel}>Address (Demo)</div>
                      <div className={styles.infoValue}>
                        {SITE_INFO.address.street}, {SITE_INFO.address.city}
                      </div>
                    </div>
                  </div>

                  <div className={styles.infoRow}>
                    <Clock size={20} strokeWidth={1.7} className={styles.infoIcon} aria-hidden="true" />
                    <div className={styles.infoBody}>
                      <div className={styles.infoLabel}>Dinner Service</div>
                      <div className={styles.hoursCompact}>
                        {SITE_INFO.hours.map((entry) => (
                          <div key={entry.days} className={styles.hoursLine}>
                            <span><strong>{entry.days}</strong></span>
                            <span style={{ color: "var(--color-text-muted-light)" }}>
                              {entry.time}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className={styles.infoRow}>
                    <Phone size={20} strokeWidth={1.7} className={styles.infoIcon} aria-hidden="true" />
                    <div className={styles.infoBody}>
                      <div className={styles.infoLabel}>Concierge</div>
                      <div className={styles.infoValue}>{SITE_INFO.phone}</div>
                    </div>
                  </div>
                </div>

                <div style={{ marginTop: "2rem" }}>
                  <Button
                    href="/contact"
                    variant="outlineDark"
                    icon={<ArrowRight size={15} aria-hidden="true" />}
                  >
                    Directions &amp; Contact
                  </Button>
                </div>
              </div>
            </Reveal>

            <Reveal delay={1} variant="curtain">
              <div className={`img-frame ${styles.visitVisual}`}>
                <img
                  src="/images/wine-table.jpg"
                  alt="Warm bistro chairs and crystal wine glasses prepared for evening service"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 8. Reservation CTA Banner */}
      <ReservationBanner />
    </>
  );
}
