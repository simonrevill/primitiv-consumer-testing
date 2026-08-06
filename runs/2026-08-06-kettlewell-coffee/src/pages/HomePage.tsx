import { NavLink } from "react-router-dom";
import { ArrowRight } from "@primitiv-ui/icons";
import { Button } from "../components/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardMedia, CardTitle } from "../components/card";
import { Avatar, AvatarFallback, AvatarImage } from "../components/avatar";
import { PullQuote } from "../components/pull-quote";
import { Tag } from "../components/tag";

const STATS = [
  { value: "12", label: "Origin partners, direct-trade" },
  { value: "48hrs", label: "Roast to ship, never longer" },
  { value: "4.9/5", label: "Average subscriber rating" },
  { value: "2019", label: "Roasting in Kettlewell since" },
];

const OFFERINGS = [
  {
    title: "Single-Origin Roasts",
    description:
      "One farm, one harvest, roasted in small batches so the cup tastes like where it came from — not like our roaster.",
    seed: "kettlewell-beans-3",
    tag: "Retail bags",
    href: "/plans",
  },
  {
    title: "Subscription Boxes",
    description:
      "Pick a plan, tell us how you brew, and a fresh bag lands on your doorstep on your schedule. Pause or change origin any time.",
    seed: "kettlewell-box-2",
    tag: "Most popular",
    href: "/plans",
  },
  {
    title: "Wholesale & Cafés",
    description:
      "We roast to spec for a short list of independent cafés — consistent supply, tasting support, and equipment help.",
    seed: "kettlewell-cafe-4",
    tag: "For businesses",
    href: "/story",
  },
];

export function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-[1200px] px-space-16 pt-space-56 pb-space-40 md:px-space-32 md:pt-space-96">
        <div className="grid items-center gap-space-40 md:grid-cols-2 md:gap-space-56">
          <div className="flex flex-col items-start gap-space-24">
            <Tag>Roasting since 2019</Tag>
            <h1 className="text-52 leading-[1.05] font-semibold text-(--content-primary) md:text-68">
              Small-batch coffee, roasted to order.
            </h1>
            <p className="max-w-[46ch] text-18 text-(--content-secondary) md:text-20">
              We buy direct from twelve origin partners, roast in batches under twelve kilos, and
              ship within 48 hours — so the bag in your kitchen still tastes like the harvest it
              came from.
            </p>
            <div className="flex flex-col gap-space-12 sm:flex-row">
              <Button size="lg" asChild>
                <NavLink to="/plans">
                  Start a subscription
                  <ArrowRight size={18} />
                </NavLink>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <NavLink to="/story">Our sourcing story</NavLink>
              </Button>
            </div>
          </div>
          <div className="overflow-hidden rounded-24">
            <img
              src="https://picsum.photos/seed/kettlewell-hero-7/900/1000"
              alt="Bags of Kettlewell coffee stacked beside a roasting drum, morning light through a warehouse window"
              className="h-full w-full object-cover"
              width={900}
              height={1000}
            />
          </div>
        </div>
      </section>

      {/* Credibility stats */}
      <section className="border-y border-(--border-subtle) bg-(--surface-subtle)">
        <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-space-32 px-space-16 py-space-40 md:grid-cols-4 md:px-space-32">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-space-4">
              <span className="text-36 font-semibold text-(--color-brand-600) md:text-40">{stat.value}</span>
              <span className="text-14 text-(--content-secondary)">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* What we do */}
      <section className="mx-auto max-w-[1200px] px-space-16 py-space-56 md:px-space-32 md:py-space-80">
        <div className="mb-space-40 flex flex-col gap-space-12 md:max-w-[60ch]">
          <h2 className="text-32 font-semibold text-(--content-primary) md:text-40">What we do</h2>
          <p className="text-17 text-(--content-secondary)">
            Three ways to get Kettlewell coffee, all roasted on the same equipment, to the same
            standard.
          </p>
        </div>
        <div className="grid gap-space-24 md:grid-cols-3">
          {OFFERINGS.map((offering) => (
            <Card key={offering.title} elevation="raised">
              <CardMedia>
                <img
                  src={`https://picsum.photos/seed/${offering.seed}/640/480`}
                  alt=""
                  width={640}
                  height={480}
                />
              </CardMedia>
              <CardContent>
                <CardHeader>
                  <CardTitle>{offering.title}</CardTitle>
                  <Tag size="sm">{offering.tag}</Tag>
                </CardHeader>
                <CardDescription>{offering.description}</CardDescription>
                <CardFooter justify="start">
                  <Button variant="link" size="sm" asChild>
                    <NavLink to={offering.href}>
                      Learn more
                      <ArrowRight size={16} />
                    </NavLink>
                  </Button>
                </CardFooter>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Minimal / generous-whitespace testimonial section */}
      <section className="border-t border-(--border-subtle)">
        <div className="mx-auto flex max-w-[760px] flex-col items-center gap-space-32 px-space-16 py-space-96 text-center md:py-space-140">
          <PullQuote marks size="lg">
            Kettlewell is the only subscription my partner and I have never cancelled. The
            Ethiopia natural they sent in March genuinely stopped me mid-sentence.
          </PullQuote>
          <div className="flex items-center gap-space-12">
            <Avatar size="md">
              <AvatarImage src="https://picsum.photos/seed/kettlewell-avatar-maria/96/96" alt="" />
              <AvatarFallback>MO</AvatarFallback>
            </Avatar>
            <div className="flex flex-col items-start text-left">
              <span className="text-15 font-medium text-(--content-primary)">Maren Okafor</span>
              <span className="text-14 text-(--content-muted)">Subscriber since 2021</span>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-(--color-brand-700)">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start gap-space-24 px-space-16 py-space-56 md:flex-row md:items-center md:justify-between md:px-space-32 md:py-space-64">
          <div className="flex flex-col gap-space-8">
            <h2 className="text-32 font-semibold text-(--color-absolute-white) md:text-36">
              Ready for fresher coffee?
            </h2>
            <p className="max-w-[48ch] text-17 text-(--color-brand-100)">
              Plans start at £14 a month, ship every one to four weeks, and you can change your
              origin or pause any time.
            </p>
          </div>
          <Button size="lg" variant="secondary" asChild>
            <NavLink to="/plans">
              See plans & pricing
              <ArrowRight size={18} />
            </NavLink>
          </Button>
        </div>
      </section>
    </>
  );
}
