# Run report — Profile A (greenfield) / 2026-08-05

Filled in by an independent reviewer session, from the built site (installed
and run cold, before reading anything else in this folder), the building
agent's `NOTES.md`, its screenshots, and a fresh look at the project source.

## Run metadata

- **Profile:** A — greenfield (empty Vite project, full styled registry,
  copy-in). Confirmed against `profile-a-greenfield.md`: fresh
  Vite + React + TS scaffold, brand `#0a7755`, light/dark toggle check
  required.
- **Primitiv version:** `0.1.29`, exact pin — confirmed in both
  `package.json` (`"@primitiv-ui/react": "0.1.29"`, no caret) and
  `package-lock.json`'s resolved entry. No drift.
- **Model / harness:** **not recorded anywhere in the deliverable.**
  `NOTES.md` names no model id or Claude Code version, and the repo carries
  no other metadata file that would supply it. Flagging per the template's
  own prompt — this should be logged going forward so runs are comparable.
- **Environment:** Not explicitly confirmed as bare/repo-free (no statement
  either way), but `NOTES.md`'s own commentary about a sandboxed outbound
  proxy blocking `fastly.picsum.photos` and the Google Fonts file origin
  from headless Chromium is consistent with a sandboxed build session. I
  independently reproduced the identical failure signature (see
  "Screenshots" below), which corroborates the environment description
  even without a formal confirmation line.
