# The Thinking Library

**Have a second thought.**

A thinking library, built like a component library: **24 small, typed, reusable moves** for the work of thinking, four jobs, five prebuilt stacks, and a workbench that turns a stack into a prompt, a worksheet, and a Thinking Record.

> A framework tells you what to think about. A part gives you something to do.

**Live:** [the-thinking-library.vercel.app](https://the-thinking-library.vercel.app) · **Repo:** [DisruptionEngineer/thinking-library](https://github.com/DisruptionEngineer/thinking-library) · **Readiness:** [READINESS-REVIEW.md](READINESS-REVIEW.md) · **Launch copy:** [docs/linkedin-follow-up.md](docs/linkedin-follow-up.md) · **Launch log:** [LAUNCH-LOG.md](LAUNCH-LOG.md)

Questions or a part that should exist in Volume 02: [howdy@builduseful.io](mailto:howdy@builduseful.io).

![The Thinking Library — cover](docs/screenshots/home-desktop.png)

## The brief, and the two rules

The project began with one line and a blank:

1. **If a human could answer it within 15 seconds, answer it and proceed.**
2. **If it doesn’t change what you do next, it isn’t thinking yet.**

Rule 01 was given. Rule 02 was a blank line. We filled it in with the test that decides what belongs in the library: no part for a 15-second call; no part that ends in a feeling with no next move. Both rules are printed on the site and in the footer.

## What’s inside

| | |
|---|---|
| **The library** | 24 parts across four families: Orient (find the question), Widen (make more options), Test (try to break it), Decide (turn thought into a move) |
| **Type system** | Every part declares what it takes and what it returns. Ports share a 17-word vocabulary, so parts can chain. |
| **Five stacks** | The One-Way Door · The Stuck Problem · The Too-Good Plan · The Clean No · The Blank Page |
| **The workbench** | Brief → suggested stack → editable stack → compiled prompt, focused worksheet, or Thinking Record |
| **A specimen** | A complete 7-part run: *Should we hire a full-time designer?* |
| **The argument** | An About page on why parts, not frameworks; the types; the two rules; lineage and colophon |
| **For agents** | [`llms.txt`](public/llms.txt), [`llms-full.txt`](public/llms-full.txt), [`thinking-library.json`](public/thinking-library.json) |

No account. No backend. No model call. Briefs, stacks, answers and records stay in the browser’s local storage. Answers are never sent anywhere; a copied share link carries only the brief and stack.

## The unit: a part

Every part ships with the same six pieces:

1. **A typed input** — what it needs to read
2. **One move** — a thesis and a one-sentence instruction
3. **A method** — three to five steps
4. **An output contract** — the labelled fields you get back
5. **A runnable prompt** — ready for any model (or a whiteboard)
6. **A failure mode** — how the move goes wrong

Ports are typed. For example, Frame reads `situation` and returns `frame`; Reversibility reads a `frame` and returns a `decision`. When a part’s output is accepted by the next part’s input, the link fits. Loose links are allowed, flagged, and bridged explicitly in the compiled prompt.

The 24 parts:

| Orient | Widen | Test | Decide |
|---|---|---|---|
| 01 Frame | 07 Diverge | 13 Premortem | 19 Tradeoff |
| 02 Decompose | 08 Analogy | 14 Steelman | 20 Reversibility |
| 03 Zoom | 09 Invert | 15 Base Rate | 21 Smallest Test |
| 04 Backcast | 10 Subtract | 16 Falsify | 22 Say No |
| 05 Constrain | 11 What If | 17 Second-Order | 23 Decide |
| 06 Causal Map | 12 Combine | 18 Crux | 24 Review |

## The workbench

`/workbench` is the centre of the product.

- **Brief.** Type what’s actually on your mind. A local, keyword-weighted recommender suggests one of the five stacks.
- **Stack.** Add, remove, reorder (drag or arrows). Each part shows its ports, and each link says whether it fits. Pick parts from a searchable tray sorted for the current stack end.
- **Compile.** The run switches to one of three surfaces:
  - **Worksheet** — one part at a time, with the questions, output contract, a method drawer and a text area. Autosaves.
  - **Prompt for a model** — a single, copyable prompt containing the brief, every part in order, the questions, output contract and watch-out. Works with any model.
  - **Record** — the typed answers become a clean Thinking Record, plus a next-move field. Copy as Markdown, download `.md`, or print.
- **Return.** `?view=run` is kept in the URL, so reloading restores the run view and your answers from local storage.
- **Share.** Copy link carries `brief`, `stack`, and (when it still matches) `recipe` — never answers.

The five stacks are typed end to end and verified in tests:

| Stack | Parts |
|---|---|
| The One-Way Door | Frame → Reversibility → Invert → Crux → Smallest Test → Decide → Review |
| The Stuck Problem | Decompose → Causal Map → Constrain → Diverge → Crux → Smallest Test |
| The Too-Good Plan | Premortem → Crux → Base Rate → Falsify → Decide → Review |
| The Clean No | Frame → Subtract → Tradeoff → Say No → Decide → Review |
| The Blank Page | Frame → Analogy → What If → Diverge → Crux → Smallest Test |

## Routes

| Route | What it does |
|---|---|
| `/` | Cover, two rules, the argument, all 24 parts, three featured stacks, a specimen excerpt |
| `/library` | Searchable, filterable catalogue (`?q=`, `?family=`), press `/` to search |
| `/parts/:slug` | A full part spec: port plate, when/skip, worked example, method, output contract, prompt, failure modes, pairings, spec sheet |
| `/stacks` | All five prebuilt stacks, typed end to end, with a run link for each |
| `/workbench` | Build a stack, compile a run sheet, write a record |
| `/specimen` | Specimen 001, a complete worked record — 7 parts, one brief, one call |
| `/about` | Why a library; vocabulary; the rules; what it isn’t; how to use it; lineage & colophon |
| `/llms.txt`, `/llms-full.txt`, `/thinking-library.json` | Machine-readable exports, generated from the same source data |

## Run it

Requires Node 22+.

```sh
npm install
npm run dev        # http://127.0.0.1:5173
npm run build      # exports public/*.txt + public/*.json, type-checks, Vite build → dist/
npm run preview    # serve the production build on :4173
```

### Tests

```sh
npm test             # 31 unit tests: data integrity, stack checks, rule gates, prompts, records, exports, share state
npx playwright test  # 26 e2e tests: desktop + 390px mobile + focus trap + axe accessibility scans
```

Playwright uses the bundled Chromium (`npx playwright install chromium` once if missing). The dev server is reused if it is already running on port 5173.

### Export, deploy, set your URL

`npm run build` runs `scripts/export-library.ts`, which writes:

- `public/thinking-library.json` — all 24 parts with prompts, five stacks, the specimen, families and types
- `public/llms.txt` — compact index for language models
- `public/llms-full.txt` — the whole library as plain text
- `public/sitemap.xml` — all pages and parts
- `public/robots.txt` — allows crawling and points to the sitemap

The public origin defaults to `https://the-thinking-library.vercel.app`; the same value drives canonical links, `og:url`, `og:image`, the exports and the sitemap. For another domain, set it before building:

```sh
SITE_URL=https://your-domain.example npm run build
```

`vercel.json` carries the SPA rewrite plus `nosniff`, frame-denial, referrer and permissions-policy headers; `public/_redirects` covers Netlify. The production output is a fully static site in `dist/`. The Vercel project is `thinking-library` under `disruptionengineer’s projects` at **https://the-thinking-library.vercel.app/**.

## How it is built

```
src/
  data/
    types.ts          Family, Part, Recipe, type vocabulary shapes
    families.ts       Four jobs + type labels/descriptions + helpers
    parts.orient.ts   01–06
    parts.widen.ts    07–12
    parts.testing.ts  13–18
    parts.decide.ts   19–24
    parts.ts          Combined catalogue, lookups, ranked search
    stacks.ts         Five recipes with briefs, sequence notes and outcomes
    specimen.ts       Specimen 001, a full seven-part record
  lib/
    stack.ts          Stack checking, recommendation, prompt compiler, record compiler, share state
    storage.ts        Local drafts: brief, stack, answers, next move
    hooks.ts          Page metadata, clipboard, copy state, text download, reveal
    site.ts           Name, description, navigation, quick briefs
  components/
    PartGlyph.tsx     24 bespoke diagrammatic glyphs, one 48-unit grid
    HeroShowcase.tsx  Interactive stack specimen on the cover
    PartCard.tsx, RecipeCard.tsx, PartPicker.tsx, BuildView.tsx, RunView.tsx, …
    home/             Cover sections
  pages/              Home, Library, PartPage, Stacks, Specimen, About, Workbench, NotFound
  styles/             base.css tokens/chrome · home.css · pages.css · workbench.css
scripts/
  export-library.ts   Builds the JSON/Markdown/text/LLM exports and sitemap
tests/
  data.test.ts, stack.test.ts   Vitest unit tests
  e2e/                          Playwright: site, workbench, mobile, accessibility
public/               grain, favicon, og.png, exports, redirects
docs/                 DESIGN.md, screenshots/
qa/                   QA artefacts: glyph contact sheets, audit screenshots, review notes
```

The data layer is the source of truth. Part pages, library cards, the hero stack, prompt compilation, record compilation, the JSON export, and `llms-full.txt` all read the same records. No copy is duplicated by hand between the app and the exports.

### Design

The visual direction is a **printed field catalogue**, not a SaaS dashboard: warm paper, ink, cobalt / vermilion / green / violet spot colours, Instrument Serif for display, Archivo for text and microtype, IBM Plex Mono for specs and labels. The 24 glyphs are original diagrams drawn on one grid; each has one solid dot marking the point the move turns on. The Workbench switches to a dark cutting table so the paper run sheet reads as the object you came for.

Full rationale, type scale, interaction notes and accessibility decisions are in [`docs/DESIGN.md`](docs/DESIGN.md).

### Accessibility

Semantic landmarks and headings, a skip link, visible focus styles, keyboard-operable tabs and step navigation, a native `<dialog>` part picker with labelled search and filters, `aria-live` search result counts, and reduced-motion handling. Every page and workbench state is checked with axe-core in e2e tests; the suite passes with no serious or critical violations.

The colour system was tuned against WCAG AA contrast for text and micro-labels, including the small mono captions: muted ink is `#5f5a4d`; orange text on paper uses `--orange-ink` (`#b03711`); signal buttons use ink text on vermilion.

## What this isn’t

- **Not a chatbot.** The workbench does not call a model for you. It compiles the prompt and the sheet; you take them to the model you already use, or to a whiteboard.
- **Not a promise.** Better questions do not guarantee better outcomes. They make the odds less accidental.
- **Not a religion.** The moves are old; the packaging is the work. Use what helps, ignore the rest.
- **Not a data business.** No analytics, cookies, accounts or email gate. Nothing leaves the browser unless you copy or download it.
- The recommender is deliberately simple and local (cue words and weights), not an LLM. It is a starting point, never a verdict.

## Lineage

None of these moves are ours. We stand on George Pólya’s heuristics, Carl Jacobi’s “invert, always invert,” Gary Klein’s premortem, Daniel Kahneman and Amos Tversky’s outside view, Bent Flyvbjerg’s reference-class forecasting, Donella Meadows’s systems thinking, and the many designers who taught us that components are a kindness. The packaging — contracts, types, stackability, order, glyphs, voice — is this edition’s contribution.

The two rules came in with the brief. Rule 02 arrived blank; we wrote the line we could defend.

## Colophon

Set in Instrument Serif, Archivo and IBM Plex Mono. Built with Vite, React and TypeScript. A BuildUseful project: thinking is the product; the software is proof.

Code and copy: MIT, 2026–2027, BuildUseful. Copy freely.
