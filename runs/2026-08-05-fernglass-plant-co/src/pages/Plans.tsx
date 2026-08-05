import {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionItem,
  AccordionTrigger,
  AccordionTriggerIcon,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardMedia,
  CardTitle,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableScrollArea,
  Tag,
} from "../components";

function ChevronIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m4 6 4 4 4-4" />
    </svg>
  );
}

function CheckMark({ label }: { label: string }) {
  return (
    <span className="check-yes" aria-label={label}>
      ✓
    </span>
  );
}

function NoMark() {
  return (
    <span className="check-no" aria-hidden="true">
      —
    </span>
  );
}

const PLANS = [
  {
    id: "sprout",
    name: "Sprout",
    price: "59",
    popular: false,
    visits: "1 per month",
    plants: "Up to 8",
    response: "5 business days",
    replacement: <NoMark />,
    repotting: <NoMark />,
    priority: <NoMark />,
  },
  {
    id: "bloom",
    name: "Bloom",
    price: "129",
    popular: true,
    visits: "2 per month",
    plants: "Up to 20",
    response: "48 hours",
    replacement: <CheckMark label="Up to 2 plants per year" />,
    repotting: <CheckMark label="One round included per year" />,
    priority: <NoMark />,
  },
  {
    id: "canopy",
    name: "Canopy",
    price: "249",
    popular: false,
    visits: "4 per month",
    plants: "Unlimited",
    response: "Same day",
    replacement: <CheckMark label="Unlimited" />,
    repotting: <CheckMark label="Included as needed" />,
    priority: <CheckMark label="Yes" />,
  },
];

const ROWS: Array<{ label: string; key: keyof (typeof PLANS)[number] }> = [
  { label: "Visits", key: "visits" },
  { label: "Plants covered", key: "plants" },
  { label: "Response time on issues", key: "response" },
  { label: "Free plant replacement", key: "replacement" },
  { label: "Seasonal repotting", key: "repotting" },
  { label: "Priority scheduling", key: "priority" },
];

const FAQ = [
  {
    q: "Do I need to buy the plants separately?",
    a: "No — for Styling & Install, plants, pots, and soil are all part of the quote you approve before we install. Care subscriptions cover the plants already in your space, whether we placed them or not.",
  },
  {
    q: "What happens if a plant dies between visits?",
    a: "On Bloom and Canopy, replacement is built into the plan at no extra cost, within the limits shown above. On Sprout, we'll flag anything failing during a visit and quote a low-cost swap — most Sprout clients upgrade after their first replacement.",
  },
  {
    q: "Can I pause or cancel my subscription?",
    a: "Yes. Subscriptions run month-to-month with no contract. Pause for up to two months a year (helpful if you travel) or cancel with 14 days' notice before your next billing date.",
  },
  {
    q: "Do you work with offices, not just homes?",
    a: "About a third of our care subscriptions are commercial — studios, clinics, small offices. Pricing is the same; we just size the plan to square footage and plant count during the consultation.",
  },
  {
    q: "What if I'm away when the technician arrives?",
    a: "You don't need to be home. Most clients give us a lockbox code or building access instructions, and we leave a short visit note — what we did, what to watch for — every time.",
  },
  {
    q: "How far do you travel?",
    a: "We service Alderbrook and the surrounding valley within about a 25-mile radius of the studio. Just outside that range? Ask us — we sometimes make exceptions for standing subscriptions.",
  },
];

