import { NavLink } from "react-router-dom";
import { ArrowRight } from "@primitiv-ui/icons";
import { Button } from "../components/button";
import { Figure } from "../components/figure";
import { Tag } from "../components/tag";
import { Avatar, AvatarFallback, AvatarImage } from "../components/avatar";
import { AvatarGroup } from "../components/avatar-group";
import { Divider } from "../components/divider";

const FARMS = [
  {
    name: "Finca La Esperanza",
    place: "Huila, Colombia",
    process: "Washed",
    seed: "kettlewell-farm-colombia",
  },
  {
    name: "Gedeb Cooperative",
    place: "Yirgacheffe, Ethiopia",
    process: "Natural",
    seed: "kettlewell-farm-ethiopia",
  },
  {
    name: "Fazenda Santa Inês",
    place: "Minas Gerais, Brazil",
    process: "Pulped natural",
    seed: "kettlewell-farm-brazil",
  },
  {
    name: "Finca El Mirador",
    place: "Tarrazú, Costa Rica",
    process: "Honey",
    seed: "kettlewell-farm-costarica",
  },
];

const TEAM = [
  { name: "Priya Shah", role: "Founder & head roaster", seed: "kettlewell-team-priya" },
  { name: "Owen Bramley", role: "Green buyer", seed: "kettlewell-team-owen" },
  { name: "Ines Calder", role: "Roastery manager", seed: "kettlewell-team-ines" },
  { name: "Dev Prasad", role: "Wholesale & cafés", seed: "kettlewell-team-dev" },
];

const VALUES = [
  {
    title: "Direct trade, real prices",
    body: "We buy from twelve partners and pay above Fair Trade minimums on every contract, published on request.",
  },
  {
    title: "Small batches, always",
    body: "Nothing we roast exceeds twelve kilos at a time, so a batch is out the door within hours of finishing.",
  },
  {
    title: "No bag older than six weeks",
    body: "We roast to order rather than to stock, and we say so on the bag with the actual roast date.",
  },
];