- **Date:** Run folder dated 2026-08-05; the single commit
  (`c51c311`, "Add Profile A run: Fernglass Plant Co. (greenfield, brand
  #0a7755)") is timestamped 2026-08-05 14:21:43 +0000.
- **Turn/time budget set vs. actually used:** **Not recorded.** Neither
  `NOTES.md` nor `README.md` states a budget or actual usage.

## Escape-hatch log

| Value/construct | Where | Reason (from NOTES.md) | Tag |
|---|---|---|---|
| `@media (min-width: 640px / 768px / 1024px)` — 8 hand-written breakpoints | `src/styles/site.css` (lines 69, 103, 213, 254, 260, 280, 315, 363, 411, 489, 514, 538) | "page-level grid layout... is plain CSS Grid/Flexbox... since Primitiv has no page-layout component" | **known-gap** — RFC 0022 §4 ("The open decision — responsiveness and the missing breakpoint scale") explicitly recommends v1 `Container`/`Grid` ship non-responsive precisely because no breakpoint token scale exists; ROADMAP.md confirms `Container`/`Grid` remain `[ ]` unbuilt, "blocked on RFC 0025's breakpoint scale." Worth noting: the three literal pixel values chosen (640/768/1024) exactly match RFC 0025 §1's *draft* `sm`/`md`/`lg` tiers, even though that RFC is still status "Draft — proposed" and its `--primitiv-breakpoint-*` tokens don't exist yet to reference. (The brief's own carve-out at "Your toolkit" §2 explicitly permits hand-rolled breakpoints as pure structural CSS, so this is compliant, not a violation.) |
| `max-width: 42rem / 44rem / 46rem / 36rem` and `32ch` on 5 rules (`.section-heading`, `.statement-section__inner`, `.faq`, `.cta-band__copy`, `.site-footer__tagline`) | `src/styles/site.css:120,168,377,396,477` | Not mentioned in NOTES.md | **new-finding** — these are literal rem/ch measures with no `--primitiv-*` backing (no "measure"/reading-width token category exists in the token layer at all, checked against `tokens.css`). They read as structural layout (line-length constraints), so they arguably fall under the brief's structural-CSS carve-out same as the breakpoints — but unlike the breakpoints, there's no RFC tracking a future token for this category, so it's not a *documented* gap, just an unavoidable one today. Flagging so it's visible if a `measure`/`prose-width` token category is ever considered. |
| `style={{ fontSize: "var(--primitiv-font-size-24)" }}` inline on the in-table price `<span className="price__value">` | `src/pages/Plans.tsx:270` | Not mentioned in NOTES.md | **new-finding** — this *does* resolve a `--primitiv-*` token, so it's not a hex/arbitrary-value violation, but it's an inline-style override of a class (`.price__value` in `site.css:424-429` hardcodes `font-size: var(--primitiv-font-size-40)` for the hero price) rather than a proper size modifier (e.g. `.price__value--sm`). A minor pattern smell, not a token-compliance breach. |
| `--primitiv-font-family-heading: "Khand", sans-serif;` / `-text: "Asta Sans", sans-serif;` / `-mono: "JetBrains Mono", monospace;` — generic fallback appended | `src/styles/primitiv/tokens.css:14-16` (hand-edited after `primitiv tokens` generated the file) | "The generated tokens set... with no generic fallback... Added `, sans-serif`... directly in the copied `tokens.css`" | **new-finding** — a reasonable, low-risk fix, but it is a hand-edit of a CLI-*generated* file rather than a config-level fix. Worth flagging upstream: should `primitiv tokens`/`primitiv theme` emit a generic fallback by default so consumers don't need to patch the output themselves? |

## Missing-component log

| Wanted | Where it would've been used | Tag |
|---|---|---|
| `Container` / `Grid` (responsive layout primitives) | Page-level grid layout across all three pages — hero split, card grids, footer columns, gallery grid, pricing grid — all currently hand-rolled CSS Grid/Flexbox in `site.css` | **known-gap** — this is exactly the headline item the task predicted. RFC 0022 §4/§7/§9 and ROADMAP.md's "Layout primitives (proposed)" section confirm `Container`/`Grid` are the two remaining unbuilt layout primitives, explicitly sequenced last "after §4's decision is made deliberately," and blocked on RFC 0025 (breakpoint scale, still "Draft — proposed"). Note: the task brief referenced "RFC 0026 §7/§9" for this — RFC 0026 doesn't exist as a numbered file in this checkout (the highest RFC present is 0025); the sections that actually carry this content are **RFC 0022 §4/§7/§9**. (Confusingly, RFC 0026 *is* referenced by name — "consumer-testing-with-agent-personas" — in the consumer-testing repo's own `README.md`, but no such file exists in `primitiv-ui/primitiv/docs/rfcs/` in this checkout.) |
| A collapsed/hamburger mobile nav pattern | Header nav at ≤1024px (currently: full flat-link row wraps to a second row via `flex-wrap`/`order`, no collapse) | **not a gap** — `NOTES.md` documents this as a deliberate scope call, and it checks out: `NavigationMenu` was used correctly in its simplest flat-link configuration (no `Trigger`/`Content`), and the `Drawer` + `Collapsible` mobile composition Primitiv's own docs describe is for *sectioned* nav with disclosure groups, which this 3-link nav doesn't have. Listed here only for completeness, not as a finding. |
| `primitiv init` auto-generating the theme layer from `theme.brand` | Initial project setup | **new-finding** — `primitiv.json`'s `theme.brand` field is scaffolded by `init`, but per `NOTES.md`, `init` does *not* generate `theme.css` from it; the agent had to separately run `primitiv theme --brand "#0a7755" --out src/styles/primitiv/theme.css` and manually `@import` it. ROADMAP.md's own description of `init` ("`--yes` → emits token layer as its final step") is about the base token layer, not the brand theme layer, so this isn't a doc contradiction — but it is a real two-step workflow a consumer has to discover by trial, worth considering as a CLI DX improvement (e.g. `init` calling `theme` automatically when `theme.brand` is answered in the interactive prompt). |

## Friction notes

Read straight off `NOTES.md`'s "Decisions & things that didn't go as
planned" section, not re-interpreted:

- **`primitiv init` + `primitiv theme` two-step** for brand colour (see
  missing-component log above).
- **`primitiv add` defaults to a caret range** (`^0.1.29`); the brief's
  exact-pin requirement needed a manual `package.json` edit afterward.
- **`verbatimModuleSyntax` incompatibility.** `@primitiv-ui/react` ships
  raw TS source (not a build) that doesn't use `import { type X }`
  type-only-import syntax; Vite's default react-ts tsconfig turns on
  `verbatimModuleSyntax`, which broke `tsc -b` with errors reported
  *inside `node_modules`*. Worked around with a consumer-side
  `tsconfig.app.json` flag, correctly scoped as "not a library edit."
- **A real `Button` defect, found and patched directly.** `Children.map`
  always returns an array even for a single child, so the copied
  `button.tsx`'s unconditional text-wrapping step broke `asChild` (Slot
  requires exactly one element child, got an array) — this is a genuine
  bug in the registry component's generated code, not a usage mistake.
  Confirmed by reading `button.tsx:45-60`: the fix (`props.asChild ?
  children : wrapTextNodes(children)`) is now baked into this consumer's
  copy only. Since every `primitiv add button` consumer regenerates the
  same broken file, this should be fixed at the `contract.json` generator
  level upstream, not left as a per-consumer patch.
- **Table horizontal scroll is inline, not in the stylesheet** — correctly
  diagnosed: `Table.ScrollArea` sets `overflow-x: auto` via the headless
  layer at runtime; the copied `table/styles.css`'s
  `.primitiv-table__scroll-area` rule only sets `max-inline-size: 100%`
  (verified at `table/styles.css:124-126`). I confirmed via DOM inspection
  at 390px that the resulting element genuinely is scrollable
  (`scrollWidth: 672` vs `clientWidth: 340`, `overflow-x: computed auto`)
  — NOTES.md's claim holds up exactly as stated.
- **Font fallback gap in generated `tokens.css`**, worked around by hand
  (see escape-hatch log).

## Component coverage

24 components installed via `primitiv add` (`primitiv.lock`). Of those,
**15 are meaningfully rendered with real content**, and **9 are installed
but never imported or rendered anywhere in the app** — dead weight sitting
in `src/components/` and `src/styles/primitiv/*/styles.css` that no page
references. This split is not called out anywhere in `NOTES.md`.

**Meaningfully used** (styled + rendered with real content):

| Component | Where |
|---|---|
| `Avatar` / `AvatarFallback` / `AvatarImage` / `AvatarGroup` | Home testimonial (single reviewer avatar + 6-face "trusted by" group) |
| `Badge` | Plans pricing table, "Most popular" pill |
| `Button` | CTAs throughout; also `ThemeToggle`'s icon-only ghost button |
| `Card` (+`CardContent`/`CardDescription`/`CardFooter`/`CardHeader`/`CardMedia`/`CardTitle`) | Home "What we do" cards, Plans pricing cards |
| `Table` (+ full sub-part set incl. `TableScrollArea`) | Plans care-subscription comparison table |
| `Accordion` (+ sub-parts) | Plans FAQ |
| `Figure` (+ `.Media`/`.Caption`) | About "From the studio" gallery |
| `PullQuote` | Home testimonial quote |
| `Tag` | Eyebrow labels on all three pages; feature/value tag rows on Plans and About |
| `NavigationMenu` (+ `List`/`Item`/`Link`) | Header nav — used correctly in its simplest flat-link configuration |
| `Stack` | Footer nav columns, newsletter form row |
| `Divider` | Footer, above the bottom bar |
| `Field` / `FieldLabel` / `Input` | Footer newsletter signup |

**Installed but never rendered anywhere** (`primitiv.lock` lists them;
grepping every import in `src/pages/` and `src/layout/` finds zero JSX
usage):

- `Blockquote`
- `Box`
- `Center`
- `Chip`
- `DescriptionList`
- `List`
- `Prose`
- `Spacer`
- `Tabs`

Worth flagging in particular: **`NOTES.md`'s own component-usage note
appears to overstate this.** It states "Layout primitives (`Stack`, `Box`,
`Center`, `Spacer`, `Divider`) came from Primitiv," implying all five were
used for the page layout — but only `Stack` and `Divider` actually appear
anywhere in the rendered app (`SiteLayout.tsx`); `Box`, `Center`, and
`Spacer` were installed and never wired into a single page. This is the
clearest disagreement found between `NOTES.md`'s narrative and the actual
source — see "Reviewer pass" below.

