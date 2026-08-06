# NOTES

**Summary.** Kettlewell Coffee Roasters is a fictional small-batch coffee
roastery. The site is a three-page marketing/showcase build (Home, Plans &
Pricing, Our Story) in Vite + React + TypeScript + Tailwind CSS v4, with every
UI component sourced from Primitiv (`primitiv-ui` CLI, `@primitiv-ui/react`,
`@primitiv-ui/icons`, `@primitiv-ui/tokens`, all pinned to `0.1.29`) and no
other component/icon library. To run it: `npm install`, then `npm run dev`
(or `npm run build && npm run preview`). Screenshots at 390/768/1440px for
all three pages are in `screenshots/`.

This is a running log of decisions made when the obvious approach didn't pan
out, kept as I went per the brief.

## Styling approach: Primitiv registry (styled, copy-in) + Tailwind utilities

Went with Primitiv's styled copy-in components (`primitiv add <component>`,
Tailwind format) as the primary building blocks, laid out and spaced with
plain Tailwind utility classes. Concretely:

- Component *look* (colors, type, radii, padding, states) comes from the
  copied `styles.css` per component plus the shared token layer — untouched,
  token-driven.
- Component *placement* (flex/grid, responsive breakpoints, page max-width)
  is plain Tailwind utilities, per the brief's "structural CSS" exemption.
- Where a design value is needed inside a plain Tailwind utility (colors,
  spacing, type), it always resolves a Primitiv token — either through a
  Tailwind utility Primitiv's `@theme` mapping generated (`text-24`,
  `p-space-16`, `rounded-24`, `tracking-tight`) or, for tokens outside
  Tailwind's recognized namespaces, through the v4 arbitrary-var shorthand
  (`bg-(--surface-default)`, `text-(--content-primary)`,
  `border-(--border-subtle)`) — still a `var()` reference to a real token,
  never a hand-written value.
