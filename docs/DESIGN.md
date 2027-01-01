# Design notes — The Thinking Library

## The premise

Most thinking tools are either a book you read once or a framework poster you admire from a distance. The brief was to invent a **thinking library akin to a component library**: not a body of wisdom to worship, but a tray of parts you can pick up, inspect, and put together.

That metaphor drives every decision:

- a part has a **contract** (typed input, typed output, labelled output fields)
- a part has a **spec sheet** (method, questions, prompt, failure modes)
- parts **compose** into stacks when their ports fit
- the library has **job families**, not a hierarchy of wisdom
- the workbench **compiles** a stack into a runnable object

The tone is confident, plain and a little dry. The visual reference is a **printed field catalogue**: a little industrial, a little editorial, more Braun manual than SaaS landing page.

## Identity

**Name:** The Thinking Library · Vol. 01.
**Cover line:** “Have a second thought.” The sentence does double duty: a better reconsideration, and a move that costs only a second.
**Mark:** three offset cards and a signal dot in a black rounded square — a library, a stack, a working part. The same mark appears in the header, footer, favicon and social card.

### Palette

Warm paper `#f2eee2`; ink `#151510`; spot colours in the honest register of a two-colour press:

| Token | Value | Use |
|---|---|---|
| Orient | `#1d3fd8` cobalt | family colour, job 01 |
| Widen | `#ef4a1a` vermilion | family colour, job 02; the one signal accent |
| Test | `#0d6b46` green | family colour, job 03 |
| Decide | `#6b2db6` violet | family colour, job 04 |
| Highlighter | `#f4c430` yellow | file tabs, notes, rule 02, 24 seal |

On dark the family colours brighten via `--yellow` and `--orange`; on light, small orange text uses `--orange-ink` (`#b03711`) so micro-labels stay readable. Muted ink is `#5f5a4d` (5.9:1 on paper). Signal buttons are vermilion with ink text.

The Workbench switches the ground to a deep blue-black cutting mat (`#0e141b`) with a faint 72px grid and a warm radial glow. The run sheet, part picker and records are paper objects on it.

### Type

| Role | Face | Notes |
|---|---|---|
| Display | **Instrument Serif** | headlines, part names, pull quotes; italic for the second voice |
| Text + microtype | **Archivo Variable** | body, buttons, labels; tight tracking, 15–16px reading size |
| Spec + code | **IBM Plex Mono** | section numbers, ports, metadata, prompts, certificates |

The typography is intentionally asymmetric: giant serif against 7–10px mono captions, with rules and grid lines doing the structural work. Paragraphs are capped around 50–60ch; lists never run the full 1440px width.

### Geometry

Sharp 2–3px corners, hard offset shadows (no blur), 1–1.5px ink borders, 4px family rules, crop/registration marks on the hero sheet and seal. The rule line is a recurring unit: every section starts with `§ NN — label`. Numbers are catalogue numbers, not decoration: parts are 01–24, stacks are 01–05, jobs are 01–04, and each keeps its number everywhere.

## The 24 glyphs

Each part has a bespoke diagrammatic mark drawn on a 48×48 grid with a single 2-unit round-capped stroke, one shared 33° arrowhead, dashed strokes for “unchosen / ghost / removed”, and one solid dot for “the point the move turns on”. They are not from an icon pack.

Examples:

- **Frame** — four crop brackets close around one choice.
- **Decompose** — one root branches into three unlike parts: ring, square, diamond.
- **Invert** — a goal arrow is reflected upside-down across a mirror rule.
- **Crux** — a diamond datum mark, crosshaired by four ticks.
- **Steelman** — an I-beam takes a downward load (a steel man, and the strongest case built to bear weight).
- **Second-Order** — a compounding chain of arrows and widening rings.
- **Review** — a clock wrapped in a returning arrow.

All 24 are shown at 48 px and 22 px in [`qa/glyphs/contact-sheet.png`](../qa/glyphs/contact-sheet.png); the glyph source is [`src/components/PartGlyph.tsx`](../src/components/PartGlyph.tsx). They read at 17–27 px in cards/rows, at 150 px on a part plate, and as a single-colour stamp. The five weakest at 15–17 px are logged in the glyph README; all are paired with labels at those sizes.

## The home page

The cover is a broadsheet front page followed by the catalogue.

