import { Link } from "react-router-dom";
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarImage,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardMedia,
  CardTitle,
  PullQuote,
  Tag,
} from "../components";

const OFFERINGS = [
  {
    title: "Styling & install",
    description:
      "A one-time visit to select, pot, and place plants suited to your light, layout, and how much fuss you actually want to put in.",
    seed: "fernglass-styling",
  },
  {
    title: "Workshops",
    description:
      "Small-group sessions in the studio — terrarium building, propagation, repotting — for people who want to learn, not just receive.",
    seed: "fernglass-workshop",
  },
  {
    title: "Care subscriptions",
    description:
      "Monthly visits that keep everything watered, pruned, and pest-checked, with plant replacement built into the plan.",
    seed: "fernglass-care",
  },
];

const STATS = [
  { value: "1,380+", label: "Plants placed since 2019" },
  { value: "94%", label: "Subscription renewal rate" },
  { value: "6 yrs", label: "Average studio relationship" },
  { value: "48 hr", label: "Response time on care visits" },
];

export function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__copy">
            <Tag className="eyebrow" tone="neutral">
              Indoor plant styling &amp; care
            </Tag>
            <h1>Living rooms, actually living.</h1>
            <p className="body-lead">
              Fernglass is a plant styling and care studio for people who want their
              homes to feel alive — without babysitting a windowsill of dying
              succulents. We select, install, and quietly maintain the greenery, so
              you just get to enjoy it.
            </p>
            <div className="hero__actions">
              <Button asChild size="lg" variant="primary">
                <a href="mailto:hello@fernglassplant.example">Book a consultation</a>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link to="/plans">See plans &amp; pricing</Link>
              </Button>
            </div>
          </div>
          <figure className="hero__media">
            <img
              src="https://picsum.photos/seed/fernglass-hero/1200/900"
              alt="A sunlit living room styled with a mix of tall floor plants and trailing shelf plants."
              width={1200}
              height={900}
            />
          </figure>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <h2>What we do</h2>
            <p>
              Three ways to work with us, depending on whether you want a single
              transformation, a new skill, or someone else to remember the watering
              schedule.
            </p>
          </div>
          <div className="card-grid card-grid--3">
            {OFFERINGS.map((offering) => (
              <Card key={offering.title} elevation="raised">
                <CardMedia>
                  <img
                    src={`https://picsum.photos/seed/${offering.seed}/800/600`}
                    alt=""
                    width={800}
                    height={600}
                    loading="lazy"
                  />
                </CardMedia>
                <CardContent>
                  <CardHeader>
                    <CardTitle>{offering.title}</CardTitle>
                  </CardHeader>
                  <CardDescription>{offering.description}</CardDescription>
                  <CardFooter justify="start">
                    <Button asChild variant="ghost" size="sm">
                      <Link to="/plans">See pricing</Link>
                    </Button>
                  </CardFooter>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="stat-row">
            {STATS.map((stat) => (
              <div className="stat" key={stat.label}>
                <span className="stat__value">{stat.value}</span>
                <span className="stat__label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="testimonial">
            <div>
              <PullQuote marks size="md">
                Fernglass didn&apos;t just bring in plants — they figured out which
                ones would survive my apartment&apos;s actual light, then kept them
                alive better than I ever did.
              </PullQuote>
              <div className="testimonial__attribution">
                <Avatar size="md">
                  <AvatarImage
                    src="https://picsum.photos/seed/fernglass-dana/96/96"
                    alt=""
                  />
                  <AvatarFallback>DO</AvatarFallback>
                </Avatar>
                <div className="testimonial__meta">
                  <span className="testimonial__name">Dana Okafor</span>
                  <span className="testimonial__role">Care subscriber since 2021</span>
                </div>
              </div>
            </div>
            <div className="testimonial__side">
              <AvatarGroup size="sm" max={5}>
                <Avatar size="sm">
                  <AvatarImage src="https://picsum.photos/seed/fernglass-c1/64/64" alt="" />
                  <AvatarFallback>AK</AvatarFallback>
                </Avatar>
                <Avatar size="sm">
                  <AvatarImage src="https://picsum.photos/seed/fernglass-c2/64/64" alt="" />
                  <AvatarFallback>RM</AvatarFallback>
                </Avatar>
                <Avatar size="sm">
                  <AvatarImage src="https://picsum.photos/seed/fernglass-c3/64/64" alt="" />
                  <AvatarFallback>JT</AvatarFallback>
                </Avatar>
                <Avatar size="sm">
                  <AvatarImage src="https://picsum.photos/seed/fernglass-c4/64/64" alt="" />
                  <AvatarFallback>SL</AvatarFallback>
                </Avatar>
                <Avatar size="sm">
                  <AvatarImage src="https://picsum.photos/seed/fernglass-c5/64/64" alt="" />
                  <AvatarFallback>PN</AvatarFallback>
                </Avatar>
                <Avatar size="sm">
                  <AvatarImage src="https://picsum.photos/seed/fernglass-c6/64/64" alt="" />
                  <AvatarFallback>EW</AvatarFallback>
                </Avatar>
              </AvatarGroup>
              <p className="testimonial__role">
                Trusted by 240+ households and studios across the valley.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band">
            <div className="cta-band__copy">
              <h2>Ready to bring your rooms to life?</h2>
              <p>
                Book a free 20-minute consultation — over video or in person — and
                we&apos;ll tell you honestly what will and won&apos;t survive your
                space.
              </p>
            </div>
            <Button asChild size="lg" variant="secondary">
              <a href="mailto:hello@fernglassplant.example">Book a consultation</a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
