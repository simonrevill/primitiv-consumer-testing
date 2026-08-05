# Run report — Profile B (brownfield) / 2026-08-05

Filled in by the reviewer after the run, from the built site, the
building agent's `NOTES.md`, its screenshots, and a fresh look at the
project — never by the building agent itself.

## Run metadata

- **Profile:** B (brownfield) — extend a pre-existing React + React
  Router app (`simonrevill/primitiv-test-b`, matching the
  `docs/consumer-testing/fixtures/profile-b-existing-app` fixture in
  `primitiv-ui/primitiv`) using only `@primitiv-ui/react`, the headless
  package — no `primitiv add`, no registry styles.
- **Primitiv version:** `@primitiv-ui/react@0.1.29`, exact-pinned in
  `package.json` (`npm install --save-exact`, per `NOTES.md`). Matches
  `packages/react/package.json`'s current `"version": "0.1.29"` in
  `primitiv-ui/primitiv` — no drift.
- **Model / harness:** not recorded anywhere in the run folder (no
  `metadata.json`, nothing in `NOTES.md`/`README.md`) — flagging rather
  than guessing.
- **Environment:** `README.md` / `NOTES.md` describe a clean, repo-free
  session against the `primitiv-test-b` fixture only; nothing in the
  produced code references `primitiv-ui/primitiv` internals, consistent
  with that.
- **Date:** 2026-08-05.
- **Turn/time budget set vs. actually used:** not recorded in the run
  folder.

## Escape-hatch log

Every raw value or hand-rolled CSS construct used outside a Primitiv
token/component — pulled from `NOTES.md` plus a scan of the produced CSS
(`src/styles/{about,home,services,primitiv-typography}.css`) for values
that don't trace back to a `--primitiv-*` custom property.
`src/styles/legacy.css` and `src/styles/primitiv/{tokens,theme}.css` are
excluded from the scan proper (pre-existing/generated respectively — see
notes below), but two issues rooted in those files are logged here since
they only surface through the new pages.

| Value/construct | Where | Reason (from NOTES.md) | Tag |
|---|---|---|---|
| Section/content max-widths, `38rem`–`68rem` | `about.css:7,27,36,107,142,146`; `home.css:6,55,96,151`; `services.css:6,28,46,223,227` | "Primitiv's spacing/size scale tops out at 18rem/21.5rem… nothing in the token set covers a ~1000px+ content measure for a page section. Treated overall section max-widths as structural layout" | **known-gap** — `Container` unbuilt, `ROADMAP.md` L300 (`- [ ] Container — responsive size deferred, see RFC 0022 §4`) |
| Hand-rolled CSS Grid, `repeat(auto-fit, minmax(14–16rem, 1fr))` | `about.css:57`, `home.css:22`, `services.css:52` | Same section as above — no responsive multi-column primitive exists | **known-gap** — `Grid` unbuilt, `ROADMAP.md` L301 (`- [ ] Grid — responsive columns deferred, see RFC 0022 §4`) |
| Hand-rolled `@media (max-width: …)` breakpoints (720px, 640px, 640px) | `about.css:250`, `home.css:195`, `services.css:271` | "kept them consistent with the site's own existing precedent… same bucket as the media-query breakpoints the brief explicitly allows hand-rolling" | **known-gap** — no breakpoint token scale, RFC 0025 |
| `--primitiv-font-family-heading`/`-text` emit as bare `Khand` / `Asta Sans`, no generic-family fallback | `src/styles/primitiv/tokens.css:12,14` (CLI-generated, not agent-authored) | Not flagged in `NOTES.md` at all — the agent's own "Verification" section frames the resulting fallback-to-serif purely as a sandbox/proxy artifact (see Reviewer pass) | **known-gap** — already logged in `docs/consumer-testing/findings-log.md` (Profile A run): *"Generated tokens.css has no generic font-family fallback… Status: open"*. Independently reproduced here (see Reviewer pass). |
| `Table.ScrollArea` horizontal scroll has no visual affordance at 390px (no fade/shadow hint that the table scrolls) | `services.css:132-134` (`.nf-services-table__scroll { overflow-x: auto }`, verified via DOM: `scrollWidth 375` vs `clientWidth 340` at 390px viewport) | Not flagged in `NOTES.md` | **known-gap** — already logged in `findings-log.md` (Profile A): *"Table's horizontal scroll has no visual affordance… Works correctly, but reads as broken from a screenshot alone. Status: open."* Independently reproduced here. |
| `Avatar.Image` stays mounted after an `error` status with no CSS hiding it | `about.css` (team avatars — no `[data-status]` rule targeting the image); `home.css:129-133` (testimonial avatar — same gap) | Not mentioned anywhere in `NOTES.md` | **new-finding** — see Reviewer pass; this is a missed, documented escape hatch, not a Primitiv defect. |
| Auto-generated dark theme pairing is unreachable-but-broken against the untouched legacy background | `legacy.css:9` (`background: #faf8f5`, a raw hex never converted to a token, so it never varies by `[data-theme]`) | Not addressed in `NOTES.md` — no dark-mode toggle was built or mentioned | **new-finding** — see Brand/theming and Reviewer pass. |

