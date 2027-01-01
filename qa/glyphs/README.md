# The 24 part glyphs — specimen sheet

The glyph system for **The Thinking Library** lives in
[`src/components/PartGlyph.tsx`](../../src/components/PartGlyph.tsx).
This folder is the design QA: a generated catalogue sheet, screenshots at
every working size, and the scripts that rebuild them.

![Contact sheet](contact-sheet.png)

## The system

- **One 48 × 48 viewBox.** Optical field ≈ 8 → 40; arrow tips, the Premortem X
  and the Base Rate axis break it slightly, on purpose.
- **One stroke.** Default 2 units in viewBox space, round caps and joins,
  `currentColor`; the app thins it for the 150 px hero (1.45) and the rest of
  the scale is handled by the caller.
- **One arrowhead.** An open 33° chevron, 4.9 units long, shared by every
  arrow (Backcast, Causal Map, Decide, Invert, Review, Reversibility, What If,
  Zoom, Second-Order).
- **One hot dot.** A solid dot marks the point the move turns on: the choice
  in Frame, the outcome in Causal Map, the fulcrum in Tradeoff, the sample in
  Smallest Test, the refused commitment in Say No. Analogy repeats the same
  dot in two hosts. Solid dots are the only fills, apart from the solid
  overlap in Combine ("the third thing").
- **Dashed = ghost.** The unchosen arm (Decide), the reflected goal (Invert),
  the removed tile (Subtract), the altered world (What If), the missing
  premise (Subtract), the failed leg (Premortem).
- **No text, no numbers, no icon library.** Primitives only: nodes, frames,
  rules, chevrons, arcs, dots.

## API

```tsx
import { PartGlyph } from "../components/PartGlyph";

<PartGlyph name="causal-map" size={27} strokeWidth={1.8} />
<PartGlyph name="Frame" title="Frame" size={48} />
```

| prop | type | default | notes |
| --- | --- | --- | --- |
| `name` | `string` | — | Part slug (`"what-if"`); display names (`"What If"`) and snake_case also resolve. Unknown names render a dashed fallback mark. |
| `size` | `number` | `24` | Rendered width and height, in px. |
| `className` | `string` | — | Passed to the root `<svg>`. |
| `strokeWidth` | `number` | `2` | In viewBox units. The app uses 1.45 (hero), 1.7–1.8 (most), 1.9 (15 px chips). |
| `title` | `string` | — | When set: `<title>` child, `role="img"`, `aria-hidden={false}`. Without it: `aria-hidden={true}`. |

Also exported: `PartGlyphProps`, `PartGlyphName`, `PART_GLYPH_NAMES`,
`PART_GLYPHS` (slug → art node), `PART_GLYPH_NOTES` (slug → one-line
description), `resolvePartGlyphName(name)` and `isPartGlyphName(name)`.

The root renders
`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden={!title}>`.
No other repo files are touched by this work.

## The 24

| no | name | slug | what it draws |
| --- | --- | --- | --- |
| 01 | Frame | `frame` | Four crop brackets close around one solid choice. |
| 02 | Decompose | `decompose` | One root branches into three unlike parts: ring, square, diamond. |
| 03 | Zoom | `zoom` | Nested frames around one point; an arrow climbs out of the frame to the horizon. |
| 04 | Backcast | `backcast` | A target at the finish and a staircase path running backwards from it. |
| 05 | Constrain | `constrain` | A tall oval squeezed between two heavy, capped walls. |
| 06 | Causal Map | `causal-map` | Three nodes circle one outcome in a clockwise loop of arrows. |
| 07 | Diverge | `diverge` | One point fans into five equal rays. |
| 08 | Analogy | `analogy` | A circle and a square each carry the same solid point, linked by a borrowing arrow. |
| 09 | Invert | `invert` | A goal arrow reflected upside-down across a mirror rule. |
| 10 | Subtract | `subtract` | Four tiles; the top-right one is dashed away and crossed with a minus. |
| 11 | What If | `what-if` | Three premises on a world line; one lifts off as a dashed branch to an asterisk. |
| 12 | Combine | `combine` | Two offset frames overlap into a solid third thing. |
| 13 | Premortem | `premortem` | A rising plan path, two checkpoints, and the large X at its end. |
| 14 | Steelman | `steelman` | An I-beam — the steel man — takes a downward load; the strongest case, built to bear weight. |
| 15 | Base Rate | `base-rate` | A histogram of ordinary outcomes, with a dashed typical line across it. |
| 16 | Falsify | `falsify` | A claim on a torn receipt, struck through with an X. |
| 17 | Second-Order | `second-order` | One point, two arrows, two widening rings — then what? then what? |
| 18 | Crux | `crux` | A diamond datum mark, crosshaired by four ticks, holding the decisive point. |
| 19 | Tradeoff | `tradeoff` | A balance with one pan lower than the other. |
| 20 | Reversibility | `reversibility` | A path that doubles back in a clean U-turn, start dot marked. |
| 21 | Smallest Test | `smallest-test` | A single small flask, one level line, one sample. |
| 22 | Say No | `say-no` | A stop-sign octagon struck through, with one refused commitment dot. |
| 23 | Decide | `decide` | A fork: one arm solid and arrowed, one dashed, with the call noted on a receipt line. |
| 24 | Review | `review` | A clock wrapped in a returning arrow. |

