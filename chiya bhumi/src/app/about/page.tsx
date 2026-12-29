import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { PHILOSOPHY_PILLARS, STORY_TIMELINE } from "@/data/restaurant";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";
import ReservationBanner from "@/components/ReservationBanner";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Discover the philosophy, wood-fired craft, partner farms, and fictional culinary team behind The Ember House.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Story"
        title="Born around a single hearth."
        subtitle="An editorial dining room shaped by elemental cooking, enduring materials, and the simple pleasure of gathering around warmth."
        image="/images/atmosphere-interior.jpg"
        imageAlt="Interior dining room of The Ember House"
      />

      {/* Introduction — Alternating Image/Text */}
      <section className="section section-ivory">
        <div className="container">
          <div className={styles.splitSection}>
            <Reveal>
              <div className={`img-frame ${styles.visualFrame}`}>
                <img
                  src="/images/hero-dining.jpg"
                  alt="Warm walnut tables set beside the wood-fired hearth"
                />
              </div>
            </Reveal>
            <Reveal delay={1}>
              <div className={styles.textCol}>
                <span className="eyebrow">The Beginning</span>
                <h2 className={styles.heading}>
                  A quiet counterpoint to hurried city dining.
                </h2>
                <p className={styles.bodyCopy}>
                  The Ember House began as a sketch on heavy cotton paper: build
                  a dining room centered not on a bar or a spotlight, but on a
                  living brick hearth. Just forty-two seats arranged so every
                  guest catches the cedar smoke, brass candlelight, and rhythm
                  of service.
                </p>
                <p className={styles.bodyCopy}>
                  Notice that all brand history, names, and farm profiles
                  presented here represent a fictional contemporary hospitality
                  concept built for demonstration purposes.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Ingredients & Cooking Approach — Reversed */}
      <section className="section section-soft section-divider">
        <div className="container">
          <div className={`${styles.splitSection} ${styles.splitReverse}`}>
            <Reveal className={styles.visualCol}>
              <div className={`img-frame ${styles.visualFrame}`}>
                <img
                  src="/images/hearth-flames.jpg"
                  alt="Chef searing seasonal dishes over live flames in the kitchen"
                />
              </div>
            </Reveal>
            <Reveal delay={1} className={styles.textCol}>
              <div className={styles.textCol}>
                <span className="eyebrow">Craft &amp; Provenance</span>
                <h2 className={styles.heading}>
                  White oak, cast iron, and harvest timing.
                </h2>
                <p className={styles.bodyCopy}>
                  Our menu never prints a calendar in advance. Instead, nine
                  partner growers drop off crates of winter chicory, orchard
                  pears, heirloom squash, and coastal shellfish each morning. We
                  char, glaze, cure, and roast over kiln-seasoned white oak and
                  fruitwood embers for clean, lingering aroma.
                </p>
                <p className={styles.bodyCopy}>
                  Even our pasta dough and sourdough loaves lean on regional
                  stone-milled heritage grains—giving every course a tactile,
                  rooted sense of place.
                </p>
                <div style={{ marginTop: "0.75rem" }}>
                  <Button
                    href="/menu"
                    variant="outlineDark"
                    icon={<ArrowRight size={15} aria-hidden="true" />}
                  >
                    Explore Seasonal Menu
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Chef Introduction (Dark Editorial Band) */}
      <section className="section section-dark">
        <div className="container">
          <div className={styles.splitSection}>
            <Reveal>
              <div className={`img-frame ${styles.portraitFrame}`}>
                <img
                  src="/images/kitchen-fire.jpg"
                  alt="Fictional Executive Chef Julian Vance cooking over glowing hearth flames"
                />
              </div>
            </Reveal>
            <Reveal delay={1}>
              <div className={styles.textCol}>
                <span className="eyebrow eyebrow-gold">In The Kitchen</span>
                <h2 className={styles.heading} style={{ color: "var(--color-ivory)" }}>
                  Chef Julian Vance
                </h2>
                <p
                  className={styles.bodyCopy}
                  style={{ color: "rgba(245, 240, 232, 0.8)" }}
                >
                  <em>Fictional Chef Profile · Demonstration Content</em>
                </p>
                <p className={styles.bodyCopy} style={{ color: "var(--color-grey)" }}>
                  Trained in wood-fired bistros across San Sebastián and
                  Copenhagen, Chef Julian Vance spent fifteen years studying how
                  indirect ember heat transforms humble roots, dry-aged cuts,
                  and delicate seafood. His approach favors restraint: three or
                  four impeccable elements on every plate, balanced with acid,
                  texture, and unmistakable warmth.
                </p>
                <p className={styles.bodyCopy} style={{ color: "var(--color-grey)" }}>
                  Alongside Hospitality Director Nora Lindqvist, Julian leads a
                  tight-knit team dedicated to sincere, unhurried hospitality.
                </p>

                <div className={styles.chefMeta}>
                  <div>
                    <div className={styles.metaLabel}>Role</div>
                    <div className={styles.metaValue}>Chef-Partner</div>
                  </div>
                  <div>
                    <div className={styles.metaLabel}>Culinary Focus</div>
                    <div className={styles.metaValue}>Live-Fire &amp; Heritage Grain</div>
                  </div>
                  <div>
                    <div className={styles.metaLabel}>Kitchen Lead</div>
                    <div className={styles.metaValue}>15+ Years (Fictional)</div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values & Hospitality */}
      <section className="section section-soft">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Hospitality Values</span>
            <h2 className="section-title">What guides every evening.</h2>
          </Reveal>
          <div className={styles.valuesGrid}>
            {PHILOSOPHY_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.index} delay={((idx % 2) + 1) as 1 | 2}>
                <article className={styles.valueCard}>
                  <span className={styles.valueNum}>{pillar.index}</span>
                  <h3 className={styles.valueTitle}>{pillar.title}</h3>
                  <p className={styles.valueText}>{pillar.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Interior Gallery Feature & Story Timeline */}
      <section className="section section-ivory section-divider">
        <div className="container">
          <Reveal>
            <div className={styles.splitSection}>
              <div>
                <span className="eyebrow">Milestones</span>
                <h2 className="section-title">Our journey so far.</h2>
              </div>
              <div className={`img-frame ${styles.visualFrame}`}>
                <img
                  src="/images/wine-table.jpg"
                  alt="Evening table setup with velvet chairs and polished glassware"
                />
              </div>
            </div>
          </Reveal>

          <div className={styles.timeline}>
            {STORY_TIMELINE.map((item, idx) => (
              <Reveal key={item.year} delay={((idx % 3) + 1) as 1 | 2 | 3}>
                <div className={styles.timelineRow}>
                  <span className={styles.timelineYear}>{item.year}</span>
                  <h3 className={styles.timelineTitle}>{item.title}</h3>
                  <p className={styles.timelineDesc}>{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ReservationBanner
        eyebrow="Join Us Tonight"
        title="Experience the hearth firsthand."
        description="Reserve a seat in our main dining room or along the open kitchen counter."
      />
    </>
  );
}
