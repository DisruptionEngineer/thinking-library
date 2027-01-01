import type { ReactNode } from "react";

/**
 * The Thinking Library — Part Glyphs
 * ---------------------------------------------------------------------------
 * 24 diagrammatic marks for the 24 thinking parts. Drawn on one 48 × 48 grid
 * with a single 2-unit stroke, round caps/joins, and one shared accent: a
 * solid dot marking the point the move turns on. Dashed strokes mark what is
 * unselected, implied, or removed.
 *
 * Geometry conventions:
 *   · optical field 8 → 40; nodes r≈4; accent dot r≈2.4
 *   · arrows share one open chevron head (arrowHead, 33° spread)
 *   · no fills except solid dots and the Combine overlap (the "third thing")
 */

export const PART_GLYPH_NAMES = [
  "frame",
  "decompose",
  "zoom",
  "backcast",
  "constrain",
  "causal-map",
  "diverge",
  "analogy",
  "invert",
  "subtract",
  "what-if",
  "combine",
  "premortem",
  "steelman",
  "base-rate",
  "falsify",
  "second-order",
  "crux",
  "tradeoff",
  "reversibility",
  "smallest-test",
  "say-no",
  "decide",
  "review",
] as const;

export type PartGlyphName = (typeof PART_GLYPH_NAMES)[number];

export interface PartGlyphProps {
  /** Part slug, e.g. `"causal-map"`. Display names (`"Causal Map"`) also resolve. */
  name: string;
  /** Rendered width and height in pixels. Defaults to 24. */
  size?: number;
  className?: string;
  /** Stroke weight in viewBox units. Defaults to 2. */
  strokeWidth?: number;
  /** When present, the glyph becomes an image with this accessible name. */
  title?: string;
}

/* -------------------------------------------------------------------------- */
/* Drawing helpers — one shared vocabulary for arrows and arcs                */
/* -------------------------------------------------------------------------- */

const RAD = Math.PI / 180;

const round = (value: number): number => Math.round(value * 10) / 10;

function point(cx: number, cy: number, r: number, deg: number): [number, number] {
  return [round(cx + r * Math.cos(deg * RAD)), round(cy + r * Math.sin(deg * RAD))];
}

/** Screen-space arc (0° = right, 90° = down). `from` → `to`; positive sweep = clockwise. */
function arc(cx: number, cy: number, r: number, from: number, to: number): string {
  const [x0, y0] = point(cx, cy, r, from);
  const [x1, y1] = point(cx, cy, r, to);
  const large = Math.abs(to - from) > 180 ? 1 : 0;
  const sweep = to > from ? 1 : 0;
  return `M${x0} ${y0}A${r} ${r} 0 ${large} ${sweep} ${x1} ${y1}`;
}

/** Open chevron arrowhead with its tip at (x, y), pointing along `angle`. */
function arrowHead(x: number, y: number, angle: number, length = 4.9, spread = 33): string {
  const a = angle * RAD;
  const left = a + Math.PI - spread * RAD;
  const right = a + Math.PI + spread * RAD;
  const lx = round(x + length * Math.cos(left));
  const ly = round(y + length * Math.sin(left));
  const rx = round(x + length * Math.cos(right));
  const ry = round(y + length * Math.sin(right));
  return `M${lx} ${ly}L${x} ${y}L${rx} ${ry}`;
}

/** Arc with a chevron head riding its end, travelling clockwise from `to`. */
function arcHead(cx: number, cy: number, r: number, to: number): string {
  const [x, y] = point(cx, cy, r, to);
  return arrowHead(x, y, to + 90);
}

function dot(cx: number, cy: number, r = 2.4): ReactNode {
  return <circle cx={cx} cy={cy} r={r} fill="currentColor" stroke="none" />;
}

function node(cx: number, cy: number, r = 4): ReactNode {
  return <circle cx={cx} cy={cy} r={r} />;
}

/* -------------------------------------------------------------------------- */
/* Glyph art                                                                  */
/* -------------------------------------------------------------------------- */

