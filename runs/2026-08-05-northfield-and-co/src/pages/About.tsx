import { FormEvent, useState } from "react";
import { Avatar, Button, Field, Input, Status, Tabs, Textarea } from "@primitiv-ui/react";
import "../styles/about.css";

const team = [
  {
    name: "Mara Voss",
    role: "Founding Principal, Architecture",
    seed: "northfield-team-mara",
  },
  {
    name: "Theo Kessler",
    role: "Director of Interiors",
    seed: "northfield-team-theo",
  },
  {
    name: "Priya Anand",
    role: "Head of Projects",
    seed: "northfield-team-priya",
  },
];

const process = [
  {
    value: "discover",
    label: "Discover",
    body: "We start on site, not at a desk. A measured survey, a long conversation about how you actually use the space, and an honest read on what your budget can realistically do.",
  },
  {
    value: "design",
    label: "Design",
    body: "Concepts, then drawings, then materials — each stage signed off before we move to the next, so nothing about the final specification is a surprise.",
  },
  {
    value: "deliver",
    label: "Deliver",
    body: "We stay involved through the build: tendering, site visits, snagging. The project ends when you've lived with it for a season and nothing needs revisiting.",
  },
];

export default function About() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <section className="nf-about-statement">
        <p className="nf-eyebrow">About Northfield & Co.</p>
        <h1 className="nf-about-statement__text">
          We design for how you'll actually live in it.
        </h1>
      </section>

      <section className="nf-about-story">
        <p className="nf-body">
          Northfield & Co. was founded in 2012 by Mara Voss, on a simple
          premise: a home should get quieter and more useful over time, not
          more precious. Twelve years and a hundred and forty-odd projects
          later, that's still the brief we give ourselves on every job,
          whether it's a single kitchen or a full new build.
        </p>
        <p className="nf-body">
          We keep the studio small on purpose. Every project gets a named
          architect and a named interior lead from the first site visit to
          the final walkthrough — no hand-offs to someone you've never met
          halfway through.
        </p>
      </section>

      <section className="nf-about-team" aria-labelledby="team-heading">
        <h2 id="team-heading" className="nf-about-team__heading">
          The team
        </h2>
        <ul className="nf-about-team__grid">
          {team.map((person) => (
            <li key={person.seed} className="nf-team-card">
              <Avatar.Root className="nf-team-card__avatar">
                <Avatar.Image
                  src={`https://picsum.photos/seed/${person.seed}/480/480`}
                  alt={`Portrait of ${person.name}`}
                />
                <Avatar.Fallback>
                  {person.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </Avatar.Fallback>
              </Avatar.Root>
              <p className="nf-team-card__name">{person.name}</p>
              <p className="nf-team-card__role">{person.role}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="nf-about-process" aria-labelledby="process-heading">
        <h2 id="process-heading" className="nf-about-process__heading">
          How we work
        </h2>
        <Tabs.Root defaultValue="discover" className="nf-process-tabs">
          <Tabs.List label="Studio process" className="nf-process-tabs__list">
            {process.map((step) => (
              <Tabs.Trigger
                key={step.value}
                value={step.value}
                className="nf-process-tabs__trigger"
              >
                {step.label}
              </Tabs.Trigger>
            ))}
          </Tabs.List>
          {process.map((step) => (
            <Tabs.Content
              key={step.value}
              value={step.value}
              className="nf-process-tabs__panel"
            >
              <p className="nf-body nf-body--muted">{step.body}</p>
            </Tabs.Content>
          ))}
        </Tabs.Root>
      </section>

      <section className="nf-about-contact" aria-labelledby="contact-heading">
        <div className="nf-about-contact__intro">
          <h2 id="contact-heading" className="nf-about-contact__heading">
            Get in touch
          </h2>
          <p className="nf-body nf-body--muted">
            Tell us a little about the project and we'll come back to you
            within two working days — usually with a couple of questions
            before we suggest a starting point.
          </p>
          <address className="nf-about-contact__address">
            Northfield & Co.
            <br />
            14 Mill Yard, Alderbrook
            <br />
            <a href="mailto:studio@northfieldandco.example">
              studio@northfieldandco.example
            </a>
            <br />
            <a href="tel:+441865496142">01865 496 142</a>
          </address>
        </div>

        {submitted ? (
          <Status className="nf-about-contact__success">
            Thanks — your message is in. We'll be in touch within two working
            days.
          </Status>
        ) : (
          <form className="nf-about-contact__form" onSubmit={handleSubmit}>
            <Field.Root className="nf-form-field">
              <Field.Label className="nf-form-field__label">Name</Field.Label>
              <Input
                name="name"
                required
                className="nf-form-field__control"
              />
            </Field.Root>
            <Field.Root className="nf-form-field">
              <Field.Label className="nf-form-field__label">Email</Field.Label>
              <Input
                type="email"
                name="email"
                required
                className="nf-form-field__control"
              />
            </Field.Root>
            <Field.Root className="nf-form-field">
              <Field.Label className="nf-form-field__label">
                About the project
              </Field.Label>
              <Textarea
                name="message"
                rows={4}
                required
                className="nf-form-field__control nf-form-field__control--textarea"
              />
            </Field.Root>
            <Button type="submit" className="nf-about-contact__submit">
              Send message
            </Button>
          </form>
        )}
      </section>
    </>
  );
}
