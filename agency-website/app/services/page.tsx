import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/data";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
export default function Services() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <div className="eyebrow">Capabilities / 01</div>
          <h1 style={{ marginTop: 24 }}>
            THE RIGHT
            <br />
            <span style={{ color: "var(--accent)" }}>TOOLS FOR</span>
            <br />
            THE NEXT MOVE.
          </h1>
          <p className="lede">
            We combine strategy, design and engineering to build digital systems
            that are clear to use and ready for what comes next.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="The full stack"
            title="BUILT AROUND THE PROBLEM."
          >
            There’s no one-size-fits-all solution. We shape the right mix of
            thinking, craft and technology around your ambition.
          </SectionHeading>
          <div className="services-grid">
            {services.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </section>
      <section className="section" style={{ background: "var(--bg2)" }}>
        <div className="container detail-intro">
          <div>
            <div className="eyebrow">How we think</div>
            <h2 style={{ marginTop: 18 }}>
              A BUSINESS GOAL IS ALWAYS THE STARTING POINT.
            </h2>
          </div>
          <div className="detail-copy">
            <p>
              Technology is only useful when it helps someone move. Our work
              starts by understanding the friction, opportunity or experience
              you want to change. From there, we define a focused path to
              launch.
            </p>
            <Link className="card-link" href="/start-project">
              Talk through an idea <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>
      <section className="cta-section">
        <div className="container">
          <div className="eyebrow">Ready when you are</div>
          <h2>
            MAKE THE NEXT
            <br />
            <span style={{ color: "var(--accent)" }}>MOVE COUNT.</span>
          </h2>
          <Link
            className="button"
            href="/start-project"
            style={{ marginTop: 30 }}
          >
            Start a project <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}
export const metadata = {
  title: "Services — Digital Strategy, Design & Technology",
  description:
    "Explore Synthwave services across websites, software, AI automation, e-commerce and growth.",
};