export const PART_GLYPH_NOTES: Record<PartGlyphName, string> = {
  frame: "Four crop brackets close around one solid choice.",
  decompose: "One root branches into three unlike parts: ring, square, diamond.",
  zoom: "Nested frames around one point; an arrow climbs out of the frame to the horizon.",
  backcast: "A target at the finish and a staircase path running backwards from it.",
  constrain: "A tall oval squeezed between two heavy, capped walls.",
  "causal-map": "Three nodes circle one outcome in a clockwise loop of arrows.",
  diverge: "One point fans into five equal rays.",
  analogy: "A circle and a square each carry the same solid point, linked by a borrowing arrow.",
  invert: "A goal arrow reflected upside-down across a mirror rule.",
  subtract: "Four tiles; the top-right one is dashed away and crossed with a minus.",
  "what-if": "Three premises on a world line; one lifts off as a dashed branch to an asterisk.",
  combine: "Two offset frames overlap into a solid third thing.",
  premortem: "A rising plan path, two checkpoints, and the large X at its end.",
  steelman: "An I-beam — the steel man — takes a downward load; the strongest case, built to bear weight.",
  "base-rate": "A histogram of ordinary outcomes, with a dashed typical line across it.",
  falsify: "A claim on a torn receipt, struck through with an X.",
  "second-order": "One point, two arrows, two widening rings — then what? then what?",
  crux: "A diamond datum mark, crosshaired by four ticks, holding the decisive point.",
  tradeoff: "A balance with one pan lower than the other.",
  reversibility: "A path that doubles back in a clean U-turn, start dot marked.",
  "smallest-test": "A single small flask, one level line, one sample.",
  "say-no": "A stop-sign octagon struck through, with one refused commitment dot.",
  decide: "A fork: one arm solid and arrowed, one dashed, with the call noted on a receipt line.",
  review: "A clock wrapped in a returning arrow.",
};

/*
 * Each entry is a fragment of primitives. Coordinates are hand-set on the
 * 48-unit grid. Most marks sit inside the 8–40 optical field; arrow tips, a
 * few dots and the chart axes may break it a little.
 *
 * 01 frame · 02 decompose · 03 zoom · 04 backcast · 05 constrain · 06 causal-map
 * 07 diverge · 08 analogy · 09 invert · 10 subtract · 11 what-if · 12 combine
 */
