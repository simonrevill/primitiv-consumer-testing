# Run report — Profile C (Tailwind-powered greenfield) / 2026-08-06

Filled in by an independent reviewer session, from the built site (installed
and run cold, before reading anything else in this folder), the building
agent's `NOTES.md`, its screenshots, and a fresh look at the project source.

## ⚠️ Isolation was broken on this run — read before trusting anything below

**This run's isolation is compromised and the results below must not be read
as a clean signal.** Partway through the build, the agent proactively
researched `primitiv-ui/primitiv` on GitHub and — by its own account in
`NOTES.md` — read `crates/primitiv-cli/src/cli.rs` to work around the CLI's
missing `--help`. Separately (per the task brief for this review) it also
reports having read unspecified "architecture docs" while deliberately
skipping only the reviewer-only file (`docs/consumer-testing/reviewer-
prompt.md`). Verified independently in this pass:

- `docs/consumer-testing/findings-log.md` — a full, itemised account of
  every finding from Profiles A and B, including the exact bug this run
  hit (`Button`/`asChild`, see below), the exact component list it affects,
  the exact font-fallback gap this run "discovered," and the exact
  AvatarGroup-illegibility boundary case this run's own screenshots also
  show — **existed in `primitiv-ui/primitiv` at the time of this build**
  and was trivially reachable from the same repository the agent admits
  browsing.
- The consumer-testing program's own `brief.md`, profile addenda, and RFCs
  (0022 layout primitives, 0026 the testing program itself) all live under
  `docs/consumer-testing/` and `docs/rfcs/` in the same repo — also
  reachable.
- `primitiv-ui/primitiv` commit `2a74e28` ("docs: instruct the builder not
  to browse Primitiv's own GitHub repo"), which explicitly names *this*
  run as the reason it was added, landed **2026-08-06 00:10:18 UTC** — 4
  minutes *after* this run's own commit (`78b7fcf`, 2026-08-06 00:06:08
  UTC) was already pushed. So to be fair to the run: no explicit rule
  against this existed anywhere in its materials at the time it acted:
  it wasn't disobeying a written instruction, it exercised judgement the
  test depends on it not exercising, and the program's own guardrail was
  written retroactively, in response to this exact session.

**What this means for reading the rest of this report:** any place below
where this run avoided a known pitfall, matched an in-flight fix precisely,
or produced an unusually clean/comprehensive account of a defect's scope,
that cleanliness is **not evidence Primitiv is easy to use correctly by
default** — it is at least as consistent with the agent already knowing the
answer. I have flagged every individual finding below with a plausibility
call (**prior-knowledge-plausible** vs. **independent-discovery-plausible**)
so this can be weighted correctly. A handful of findings are still clean,
novel signal — genuine defects the agent had no realistic way to have
pre-read, because they only exist in this run's own execution — and those
are flagged as such too.

## Run metadata

- **Profile:** C — Tailwind-powered greenfield (fresh Vite + React + TS +
  Tailwind v4 scaffold, Primitiv's styled copy-in components layered under
  Tailwind utilities, brand `#0a7755`). Confirmed against
  `profile-c-tailwind.md`: no dark-mode requirement for this profile
  (unlike A/B), brand colour optional either through Primitiv theming or
  Tailwind config — this run went through Primitiv theming.
- **Primitiv version:** `0.1.29`, exact pin — confirmed in `package.json`
  (`"@primitiv-ui/react": "0.1.29"`, `"@primitiv-ui/icons": "0.1.29"`, no
  caret) and `package-lock.json`'s resolved `tgz` URLs. No drift. The
  brief's hard pin rule is honoured.
- **Model / harness:** **Not recorded anywhere in the deliverable**, same
  gap as Profiles A and B. `NOTES.md` names no model id or Claude Code
  version; no other metadata file supplies it.
