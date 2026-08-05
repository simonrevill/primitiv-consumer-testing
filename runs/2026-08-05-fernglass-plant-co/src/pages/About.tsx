import { Figure, Tag } from "../components";

const PROCESS = [
  {
    title: "Consultation",
    description:
      "We walk the space, or hop on video, and talk light, humidity, pets, and how much maintenance you actually want to take on.",
  },
  {
    title: "Proposal",
    description:
      "Within a few days you get a plant list, a placement plan, and a firm price — nothing changes once you've signed off.",
  },
  {
    title: "Install",
    description:
      "Our team delivers, pots, and places everything in a single visit — most rooms take half a day, whole homes a full one.",
  },
  {
    title: "Ongoing care",
    description:
      "Optional, but where most clients land: a subscription visit calendar that starts the following month.",
  },
];

const GALLERY = [
  { seed: "fernglass-gallery-bench", caption: "The studio potting bench" },
  { seed: "fernglass-gallery-loft", caption: "A completed loft install" },
  { seed: "fernglass-gallery-workshop", caption: "A terrarium workshop in progress" },
  { seed: "fernglass-gallery-visit", caption: "A monthly care visit" },
];

const VALUES = [
  "Plants that actually fit your light",
  "No upsell you didn't ask for",
  "Same technician every visit",
  "Answers within one business day",
];

export function About() {
  return (
    <>
      <section className="statement-section">
        <div className="container statement-section__inner">
          <Tag className="eyebrow" tone="neutral">
            About Fernglass
          </Tag>
          <p className="statement-text">
            We believe a room without a living thing in it isn&apos;t finished yet.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="founder-grid">
            <img
              src="https://picsum.photos/seed/fernglass-founder/700/875"
              alt="Mara Voss, founder of Fernglass Plant Co., standing in the studio greenhouse."
              width={700}
              height={875}
              loading="lazy"
            />
            <div>
              <h2>Started with a dead fern, honestly</h2>
              <p className="body-lead">
                Mara Voss founded Fernglass in 2019 after killing her third
                consecutive apartment fern while working as a set dresser for local
                theatre productions. She had an eye for how a room reads and no
                idea how to keep anything alive in it — so she partnered with a
                horticulturist friend, and Fernglass became the answer to both
                problems at once.
              </p>
              <p className="body-lead">
                Six years later, the studio is nine people: stylists who train on
                real client rooms, growers who source and condition plants before
                they ever reach a doorstep, and a small care team that keeps
                several hundred households and studios on a visit calendar. The
                rule hasn&apos;t changed since year one — we don&apos;t place a
                plant we don&apos;t believe will survive where it&apos;s going.
              </p>
              <div className="values-row">
                {VALUES.map((value) => (
                  <Tag key={value} size="sm">
                    {value}
                  </Tag>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <h2>How a styling project actually works</h2>
          </div>
          <div className="process-list">
            {PROCESS.map((step, index) => (
              <div className="process-step" key={step.title}>
                <span className="process-step__index">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <h2>From the studio</h2>
          </div>
          <div className="gallery-grid">
            {GALLERY.map((item) => (
              <Figure key={item.seed} size="sm">
                <Figure.Media>
                  <img
                    src={`https://picsum.photos/seed/${item.seed}/500/650`}
                    alt=""
                    width={500}
                    height={650}
                    loading="lazy"
                  />
                </Figure.Media>
                <Figure.Caption>{item.caption}</Figure.Caption>
              </Figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
