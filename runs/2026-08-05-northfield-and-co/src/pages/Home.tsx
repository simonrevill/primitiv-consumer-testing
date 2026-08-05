import { Link } from "react-router-dom";
import { Avatar, Button, VisuallyHidden } from "@primitiv-ui/react";
import "../styles/home.css";

const offerings = [
  {
    title: "Architecture",
    seed: "northfield-offering-architecture",
    description:
      "New builds and extensions designed from the ground up — planning, structure, and the drawings your contractor will actually build from.",
  },
  {
    title: "Interiors",
    seed: "northfield-offering-interiors",
    description:
      "Full interior specification: materials, furniture, lighting, and the small decisions that make a room feel finished.",
  },
  {
    title: "Renovation & Extensions",
    seed: "northfield-offering-renovation",
    description:
      "Reworking what's already there — knocking through, opening up, and making an older home work for how you live now.",
  },
];

const stats = [
  { value: "12 years", label: "In practice" },
  { value: "140+", label: "Projects delivered" },
  { value: "94%", label: "Clients who've referred us on" },
];

export default function Home() {
  return (
    <>
      <section className="nf-hero">
        <h1 className="nf-hero__title">Considered spaces, built to last.</h1>
        <p className="nf-hero__subtitle">
          Northfield &amp; Co. designs homes and workplaces that age well —
          material-first, quietly detailed, built around how people actually
          live.
        </p>
        <a className="nf-hero__cta" href="/services">
          See our services
        </a>
      </section>

      <section className="nf-offerings" aria-labelledby="offerings-heading">
        <h2 id="offerings-heading" className="nf-offerings__heading">
          What we do
        </h2>
        <div className="nf-offerings__grid">
          {offerings.map((offering) => (
            <article key={offering.seed} className="nf-offering-card">
              <img
                className="nf-offering-card__image"
                src={`https://picsum.photos/seed/${offering.seed}/800/600`}
                alt=""
                loading="lazy"
              />
              <h3 className="nf-offering-card__title">{offering.title}</h3>
              <p className="nf-offering-card__description">
                {offering.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="nf-credibility" aria-labelledby="credibility-heading">
        <VisuallyHidden asChild>
          <h2 id="credibility-heading">Why clients work with us</h2>
        </VisuallyHidden>
        <dl className="nf-credibility__stats">
          {stats.map((stat) => (
            <div key={stat.label} className="nf-credibility__stat">
              <dt className="nf-credibility__stat-value">{stat.value}</dt>
              <dd className="nf-credibility__stat-label">{stat.label}</dd>
            </div>
          ))}
        </dl>
        <figure className="nf-testimonial">
          <blockquote className="nf-testimonial__quote">
            Northfield didn't just draw what we asked for — they told us,
            gently, when we were wrong about what we needed. The house is
            better for it.
          </blockquote>
          <figcaption className="nf-testimonial__attribution">
            <Avatar.Root className="nf-testimonial__avatar">
              <Avatar.Image
                src="https://picsum.photos/seed/northfield-testimonial-1/160/160"
                alt=""
              />
              <Avatar.Fallback>AS</Avatar.Fallback>
            </Avatar.Root>
            <span>
              <span className="nf-testimonial__name">A. Sedgwick</span>
              <span className="nf-testimonial__project">
                Elm Close renovation
              </span>
            </span>
          </figcaption>
        </figure>
      </section>

      <section className="nf-closing-cta">
        <p className="nf-closing-cta__text">Let's talk about your project.</p>
        <Button asChild className="nf-closing-cta__button">
          <Link to="/services">Start here</Link>
        </Button>
      </section>
    </>
  );
}
