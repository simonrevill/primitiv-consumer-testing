import { useState } from "react";
import { Link } from "react-router-dom";
import { Accordion, Button, RadioCard, Table } from "@primitiv-ui/react";
import "../styles/services.css";

type TierId = "consultation" | "full" | "interior";

const tiers: {
  id: TierId;
  name: string;
  tagline: string;
  price: string;
  description: string;
}[] = [
  {
    id: "consultation",
    name: "Consultation",
    tagline: "A day with an architect, on paper.",
    price: "From £650",
    description:
      "One site visit, one working session, one written report — a second opinion on a layout, a materials shortlist, or the direction to brief a contractor yourself.",
  },
  {
    id: "full",
    name: "Full Design & Build",
    tagline: "Concept to completion, one team throughout.",
    price: "From £18,500",
    description:
      "The complete service: concept design, statutory drawings, contractor tendering, and on-site management until the last coat of paint is dry.",
  },
  {
    id: "interior",
    name: "Interior Refresh",
    tagline: "New interiors, no structural work.",
    price: "From £6,200",
    description:
      "For homes that don't need walls moved — specification, sourcing, and styling for a space that already has good bones.",
  },
];

const comparisonRows: { label: string; values: Record<TierId, string> }[] = [
  {
    label: "Site visit & measured survey",
    values: { consultation: "Included", full: "Included", interior: "Included" },
  },
  {
    label: "Concept design & mood boards",
    values: { consultation: "—", full: "Included", interior: "Included" },
  },
  {
    label: "Planning & building-regs drawings",
    values: { consultation: "—", full: "Included", interior: "—" },
  },
  {
    label: "Interior & materials specification",
    values: { consultation: "Shortlist only", full: "Included", interior: "Included" },
  },
  {
    label: "Contractor tendering & selection",
    values: { consultation: "—", full: "Included", interior: "Optional" },
  },
  {
    label: "On-site project management",
    values: { consultation: "—", full: "Included", interior: "Optional" },
  },
  {
    label: "Typical timeline",
    values: { consultation: "2 weeks", full: "4–14 months", interior: "6–10 weeks" },
  },
  {
    label: "Typical investment",
    values: { consultation: "From £650", full: "From £18,500", interior: "From £6,200" },
  },
];

const faqs = [
  {
    value: "planning",
    question: "Do you handle planning permission and building regulations?",
    answer:
      "Yes — Full Design & Build includes preparing and submitting planning and building-regulations applications, and we correspond directly with your local authority until they're determined. Consultation and Interior Refresh don't include submissions, but we'll tell you plainly whether your project needs them.",
  },
  {
    value: "timeline",
    question: "How long does a typical project take?",
    answer:
      "An interior refresh usually lands in six to ten weeks from first visit to final styling. A full renovation or extension runs longer — four months for straightforward work, up to fourteen for larger or listed properties, mostly waiting on statutory approval and contractor availability rather than our drawing time.",
  },
  {
    value: "interiors-only",
    question: "Can I hire you for interiors only, without any structural work?",
    answer:
      "That's exactly what Interior Refresh is for. We'll only recommend structural involvement if we think the existing layout is working against you — and even then, it's your call.",
  },
  {
    value: "fees",
    question: "What's the fee structure?",
    answer:
      "Consultation is a fixed fee. Full Design & Build and Interior Refresh are quoted as a percentage of project value after an initial site visit, so the figure reflects your specific brief rather than a generic rate card.",
  },
  {
    value: "contractors",
    question: "Do you bring your own contractors, or work with ours?",
    answer:
      "Either. We maintain a shortlist of contractors we trust and will run a tender on your behalf, but if you already have someone you want to build with, we're glad to work alongside them — we just ask to review their programme before site work starts.",
  },
  {
    value: "coverage",
    question: "Which areas do you cover?",
    answer:
      "We're based in Alderbrook and take on projects within about two hours' drive for regular site visits. Further afield, we've made it work for the right project — get in touch and we'll tell you honestly if the logistics add up.",
  },
];