export const PART_GLYPHS: Record<PartGlyphName, ReactNode> = {
  /* 01 — frame: four crop brackets around the choice. */
  frame: (
    <>
      <path d="M8 16V8h8M32 8h8v8M40 32v8h-8M16 40H8v-8" />
      {dot(24, 24, 2.7)}
    </>
  ),

  /* 02 — decompose: one root splitting into three different parts. */
  decompose: (
    <>
      {dot(24, 9, 2.4)}
      <path d="M24 11.5V18.5M24 18.5L11 29.5M24 18.5V29.7M24 18.5L37 29" />
      <circle cx="11" cy="33.5" r="4" />
      <rect x="20.2" y="29.7" width="7.6" height="7.6" rx="1.8" />
      <path d="M37 29L41.4 33.4 37 37.8 32.6 33.4Z" />
    </>
  ),

  /* 03 — zoom: nested frames around a point; an arrow climbs out to the horizon. */
  zoom: (
    <>
      <rect x="8" y="8" width="32" height="32" rx="2.4" />
      <rect x="16" y="16" width="16" height="16" rx="2" />
      {dot(24, 24, 2.8)}
      <path d="M24 24L41.6 4.4" />
      <path d={arrowHead(41.6, 4.4, -48.1)} />
    </>
  ),

  /* 04 — backcast: a finish target; the route runs backwards down a stair. */
  backcast: (
    <>
      <circle cx="34" cy="14" r="5.2" />
      {dot(34, 14, 2.4)}
      <path d="M30.3 17.7L23 25V31.5H13V38" />
      <path d={arrowHead(13, 38, 90)} />
    </>
  ),

  /* 05 — constrain: an oval squeezed between two capped walls. */
  constrain: (
    <>
      <path d="M8 8H13V40H8M40 8H35V40H40" />
      <ellipse cx="24" cy="24" rx="8" ry="11.5" />
    </>
  ),

  /* 06 — causal-map: nodes and arrows in a loop around one outcome. */
  "causal-map": (
    <>
      {node(24, 11)}
      {node(36.1, 32)}
      {node(11.9, 32)}
      <path d={arc(24, 25, 14, -65, 5)} />
      <path d={arcHead(24, 25, 14, 5)} />
      <path d={arc(24, 25, 14, 55, 125)} />
      <path d={arcHead(24, 25, 14, 125)} />
      <path d={arc(24, 25, 14, 175, 245)} />
      <path d={arcHead(24, 25, 14, 245)} />
      {dot(24, 25, 2.4)}
    </>
  ),

  /* 07 — diverge: one point fanning into many. */
  diverge: (
    <>
      {dot(10, 24, 2.5)}
      <path d="M10 24L35.4 8.1M10 24L38.8 15.7M10 24H40M10 24L38.8 32.3M10 24L35.4 39.9" />
    </>
  ),

  /* 08 — analogy: two unlike hosts carry the same point; one borrows it. */
  analogy: (
    <>
      <circle cx="14" cy="27.5" r="8.2" />
      <rect x="28" y="19.9" width="14.6" height="14.6" rx="2.6" />
      {dot(14, 27.5, 2.3)}
      {dot(35.3, 27.2, 2.3)}
      <path d="M16.7 18.8Q24.5 6.1 31.1 19.1" />
      <path d={arrowHead(31.1, 19.1, 63.1)} />
    </>
  ),

  /* 09 — invert: the goal arrow, reflected across the mirror line. */
  invert: (
    <>
      <path d="M7 24H41M7 21.5V26.5M41 21.5V26.5" />
      <path d="M24 20.4V7.5" />
      <path d={arrowHead(24, 7.5, 270)} />
      <path d="M24 27.6V40.5" strokeDasharray="2.4 3.2" />
      <path d={arrowHead(24, 40.5, 90)} />
      {dot(24, 24, 2.4)}
    </>
  ),

  /* 10 — subtract: a set of four; one is dashed away and crossed out. */
  subtract: (
    <>
      <rect x="8" y="8" width="12" height="12" rx="2.4" />
      <rect x="8" y="28" width="12" height="12" rx="2.4" />
      <rect x="28" y="28" width="12" height="12" rx="2.4" />
      <rect x="28" y="8" width="12" height="12" rx="2.4" strokeDasharray="2.4 3.2" />
      <path d="M31 14H37" />
    </>
  ),

  /* 11 — what-if: three premises; one lifts off the world line as a branch. */
  "what-if": (
    <>
      <path d="M8 37H40" />
      <path d="M13 33.5V40.5M35 33.5V40.5" />
      {dot(24, 37, 2.5)}
      <path
        d="M24 34.5C24 26 27 19 33.5 15.4"
        strokeDasharray="2.4 3.2"
      />
      <path d="M36.5 8.7V17.3M32.8 10.85L40.2 15.15M40.2 10.85L32.8 15.15" />
    </>
  ),

  /* 12 — combine: two offset frames overlap into a solid third thing. */
  combine: (
    <>
      <rect x="7" y="9" width="24" height="24" rx="2.5" />
      <rect x="17" y="15" width="24" height="24" rx="2.5" />
      <rect x="17" y="15" width="14" height="18" rx="2.5" fill="currentColor" stroke="none" />
    </>
  ),

  /* 13 — premortem: the plan path climbs through checkpoints into a large X. */
  premortem: (
    <>
      {dot(8.5, 37.5, 2.4)}
      <path d="M10.6 36.3L14.2 34.4M19.7 31.1L23.3 28.7" />
      <path d="M28.1 24.6L32.9 19.4" strokeDasharray="2.4 3.2" />
      <circle cx="17" cy="32.8" r="3.2" />
      <circle cx="26" cy="27" r="3.2" />
      <path d="M28.3 10.2L41.7 23.6M41.7 10.2L28.3 23.6" />
    </>
  ),

  /* 14 — steelman: an I-beam takes the load. */
  steelman: (
    <>
      <path d="M10 16H38V21H27.5V33H38V38H10V33H20.5V21H10Z" />
      <path d="M24 8.5V14.8" />
      <path d={arrowHead(24, 14.8, 90)} />
      {dot(24, 27, 1.9)}
    </>
  ),

  /* 15 — base-rate: the distribution, and the typical line across it. */
  "base-rate": (
    <>
      <path d="M7 36H41" />
      <rect x="8.5" y="27" width="6" height="9" rx="0.8" />
      <rect x="16.9" y="19" width="6" height="17" rx="0.8" />
      <rect x="25.3" y="12" width="6" height="24" rx="0.8" />
      <rect x="33.7" y="22" width="6" height="14" rx="0.8" />
      <path d="M6 20.5H42" strokeDasharray="2.4 3.2" />
      {dot(40.5, 20.5, 2.4)}
    </>
  ),

  /* 16 — falsify: a claim on a torn receipt, struck by an X. */
  falsify: (
    <>
      <path d="M14 10Q14 8 16 8H32Q34 8 34 10V34L32 38 30 34 28 38 26 34 24 38 22 34 20 38 18 34 16 38 14 34Z" />
      <path d="M18.5 14H29.5" />
      <path d="M18.5 20L29.5 32M29.5 20L18.5 32" />
    </>
  ),

  /* 17 — second-order: a chain of arrows into widening rings — the bill grows. */
  "second-order": (
    <>
      {dot(9, 37, 2.6)}
      <circle cx="20.5" cy="29" r="4.2" />
      <circle cx="35" cy="17" r="6" />
      <path d="M11.1 35.5L16.7 31.6" />
      <path d={arrowHead(16.7, 31.6, -34.8)} />
      <path d="M23.7 26.3L30.1 21.1" />
      <path d={arrowHead(30.1, 21.1, -39.6)} />
    </>
  ),

  /* 18 — crux: a diamond datum mark, crosshaired, holding the point. */
  crux: (
    <>
      <path d="M24 14.5L33.5 24 24 33.5 14.5 24Z" />
      <path d="M24 7V11.8M24 36.2V41M7 24H11.8M36.2 24H41" />
      {dot(24, 24, 2.6)}
    </>
  ),

  /* 19 — tradeoff: a balance with one pan lower than the other. */
  tradeoff: (
    <>
      <path d="M12.5 10L35.5 19" />
      {dot(24, 14.5, 2.5)}
      <path d="M24 14.5V38M17 38H31" />
      <path d="M12.5 10L7.5 17M12.5 10L17.5 17M7.5 17Q12.5 26 17.5 17" />
      <path d="M35.5 19L30.5 26M35.5 19L40.5 26M30.5 26Q35.5 35 40.5 26" />
    </>
  ),

  /* 20 — reversibility: a clean U-turn, start marked. */
  reversibility: (
    <>
      {dot(10, 32, 2.5)}
      <path d="M10 32H33A7.5 7.5 0 0 0 33 17H13" />
      <path d={arrowHead(13, 17, 180)} />
    </>
  ),

  /* 21 — smallest-test: one small flask, one sample. */
  "smallest-test": (
    <>
      <path d="M20.5 9V17.5L13.5 32.5Q12 37 16.5 37H31.5Q36 37 34.5 32.5L27.5 17.5V9" />
      <path d="M17.5 9H30.5" />
      <path d="M15.4 29.5H32.6" />
      {dot(24, 33.4, 2.3)}
      <circle cx="20" cy="31.2" r="1.4" />
    </>
  ),

  /* 22 — say-no: a stop-sign octagon, struck through; the refused commitment left inside. */
  "say-no": (
    <>
      <path d="M17 8.8H31L39.2 17V31L31 39.2H17L8.8 31V17Z" />
      <path d="M15 33L33 15" />
      {dot(28.8, 29.2, 2.2)}
    </>
  ),

  /* 23 — decide: a fork with one chosen arm, a dashed other, a receipt line. */
  decide: (
    <>
      <path d="M24 39.5V28" />
      <path d="M16.5 39.5H31.5" />
      {dot(24, 28, 2.5)}
      <path d="M24 28L10 11" />
      <path d={arrowHead(10, 11, 229.4)} />
      <path d="M24 28L38 12" strokeDasharray="2.4 3.2" />
    </>
  ),

  /* 24 — review: a clock wrapped by a returning arrow. */
  review: (
    <>
      <circle cx="24" cy="26" r="8.3" />
      <path d="M24 26V19.8M24 26H29.8" />
      {dot(24, 26, 2.3)}
      <path d={arc(24, 26, 15.2, 135, 405)} />
      <path d={arcHead(24, 26, 15.2, 405)} />
    </>
  ),
};

