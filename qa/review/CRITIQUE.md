# Independent critique — The Thinking Library

Reviewer: independent design director / editor / product critic (task-2)
When: 31 Dec 2026, ~22:21–22:36 EST. App at http://127.0.0.1:5173 (not restarted).
Scope: Home → hero brief → Workbench suggestion → compile → worksheet → prompt → record; Library search/filter/empty; Part page; Stacks; Specimen; About; part picker; mobile menu. Desktop 1440×1000 and mobile 390×844 (Playwright, bundled Chromium). Read `src/`, README.md, docs/DESIGN.md, public exports.

Screenshots: `qa/review/shots/` (desk-*, mob-*). Raw probes: `qa/review/browse-notes.json`, `probe2.json`, `probe3.mjs`, `probe.mjs`.
Clean baseline: 0 console errors/page errors; 0 horizontal overflow at 390px on all 9 routes; all 41 internal link targets 200; 25/25 unit tests and 24/24 e2e (axe included, per `qa/e2e-run2.log`); no broken images; `/` is 6,681px tall.

---

## 1. Top 3 — what would most lower a demanding user's impression

### 1. The two rules are the best copy on the site and they govern nothing.

They land *rhetorically* — the dark "§ 00 — House rules" band is the most quotable screen and "If it doesn't change what you do next, it isn't thinking yet" is the best line here. They do not survive contact with the product:

- **Rule 01 is ignored by the recommender.** `recommendRecipe()` (`src/lib/stack.ts:214-243`) is a cue-word lookup with a "starts with should/which/is/do → one-way-door" fallback. Live results (fresh `/workbench`, 1440):
  - "What should we have for lunch?" → **SUGGESTED ROUTE: 7 PARTS · ~25 MIN · The One-Way Door** ("For the decision you can't quietly undo")
  - "Is it raining?" → **The One-Way Door, 7 parts, ~25 min**
  - "Should I reply to Sam now?" → **The One-Way Door, 7 parts, ~25 min**
  - "Can I skip the gym today?" → **The Stuck Problem, 6 parts, ~30 min**
  - This sits directly beneath the sidebar note "HOUSE RULE 01 … Not every question earns a stack." (`src/components/workbench/BuildView.tsx:143-146`). See `qa/review/shots/desk-wb-lunch-suggest.png` (the suggested route and the House Rule 01 note are visible in the same frame). That is the exact behaviour the house rule forbids; it turns the rule into a slogan.
- **Rule 02 is optional at the one moment it should bite.** The next-move field is unvalidated (`src/components/workbench/RunView.tsx:579-591`), and `compileRecordMarkdown` only emits the next-move section if it's non-empty (`src/lib/stack.ts:377`). Yet the record's footer *always* prints "Rule 02 — If it doesn't change what you do next, it isn't thinking yet" (`RunView.tsx:595-598`, `SiteFooter.tsx:34-36`), and Copy Markdown / .md / Print are enabled with 0 answered parts and no next move. I copied a record containing seven "Not answered." and no move; the footer still advertises Rule 02. The rule is a receipt you can print without signing.

**Exact fix (small, high-leverage):**
1. Put a Rule 01 gate before the suggestion. On the brief input, after debounce, if the brief looks like a 15-second call (short, "is it…", "should I reply…", no stakes), do not show a stack: show a single-purpose panel — "Could a human answer this in 15 seconds? Then answer it and proceed." — with a secondary "I still want a stack →". At minimum, don't label every fallback "READS LIKE…" / "STACK SUGGESTED". At least filter trivial cues (`lunch`, `rain`, `reply`, `gym`, `now`) and add a "not every question earns a stack" exit.
2. Enforce Rule 02 at export: if `nextMove.trim()` is empty (or zero answered), disable Copy Markdown / .md / Print and sit the Rule 02 text next to a prompt — "Name one move above to finish this record." Print/copy remains available via an explicit "export unfinished draft" link. Do not print the Rule 02 footer on a record that hasn't met it.
3. In the compiled prompt, add one line requiring a final "THE NEXT MOVE" section; the prompt already asks for the parts but not the move (`src/lib/stack.ts:265-293`).

