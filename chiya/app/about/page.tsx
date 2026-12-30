import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Marquee from "@/components/Marquee";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "How Brew & Bloom grew from a tiny cart to a neighborhood cafe — our story, values and team.",
};

const values = [
  "Quality ingredients",
  "Carefully prepared coffee",
  "Freshly prepared food",
  "Comfortable atmosphere",
  "Friendly hospitality",
];

const team = [
  { img: "https://i.pravatar.cc/400?img=12", name: "Aria Bloom", role: "Founder & Head Barista" },
  { img: "https://i.pravatar.cc/400?img=32", name: "Jonas Reed", role: "Kitchen Lead" },
  { img: "https://i.pravatar.cc/400?img=45", name: "Mia Chen", role: "Pastry Chef" },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <div className="page-hero">
          <Reveal>
            <span className="kicker">Our story</span>
            <h1>FROM A CART TO A COMMUNITY.</h1>
            <p>
              Brew &amp; Bloom started in 2023 with one espresso machine, a
              folding table and a stubborn belief: coffee tastes better when
              you take your time.
            </p>
          </Reveal>
        </div>

        <section>
          <div className="about-story">
            <Reveal>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "2rem", marginBottom: "1rem" }}>
                The beginning
              </h2>
              <p>
                Aria spent years pulling shots in busy downtown cafes and
                noticed the same thing everywhere: people loved the coffee but
                hated the rush. So she bought a cart, parked it outside the
                arts studios on Bloom Street, and started serving slow
                espressos to whoever stopped by.
              </p>
              <p>
                The cart became a corner. The corner became a cafe. Today,
                Brew &amp; Bloom is a proper neighborhood spot — same slow
                philosophy, bigger menu, same obsession with the details.
              </p>
              <p>
                Every bean is roasted within 10 days of serving. Every pastry
                is baked before sunrise. And every guest is treated like a
                regular, because most of them become one.
              </p>
            </Reveal>
          </div>

          <Reveal>
            <div className="phil-visual" style={{ maxWidth: 900, margin: "0 auto" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/landing image-Photoroom.png"
                alt="Inside Brew & Bloom cafe"
                style={{ height: 420, width: "100%", objectFit: "cover", transform: "none" }}
              />
            </div>
          </Reveal>
        </section>

        <Marquee items={["QUALITY", "CARE", "FRESHNESS", "HOSPITALITY", "COMMUNITY"]} />

        <section>
          <Reveal>
            <div className="section-head center">
              <span className="kicker">What we stand for</span>
              <h2 className="section-title">OUR VALUES</h2>
            </div>
          </Reveal>
          <div className="why-grid">
            {values.map((v, i) => (
              <Reveal key={v} delay={i * 70}>
                <div className="why-card">
                  <div className={`why-icon c${(i % 6) + 1}`}>✿</div>
                  <h3>{v}</h3>
                  <p>
                    {[
                      "Ingredients we can trace, suppliers we know by name.",
                      "Every shot pulled with attention, every cup tasted.",
                      "Nothing sits — food and drinks made to order.",
                      "A room designed for lingering, not rushing.",
                      "People who greet you by name and mean it.",
                    ][i]}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section style={{ background: "var(--white)" }}>
          <Reveal>
            <div className="section-head center">
              <span className="kicker">The crew</span>
              <h2 className="section-title">MEET THE TEAM</h2>
            </div>
          </Reveal>
          <div className="team-grid">
            {team.map((m, i) => (
              <Reveal key={m.name} delay={i * 80}>
                <article className="team-card">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={m.img} alt={m.name} />
                  <h3>{m.name}</h3>
                  <span>{m.role}</span>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div style={{ textAlign: "center", marginTop: "3rem" }}>
              <a href="/menu" className="btn btn-primary">
                Explore the Menu
              </a>
            </div>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