export function StoryPage() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-[1200px] px-space-16 pt-space-56 pb-space-40 md:px-space-32 md:pt-space-80">
        <div className="grid items-center gap-space-40 md:grid-cols-2 md:gap-space-56">
          <div className="flex flex-col gap-space-16">
            <Tag>Our story</Tag>
            <h1 className="text-40 font-semibold text-(--content-primary) md:text-48">
              We started Kettlewell because most "fresh" coffee wasn't.
            </h1>
            <p className="text-17 text-(--content-secondary)">
              Priya Shah founded Kettlewell in 2019 after ten years buying green coffee for larger
              roasters — and getting frustrated watching good beans sit in warehouses for months.
              Kettlewell roasts to order, in batches small enough to finish within a day of an
              order coming in, from farms we've visited and buy from directly.
            </p>
          </div>
          <div className="overflow-hidden rounded-24">
            <img
              src="https://picsum.photos/seed/kettlewell-roastery-2/900/700"
              alt="A small roasting drum mid-batch inside the Kettlewell roastery"
              className="h-full w-full object-cover"
              width={900}
              height={700}
            />
          </div>
        </div>
      </section>

      {/* Minimal statement section */}
      <section className="border-y border-(--border-subtle)">
        <div className="mx-auto max-w-[680px] px-space-16 py-space-96 text-center md:py-space-140">
          <p className="text-28 leading-[1.3] font-medium text-(--content-primary) md:text-36">
            "If a bag isn't good enough for us to serve a farmer we buy from, we don't roast it."
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-[1200px] px-space-16 py-space-56 md:px-space-32">
        <div className="grid gap-space-32 md:grid-cols-3">
          {VALUES.map((value) => (
            <div key={value.title} className="flex flex-col gap-space-8">
              <h3 className="text-20 font-semibold text-(--content-primary)">{value.title}</h3>
              <p className="text-15 text-(--content-secondary)">{value.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Sourcing partners */}
      <section className="bg-(--surface-subtle) py-space-56 md:py-space-64">
        <div className="mx-auto max-w-[1200px] px-space-16 md:px-space-32">
          <div className="mb-space-32 flex flex-col gap-space-8">
            <h2 className="text-28 font-semibold text-(--content-primary) md:text-32">
              Four of our origin partners
            </h2>
            <p className="max-w-[60ch] text-16 text-(--content-secondary)">
              We work with twelve farms and cooperatives in total. Here are a few we've bought
              from every year since 2020.
            </p>
          </div>
          <div className="grid gap-space-24 md:grid-cols-2 lg:grid-cols-4">
            {FARMS.map((farm) => (
              <Figure key={farm.name} captionPosition="below">
                <Figure.Media>
                  <img
                    src={`https://picsum.photos/seed/${farm.seed}/480/360`}
                    alt=""
                    width={480}
                    height={360}
                  />
                </Figure.Media>
                <Figure.Caption>
                  <span className="block text-15 font-medium text-(--content-primary)">{farm.name}</span>
                  <span className="block text-13 text-(--content-muted)">
                    {farm.place} · {farm.process}
                  </span>
                </Figure.Caption>
              </Figure>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="mx-auto max-w-[1200px] px-space-16 py-space-56 md:px-space-32 md:py-space-64">
        <div className="mb-space-32 flex flex-col gap-space-8">
          <h2 className="text-28 font-semibold text-(--content-primary) md:text-32">The people roasting your coffee</h2>
        </div>
        <div className="grid gap-space-24 sm:grid-cols-2 md:grid-cols-4">
          {TEAM.map((person) => (
            <div key={person.name} className="flex flex-col items-start gap-space-8">
              <Avatar size="xl">
                <AvatarImage src={`https://picsum.photos/seed/${person.seed}/200/200`} alt="" />
                <AvatarFallback>
                  {person.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <span className="text-16 font-medium text-(--content-primary)">{person.name}</span>
              <span className="text-14 text-(--content-muted)">{person.role}</span>
            </div>
          ))}
        </div>

        <Divider className="my-space-32" />

        <div className="flex flex-col items-start gap-space-16 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-space-4">
            <span className="text-16 font-medium text-(--content-primary)">Plus the wider roastery crew</span>
            <span className="text-14 text-(--content-muted)">Ten of us keep the drums running most weeks.</span>
          </div>
          <AvatarGroup size="md" max={5}>
            <Avatar size="md">
              <AvatarImage src="https://picsum.photos/seed/kettlewell-crew-1/120/120" alt="" />
              <AvatarFallback>PS</AvatarFallback>
            </Avatar>
            <Avatar size="md">
              <AvatarImage src="https://picsum.photos/seed/kettlewell-crew-2/120/120" alt="" />
              <AvatarFallback>OB</AvatarFallback>
            </Avatar>
            <Avatar size="md">
              <AvatarImage src="https://picsum.photos/seed/kettlewell-crew-3/120/120" alt="" />
              <AvatarFallback>IC</AvatarFallback>
            </Avatar>
            <Avatar size="md">
              <AvatarImage src="https://picsum.photos/seed/kettlewell-crew-4/120/120" alt="" />
              <AvatarFallback>DP</AvatarFallback>
            </Avatar>
            <Avatar size="md">
              <AvatarImage src="https://picsum.photos/seed/kettlewell-crew-5/120/120" alt="" />
              <AvatarFallback>RN</AvatarFallback>
            </Avatar>
            <Avatar size="md">
              <AvatarImage src="https://picsum.photos/seed/kettlewell-crew-6/120/120" alt="" />
              <AvatarFallback>JL</AvatarFallback>
            </Avatar>
            <Avatar size="md">
              <AvatarImage src="https://picsum.photos/seed/kettlewell-crew-7/120/120" alt="" />
              <AvatarFallback>SW</AvatarFallback>
            </Avatar>
          </AvatarGroup>
        </div>
      </section>

      {/* Visit / contact CTA */}
      <section className="border-t border-(--border-subtle) bg-(--surface-subtle)">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start gap-space-24 px-space-16 py-space-56 md:flex-row md:items-center md:justify-between md:px-space-32">
          <div className="flex flex-col gap-space-8">
            <h2 className="text-28 font-semibold text-(--content-primary) md:text-32">Visit the roastery</h2>
            <p className="max-w-[52ch] text-16 text-(--content-secondary)">
              We open the roastery floor every Saturday, 9am–1pm, for cupping and bags straight
              off the drum. 14 Millrace Lane, Kettlewell, North Yorkshire.
            </p>
          </div>
          <Button size="lg" asChild>
            <NavLink to="/plans">
              See subscription plans
              <ArrowRight size={18} />
            </NavLink>
          </Button>
        </div>
      </section>
    </>
  );
}