1. **Masthead & cover.** Meta strip (“A thinking library, built in parts” / “Vol. 01 · 24 parts · Free to use”), then the headline in three-quarter-page type, a short lede, a single brief field and three quick briefs. The interactive **Stack specimen** on the right is the product in miniature: three situations (“A hard call”, “A stuck problem”, “A plan everyone loves”), each with its real stack. Rows show the type flow and link to their part pages. A “Find a stack” submission goes to the Workbench with the brief and a recommended stack already loaded.
2. **Parts strip.** A slow, pausable marquee of all 24 part names and family-coloured stars (decorative; the list is right below).
3. **House rules.** The one full-bleed black band. Rule 01 is vermilion, Rule 02 is yellow, both in large serif. A small footnote owns the fact that Rule 02 arrived blank and was written here.
4. **Why a library.** The argument, three principles, and the **anatomy of a part** figure: a real Frame specimen annotated with the six pieces every part ships with. Marks 01–06 on the specimen match the legend.
5. **The catalogue.** Four family columns — Orient, Widen, Test, Decide — with six index rows each. Hovering lifts the family glyph, shows the arrow, and reveals the tagline; the whole index is 24 links, not cards pretending to be a catalogue.
6. **Stacks.** Three recipe cards (the other two are linked below). Each card carries a family-colour tick strip, a sample brief, a flow of component chips and an outcome; clicking anywhere opens that stack in the Workbench.
7. **A specimen.** A cobalt field with an oversized vermilion sun, a paper Thinking Record excerpt, a rubber stamp, and the actual call. The excerpt is the same content the full `/specimen` page expands.

The footer repeats the two rules, the four families, the tools and the open-data links over a gridded dark field.

## The library

The **catalogue card** is the unit: top strip with `PART 01` and family, a 82px diagram tile, serif name, italic tagline, the one-line job, and a footer with the port signature and time. Hover rotates the glyph 4°, fills the tile with the family colour and shows the arrow. Cards use the family rule and only the family accent.

Search is ranked, not just filtered: exact name, prefix, tagline, one-liner, tags, body. Searching “premortem” returns Premortem first, then Invert as related. `q` and `family` are URL state; `/` focuses the search field; clearing returns the full 24. Empty state names the kinds of words to try, rather than shrugging.

## A part page

- **Plate.** Family rule, part number / family / time, huge serif name, italic tagline, thesis. To the right, a tinted “specimen plate” with the big glyph, ghost catalogue number, and Input → Output ports.
- **Actions.** Add to a stack (persists a local draft and lands in the Workbench), copy the prompt, or jump to the prompt.
- **Body.** A family-colour pull quote (the rule of thumb), when/skip columns, a specimen (brief → labelled output contract), a numbered method, questions, output contract, the compiled prompt in a dark block with copy, failure modes, and three paired parts.
- **Sidebar.** A sticky spec sheet (type chips, time, family), add-to-stack, page contents, and “Appears in” stack links. On narrow screens it falls under the main column.

## Stacks

`/stacks` is a ledger, not a card grid: each stack is a two-column row. Left: number, name, tagline, when it applies, an example brief, the sequencing note, what you leave with, and actions. Right: the typed chain in order, with a check/certificate (“all ports fit”), a connector between rows showing the exact type that passes forward, and a small footer naming the output type. Every row is a link to that part.

## The Workbench

This is the difference between a library and a product. The design task: make a structured thinking tool feel like a **workbench**, not a form wizard.

- **Build.** Left: the brief (with char count, quick briefs, sample prompts, house-rule reminder) and a live suggested route. Right: the stack. Each item shows its incoming and outgoing types, family, time, drag handle, up/down controls and remove. Connectors explicitly say either `✓ frame → Reversibility · fits` or a precise `loose link` message; a loose start is flagged too. The bottom action bar summarises fit, offers Copy link, and compiles the run sheet.
- **Picker.** A native modal `<dialog>` with a search field, family chips, the parts already in the stack, “fits right after X” first, then everything else. Adding closes the dialog; a toast confirms. Adding a mismatched part is allowed and visibly produces a loose link.
- **Run sheet.** A large paper sheet on the dark bench. Top: run date and brief, stack chips. Tabs:
  - **Worksheet** — sticky route list + progress; one part at a time; questions, “aim for” output contract, a method drawer, autosaved textarea, prev/next. The last step leads to the record.
  - **Prompt for a model** — the compiled prompt (brief + all parts + questions + output contract + watch-for), copy button, word count, and a bridge note when links are loose. Honest framing: this page doesn’t call a model.
  - **Record** — the written record: brief, stack, each part with an answer (or *Not answered*), a highlighted next-move field, and copy Markdown / download `.md` / print actions. Print CSS strips everything but the record.
