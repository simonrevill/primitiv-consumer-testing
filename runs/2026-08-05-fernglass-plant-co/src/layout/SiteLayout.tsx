import { type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Button,
  Divider,
  Field,
  FieldLabel,
  Input,
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  Stack,
} from "../components";
import { ThemeToggle } from "./ThemeToggle";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/plans", label: "Plans & pricing" },
  { to: "/about", label: "About" },
];

function LeafMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M16 29C9 27 5 21.5 5 14.5 5 9 8.5 4.5 16 3c7.5 1.5 11 6 11 11.5C27 21.5 23 27 16 29Z"
        fill="var(--primitiv-color-brand-200)"
      />
      <path
        d="M16 29V7"
        stroke="var(--primitiv-color-brand-600)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M16 12c-2.5-2-5.4-2.6-8-2M16 17c-3-1.6-6.2-1.7-9-.4M16 22c-2.7-1.2-5.6-1.3-8-.4"
        stroke="var(--primitiv-color-brand-600)"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SiteHeader() {
  const { pathname } = useLocation();

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="brand" aria-label="Fernglass Plant Co. — home">
          <LeafMark />
          <span className="brand__name">Fernglass</span>
        </Link>

        <NavigationMenu size="sm" className="site-nav" aria-label="Primary">
          <NavigationMenuList>
            {NAV_LINKS.map((link) => (
              <NavigationMenuItem key={link.to}>
                <NavigationMenuLink asChild active={pathname === link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="site-header__actions">
          <ThemeToggle />
          <Button asChild size="sm" variant="primary">
            <a href="mailto:hello@fernglassplant.example">Book a consult</a>
          </Button>
        </div>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Link to="/" className="brand" aria-label="Fernglass Plant Co. — home">
              <LeafMark />
              <span className="brand__name">Fernglass</span>
            </Link>
            <p className="site-footer__tagline">
              Indoor plant styling, workshops, and ongoing care for homes and offices
              across Alderbrook and the surrounding valley.
            </p>
          </div>

          <Stack gap="sm" className="site-footer__nav">
            <span className="site-footer__heading">Site</span>
            {NAV_LINKS.map((link) => (
              <Link key={link.to} to={link.to} className="site-footer__link">
                {link.label}
              </Link>
            ))}
          </Stack>

          <Stack gap="sm" className="site-footer__nav">
            <span className="site-footer__heading">Studio</span>
            <a className="site-footer__link" href="mailto:hello@fernglassplant.example">
              hello@fernglassplant.example
            </a>
            <a className="site-footer__link" href="tel:+15555016623">
              (555) 501-6623
            </a>
            <span className="site-footer__link">142 Willowmere Row, Alderbrook</span>
          </Stack>

          <form
            className="site-footer__newsletter"
            onSubmit={(event) => event.preventDefault()}
          >
            <Field size="sm">
              <FieldLabel>Growing tips, once a month</FieldLabel>
              <Stack direction="row" gap="xs">
                <Input type="email" placeholder="you@example.com" required />
                <Button type="submit" size="sm" variant="secondary">
                  Sign up
                </Button>
              </Stack>
            </Field>
          </form>
        </div>

        <Divider />

        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} Fernglass Plant Co. A fictional studio.</span>
          <span>Built with Primitiv.</span>
        </div>
      </div>
    </footer>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="site-main">{children}</main>
      <SiteFooter />
    </>
  );
}