/* -------------------------------------------------------------------------- */
/* Name resolution + component                                                */
/* -------------------------------------------------------------------------- */

function normalizeName(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const GLYPH_NAME_SET: ReadonlySet<string> = new Set<string>(PART_GLYPH_NAMES);

/** Resolve a slug or display name to a canonical part slug, or undefined. */
export function resolvePartGlyphName(name: string): PartGlyphName | undefined {
  const key = normalizeName(name);
  return GLYPH_NAME_SET.has(key) ? (key as PartGlyphName) : undefined;
}

/** True when `name` resolves to one of the 24 parts (slug or display name). */
export function isPartGlyphName(name: string): boolean {
  return resolvePartGlyphName(name) !== undefined;
}

/** The diagrammatic mark shown for an unregistered part name. */
const FALLBACK_GLYPH: ReactNode = (
  <>
    <rect x="12" y="12" width="24" height="24" rx="4" strokeDasharray="2.4 3.2" />
    {dot(24, 24, 2.2)}
  </>
);

export function PartGlyph({
  name,
  size = 24,
  className,
  strokeWidth = 2,
  title,
}: PartGlyphProps) {
  const key = resolvePartGlyphName(name);
  const art = key ? PART_GLYPHS[key] : FALLBACK_GLYPH;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      width={size}
      height={size}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-hidden={!title}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      {art}
    </svg>
  );
}