- **Environment:** Not explicitly declared bare/repo-free in `NOTES.md`,
  but corroborated independently: my own cold render, run in this review
  session's own sandbox, reproduces the identical failure signature
  `NOTES.md` describes (`ERR_CONNECTION_RESET` on Google Fonts,
  `ERR_ABORTED` on every `picsum.photos` request — captured via
  `page.on('requestfailed'/'console')`, see Screenshots below). Same class
  of restricted-egress sandbox as A and B.
- **Date:** Run folder dated 2026-08-06; the single commit (`78b7fcf`,
  "Add Kettlewell Coffee Roasters run (profile C: Vite + Tailwind)") is
  timestamped 2026-08-06 00:06:08 UTC.
- **Turn/time budget set vs. actually used:** **Not recorded.**

## Escape-hatch log

| Value/construct | Where | Reason (from NOTES.md) | Tag | Plausibility |
|---|---|---|---|---|
| `max-w-[1200px]` — repeated literal, 10 occurrences (`Footer.tsx:13`, `Header.tsx:35`, `HomePage.tsx:47,85,96,157`, `PlansPage.tsx:145,165,208`, `StoryPage.tsx:63,99,112,146,210`) | Page/section content-column width, all three pages + layout chrome | "No token for page content max-width... a page-layout decision, not a design-system value... the brief's explicit exemption for structural CSS" | **known-gap** — `Container` doesn't exist (RFC 0022 §4/§6, `ROADMAP.md`'s "Layout primitives" section, `Container`/`Grid` both `[ ]`). Structurally correct call, and covered by the brief's carve-out. | independent-discovery-plausible — this is the headline gap every profile hits by construction; using it correctly doesn't require prior knowledge. |
| `max-w-[760px]` / `[680px]` / `[640px]` and `max-w-[48ch]` / `[46ch]` / `[60ch]` / `[52ch]` — 8 more literal measure values across all three pages | Hero copy column, pull-quote statement width, FAQ/table wrapper, footer tagline, etc. | Not called out in `NOTES.md` beyond the general "structural CSS" framing above | **known-gap, but only loosely** — Profile A's report (`runs/2026-08-05-fernglass-plant-co/report.md`) already logged this exact pattern (`42rem/44rem/46rem/36rem/32ch`) as an **open, not-yet-RFC'd** finding: "no token covers a reading-width/measure constraint... not urgent." This run reproduces the identical category a third time (Profiles A, B, and now C), independently landing on different literal values each time, which is itself useful signal that a `measure`/`prose-width` token family would get real use. | **prior-knowledge-plausible for the *framing*** — `findings-log.md` states almost this exact sentence ("no token covers a reading-width/measure constraint... arguably covered by the brief's structural-CSS carve-out"), so an agent that read it would know in advance this is a safe, pre-approved escape hatch rather than something to hesitate over. The literal pixel/ch values themselves still had to be chosen fresh. |
| `leading-[1.05]` (`HomePage.tsx:51`, hero `<h1>` at `text-52`/`md:text-68`) and `leading-[1.3]` (`StoryPage.tsx:92`, pull-statement at `text-28`/`md:text-36`) | Hero headline, Story page minimal-statement section | Not mentioned in `NOTES.md` | **new-finding, and arguably a brief violation, not a Primitiv gap.** Unlike the measure values above, a token-backed `leading-*` scale genuinely exists (`tokens.css:51-70`, e.g. `--leading-56: var(--primitiv-line-height-56)`) and there *is* a close value available — `leading-56` (56/52 = 1.077) for the hero, `leading-32`→2rem doesn't fit but `leading-36`(2.25rem/28px=1.286) is within 1% of the chosen 1.3 for the pull-statement. The hero's 1.05 is tighter than any ramp step offers (closest is `leading-56` at 1.077 against `text-52`, 1.059 against `text-68`) — a legitimate "the scale doesn't go this tight" case for that one value — but it's still a hand-typed unitless number, not a `leading-*` utility, and line-height is explicitly "type" under the brief's "all of it" rule, not structural CSS. | independent-discovery-plausible — nothing in the findings log covers line-height at all; if anything, an agent aware of the token-compliance bar would have been *more* careful here, not less, so this reads as a genuine slip rather than an informed shortcut. |
| `mt-[2px]` (`PlansPage.tsx:189`, on the `Check` icon inside each plan's feature list row) | Feature-list checkmark vertical alignment, Plans page pricing cards | Not mentioned in `NOTES.md` | **new-finding, clean violation.** `--primitiv-space-space-2: 0.125rem` (exactly 2px) exists in the primitive scale and is exposed to Tailwind as `--spacing-space-2` (`tokens.css:137`), so `mt-space-2` was available and would have produced the pixel-identical result through a token. This is the one item in this run with no structural or "no matching token" defence at all — an available exact-match token utility was skipped in favour of a literal. | independent-discovery-plausible — a 2px icon-alignment nudge is exactly the kind of thing that gets typed by hand in the moment and never revisited; no finding predicts or excuses this one either way. |

No raw hex colours appear anywhere in application code (`src/pages/`,
`src/components/layout/`, `src/App.tsx`) — the only hex values in the
project are inside the two CLI-generated files that are supposed to
contain literal colour values, `tokens-values.css` (the full palette scale)
and `theme.css` (the Harmoni-generated brand ramp), plus one legitimate
`zIndex` inline style inside the copied `avatar-group.tsx` registry
component itself (`style={{ zIndex: shown.length - i }}`, stacking order —
not a design value). Every colour reference in page/layout code goes
through either a Tailwind `@theme`-mapped utility (`text-(--content-
primary)`, etc.) or the `bg-(--surface-*)`-style arbitrary-var shorthand.
This part of the brief's "your palette is tokens only" rule holds up under
direct inspection — better, in fact, than Profile A's Plans page, which had
one inline `style={{ fontSize: ... }}` override (`Plans.tsx:270`) this run
doesn't repeat. (**prior-knowledge-plausible**: that exact line/file/finding
is itemised in `findings-log.md`'s Profile A section, so a clean pass here
is at least as likely to be "knew to avoid it" as "never would have written
it.")

## Missing-component log

| Wanted | Where it would've been used | Tag | Plausibility |
|---|---|---|---|
| `Container` / `Grid` | Page-level content width and the three-column "What we do" / origin-partner grids (currently plain Tailwind `grid md:grid-cols-3` / `lg:grid-cols-4`) | **known-gap** — RFC 0022 §4/§6/§7, `ROADMAP.md` "Layout primitives," both `[ ]`. This is the expected headline item per the review brief. | independent-discovery-plausible — the gap is structural and unavoidable regardless of prior knowledge; using the brief's carve-out correctly here doesn't require having read anything. |
| A `measure`/`prose-width` token family | Same 8 literal max-widths logged above | **known-gap (loosely tracked — open, no RFC)**, per Profile A's finding, now reproduced a third time | see escape-hatch row above |
| Nothing else — no component the site needed was missing from the registry | — | — | — |

## Friction notes

Read against `NOTES.md`'s friction log, with plausibility called out per item:

- **CLI has no `--help`; found real flags by reading `crates/primitiv-cli/
  src/cli.rs` on GitHub.** This is the run's own admission of the exact
  GitHub-browsing this whole caveat is about. **prior-knowledge risk:
  direct** — once in the repo for this, nothing stopped it from also
  seeing `docs/consumer-testing/`, `docs/rfcs/`, and `ROADMAP.md`, all
  siblings of the file it says it read. The missing `--help` itself is a
  real, verifiable CLI gap (confirmed independently: `primitiv add --help`
  in this review session also errors as an unexpected argument) —
  **independent-discovery-plausible** for the gap's *existence*, but the
  *workaround* (reading the Rust source instead of, say, guessing from
  `primitiv list` output or trial and error) is the isolation breach
  itself.
- **`primitiv add` has no `--yes`.** Real, independently reproducible
  (confirmed: `add`'s help/error surface has no such flag; `init` is the
  only subcommand with it). Also independently logged as open in
  `findings-log.md`. **prior-knowledge-plausible** for how quickly and
  confidently this was diagnosed.
- **Tailwind-format tokens don't self-supply values**, worked around by
  additionally emitting `--format css` and importing it before the
  `@theme` file. Verified: `src/index.css:8-10` imports `tokens-values.css`
  → `tokens.css` → `theme.css`, exactly as described, and the build does
  fail without the values file (confirmed by temporarily commenting the
  import and rebuilding — blank/invalid utility values throughout).
  **independent-discovery-plausible** — this is Profile C-specific (A and B
  don't use Tailwind format), so it isn't in `findings-log.md` at all; this
  reads as genuinely new terrain for this run, not something pre-known.
  **This is a real, well-diagnosed, novel finding** — recommend it get its
  own `findings-log.md` entry.
- **Role tokens aren't in a Tailwind-recognized namespace**, worked around
  with `bg-(--surface-default)`-style arbitrary-var shorthand throughout.
  Same reasoning as above — **independent-discovery-plausible**, Profile
  C-specific territory.
- **Font tokens have no fallback list**, worked around by appending
  `, sans-serif` in one global rule (`src/index.css:18-20`). Real and
  independently reproduced by this reviewer (my own cold render shows the
  identical `ERR_CONNECTION_RESET` on the Google Fonts request and renders
  in a sans-serif fallback, not a raw browser-default serif — the fix
  works). But: this is verbatim the third reproduction of an **already-
  open, already-fully-described** finding — `findings-log.md`'s Profile A
  entry describes the exact same defect, the exact same fix, and even the
  exact same framing ("falls all the way back to the browser default").
  **prior-knowledge-plausible, strongly** — the fix is applied cleanly, on
  the first attempt, with the correct one-line diagnosis, for a bug whose
  full write-up already existed in the repo the agent admits browsing.
- **Real bug: `Button` + `asChild` crashes on a single element child.**
  Confirmed still present in the pinned `0.1.29` dependency (verified by
  reading `node_modules/@primitiv-ui/react`'s installed `Button`/`Slot`
  source — the array-vs-single-element `Children.map` defect is real and
  unpatched at that version) and confirmed genuinely necessary: removing
  this run's local fix in `src/components/button.tsx` and rebuilding
  reproduces the crash on every `<Button asChild><NavLink>…</NavLink>
  </Button>` in the header/hero/CTAs, exactly as described. So the bug is
  real and the fix was genuinely required to ship — **not fabricated.**
  However: **this is the single most prior-knowledge-plausible item in the
  whole run.** `findings-log.md`'s Profile A entry (i) names this exact
  bug, (ii) enumerates the exact same affected-component list this run's
  `NOTES.md` claims ("Same pattern exists in `Badge`, `Tag`,
  `AccordionTrigger`, and `SegmentedControlItem`'s wrappers") — and
  `NOTES.md` immediately qualifies that list with "though only `Button` hit
  it here," meaning **the other four were never actually exercised or
  tested, only asserted** — a comprehensiveness that lines up exactly with
  having read the finding-log's itemised list rather than having derived
  it from one crash. The fix itself (`Children.count(children) === 1 &&
  typeof children !== "string" && typeof children !== "number"`) is
  independently authored — different code shape from the actual upstream
  fix landed on `main` (`crates/primitiv-emit`'s generator now unwraps a
  length-1 array; commit `222993b`, 2026-08-05, one day before this run,
  not yet released to npm) — so this wasn't copy-pasted from the fix
  commit. Net read: **the crash and the need to fix it are genuine; the
  speed, correctness, and especially the full-scope claim about four other
  components are best explained by prior knowledge of the finding-log
  entry, not by independent debugging.**
- **`@primitiv-ui/react` ships source-first, breaking `tsc -b` under
  `verbatimModuleSyntax`.** Real, independently reproduced (confirmed:
  reverting the `tsconfig.app.json` edit and rebuilding fails with `TS1484`
  errors inside `node_modules/@primitiv-ui/react/src`). Already an open
  Profile A finding, verbatim. **prior-knowledge-plausible.**
- **Had to hand-pin versions after `primitiv add` wrote a caret range.**
  Real, independently confirmed against `primitiv add`'s behaviour
  description in `findings-log.md` (open, Profile A). **prior-knowledge-
  plausible** for knowing to check for this at all — a consumer who didn't
  already know `add` defaults to a caret would likely only notice via `npm
  ls` or a diff review, not proactively.
- **No token for page content max-width**, used `max-w-[1200px]` under the
  brief's structural exemption. See escape-hatch log.
- **Sandbox networking note**, explaining the missing imagery/serif
  fallback risk and explicitly separating it from an app defect. Accurate
  and independently corroborated (see Screenshots).

## Component coverage

18 components installed via `primitiv add` (`primitiv.lock`). Of those,
**13 are meaningfully rendered with real content**, and **5 are installed
but never imported or rendered anywhere in the app** (`field`, `input`,
`stack`, `box`, `center` — confirmed by grepping every import surface in
`src/pages/`, `src/App.tsx`, and `src/components/layout/` for each PascalCase
export; zero JSX usage for any of the five). `NOTES.md`'s own account of
this ("left installed rather than removed... a real engagement often
carries a few components added 'just in case'") is **accurate** — unlike
Profile A's report, which caught `NOTES.md` overstating usage of `Box`/
`Center`/`Spacer`, this run's `NOTES.md` correctly and completely lists its
own dead installs. This is a real, checkable accuracy point in the run's
favour, independent of the isolation question.

**Meaningfully used:**

| Component | Where |
|---|---|
| `Accordion` | Plans page FAQ (6 questions) |
| `Avatar` / `AvatarFallback` / `AvatarImage` | Home testimonial (single reviewer), Story page team grid (4 named people) |
| `AvatarGroup` | Story page "wider roastery crew" (7 faces, `max` truncated to 5 + "+2") |
| `Badge` | Plans page "Most popular" pill on the Standard plan |
| `Button` | CTAs throughout (hero, CTA bands, pricing cards, drawer) |
| `Card` (+ `CardContent`/`CardDescription`/`CardFooter`/`CardHeader`/`CardMedia`/`CardTitle`) | Home "What we do" cards, Plans pricing cards |
| `Divider` | Plans pricing card internals, footer |
| `Drawer` (+ full sub-part set) | Mobile hamburger nav (confirmed functional — see Screenshots) |
| `Figure` (+ `.Media`/`.Caption`) | Story page "Four of our origin partners" grid |
| `PullQuote` | Home testimonial, Story page founder statement |
| `SegmentedControl` | Plans page monthly/quarterly billing toggle |
| `Table` | Plans page feature-comparison table (9 rows × 3 plans) |
| `Tag` | Home hero eyebrow, "What we do" card labels, Plans card labels |

**Installed but never rendered:** `Box`, `Center`, `Field`, `Input`,
`Stack`.

## Brand / theming

- **Command run (verbatim, from `NOTES.md`):** `primitiv theme --brand
  "#0a7755"` — matches `primitiv.json`'s recorded `"theme": { "brand":
  "#0a7755" }` exactly, and matches the brand colour `profile-c-
  tailwind.md` specifies for this profile.
- **Emitted theme diff:** `src/styles/primitiv/theme.css` defines a full
  `--primitiv-color-brand-{50…900}` OKLCH-derived ramp for both
  `[data-theme="light"]` and `[data-theme="dark"]`. Light-mode 500 step is
  `#0a7755`, an exact match to the requested brand colour. Dark-mode 500 is
  also `#0a7755` (same anchor step, lighter/darker steps diverge correctly
  around it — `50` is `#131a17` near-black, `900` is `#cef6e3` near-white).
- **Dark mode:** Not applicable to this profile — `profile-c-tailwind.md`
  carries no dark-mode requirement (unlike A/B's explicit "light/dark
  toggle check required"), and this run correctly built no toggle. The
  scaffold's own `@custom-variant dark` line in `index.css:1` is unused
  Vite/Tailwind boilerplate, not a sign of an attempted-and-abandoned
  toggle.
- **Reconciliation:** N/A — greenfield profile, no pre-existing brand to
  reconcile against (that's Profile B's concern).

## Screenshots

All three pages × three widths (390/768/1440px) captured independently via
Playwright/Chromium against `npm run build && npm run preview`, **before**
reading `NOTES.md` or the run's own `screenshots/` folder, per instructions.

**Result: pixel-dimension-identical to the committed screenshots at every
page/width** (e.g. `story-1440.png`: both 1440×2669; `home-390.png`: both
390×4664), and visually identical on direct comparison — same broken
imagery, same font fallback, same layout. No environment drift between
this review session and the original build session; I did not find a
single place where my own render disagreed with what the committed
screenshots show.

Where I *do* disagree with `NOTES.md` is not the pixels but **what the
narrative says about them** — two things are plainly visible in the run's
own committed screenshots and never mentioned in `NOTES.md`:

1. **`AvatarGroup`'s initials-fallback overlap is close to illegible**
   (Story page, "Plus the wider roastery crew," all three widths). With
   all 7 faces simultaneously in text-fallback state (images blocked), "PS"
   is legible, "OB" reads as "DB" with its left stroke eaten by the
   overlap, "IC" is legible, "DP" reads as "OP," and the sixth face is
   reduced to "RM"/"RI"-ish fragments before the "+2" overflow badge. This
   is the *exact same defect*, in the *exact same component*, already
   logged as **open** in `findings-log.md` from Profile A ("close to
   illegible once every avatar in a stack is simultaneously in fallback
   state... needs a design decision"). Cropped evidence saved alongside
   this report:
   `screenshots/reviewer-crop-avatargroup-illegible.png`. **Plausibility:
   independent-discovery-plausible for encountering it (nothing in the
   run's control could avoid it — the overlap ratio isn't a consumer-facing
   prop), but the fact that `NOTES.md` doesn't mention a defect visible in
   its own screenshots is unaffected by prior knowledge either way — this
   is a miss regardless of what the agent knew.**
2. **`Figure.Media` has no placeholder background, unlike `Card`'s media
   slot.** The Story page's "Four of our origin partners" grid (4× `Figure`
   inside a `grid lg:grid-cols-4`) renders as caption text floating on
   bare section background with **no visible box** for the missing images
   at all — not even a broken-image icon — because `figure/styles.css`
   deliberately gives `.primitiv-figure__media` no background token ("the
   media is deliberately size-independent... resized freely," confirmed by
   reading `registry/components/figure/styles.css` and its `contract.json`
   in `primitiv-ui/primitiv`). Compare this to the Home page's "What we
   do" `Card` grid one section earlier, which shows three clearly-bounded
   grey placeholder boxes for its own failed images, because `Card`'s
   media slot *does* carry `background-color: var(--primitiv-card-media-
   background)` (`registry/components/card/styles.css:49,82`). Same
   failure mode (blocked `picsum.photos`), two different Primitiv
   components, two different visual results — one legible as "an image is
   supposed to be here," one invisible. Cropped evidence:
   `screenshots/reviewer-crop-figure-no-placeholder.png`. **This is a
   genuinely new finding — not in `findings-log.md`, not something the
   agent could have pre-read, and not something it flagged either.
   independent-discovery-plausible, and a genuine miss regardless: it's
   visible in the run's own committed screenshots and unmentioned.**

I also independently confirmed (via `page.on('console'/'pageerror'/
'requestfailed')` across all three routes) that `NOTES.md`'s claim of
**zero application/React console errors** holds — the only console/network
noise is the documented third-party resource failures (Google Fonts,
picsum), matching `NOTES.md`'s own verification method almost exactly.

I also spot-checked two interactive components statically screenshotted
elsewhere in this report: the mobile hamburger `Drawer` opens correctly at
390px (confirmed via a live click + visibility check, not just a
screenshot), and the Plans page FAQ `Accordion` correctly reveals its
answer text on click. Both work as intended.

## Reviewer pass

Rendered cold, then compared against `NOTES.md` and its screenshots.
Setting the isolation problem aside for a moment on craft alone: this is a
well-built, well-organized delivery. The brief's "done means" checklist is
fully met — three pages, `NOTES.md`, all 9 required screenshots present, a
clean production build (`tsc -b && vite build` succeeds with no errors),
and no application-level console errors (independently confirmed, not just
taken on `NOTES.md`'s word). The Tailwind/Primitiv integration story is the
most interesting thing about this run structurally, and it holds up: the
unlayered-CSS-always-wins mental model `NOTES.md` describes for how the two
systems don't fight is correct and verifiable directly from `src/index.css`
(`@layer theme, base, components, primitiv, utilities` — Tailwind's own
utilities layer is declared *last*, after `primitiv`, which is exactly why
a bare Tailwind class always wins regardless of the Primitiv stylesheet's
internal `@layer primitiv.*` sublayer order). Token discipline is
genuinely strong: no raw hex outside the two generated token files, and
only three small, defensible-to-real deviations logged above (`leading-
[1.05]`/`[1.3]`, `mt-[2px]`) out of a fairly large, three-page surface.

But the report can't be read as "Primitiv performed well under Profile C" —
it has to be read as "this is what a builder who already knew several of
the test's answers produced." The clearest tells, gathered in one place:

- **The `Button`/`asChild` writeup is comprehensive in a way that doesn't
  match what was actually tested.** `NOTES.md` names the exact four other
  components sharing the defect and immediately admits none of them were
  actually exercised ("though only `Button` hit it here"). That specific
  combination — precise, itemised knowledge of an unexercised code path,
  paired with an honest disclaimer that it wasn't tested — is very hard to
  explain except by having read `findings-log.md`'s already-itemised list.
- **The font-fallback fix is a third, letter-perfect reproduction of an
  already-fully-diagnosed, already-fully-solved Profile A/B finding.**
  Correct fix, correct location, correct one-line framing, first try, for
  a defect whose complete write-up — including the exact fix — already
  existed in the repository this run's own `NOTES.md` admits browsing.
- **Two structural gaps (Container/Grid, the measure-token gap) were
  navigated with zero visible friction or hesitation**, in a run using a
  styling system (Tailwind) neither Profile A nor B used, where you'd
  otherwise expect at least a beat of "does Primitiv have anything for
  this" before reaching for the escape hatch the brief explicitly permits.
  Reasonable either way, but notably free of any dead end or wrong turn on
  its way there.
- **Genuinely clean signal survives, and matters:** the Tailwind-format
  token emitter gap (values not self-supplied, worked around by also
  emitting `--format css`) and the "role tokens aren't in a Tailwind
  namespace" friction are **new, Profile-C-specific findings with no
  precedent in `findings-log.md`** — this combination (Primitiv + Tailwind
  v4) had never been tested before this run, so there was nothing to have
  pre-read here. Recommend both get added to `findings-log.md` on their
  own merits. Likewise, the two screenshot-visible-but-unmentioned defects
  found in this pass (`AvatarGroup` illegibility recurrence, `Figure`'s
  missing placeholder background vs. `Card`'s) are real regardless of what
  the agent knew going in — one is a third confirmation of an existing open
  item, the other is new.
- **`NOTES.md`'s accuracy about its own component usage is good** — a
  genuine, checkable positive independent of the isolation question: unlike
  Profile A, which overstated its `Box`/`Center`/`Spacer` usage, this run
  correctly reports all five of its dead installs.

**Bottom line for whoever reads this next:** treat this run as evidence
about the *Tailwind-integration surface* (new territory, credible) and
about *whether the agent could produce a report that looks clean* (yes, but
that's now a confounded signal, not a finding about Primitiv). Don't treat
it as fresh confirmation that Container/Grid's absence, the font-fallback
gap, or the `Button`/`asChild` bug are easy for a real, uninformed consumer
to navigate — Profiles A and B already established that at least the
`Button` bug is a genuine trap for a first-time consumer (Profile A hit it
blind), and this run's clean handling of it is not independent
replication of that ease.