export default function Services() {
  const [tier, setTier] = useState<TierId>("full");

  return (
    <>
      <section className="nf-services-hero">
        <p className="nf-eyebrow">Services & investment</p>
        <h1 className="nf-services-hero__title">
          Work with us however involved you want to be.
        </h1>
        <p className="nf-lead">
          From a single afternoon of expert direction to full design-and-build
          delivery, every engagement starts with the same site visit and the
          same attention to detail.
        </p>
      </section>

      <section className="nf-services-picker" aria-labelledby="picker-heading">
        <h2 id="picker-heading" className="nf-services-picker__heading">
          Find your starting point
        </h2>
        <p className="nf-body nf-body--muted nf-services-picker__intro">
          Choose how you're picturing this project — the table below updates
          to show exactly what's included.
        </p>
        <RadioCard.Root
          value={tier}
          onValueChange={(value) => setTier(value as TierId)}
          aria-label="Project type"
          className="nf-services-picker__grid"
        >
          {tiers.map((t) => (
            <RadioCard.Item key={t.id} value={t.id} className="nf-service-card">
              <RadioCard.Indicator className="nf-service-card__indicator" />
              <h3 className="nf-service-card__name">{t.name}</h3>
              <p className="nf-service-card__tagline">{t.tagline}</p>
              <p className="nf-service-card__price">{t.price}</p>
              <p className="nf-service-card__description">{t.description}</p>
            </RadioCard.Item>
          ))}
        </RadioCard.Root>
      </section>

      <section className="nf-services-table-section" aria-labelledby="table-heading">
        <h2 id="table-heading" className="nf-services-table-section__heading">
          What's included
        </h2>
        <Table.ScrollArea className="nf-services-table__scroll">
          <Table.Root className="nf-services-table" aria-label="Comparison of service tiers">
            <Table.Caption captionSide="top" className="nf-services-table__caption">
              Compare Consultation, Full Design & Build, and Interior Refresh
            </Table.Caption>
            <Table.Head>
              <Table.Row>
                <Table.Header scope="col">Included</Table.Header>
                {tiers.map((t) => (
                  <Table.Header
                    key={t.id}
                    scope="col"
                    className={
                      tier === t.id ? "nf-services-table__col--selected" : undefined
                    }
                  >
                    {t.name}
                  </Table.Header>
                ))}
              </Table.Row>
            </Table.Head>
            <Table.Body>
              {comparisonRows.map((row) => (
                <Table.Row key={row.label}>
                  <Table.Header scope="row">{row.label}</Table.Header>
                  {tiers.map((t) => (
                    <Table.Cell
                      key={t.id}
                      className={
                        tier === t.id ? "nf-services-table__col--selected" : undefined
                      }
                    >
                      {row.values[t.id]}
                    </Table.Cell>
                  ))}
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
        </Table.ScrollArea>
      </section>

      <section className="nf-services-faq" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="nf-services-faq__heading">
          Common questions
        </h2>
        <Accordion.Root className="nf-services-faq__list" defaultValue="planning">
          {faqs.map((faq) => (
            <Accordion.Item key={faq.value} value={faq.value} className="nf-faq-item">
              <Accordion.Header>
                <Accordion.Trigger className="nf-faq-item__trigger">
                  {faq.question}
                  <Accordion.TriggerIcon className="nf-faq-item__icon">
                    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
                      <path
                        d="M4 6l4 4 4-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Accordion.TriggerIcon>
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="nf-faq-item__content">
                <p className="nf-body nf-body--muted">{faq.answer}</p>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </section>

      <section className="nf-services-cta">
        <p className="nf-services-cta__text">
          Not sure which one fits? Tell us about the project.
        </p>
        <Button asChild className="nf-services-cta__button">
          <Link to="/about">Get in touch</Link>
        </Button>
      </section>
    </>
  );
}