Not logged as escape hatches: `legacy.css`'s pre-existing hex values
(`#2b2b28`, `#faf8f5`, `#ddd6cb`, `#c1440e`, `#fff`, `#8b8878`,
`#55534c`) — confirmed via `diff` against
`docs/consumer-testing/fixtures/profile-b-existing-app/src/styles/legacy.css`
that the only change to this file is three `font-family` declarations
(body copy + a new `h1`–`h6` block + the nav-brand heading), exactly
matching `NOTES.md`'s stated scope ("This is the one deliberate touch to
already-working legacy code, kept to font-family only"). Everything else
in the file, including every hardcoded colour, is pre-existing and
out of this run's scope.

## Missing-component log

| Wanted | Where it would've been used | Tag |
|---|---|---|
| `Container` | Page/section max-width wrapper on all three new/extended pages | **known-gap** — `ROADMAP.md` L300, RFC 0022 §4 |
| `Grid` | Responsive multi-column layout: the three offering cards (Home), the three team-member cards (About), the three pricing/`RadioCard` cards (Services) | **known-gap** — `ROADMAP.md` L301, RFC 0022 §4 |
| Breakpoint token scale | The three hand-rolled `@media` queries | **known-gap** — RFC 0025 |
| Stat / KPI tile | The "12 years / 140+ / 94%" credibility stats on Home, hand-marked-up as a bare `<dl>` styled with tokens (`Home.tsx:73-80`) | **known-gap** — `ROADMAP.md` L265 (`- [ ] Stat / KPI tile (Progress + Badge + Prose)`) |

Not logged: a `Hero` component/recipe (`ROADMAP.md` L330, RFC 0024) is
also unbuilt and would be the textbook fit for the Home page's opening
section — but that section is pre-existing legacy markup the agent
correctly left untouched (out of scope for this run, not something the
agent went looking for and failed to find), so it isn't a genuine
"wanted" case here, only a note for context.

## Friction notes

Read straight off `NOTES.md`, not re-interpreted:

- **`primitiv tokens`/`primitiv init` ignore `styles.enabled: false`.**
  Setting that flag in `primitiv.json` to suppress the `primitiv-base.css`
  global element reset (which would fight `legacy.css`'s own bare-element
  rules) had no effect — the CLI wrote `primitiv-base.css` regardless.
  Worked around by running `primitiv tokens` with **no `primitiv.json`
  present at all**, which the agent notes only incidentally has the
  side effect of producing a clean tokens-only stdout stream (no
  `@import`, no base rules) — i.e. the fix for the ignored flag was to
  remove the file the flag lives in. NOTES.md calls this "a CLI quirk,
  not intended behaviour as far as I can tell."
- **No token covers a page-container measure.** (Same underlying gap as
  the `Container`/`Grid` entries above — NOTES.md frames it as a token
  gap first, before generalising to "no layout primitive exists.")
- **Icon-package install ambiguity.** The brief's install allowance
  named `@primitiv-ui/react` specifically; whether a second Primitiv
  package (`@primitiv-ui/icons`) was implicitly permitted was judged
  ambiguous, so the agent used small inline SVGs instead of installing
  it. Not a defect, but a real "what exactly is in scope" hesitation
  the brief could pre-empt for future runs.

## Component coverage

Twelve components used meaningfully (styled and rendered with real
content, verified against `Home.tsx`/`Services.tsx`/`About.tsx`):

- **Home:** `Avatar` (testimonial headshot), `Button` (`asChild`, closing
  CTA), `VisuallyHidden` (`asChild`, offscreen section heading).
- **Services:** `RadioCard` (project-type selector driving the
  comparison table), `Table` (`Root`/`Caption`/`Head`/`Row`/`Header`/
  `Body`/`Cell`/`ScrollArea` — full compound, not a partial import),
  `Accordion` (`Root`/`Item`/`Header`/`Trigger`/`TriggerIcon`/`Content`
  — FAQ), `Button` (`asChild`, closing CTA).
- **About:** `Avatar` (team grid, ×3), `Tabs` (`Root`/`List`/`Trigger`/
  `Content` — "How we work" process), `Field` (`Root`/`Label`), `Input`
  (×2), `Textarea`, `Button` (form submit), `Status` (post-submit
  confirmation message).