- **State.** A local draft (brief, stack, answers, next move) persists in `localStorage`; `?view=run` keeps the run view across reloads. Share links carry only `stack`, `brief` and recipe id — never answers. Clearing the URL query after loading turns the address bar from a one-time import into a clean workspace; the Copy link button regenerates a shareable one.

### The rules, in the product

The two rules are not just a band on the cover; the workbench enforces both:

- **Rule 01 — the 15-second gate.** A deliberately conservative local check (`isFifteenSecondQuestion`) catches obvious everyday calls (lunch, weather, the gym, replying now). When it fires, the suggested route is replaced with a single-purpose panel: *“Could a human answer this in 15 seconds? Then answer it and proceed. This one doesn’t earn a stack.”* The only exit is an explicit **“I still want a stack →”** override; compiling is disabled while the gate is showing. Because the check is conservative, real decisions (“Should we hire a full-time designer?”, “Should I quit my job today?”) are never caught.
- **Rule 02 — the receipt.** A Thinking Record is a draft until a next move is named. Copy Markdown, download and print stay disabled, a House rule 02 note says what is missing, and the footer reads “Unfinished draft” rather than claiming a completed thought. Once a next move is written, the footer prints Rule 02, the record exports, and the prompt already requires a final **THE NEXT MOVE** line.

## Motion & interaction

Motion is sparse and tuned: the seal settles into the cover, stack rows stagger in when the hero situation changes, glyphs tilt on hover, cards lift 2–3px with a hard shadow. There are no scroll-jacking animations, no parallax, no loading spinners. `prefers-reduced-motion` removes all of it. Every interactive state has a keyboard path; reorder has buttons as well as dragging.

## Accessibility notes

- Semantic landmarks, one `h1` per page, labelled sections, skip link.
- Native `<dialog>` for the picker; Escape/overlay close; focus is moved to the search field.
- The mobile menu is a labelled modal dialog: main/footer/brand are `inert` while it is open, Tab cycles between the menu and its toggle, Escape closes and returns focus to the toggle.
- Tabs and the hero situation switcher support arrow keys; `aria-selected`, `aria-controls`, `aria-labelledby` are wired.
- Filters use `aria-pressed`; result counts are `aria-live="polite"`.
- `aria-hidden` is used only for decorative glyphs and pure ornament; the hero’s accessible names come from real text.
- Contrast was audited with axe-core across every page and workbench state. Adjustments: muted ink darkened to `#5f5a4d`; orange text on paper uses `--orange-ink`; small numerals on orange/blue marks switched to ink; the faint plate number became a CSS pseudo-element rather than an unreadable text node; the `label-content-name-mismatch` issue from the brand and hero rows was removed by allowing visible text to be the name.
- Tested axe: 0 serious/critical violations across `/`, `/library`, `/parts/frame`, `/stacks`, `/specimen`, `/about`, the build view, worksheet, prompt, record, and part picker.
- Responsive: checked at 1440 and 390; no horizontal overflow on any route at 390px. Tap targets on mobile are padded; the Workbench route rail scrolls horizontally and the part picker is 100%-ish width.

## What was deliberately avoided

- no chatbot bubble, no “AI magic”, no fake streaming output;
- no purple gradient / glassmorphism / glowing cards;
- no read-once framework diagram as the product;
- no giant dead hero illustration without a way to act;
- no generic mental-model list where every item is a noun and nothing composes;
- no account wall or email capture;
- no stock icon library.

## Limitations & sensible next moves

- The recommender is a small cue-word model; it will sometimes suggest the wrong route. It is presented as a starting point and never overwrites an explicit stack.
- The Workbench does not call a model. The prompt is the interface; a BYO-key “run here” pass could be added later without changing the data model.
- Stacks are typed loosely enough to allow deliberate reuse; loose links are flagged rather than forbidden.
- The reading path for a total newcomer is the cover → a part page → The One-Way Door. A guided “build your first stack” tour could sit on top of this.
- The library JSON is the public API; a versioned schema would be the next step if the set grows beyond Volume 01.

Set in Instrument Serif, Archivo and IBM Plex Mono. Built with Vite, React, TypeScript. No analytics, cookies or third-party scripts.