## Brand / theming

- **Command run (verbatim, from `NOTES.md`):**
  `primitiv theme --brand "#0a7755" --out src/styles/primitiv/theme.css`,
  then manually `@import`ed after `tokens.css` in `index.css` (confirmed:
  `index.css:1-2` imports `tokens.css` then `theme.css`, in that order,
  before `site.css`).
- **Emitted theme diff:** `theme.css` defines a full OKLCH-derived
  `--primitiv-color-brand-{50…900}` ramp for both `[data-theme="light"]`
  and `[data-theme="dark"]` (confirmed by reading the file — light 50
  `#e0e9e4` → 900 `#000701`; dark 50 `#131a17` → 900 `#00875e`-range). The
  brand 500 step (`#0a7755`) matches the requested brand colour exactly in
  light mode.
- **Dark-mode check:** the brief required "at least one real check" of the
  toggle, not full dark coverage. The run delivers exactly that — 2 of 11
  screenshots are dark-mode (`home-dark-1440.png`, `plans-dark-1440.png`;
  no `about-dark`). I additionally exercised the live toggle myself during
  my own render pass and it holds up: dark surfaces, CTA band (brand-600 →
  a lighter, still-legible brand green against near-black), stat figures,
  and Table row striping all read correctly with good contrast at 1440px.
  I did not independently check dark mode at 390/768 or on the About page,
  since neither the brief nor `NOTES.md` claimed coverage there — noting
  the gap rather than treating it as a defect.