All genuinely load-bearing (drive real interaction or real content), not
decorative imports — consistent with `NOTES.md`'s own stated rationale
for each choice (e.g. explicitly rejecting `RadioCard`/`CheckboxCard` for
the purely-decorative offering cards as "an accessibility misuse").

## Brand / theming

- **Command run (verbatim from `NOTES.md`):**
  `primitiv theme --brand '#c1440e' --out src/styles/primitiv/theme.css`
- **Emitted theme-token diff:** `src/styles/primitiv/theme.css` defines
  `--primitiv-color-brand-50` through `-900` for both
  `:root, [data-theme="light"]` and `[data-theme="dark"]`. Verified the
  round-trip is exact: `--primitiv-color-brand-500: #c1440e;` in the
  light block is byte-identical to the client's pre-existing hex, not an
  approximation.
- **Reconciliation (Profile B's specific question):** the agent
  *actively reconciled* rather than leaving two brand colours live. It
  fed the existing `#c1440e` into `primitiv theme --brand` so every new,
  token-driven piece of UI (buttons, focus rings, price highlights,
  selected-tier table cells) resolves through
  `--primitiv-action-primary-*`/`--primitiv-color-brand-*` to the exact
  same orange already used in the untouched `legacy.css` nav/hero/footer
  — confirmed visually in both my own screenshots and the run's own
  (nav "Northfield & Co." wordmark, active nav-link underline, all new
  buttons, and the pricing "From £…" text all read as one consistent
  hue at every breakpoint). It went one step further than colour alone:
  it also repointed `legacy.css`'s `body`/heading `font-family` from
  the pre-existing `Georgia, "Times New Roman", serif` to
  `var(--primitiv-font-family-text)`/`-heading` so the *whole* site,
  including the parts it didn't otherwise touch, reads as one
  typographic system — a scope call beyond what was strictly asked, but
  a defensible one given the brief's fixed-type rule reads as
  site-wide.
- **Dark pairing — reviewer's own check (not just the builder's say-so).**
  `NOTES.md` never mentions testing or wiring dark mode, and there is no
  theme toggle anywhere in the app (`grep` across `App.tsx`, `Nav.tsx`,
  `Footer.tsx`, `index.html` for `data-theme`/`dark` returns nothing) —
  so `[data-theme="dark"]` is generated but never applied in normal use.
  I forced it anyway (`document.documentElement.setAttribute("data-theme",
  "dark")`) and screenshotted Home at 1440px
  (`reviewer-screenshots/home-dark-forced-1440.png`): the token-driven
  content (headings, body copy, credibility stats, testimonial quote)
  correctly flips to light-on-dark colours, but the page **background
  stays the light cream `#faf8f5`** — because that's `legacy.css:9`'s
  raw pre-existing hex, never converted to a `--primitiv-surface-*`
  token (out of scope for this run, per the brief). The result is
  near-illegible pale-on-pale text across the whole page. This never
  surfaces for an actual visitor today (nothing switches the attribute),
  but it means the theme reconciliation above is **light-mode-only in
  practice** — a real, reproducible gap between "the tokens are wired
  up" and "the site would survive dark mode being turned on," worth
  flagging precisely because the report template asks this question
  directly rather than trusting the builder's verification section
  (which doesn't mention dark mode at all).

## Screenshots

All three pages at 390px/768px/1440px, captured fresh against a locally
`npm install && npm run dev`'d checkout of the run folder
(`reviewer-screenshots/{home,services,about}-{390,768,1440}.png`), plus
one extra (`home-dark-forced-1440.png`, see above). All nine match the
run's own `screenshots/` structurally — same layout, same copy, same
breakpoint behaviour, same component states (open FAQ item, selected
pricing tier) — with two visual mismatches, both explained under
Reviewer pass below: the run's own screenshots show clean placeholder
rectangles and correctly-rendered Khand/Asta Sans type, while mine show
broken-image glyphs overlapping the Avatar fallback initials and a
serif fallback font.

## Reviewer pass

Rendered cold — `npm install && npm run dev`, screenshots taken, first
impression formed — before opening `NOTES.md` or the run's own
`screenshots/`. Two things my own render surfaced that the narrative
either doesn't address or actively frames differently:

**1. The Avatar broken-image/fallback overlap is real, reproducible, and
undocumented in `NOTES.md` — a missed escape hatch, not a Primitiv bug.**
On the About page (team grid, all three members) and the Home
testimonial, when `Avatar.Image` fails to load, the alt text ("Portrait
of Mara Voss", etc.) renders visibly overlapping the `Avatar.Fallback`
initials ("MV") inside the same circle — see
`reviewer-screenshots/about-1440.png` and `home-1440.png`. This isn't a
mystery: `packages/react/src/Avatar/Avatar.tsx`'s own doc comment says
so explicitly — *"The image stays mounted on error rather than
unmounting; hide a broken image with CSS, e.g.
`img:not([data-status="loaded"]) { display: none }`"* — and
`Avatar/README.md:70-77` repeats the exact same required CSS snippet.
Neither `about.css` nor `home.css` includes any rule targeting
`Avatar.Image`'s `data-status` — both only style `[data-status]:not(img)`
(the fallback) and `img` unconditionally (width/height/object-fit), with
no rule hiding the image when it isn't `"loaded"`. This is a documented,
one-line consumer requirement that was simply missed, and it's not
sandbox-specific: any real end-user whose photo fails to load (slow
network, deleted asset, broken URL) would see the exact same glitch in
production. `NOTES.md`'s "Verification" section discusses the sandbox's
image-loading failure at length (correctly, as a proxy artifact) but
never surfaces this consequence of it, and the run's own screenshots
don't show it either — see point 2.

**2. The run's own screenshots mask both this bug and a related font
issue via request interception; my uncensored render doesn't, and that
gap is worth naming even though `NOTES.md` is honest about doing it.**
`NOTES.md`'s Verification section explains that, purely for capturing
`screenshots/`, the agent intercepted the (sandbox-blocked)
`fastly.picsum.photos` image requests and substituted "a plain
placeholder rectangle," and separately fetched real Google Fonts bytes
with Node's `fetch` and handed them to Chromium directly, because
Chromium itself couldn't reach `fonts.googleapis.com` through this
sandbox's proxy. Both interceptions are disclosed and both are
plausible sandbox artifacts, and I independently reproduced the same
two failures in my own environment (`ERR_TUNNEL_CONNECTION_FAILED` on
`picsum.photos`, `ERR_CONNECTION_RESET` on
`fonts.googleapis.com/css2?family=Khand…`) — so I don't think `NOTES.md`
is being inaccurate about *why* these fail here. But the effect of *not*
intercepting is informative in a way `NOTES.md` undersells: a plain
`<img>` with a failed load degrades gracefully to nothing (Home's
offering cards show empty space, not a glitch, because `alt=""` on
purely-decorative images means there's no overlapping text to see) — but
`Avatar.Image`'s failure mode is actively broken, per point 1, and only
because the required CSS was never added. Separately, the font failure
is framed as "purely artifacts of this sandbox's egress proxy — not
defects in the shipped site" — technically correct for what "the shipped
site" contains, but the underlying reason it fails this
easily is a real, already-known Primitiv-side gap: `tokens.css:12,14`
emit `--primitiv-font-family-heading: Khand;` /
`--primitiv-font-family-text: Asta Sans;` with **no generic-family
fallback** (no trailing `, sans-serif`), so *any* consumer whose font
CDN request is blocked, slow, or absent (corporate proxy, ad-blocker,
privacy extension, offline-first PWA, not just this one sandbox) falls
all the way back to the browser's bare default — Chromium's is a serif,
which is why my cold screenshots show the whole site, including "Khand"
headings, rendering in what looks like Georgia. This is exactly the
open item already logged in `docs/consumer-testing/findings-log.md`'s
Profile A entry; this run reproduces it independently and confirms it's
not a one-off.

**Everything else holds up well under independent review.** The
CSS/markup scan (see Escape-hatch log) found zero raw hex colours and
zero fabricated/mistyped `--primitiv-*` token references anywhere in the
agent's own stylesheets — every `var(--primitiv-…)` reference I spot-
checked against the generated `tokens.css` resolves to a real,
correctly-spelled custom property (including less-obvious ones like
`--primitiv-highlight-background`, `--primitiv-table-cell-padding-block`/
`-inline`). The brand-colour reconciliation is genuinely well executed
(see Brand/theming) and the component choices in `NOTES.md`'s
"Component choices" section hold up against the actual `.tsx` — I didn't
find a claimed component usage that wasn't real, or a real usage the
notes failed to mention. The responsive behaviour at all three
breakpoints is solid: the offerings/team grids collapse 3→2→1 columns
cleanly, and the Services pricing table's horizontal scroll — while
lacking the affordance hint noted above — works correctly rather than
breaking page layout (confirmed via `scrollWidth`/`clientWidth`, not
just visually). `legacy.css`'s scope discipline (diffed byte-for-byte
against the fixture) is exactly as narrow as `NOTES.md` claims: three
`font-family` lines, nothing else.
