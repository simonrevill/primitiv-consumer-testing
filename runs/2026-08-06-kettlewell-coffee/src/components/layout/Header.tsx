import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Close, Menu } from "@primitiv-ui/icons";
import { Button } from "../button";
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerOverlay,
  DrawerPortal,
  DrawerTitle,
  DrawerTrigger,
} from "../drawer";

const NAV_LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/plans", label: "Plans & Pricing", end: false },
  { to: "/story", label: "Our Story", end: false },
];

function navLinkClass({ isActive }: { isActive: boolean }) {
  return [
    "text-16 font-medium transition-colors",
    isActive ? "text-(--content-primary)" : "text-(--content-secondary) hover:text-(--content-primary)",
  ].join(" ");
}

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-(--border-subtle) bg-(--surface-default)/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-space-16 py-space-12 md:px-space-32">
        <NavLink to="/" className="flex items-baseline gap-space-4" aria-label="Kettlewell Coffee Roasters home">
          <span className="text-24 font-semibold tracking-tight text-(--content-primary)">Kettlewell</span>
          <span className="hidden text-13 text-(--content-muted) sm:inline">Coffee Roasters</span>
        </NavLink>

        <nav aria-label="Primary" className="hidden items-center gap-space-28 md:flex">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className={navLinkClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button asChild size="sm">
            <NavLink to="/plans">Start a subscription</NavLink>
          </Button>
        </div>

        <Drawer open={open} onOpenChange={setOpen}>
          <DrawerTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              aria-label="Open menu"
              className="md:hidden"
            >
              <Menu />
            </Button>
          </DrawerTrigger>
          <DrawerPortal>
            <DrawerOverlay />
            <DrawerContent side="right" width="sm">
              <DrawerHeader>
                <DrawerTitle>Menu</DrawerTitle>
                <DrawerClose asChild>
                  <Button variant="ghost" size="xs" aria-label="Close menu">
                    <Close />
                  </Button>
                </DrawerClose>
              </DrawerHeader>
              <DrawerBody>
                <nav aria-label="Primary" className="flex flex-col gap-space-20">
                  {NAV_LINKS.map((link) => (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      end={link.end}
                      onClick={() => setOpen(false)}
                      className="text-18 font-medium text-(--content-primary)"
                    >
                      {link.label}
                    </NavLink>
                  ))}
                  <Button asChild size="md" className="mt-space-12">
                    <NavLink to="/plans" onClick={() => setOpen(false)}>
                      Start a subscription
                    </NavLink>
                  </Button>
                </nav>
              </DrawerBody>
            </DrawerContent>
          </DrawerPortal>
        </Drawer>
      </div>
    </header>
  );
}