export function Plans() {
  return (
    <>
      <section className="section section--tight">
        <div className="container">
          <div className="section-heading">
            <Tag className="eyebrow" tone="neutral">
              Plans &amp; pricing
            </Tag>
            <h1>Choose how much you want to hand off.</h1>
            <p className="body-lead">
              Book a one-time project, drop into a workshop, or settle into a
              standing care subscription. Every price below is what you actually
              pay — no callout fees, no surprise line items.
            </p>
          </div>

          <div className="card-grid">
            <Card layout="horizontal" elevation="raised">
              <CardMedia>
                <img
                  src="https://picsum.photos/seed/fernglass-service-install/700/700"
                  alt=""
                  width={700}
                  height={700}
                  loading="lazy"
                />
              </CardMedia>
              <CardContent>
                <CardHeader>
                  <CardTitle>Styling &amp; install</CardTitle>
                </CardHeader>
                <div className="price">
                  <span className="price__value">$480</span>
                  <span className="price__unit">starting, per room</span>
                </div>
                <CardDescription>
                  A single visit to assess your light and layout, then a curated
                  plant selection, delivery, and install. Whole-home projects are
                  quoted after a walkthrough.
                </CardDescription>
                <div className="tag-row">
                  <Tag size="sm">In-home or virtual consult</Tag>
                  <Tag size="sm">Pots &amp; soil included</Tag>
                  <Tag size="sm">1-week follow-up check</Tag>
                </div>
                <CardFooter justify="start">
                  <Button asChild variant="primary" size="sm">
                    <a href="mailto:hello@fernglassplant.example">Request a quote</a>
                  </Button>
                </CardFooter>
              </CardContent>
            </Card>

            <Card layout="horizontal" elevation="raised">
              <CardMedia>
                <img
                  src="https://picsum.photos/seed/fernglass-service-workshop/700/700"
                  alt=""
                  width={700}
                  height={700}
                  loading="lazy"
                />
              </CardMedia>
              <CardContent>
                <CardHeader>
                  <CardTitle>Workshops</CardTitle>
                </CardHeader>
                <div className="price">
                  <span className="price__value">$65</span>
                  <span className="price__unit">per seat</span>
                </div>
                <CardDescription>
                  Small-group sessions in the studio, capped at ten seats. Bring
                  your own container or buy one at the door.
                </CardDescription>
                <div className="tag-row">
                  <Tag size="sm">Terrarium building</Tag>
                  <Tag size="sm">Propagation basics</Tag>
                  <Tag size="sm">Repotting 101</Tag>
                </div>
                <CardFooter justify="start">
                  <Button asChild variant="primary" size="sm">
                    <a href="mailto:hello@fernglassplant.example">See this month&apos;s dates</a>
                  </Button>
                </CardFooter>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <h2>Care subscriptions</h2>
            <p>
              Ongoing visits so nothing on the comparison table below becomes your
              problem to remember.
            </p>
          </div>

          <div className="table-scroll">
            <TableScrollArea>
              <Table rows="striped">
                <TableCaption>
                  Monthly pricing for standing plant-care subscriptions, billed
                  monthly with no long-term contract.
                </TableCaption>
                <TableHead>
                  <TableRow>
                    <TableHeader scope="col">Plan</TableHeader>
                    {PLANS.map((plan) => (
                      <TableHeader scope="col" key={plan.id}>
                        <div className="plan-column-header">
                          {plan.popular && (
                            <Badge
                              className="plan-column-header__badge"
                              tone="success"
                              size="sm"
                            >
                              Most popular
                            </Badge>
                          )}
                          <span>{plan.name}</span>
                        </div>
                      </TableHeader>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {ROWS.map((row) => (
                    <TableRow key={row.label}>
                      <TableHeader scope="row">{row.label}</TableHeader>
                      {PLANS.map((plan) => (
                        <TableCell key={plan.id}>{plan[row.key]}</TableCell>
                      ))}
                    </TableRow>
                  ))}
                  <TableRow>
                    <TableHeader scope="row">Price</TableHeader>
                    {PLANS.map((plan) => (
                      <TableCell key={plan.id}>
                        <span className="price__value" style={{ fontSize: "var(--primitiv-font-size-24)" }}>
                          ${plan.price}
                        </span>
                        <span className="price__unit"> /mo</span>
                      </TableCell>
                    ))}
                  </TableRow>
                </TableBody>
              </Table>
            </TableScrollArea>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <h2>Questions before you book</h2>
          </div>
          <Accordion className="faq">
            {FAQ.map((item, index) => (
              <AccordionItem value={`item-${index}`} key={item.q}>
                <AccordionHeader>
                  <AccordionTrigger>
                    {item.q}
                    <AccordionTriggerIcon>
                      <ChevronIcon />
                    </AccordionTriggerIcon>
                  </AccordionTrigger>
                </AccordionHeader>
                <AccordionContent>
                  <p>{item.a}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </>
  );
}
