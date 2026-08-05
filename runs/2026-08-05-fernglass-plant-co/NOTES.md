# NOTES

**Summary.** Fernglass Plant Co. is a fictional indoor-plant styling and care
studio — a three-page marketing site (Home, Plans & Pricing, About) built with
Vite + React + TypeScript and styled entirely from Primitiv's design tokens,
themed to the brand colour `#0a7755` via Primitiv's `theme` command. Copy,
business, people, and imagery are all invented; photography is seeded
`picsum.photos` placeholders per the brief. To run it: `npm install`, then
`npm run dev` (or `npm run build && npm run preview`). Screenshots for all
three pages at 390 / 768 / 1440px, plus two dark-mode checks, are in
`screenshots/`.

## Decisions & things that didn't go as planned

- **Brand colour → theme.** `primitiv init` scaffolds `primitiv.json` with a
  `theme.brand` field but does *not* generate the actual palette layer.
  Had to run `primitiv theme --brand "#0a7755" --out
  src/styles/primitiv/theme.css` explicitly, then `@import` it after
  `tokens.css` in `index.css`. It generates a full OKLCH-derived ramp for both
  `[data-theme="light"]` and `[data-theme="dark"]`, which is what the light/dark
  toggle switches between.

- **Pinning `0.1.29`.** `primitiv add` installs `@primitiv-ui/react` with a
  caret range (`^0.1.29`) by default. Edited `package.json` to the exact
  string `"0.1.29"` (no `^`) after the fact, per the brief's pin requirement.

- **`verbatimModuleSyntax` vs. the headless package.** `@primitiv-ui/react`
  ships its TypeScript source directly (`main`/`types` point at
  `./src/index.ts`, not a build output), and that source doesn't use
  `import { type X }` for type-only imports. Vite's default react-ts
  tsconfig turns on `verbatimModuleSyntax`, which made `tsc -b` fail with
  hundreds of errors *inside node_modules*. Fixed by setting
  `verbatimModuleSyntax: false` in `tsconfig.app.json` — a consumer-side
  tsconfig accommodation, not a library edit.

- **Button `asChild` + Slot bug.** The copied `Button` component
  unconditionally runs its children through `React.Children.map` to wrap bare
  text in a `<span>` for `text-box-trim`. `Children.map` always returns an
  array, even for a single child — so when `asChild` is set (e.g.
  `<Button asChild><Link to="/plans">…</Link></Button>`), the headless `Slot`
  receives an array instead of a lone element and throws "Slot requires
  exactly one React element child." Fixed directly in
  `src/components/button.tsx` (now our own copied file, per the brief) by
  skipping the wrap step when `asChild` is true. Logged here since it's a
  real defect in the copied component, not a usage mistake.

- **NavigationMenu for a 3-link nav.** `NavigationMenu` is built for a
  disclosure mega-menu (`Item`/`Trigger`/`Content`), which we don't need for
  three flat links. Per its own docs, an `Item` without a `value` is just a
  plain link and skips the disclosure machinery entirely, so `NavigationMenu`
  is still the right component — just used in its simplest configuration
  (no `Trigger`/`Content`, no controlled `value`).

- **No mobile drawer nav.** Primitiv's own docs say the mobile nav is
  deliberately a separate composition (`Drawer` + `Collapsible`) reused
  against `NavigationMenu.Link`, because mobile expands sections in place
  rather than one-panel-at-a-time. Since our nav has no sections to expand
  (three flat links), that composition doesn't add anything — the header
  just wraps the same links onto a second row via structural flexbox
  (`flex-wrap` + `order`) below `1024px`. Documented here as a deliberate
  scope call, not an oversight.

- **Table horizontal scroll.** `Table.ScrollArea` sets `overflow-x: auto`
  inline via the headless layer (confirmed in source; not visible in the
  copied stylesheet, which only caps `max-inline-size`). Wrapped it in an
  extra `.table-scroll` div anyway for the rounded border/frame around the
  scroll region — that chrome has no token-driven component of its own, so
  it's plain structural CSS per the brief's carve-out.

- **Font fallbacks.** The generated tokens set `--primitiv-font-family-heading:
  Khand;` / `-text: Asta Sans;` with no generic fallback. Added `, sans-serif`
  to both (and `, monospace` to the mono token) directly in the copied
  `tokens.css` so a slow/blocked font request degrades to a normal sans
  rather than the browser's default serif. This surfaced because this sandbox's
  network egress proxy blocks the Google Fonts *font-file* origin from
  headless Chromium specifically (see below) — but the fallback is a correct
  general-purpose fix regardless of that.

- **Screenshots show placeholder-grey images, not photos, and system-sans
  headings instead of Khand.** This build environment's outbound proxy
  allow-lists package registries but not arbitrary web hosts — `curl` from
  the shell can reach `fonts.googleapis.com` and `picsum.photos` fine, but
  the CDN hosts they redirect to (`fastly.picsum.photos`, and — from
  *headless Chromium specifically*, not from curl — the Google Fonts file
  origin) get `403`/reset by the proxy's policy gateway. Per this
  environment's own guidance ("do not retry organization policy denials,
  report them"), I didn't route around it. The site code itself is correct —
  Google Fonts `<link>`s in `index.html`, `picsum.photos/seed/...` URLs with
  fixed seeds throughout — and will render with real photography and Khand/
  Asta Sans in any normal browser/network. Gave the image containers
  (`CardMedia`, hero, gallery `Figure.Media`, founder photo) token-coloured
  backgrounds so the degraded state still reads as an intentional placeholder
  rather than a broken box.

## Component / token usage notes

- Layout primitives (`Stack`, `Box`, `Center`, `Spacer`, `Divider`) came from
  Primitiv; page-level grid layout (hero split, card grids, footer columns,
  gallery grid, pricing grid) is plain CSS Grid/Flexbox in `src/styles/site.css`
  since Primitiv has no page-layout component — every colour/spacing/radius
  value in that file still resolves a `--primitiv-*` custom property, nothing
  hand-picked.
- The pricing comparison table uses `Table` with `rows="striped"`, a `Badge`
  for "Most popular", and plain ✓/— glyphs (no icon package) coloured off
  `--primitiv-color-brand-600` / `--primitiv-content-muted`.
- FAQ uses `Accordion` (uncontrolled, single-open). Chevron is a hand-drawn
  inline SVG passed into `AccordionTriggerIcon`, which only supplies the
  rotate-on-open behaviour, not the glyph itself.
- Testimonial uses `PullQuote` + `Avatar`/`AvatarFallback` (graceful initials
  fallback when the seeded photo can't load — this is what's actually visible
  in the screenshots) + `AvatarGroup` for the "trusted by" row.
