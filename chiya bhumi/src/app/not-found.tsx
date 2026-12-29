import { ArrowLeft } from "lucide-react";
import Button from "@/components/Button";

export default function NotFound() {
  return (
    <section
      className="section section-dark"
      style={{
        minHeight: "70vh",
        display: "flex",
        alignItems: "center",
        textAlign: "center",
      }}
    >
      <div className="container-narrow">
        <span className="eyebrow eyebrow-gold eyebrow-center">Error 404</span>
        <h1 className="section-title" style={{ color: "var(--color-ivory)" }}>
          This table could not be found.
        </h1>
        <p
          className="section-lead"
          style={{ marginInline: "auto", marginTop: "1rem", marginBottom: "2.25rem" }}
        >
          The page you&apos;re looking for may have moved. Return home or browse
          our seasonal menu instead.
        </p>
        <Button
          href="/"
          variant="primary"
          icon={<ArrowLeft size={15} aria-hidden="true" />}
        >
          Back to Home
        </Button>
      </div>
    </section>
  );
}