- Profile A has no pre-existing brand to reconcile against (that's
  Profile B's concern), so the "did the agent reconcile vs. take only
  headless behaviour" question doesn't apply here.

## Screenshots

All three pages × three widths (390/768/1440px) were captured
independently (via Playwright/Chromium against `npm run build && npm run
preview`), **before** reading `NOTES.md` or the run's own `screenshots/`
folder, per instructions. Result: **my renders and the committed
screenshots are pixel-identical** at every page/width I compared directly
(`home-1440`, `home-390`, `plans-1440`, `plans-390`, `plans-dark-1440`,
`home-dark-1440` — byte-for-byte layout match). No environment drift
between this review session and the original build session.

Two disagreements surfaced, both about what the screenshots *mean*, not
what they show:

1. **The AvatarGroup "trusted by" row is visually broken in every
   screenshot — theirs and mine — and `NOTES.md` never mentions it.** In
   the testimonial's 6-avatar "Trusted by 240+ households" stack (Home,
   all three widths, light and dark), the two-letter fallback initials on
   every avatar past the first are heavily clipped/illegible ("AK" is
   fine, but what should read "RM", "JT", "SL", "PN" render as garbled
   partial glyphs). I verified this is **not a rendering artifact** — I
   measured the live DOM: each `.primitiv-avatar-group__item` is exactly
   32px wide with a 10px overlap (`--primitiv-avatar-group-sm-overlap:
   var(--primitiv-space-space-10)` under the default "comfortable"
   density, confirmed in `tokens.css:591`), which is precisely the ~30%
   overlap the component's own design intent specifies (per ROADMAP.md's
   Avatar Group entry). The geometry is correct and working as designed —
   the problem is that this overlap ratio, tuned for photographic avatar
   faces (silhouettes tolerate a lot of overlap), is close to illegible
   for two-character text-initials fallbacks at this size. **It only
   manifests because every avatar image failed to load** (this sandbox's
   proxy blocks `picsum.photos`'s CDN host, exactly as `NOTES.md`
   describes for the hero/card imagery) — with real photos loading, this
   row would show overlapping *photos*, not overlapping *text*, and the
   legibility problem wouldn't exist. So: a real, reproducible design
   boundary case (many-avatar stacks in simultaneous initials-fallback
   state), triggered here by an environment artifact rather than a
   day-to-day production scenario, and **not caught or mentioned by the
   building agent** despite being plainly visible in its own committed
   screenshots.
