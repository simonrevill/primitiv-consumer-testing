import { NavLink } from "react-router-dom";
import { Divider } from "../divider";

const EXPLORE_LINKS = [
  { to: "/", label: "Home" },
  { to: "/plans", label: "Plans & Pricing" },
  { to: "/story", label: "Our Story" },
];

export function Footer() {
  return (
    <footer className="border-t border-(--border-subtle) bg-(--surface-subtle)">
      <div className="mx-auto max-w-[1200px] px-space-16 py-space-56 md:px-space-32">
        <div className="grid gap-space-40 md:grid-cols-3">
          <div className="flex flex-col gap-space-12">
            <span className="text-20 font-semibold text-(--content-primary)">Kettlewell Coffee Roasters</span>
            <p className="text-15 text-(--content-secondary)">
              Small-batch coffee, roasted to order in Kettlewell. We buy direct from twelve
              origin partners and roast every bag within 48 hours of shipping.
            </p>
          </div>

          <div className="flex flex-col gap-space-12">
            <span className="text-13 font-semibold tracking-wide text-(--content-muted) uppercase">Explore</span>
            <nav aria-label="Footer" className="flex flex-col gap-space-8">
              {EXPLORE_LINKS.map((link) => (
                <NavLink key={link.to} to={link.to} className="text-15 text-(--content-secondary) hover:text-(--content-primary)">
                  {link.label}
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="flex flex-col gap-space-12">
            <span className="text-13 font-semibold tracking-wide text-(--content-muted) uppercase">Visit</span>
            <address className="flex flex-col gap-space-4 text-15 text-(--content-secondary) not-italic">
              <span>14 Millrace Lane</span>
              <span>Kettlewell, North Yorkshire</span>
              <a href="mailto:hello@kettlewellcoffee.example" className="hover:text-(--content-primary)">
                hello@kettlewellcoffee.example
              </a>
            </address>
          </div>
        </div>

        <Divider className="my-space-32" />

        <div className="flex flex-col items-start justify-between gap-space-8 text-13 text-(--content-muted) sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} Kettlewell Coffee Roasters. All rights reserved.</span>
          <span>A fictional roastery, built to show off Primitiv.</span>
        </div>
      </div>
    </footer>
  );
}
