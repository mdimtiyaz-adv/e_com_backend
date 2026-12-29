import styles from "./PageHeader.module.css";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  image?: string;
  imageAlt?: string;
  centered?: boolean;
}

export default function PageHeader({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt = "",
  centered = false,
}: PageHeaderProps) {
  return (
    <section className={styles.wrapper}>
      {image && (
        <>
          <img src={image} alt={imageAlt} className={styles.bgImage} />
          <div className={styles.scrim} aria-hidden="true" />
        </>
      )}
      <div className="container">
        <div className={`${styles.content} ${centered ? styles.centered : ""}`}>
          <span className={`eyebrow eyebrow-gold ${centered ? "eyebrow-center" : ""}`}>
            {eyebrow}
          </span>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.subtitle}>{subtitle}</p>
        </div>
      </div>
    </section>
  );
}