## QA artifacts

| file | what it is |
| --- | --- |
| `contact-sheet.png` | Masthead + all 24 at 48 px and 22 px with labels + the working-size ramp. |
| `large-proof.png` | The big view: all 24 at 148 px, family colour, drafting grid, one-liners. |
| `working-sizes.png` | 27 / 22 / 17 / 15 px at the app's stroke weights, plus a reversed-on-ink row. |
| `full-specimen.png` | The whole sheet in one image (masthead → contact sheet → sizes → big proof → notes). |
| `contact-sheet.html` | The generated specimen page (loads the three local Fontsource faces from `node_modules`). |
| `app-context-home.png`, `app-context-library.png`, `app-context-part.png`, `app-context-hero-plate.png` | Live integration snapshots taken from the running app (captured at 1440 px): 25 px stack rows, 62 px cards, the 150 px / 1.45 hero plate. |
| `build.tsx` | Server-renders the real `PartGlyph` component into `contact-sheet.html`. |
| `capture.mjs` | Serves the repo locally, screenshots the sheet at 1600 px / 1.5×, and logs the ink bounding-box audit. |

Rebuild:

```bash
export PATH="$HOME/.nvm/versions/node/v22.24.0/bin:$PATH"
npx tsx qa/glyphs/build.tsx
node qa/glyphs/capture.mjs
```

`app-context-*.png` were shot from the app's dev server at `127.0.0.1:5173`
and are evidence, not regenerated by `capture.mjs`.

## Verification

- `npx tsc --noEmit` passes; `PART_GLYPH_NAMES` covers exactly the 24 slugs in
  `PARTS` (24/24, no extras).
- Contact sheet inspected at 48 px and 22 px, the ramp at 27/22/17/15 px
  (including the 1.9 stroke used in the picker), the big proof at 148 px, and
  the live app at 62 px cards and the 150 px / 1.45 hero.
- Optical audit from `capture.mjs` (`getBBox` at 148 px): ink spans roughly
  x 5.3–42.9 and y 4.4–41 across the set; the outliers are arrow tips and
  axis labels. Frame, Constrain, Subtract, Invert, Crux and the rest of the
  square marks sit on a 32 × 32 field.

## Hand-off notes — weakest 2–3

1. **Steelman** — the I-beam is a pun (steel man) and a structural diagram
   (the strongest case, built to take load), but without its label it can read
   as a press or a bracket; it is also the blockiest silhouette in the set.
   Kept because it is the wittiest reading and it survives at 15 px.
2. **Zoom** — nested frames plus an escaping arrow is clear, but it is the
   glyph closest to a familiar "open in new tab" icon. The innermost point
   collapses at 15–17 px. Kept because "nested scales / altitude" needs the
   arrow to say which way scale runs.
3. **Say No** — a stop-sign octagon is a borrowed public sign; the most
   legible glyph and the least original by design. It is the one place where
   a universally-read sign felt right for the move.

Small-size watchlist (fine at 22 px, dense at 15 px): `causal-map`,
`second-order`, `premortem`, `analogy` — the first three for element count,
the last for the bowed arrow. `strokeWidth` 1.9 at 15 px is the minimum that
reads comfortably; the picker's 15 px chips work because they sit beside a
label.