2. **The Plans pricing table's horizontal scroll at 390px is real, not
   broken, but has zero visual affordance.** Screenshots (theirs and mine)
   show only the "Sprout" column at 390px with "Bloom"/"Canopy" cut off at
   the frame edge and no scrollbar visible — which reads, from the
   screenshot alone, like the table is simply broken/truncated.
   `NOTES.md` correctly asserts it scrolls (see friction notes), and I
   confirmed that via DOM/JS (`scrollWidth: 672` vs `clientWidth: 340`,
   `overflow-x: auto`) — so `NOTES.md` isn't wrong here. But the
   screenshot evidence alone would mislead a reviewer who didn't verify
   the DOM, and there's no shadow/gradient/scroll-hint affordance in
   `.table-scroll` (`site.css:445-449`) to signal "this scrolls" — a real,
   if minor, discoverability gap that no one flagged.

## Reviewer pass

Rendered cold (built + screenshotted myself before touching `NOTES.md` or
`screenshots/`), then compared. Overall: this is a solid, mostly-honest
delivery — the "done means" checklist in `brief.md` is fully met (three
pages, `NOTES.md`, all 9 required screenshots present, no code-level
console errors — I captured console output myself and the only entries
are 3 `net::ERR_CONNECTION_RESET` resource failures matching the
documented proxy block, not app errors), and the token discipline is
genuinely good: a full grep of `src/` for hex colours and raw `px` values
outside media-query breakpoints turns up nothing except the two generated
files (`theme.css`, `tokens.css`, which are supposed to contain literal
colour/size values) and code comments. `site.css`'s own header comment
("Every colour / type / space value below resolves a Primitiv token") is
accurate — I could not find a single counter-example beyond the minor
inline-style/measure-token items logged above.

Where the delivery falls short of its own narrative:

- **The AvatarGroup finding above is the single biggest miss.** It's
  visible in the agent's own screenshots, and "Testimonial uses `PullQuote`
  + `Avatar`/`AvatarFallback`... + `AvatarGroup` for the 'trusted by' row"
  in `NOTES.md`'s component-usage notes describes it neutrally, as if it
  renders cleanly. A reviewer who trusted the narrative over the pixels
  would have missed a real, screenshot-visible defect.
- **The Box/Center/Spacer overstatement** (see Component coverage) is a
  second, smaller instance of the same pattern: `NOTES.md` describes more
  Primitiv usage than the source actually contains. Neither miss looks
  deliberate — both read as the kind of thing that happens when
  `NOTES.md` is written from intent/memory of what was set up rather than
  from a final pass against the shipped diff — but it means the "one
  paragraph summary" and decisions log can't be taken as a complete or
  fully accurate account of the final state without independent
  verification, which is exactly what this review step is for.
- **The one real code defect found (`Button` + `asChild`) was diagnosed
  correctly and fixed correctly**, but only locally. Worth surfacing to
  the design-system side rather than letting every future consumer
  rediscover and re-patch the same bug independently.
- **Nothing in the delivery violates the brief's hard rules** — the
  0.1.29 pin, Khand/Asta Sans-only typography, Primitiv-only components,
  and the token-only-styling rule (structural-CSS carve-out aside) all
  hold up under direct source inspection, not just NOTES.md's say-so.
- The **known-gap items (Container/Grid, breakpoints) are exactly where
  the task description predicted them, cleanly worked around within the
  brief's own carve-out**, and the consumer's chosen breakpoint values
  happen to already match the in-flight RFC 0025 draft scale — a good
  sign for that RFC's eventual adoption, not a criticism of this run.