### 2. The Workbench's "typed at the edges" system contradicts itself on the primary screen.

`BuildView.tsx:355` labels each part card's input `part.takes[0]` — the first type it *accepts*, not the type it actually receives from the previous part. The connector immediately above correctly says the opposite. On the default One-Way Door stack (`src/components/workbench/BuildView.tsx:355`, connector at ~405-409):

- Invert card: **"IN frame → OUT risks"** directly under **"DECISION → INVERT · FITS"** (the previous card's OUT is `decision`).
- Crux card: **"IN options → OUT question"** directly under **"RISKS → CRUX · FITS"**.
- Decide card: **"IN tradeoff → OUT record"** directly under **"TEST → DECIDE · FITS"**.
- Stacks page for the same stack prints Crux as `risks → question` — because `src/pages/Stacks.tsx:117` derives `index === 0 ? part.takes[0] : check.parts[index-1].makes`. The hero showcase (`HeroShowcase.tsx:95-98`) does it correctly too.
- Across the five prebuilt stacks this affects **14 of 31 part instances**: one-way-door 3, stuck-problem 4, too-good-plan 3, clean-no 4, blank-page 4.
- The same `takes[0]` bug is repeated in the picker rows (`PartPicker.tsx:248`) and on the Library cards types are just the static contract, so the contradiction is unique to the one screen where the user is actually composing.

This is the moment a design-minded founder stops believing the system: the product's whole differentiator is "every link typed", and the first editable stack shows two incompatible type claims an inch apart. Evidence: `qa/review/shots/desk-wb-suggest.png`; DOM read in `qa/review/probe3.mjs`:
`WB in-crux: "IN options → OUT question"` vs `WB connector: "RISKS → CRUX · FITS"`.

**Exact fix:** In `BuildView.tsx:355`, compute `const incoming = index === 0 ? part.takes[0] : check.parts[index-1].makes;` and render that (same formula as `Stacks.tsx:117`). If you want to teach the contract, render `accepts {typeList(part.takes)}`; do not show a single arbitrary accepted type as "IN". Do the same in `PartPicker.tsx:248`: either show the incoming type from the current stack end, or label it "accepts …". Add a test asserting, for every prebuilt stack, that the card's visible IN == previous card's OUT for every part after the first.

### 3. The numbers don't reconcile — including the specimen everyone is asked to admire.

- The specimen/One-Way Door duration is **~32 min** on the two biggest specimen surfaces — `src/components/home/SpecimenBand.tsx:53` and `src/pages/Specimen.tsx:26` — and in the hero's `~32 MIN` (shown in `qa/review/shots/desk-home-specimen.png`, `desk-specimen.png`).
- Everywhere that actually computes it says **~25 min**: the hero showcase, `/stacks`, `/workbench` and the compiled Markdown (`frame 3 + reversibility 4 + invert 4 + crux 4 + smallest test 4 + decide 3 + review 3 = 25`). Specimen page says ~32 while its own bytes say 25.
- Related count contradiction: About's "How to use it" says **"Two to six is usually enough"** (`src/pages/About.tsx:284`) while the flagship prebuilt stack is **7 parts** and all five prebuilt stacks are 6–7 ("5 STACKS · 6–7 PARTS EACH", `Stacks.tsx`). "Small by design" (3–8 min per part) is fine; "two to six is usually enough" is simply not what the library does.

**Exact fix:** one `stackMinutes(slugs)` / `checkStack(...).minutes` source of truth everywhere. Compute the specimen band/page label from `checkStack(SPECIMEN.parts.map(p => p.slug)).minutes` and render 25, or add a deliberate 7 min of "reading the record" if 32 is meant to include something. Change About to "Four to seven is usually enough" (or "Most stacks are six or seven parts"). (The specimen is undated; if it's meant to be current, its weekdays no longer line up — 7 Feb 2027 is a Sunday. Date it or drop the weekday.)

---

## 2. Top 5 smaller fixes (ranked)

1. **Mobile menu: focus escapes to the page behind the overlay.** `SiteHeader.tsx:21-34` locks scroll and handles Escape, but the overlay (`:82-102`) is not modal: no focus trap, no `inert`/`aria-hidden` on `<main>`/footer. Live tab sequence after opening Menu at 390px: `01 Library → 02 Stacks → 03 Workbench → 04 About → INPUT → FIND A STACK → Should we hire… → Users sign up… → Or browse all 24 parts`. A keyboard user's focus disappears behind the menu and activating Enter submits a hidden hero CTA. **Fix:** use a native `<dialog>` for the menu (like PartPicker) or set `inert` on main/footer while open + trap focus, close on Escape, and return focus to the Menu button. Evidence: `qa/review/probe3.mjs`.

2. **After you type a brief, the suggested route is below the fold.** On `/workbench` at 1440×1000, typing "Should we hire a full-time designer?" puts `.wb-suggest` at y=986 (14px of it at the bottom edge; effectively invisible); at 390×844 it is at y=990, wholly off-screen (measured in `qa/review/probe5.mjs`). The user sees "An empty tray" and "Add your first part" — the main payoff of the brief field is hidden beneath the House Rule 01 note. On the hero path the stack is auto-applied so this bites the "type a brief inside the workbench" route. **Fix:** move the SUGGESTED ROUTE card to the top of the stack column (or render it as a full-width banner above "Your stack"), and `scrollIntoView` it when it first appears; don't leave it at the bottom of the left rail. Screenshot: `qa/review/shots/desk-wb-lunch-suggest.png` shows where it sits (having been scrolled into view for the capture).

3. **Part page `<title>` is malformed 24 times:** `Frame — Turn a fog into a choice. — The Thinking Library` — a sentence-ending period followed by a second em-dash, and the browser tab truncates before the site name. `PartPage.tsx:38-41` passes `` `${part.name} — ${part.tagline}` `` into `usePageMeta` (`hooks.ts:6`, which appends ` — The Thinking Library`). Every part has a tagline ending in a period. **Fix:** `Frame: Turn a fog into a choice — The Thinking Library` (strip final period, use a colon, or drop the tagline from the title). Also `Library` title is "The Library — The Thinking Library"; make it "The Library" or "The 24 parts".

4. **The shipped machine-readable exports all canonicalise to `http://localhost:5173`.** `public/llms.txt:7-8`, `public/sitemap.xml:3`, `public/robots.txt:3`, `public/llms-full.txt`, `public/thinking-library.json` (`"url": "http://localhost:5173"`), and the same strings in `dist/`. Root cause: `scripts/export-library.ts:9` (`process.env.SITE_URL ?? "http://localhost:5173"`), and `src/lib/site.ts:6` now also defaults to localhost. README §"Export, deploy, set your URL" documents the env var, but nothing fails if you forget — so a normal `npm run build` ships localhost canonicals/Sitemap/llms links. **Fix:** default to the production origin (e.g. `https://thinking-library.vercel.app`) or hard-fail the export when `SITE_URL` is unset; regenerate `public/*` and `dist/*` as the last build step.

5. **"Add another part" on a finished stack offers 17 parts with no warning that every one is a loose link.** On One-Way Door (ends in `review`, which no part accepts), the dialog is headed "What does this stack need next?", footer says "7 in stack · 0 fit next", group head says "All parts / the rest of the tray" — the "loose fit — allowed, but flag it" caveat only appears *after* you have added something. `PartPicker.tsx:76-79, 166-206`; screenshot `qa/review/shots/desk-picker.png`. **Fix:** when `fits.length === 0 && last`, show: "Review is the end of this stack. Anything you add next is a loose link — allowed, but it will be flagged." and label the group "Loose links".

*Honourable mentions (below top 5):* **Phone tap targets are text-sized** — at 390px: `EDIT THE STACK` 96×17, `START OVER` 72×18, footer column links 63–163×19 (`site-footer__col a`, base.css:890, 13.5px), `BACK TO TOP` 98×16, below the 24px WCAG 2.2 minimum; `.wb-backlink` is 8px type (workbench.css:1044). Add padding/`min-height:44px`. **Start fresh / Start over** wipes the draft with no confirm (local-only, so minor). **Mobile menu** does not return focus to the trigger on close.

---

## 3. Genuinely strong — protect these

- **The ontology, not the skin, is the original idea.** part → stack → run sheet / worksheet / Thinking Record, with declared input/output types and a worked specimen that produces an actually defensible call ("Do not hire yet. Sell two paid design sprints in the next 14 days. If they clear, make a three-month contract-to-hire offer…"). The 24 part specs are not listicle filler — each carries a thesis, when/skip, steps, questions, output contract, prompt, watch-out and worked example. This is the part no competitor can copy in a weekend.
- **The print-catalogue design system is executed at a high level.** Instrument Serif display + Archivo text + Plex Mono specs, the cobalt/vermilion/green/violet spot system, registration marks, numbered § bands, the 24 bespoke glyphs on one grid, and the Workbench's switch to a dark cutting mat so the run sheet reads as a paper object. The rules band and the blue specimen band are the two moments that feel designed rather than assembled. Protect the glyphs and the paper/dark contrast.
- **The editorial voice.** Dry, concrete, aphoristic without being cute: "Frameworks get read once. Parts get reached for.", "An insight that changes nothing is a remark. Make it move.", "Not a religion. … Nothing here needs a tattoo.", "The first thought got you here. The second one gets you somewhere." It reads like a person with a point of view, not a landing-page generator. Protect the two rules' wording — they're the best thing in the copy.

*(Design-director caveat on originality: the visual language — editorial serif italic, mono eyebrows, § numbering, riso spot colours, stamps, registration marks — is the current house style of design-system microsites, not a new visual idea. Execution is top-decile; the originality is in the ontology above, so don't oversell the look as the invention.)*

---

## 4. Verdict

Would this impress a famously unimpressed design-minded founder? **First 30 seconds: yes — then probably no, and the reasons are the three above, not taste.** The cover is confident, the typography is genuinely good, the 24 glyphs and the specimen show real craft, and "Have a second thought." plus the two rules are lines worth stealing. But the founder's next move is to poke the system, and the system contradicts itself: the Invert card says "IN frame" under "DECISION → INVERT · FITS"; "What should we have for lunch?" is routed to a 25-minute One-Way Door; the specimen's "~32 min" is 25 min everywhere the app calculates it. Those are exactly the kind of cracks that make a demanding reader reclassify the site from "product" to "beautiful editorial wrapper" — the site *argues* for typed contracts and for rules that change behaviour, then doesn't honour either. Fix the three and the verdict flips: this is one strong workbench pass away from being the rare thinking site a designer would actually use and quote. Today I'd bet they admire it, screenshot it, and don't come back.

---

## Appendix — what I verified clean (so you don't re-check)

- Flows all complete: hero brief → `/workbench` suggestion (One-Way Door, in use) → compile → 3 tabs → answer survives reload; Library search ("premortem" → 2; "zzzzzz" → helpful empty state with working "TRY TEST" suggestions, `/` shortcut); part page copy prompt + add to stack; Stacks → workbench; Specimen; About TOC anchors; 404; hero `#rules` anchor (lands at y=0); picker opens focused, Esc closes and restores focus to "Add another part".
- No console/page errors on any route/step; no horizontal overflow at 390 on 9 routes; all internal links 200; `usePageMeta` descriptions unique per route except `/workbench` vs `?recipe=` (fine); no missing images; default date labels fine.
- 25/25 unit tests pass; 24/24 Playwright (incl. axe, a11y, mobile) per `qa/e2e-run2.log`; `qa/review` is the only thing I wrote.
- README/docs appeared during the review (22:24–22:28) and are accurate on counts/commands (25 unit, 24 e2e, 17 types, 24 parts, 5 stacks). `docs/` is no longer empty. Their claims I did not re-verify line-by-line: DESIGN.md conventions.