- Brand color went through Primitiv's own theming (`primitiv theme --brand
  "#0a7755"` → Harmoni-generated, contrast-checked light+dark ramp), not
  Tailwind config. Tailwind's `@theme` block is populated entirely by
  importing Primitiv's generated token files; nothing brand-related is
  defined in `tailwind.config`-style code.
- Where the two systems fight for the same property: **unlayered CSS always
  wins**, by design (Primitiv's own RFC 0008 decision) — all Primitiv output
  lives inside `@layer primitiv.*` sublayers, so a plain (unlayered) Tailwind
  utility class in JSX always overrides it, regardless of selector
  specificity. That made mixing the two very predictable once I understood
  it; no fights, no `!important` needed anywhere.

## Friction log

- **CLI has no `--help`.** `primitiv <cmd> --help` errors as an unexpected
  argument. Found the real flags by reading
  `crates/primitiv-cli/src/cli.rs` in the `primitiv-ui/primitiv` GitHub repo
  (research only — no component/style source was copied from there; every
  file in this project came from `primitiv init` / `primitiv add` / `npm
  install`).
- **`primitiv add` has no `--yes`.** Only `init` does; `add` just runs
  non-interactively once `primitiv.json` already has `styles.enabled` +
  `format` set, so dropping `--yes` from the `add` invocation was enough.
- **Tailwind-format tokens don't self-supply values.** `primitiv init
  --format tailwind` (and `primitiv tokens --format tailwind`) only emit a
  `@theme` block mapping Tailwind names to `--primitiv-*` custom properties
  — it does **not** emit the properties' actual values. The emitter's own
  source comment confirms this is intentional and "assumes the always-emitted
  canonical CSS defines the custom properties," but that canonical CSS is
  never written when your project's format is `tailwind`. Worked around it
  by additionally running `primitiv tokens --format css --out
  src/styles/primitiv/tokens-values.css` and importing that file *before*
  the `@theme` mapping file in `index.css`. Without this, every Primitiv
  color/spacing/type utility silently resolved to nothing.
- **Role tokens aren't in a Tailwind-recognized namespace.** Semantic tokens
  like `--surface-default`, `--content-primary`, `--border-subtle`,
  `--action-primary-default` don't map to Tailwind's `--color-*` namespace,
  so no plain utility class (`bg-surface-default`) exists for them — used
  the `bg-(--surface-default)` arbitrary-var shorthand instead throughout.
  More verbose, but still 100% token-resolved.
- **Font tokens have no fallback list.** `--primitiv-font-family-heading` /
  `-text` resolve to the bare names `Khand` / `Asta Sans` with nothing after
  them, so a slow/blocked Google Fonts request falls through to the
  browser's own default (often serif) rather than a sans-serif. Appended
  `, sans-serif` after the token in the one global `body` / `h1..h6` rule
  that sets font-family — a structural fallback keyword, not an invented
  font choice; the token still drives the value whenever it loads.
- **Real bug: `Button` + `asChild` crashes on a single element child.** The
  copied-in `button.tsx` wrapper runs its children through
  `Children.map()` unconditionally (to wrap bare text in a label `<span>`),
  but `Children.map` always returns an array — even for one child. The
  headless `Slot` (`asChild`'s composition primitive) requires
  `isValidElement(children)`, which an array of length 1 fails even though
  `Children.count` is 1. Every `<Button asChild><NavLink>…</NavLink></Button>`
  in the header/hero/CTAs threw `"Slot requires exactly one React element
  child."` Same pattern exists in `Badge`, `Tag`, `AccordionTrigger`, and
  `SegmentedControlItem`'s wrappers, though only `Button` hit it here. Fixed
  by editing my local copy of `wrapTextNodes` in `src/components/button.tsx`
  to return the child as-is when it's a single non-text element — this file
  is copy-in, consumer-owned source (per Primitiv's own docs: "owned by the
  consumer... may edit freely"), not something pulled by hand from GitHub.
- **`@primitiv-ui/react` ships source-first, which breaks `tsc -b` under
  Vite's default strict tsconfig.** The package's `package.json` points
  `main`/`types`/`exports` directly at raw `./src/index.ts` (no build step,
  no `.d.ts`). Vite's scaffolded `tsconfig.app.json` enables
  `verbatimModuleSyntax: true`, and `tsc -b` then type-checks the
  dependency's own uncompiled `.tsx` source against that rule, failing with
  dozens of `TS1484` errors — none in our code, all inside `node_modules`.
  `skipLibCheck` doesn't help; it only skips `.d.ts` files, not `.tsx`.
  Disabled `verbatimModuleSyntax` in `tsconfig.app.json` to unblock
  `npm run build`.
- **Had to hand-pin versions after install.** `primitiv add` writes
  `@primitiv-ui/react` into `package.json` as a caret range
  (`^0.1.29`); edited it to the literal `0.1.29` per the brief. Icons aren't
  a registry component at all (`primitiv add` doesn't manage them), so
  `@primitiv-ui/icons` was installed directly with
  `npm install @primitiv-ui/icons@0.1.29 --save-exact`.
- **No token for page content max-width.** That's a page-layout decision,
  not a design-system value, so used a plain `max-w-[1200px]` — the brief's
  explicit exemption for structural CSS with nothing token-shaped to reach
  for.
- **Sandbox networking during verification.** This build environment's
  outbound HTTPS runs through a policy-enforcing proxy. Fetching Google
  Fonts and picsum.photos from an automated headless browser inside this
  sandbox was inconsistent (successful in some runs, `ERR_CONNECTION_RESET`
  or a 403 from the proxy's egress policy in others) even though both are
  perfectly ordinary public URLs a normal browser reaches without issue.
  Some of the screenshots in `screenshots/` may show missing hero/card
  imagery and headings rendering in the browser's serif fallback rather
  than Khand as a result — that's this sandbox's network policy on this
  run, not a defect in the site's code (the `<img>` sources and the Google
  Fonts `<link>` are both completely standard). Confirmed separately, with
  `page.on('pageerror'/'console')` on both the dev server and the
  production build, that there are **no application/React console errors**
  — only the occasional third-party resource load failing.

## Components used

`button`, `card`, `badge`, `tag`, `divider`, `accordion`, `table`, `avatar`,
`avatar-group`, `pull-quote`, `drawer`, `segmented-control`, `figure`, plus
`@primitiv-ui/icons` (`Menu`, `Close`, `ArrowRight`, `Check`, `Minus`,
`ChevronDown`) for every icon on the site.

`field`, `input`, `stack`, `box`, and `center` were installed via the CLI
but ended up unused once the three pages were written — the layouts they'd
have served (a newsletter form, generic flex containers) were either cut for
scope or ended up better served by a couple of plain Tailwind flex/grid
divs. Left installed rather than removed, since a real engagement often
carries a few components added "just in case" that don't make the final cut.

## Section rhythm

The generous-whitespace / minimal-UI requirement is met twice: the
testimonial section on Home (a single centered `PullQuote`, nothing else)
and the founder-statement section on the Story page (one centered line of
copy on a bare background). The dense-information requirement is met by the
Plans page's full feature-comparison `Table` (10 rows × 3 plans) plus the
FAQ `Accordion` beneath it.
