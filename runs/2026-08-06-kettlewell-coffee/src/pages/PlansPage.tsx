import { useState } from "react";
import { Check, Minus } from "@primitiv-ui/icons";
import { Button } from "../components/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../components/card";
import { Badge } from "../components/badge";
import { Divider } from "../components/divider";
import { SegmentedControl, SegmentedControlItem } from "../components/segmented-control";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableScrollArea,
} from "../components/table";
import {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionItem,
  AccordionTrigger,
  AccordionTriggerIcon,
} from "../components/accordion";
import { ChevronDown } from "@primitiv-ui/icons";

type Billing = "monthly" | "quarterly";

const PLANS = [
  {
    id: "taster",
    name: "Taster",
    blurb: "One bag, one origin, no commitment — the way to try us out.",
    monthly: 14,
    features: ["1 × 250g bag every 4 weeks", "Pick your origin each month", "Whole bean or ground to order", "Pause or cancel any time"],
    popular: false,
  },
  {
    id: "standard",
    name: "Standard",
    blurb: "Our most-subscribed plan — two bags, your choice of schedule.",
    monthly: 22,
    features: [
      "2 × 250g bags every 4 weeks",
      "Pick your origin each month",
      "Whole bean or ground to order",
      "Free shipping",
      "Tasting notes card with every delivery",
    ],
    popular: true,
  },
  {
    id: "reserve",
    name: "Reserve",
    blurb: "First access to micro-lot origins, for the serious cupping table.",
    monthly: 38,
    features: [
      "2 × 250g bags every 2 weeks",
      "Access to limited micro-lots",
      "Whole bean or ground to order",
      "Free shipping",
      "Tasting notes card with every delivery",
      "Priority access to new arrivals",
    ],
    popular: false,
  },
];

const COMPARISON_ROWS: Array<{
  feature: string;
  taster: string | boolean;
  standard: string | boolean;
  reserve: string | boolean;
}> = [
  { feature: "Bags per delivery", taster: "1", standard: "2", reserve: "2" },
  { feature: "Delivery frequency", taster: "Every 4 weeks", standard: "Every 4 weeks", reserve: "Every 2 weeks" },
  { feature: "Bag size", taster: "250g", standard: "250g", reserve: "250g" },
  { feature: "Origin choice each cycle", taster: true, standard: true, reserve: true },
  { feature: "Access to micro-lots", taster: false, standard: false, reserve: true },
  { feature: "Free shipping", taster: false, standard: true, reserve: true },
  { feature: "Tasting notes card", taster: false, standard: true, reserve: true },
  { feature: "Priority on new arrivals", taster: false, standard: false, reserve: true },
  { feature: "Wholesale pricing on reorder bags", taster: false, standard: false, reserve: true },
  { feature: "Pause or cancel any time", taster: true, standard: true, reserve: true },
];

const FAQS = [
  {
    value: "billing",
    question: "How does billing work?",
    answer:
      "Monthly plans are billed the day your order ships. Quarterly billing charges three cycles up front at a 10% discount and still ships on your normal schedule — you're just paying for it less often.",
  },
  {
    value: "origin",
    question: "Can I change my origin every cycle?",
    answer:
      "Yes. About a week before each delivery we email you the origins available that cycle; reply or update your account and we'll roast to your pick. If you don't choose, we send our current house favourite.",
  },
  {
    value: "grind",
    question: "What grind sizes do you offer?",
    answer:
      "Whole bean, or ground to order for filter, espresso, moka pot, or French press. We grind right before packing, the same day the bag ships.",
  },
  {
    value: "pause",
    question: "Can I pause or skip a delivery?",
    answer:
      "Any time, from your account page, with no fee and no notice period. A pause simply skips your next roast date and resumes on the following one.",
  },
  {
    value: "shipping",
    question: "Do you ship outside the UK?",
    answer:
      "Currently we ship to the UK and Ireland only. We're testing EU shipping with a small group of subscribers and expect to open it up later this year.",
  },
  {
    value: "returns",
    question: "What if a bag arrives stale or damaged?",
    answer:
      "Email us a photo within 14 days and we'll send a replacement bag on the next roast day, no questions asked — that's true whether you're on a plan or ordered a one-off bag.",
  },
];

function formatPrice(monthly: number, billing: Billing) {
  if (billing === "monthly") {
    return { primary: `£${monthly}`, suffix: "/month", note: "Billed monthly" };
  }
  const quarterlyMonthly = monthly * 0.9;
  const quarterlyTotal = quarterlyMonthly * 3;
  return {
    primary: `£${quarterlyMonthly.toFixed(2)}`,
    suffix: "/month",
    note: `Billed £${quarterlyTotal.toFixed(2)} every 3 months — save 10%`,
  };
}

