import { ArrowRight } from "lucide-react";
import Button from "./Button";
import Reveal from "./Reveal";
import styles from "./ReservationBanner.module.css";

interface ReservationBannerProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  image?: string;
}

export default function ReservationBanner({
  eyebrow = "Reserve Your Evening",
  title = "An intimate table awaits beside the hearth.",
  description = "We seat forty-two guests nightly across our main dining room and six-seat chef's counter. Book a demo reservation or explore our seasonal menu.",
  image = "/images/atmosphere-interior.jpg",
}: ReservationBannerProps) {
  return (
    <section className={styles.banner}>
      <img src={image} alt="" className={styles.bgImage} aria-hidden="true" />
      <div className={styles.scrim} aria-hidden="true" />
      <div className="container">
        <Reveal>
          <div className={styles.inner}>
            <span className="eyebrow eyebrow-gold eyebrow-center">{eyebrow}</span>
            <h2 className={styles.title}>{title}</h2>
            <p className={styles.copy}>{description}</p>
            <div className={styles.actions}>
              <Button
                href="/reservations"
                variant="primary"
                icon={<ArrowRight size={15} aria-hidden="true" />}
              >
                Book a Table
              </Button>
              <Button href="/menu" variant="outlineLight">
                View Seasonal Menu
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
