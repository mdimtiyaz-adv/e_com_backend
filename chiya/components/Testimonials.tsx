const testimonials = [
  {
    stars: "★★★★★",
    quote:
      "The masala chai here is unreal. Cozy vibes and the chatpate is dangerously addictive!",
    name: "Priya S.",
    role: "Regular since 2023",
  },
  {
    stars: "★★★★★",
    quote:
      "Best place to study with a hot coffee and crispy pakoras. The staff remembers my order every time.",
    name: "Rahul M.",
    role: "College student",
  },
  {
    stars: "★★★★☆",
    quote:
      "Chowmein combo is huge and tasty. Perfect hangout spot for friends in the evening.",
    name: "Anita K.",
    role: "Food blogger",
  },
  {
    stars: "★★★★★",
    quote: "Every cup feels like home. Chiya Bhumi is my weekend ritual with family.",
    name: "Deepak T.",
    role: "Weekend visitor",
  },
];

export default function Testimonials() {
  const row = [...testimonials, ...testimonials];
  return (
    <section className="section-testimonials marquee" id="testimonials">
      <div className="testi-head">
        <h3 className="subtitle">Testimonials</h3>
        <h2 className="sectitle">OUR GUESTS LOVE IT</h2>
        <div className="para">
          <p>
            Thousands of happy customers — here&apos;s what they have to say
            about Chiya Bhumi.
          </p>
        </div>
      </div>
      <div className="testi-track">
        {row.map((t, i) => (
          <figure className="testi-card" key={`${t.name}-${i}`}>
            <div className="stars">{t.stars}</div>
            <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
            <figcaption>
              <strong>{t.name}</strong>
              <span>{t.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