export function PlansPage() {
  const [billing, setBilling] = useState<Billing>("monthly");

  return (
    <>
      <section className="mx-auto max-w-[1200px] px-space-16 pt-space-56 pb-space-24 md:px-space-32 md:pt-space-80">
        <div className="mx-auto flex max-w-[640px] flex-col items-center gap-space-16 text-center">
          <h1 className="text-40 font-semibold text-(--content-primary) md:text-48">Plans & pricing</h1>
          <p className="text-17 text-(--content-secondary)">
            Every plan roasts to order and ships within 48 hours. Change your origin, pause, or
            cancel whenever you like — there's no contract.
          </p>
          <SegmentedControl
            value={billing}
            onValueChange={(value) => setBilling(value as Billing)}
            aria-label="Billing frequency"
            className="mt-space-8"
          >
            <SegmentedControlItem value="monthly">Pay monthly</SegmentedControlItem>
            <SegmentedControlItem value="quarterly">Pay quarterly · save 10%</SegmentedControlItem>
          </SegmentedControl>
        </div>
      </section>

      {/* Plan cards */}
      <section className="mx-auto max-w-[1200px] px-space-16 py-space-40 md:px-space-32">
        <div className="grid gap-space-24 md:grid-cols-3">
          {PLANS.map((plan) => {
            const price = formatPrice(plan.monthly, billing);
            return (
              <Card key={plan.id} elevation={plan.popular ? "raised" : "flat"} size="lg" className={plan.popular ? "ring-2 ring-(--color-brand-500)" : undefined}>
                <CardContent>
                  <CardHeader>
                    <CardTitle>{plan.name}</CardTitle>
                    {plan.popular ? <Badge tone="info">Most popular</Badge> : null}
                  </CardHeader>
                  <CardDescription>{plan.blurb}</CardDescription>

                  <div className="mt-space-16 flex items-baseline gap-space-4">
                    <span className="text-40 font-semibold text-(--content-primary)">{price.primary}</span>
                    <span className="text-16 text-(--content-muted)">{price.suffix}</span>
                  </div>
                  <p className="text-13 text-(--content-muted)">{price.note}</p>

                  <Divider className="my-space-20" />

                  <ul className="flex flex-col gap-space-12">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-space-8 text-15 text-(--content-secondary)">
                        <Check size={18} className="mt-[2px] shrink-0 text-(--color-brand-600)" aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <CardFooter justify="start" className="mt-space-24">
                    <Button size="md" variant={plan.popular ? "primary" : "secondary"} className="w-full">
                      Choose {plan.name}
                    </Button>
                  </CardFooter>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Dense comparison table */}
      <section className="mx-auto max-w-[1200px] px-space-16 py-space-40 md:px-space-32 md:py-space-56">
        <div className="mb-space-24 flex flex-col gap-space-8">
          <h2 className="text-28 font-semibold text-(--content-primary) md:text-32">Compare plans in detail</h2>
          <p className="text-16 text-(--content-secondary)">Every line, side by side.</p>
        </div>
        <TableScrollArea>
          <Table rows="striped" size="sm">
            <TableCaption>Feature comparison across the Taster, Standard, and Reserve plans.</TableCaption>
            <TableHead>
              <TableRow>
                <TableHeader scope="col">Feature</TableHeader>
                <TableHeader scope="col">Taster</TableHeader>
                <TableHeader scope="col">Standard</TableHeader>
                <TableHeader scope="col">Reserve</TableHeader>
              </TableRow>
            </TableHead>
            <TableBody>
              {COMPARISON_ROWS.map((row) => (
                <TableRow key={row.feature}>
                  <TableHeader scope="row">{row.feature}</TableHeader>
                  {[row.taster, row.standard, row.reserve].map((value, index) => (
                    <TableCell key={index}>
                      {typeof value === "boolean" ? (
                        value ? (
                          <Check size={18} className="text-(--color-brand-600)" aria-label="Included" />
                        ) : (
                          <Minus size={18} className="text-(--content-muted)" aria-label="Not included" />
                        )
                      ) : (
                        value
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableScrollArea>
      </section>

      {/* FAQ */}
      <section className="border-t border-(--border-subtle) bg-(--surface-subtle)">
        <div className="mx-auto max-w-[760px] px-space-16 py-space-56 md:px-space-32 md:py-space-64">
          <h2 className="mb-space-24 text-28 font-semibold text-(--content-primary) md:text-32">
            Questions, answered
          </h2>
          <Accordion>
            {FAQS.map((faq) => (
              <AccordionItem key={faq.value} value={faq.value}>
                <AccordionHeader>
                  <AccordionTrigger>
                    {faq.question}
                    <AccordionTriggerIcon>
                      <ChevronDown size={18} />
                    </AccordionTriggerIcon>
                  </AccordionTrigger>
                </AccordionHeader>
                <AccordionContent>
                  <p className="text-15 text-(--content-secondary)">{faq.answer}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </>
  );
}
