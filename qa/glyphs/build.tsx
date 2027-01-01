/**
 * Builds the glyph specimen sheet from the real PartGlyph component.
 *
 *   npx tsx qa/glyphs/build.tsx
 *
 * Writes qa/glyphs/contact-sheet.html (self-contained except for the three
 * local font files, which are referenced from node_modules).
 */
import React from "react";
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { renderToStaticMarkup } from "react-dom/server";
import { PartGlyph, PART_GLYPH_NOTES } from "../../src/components/PartGlyph";
import { FAMILIES, FAMILY_BY_ID } from "../../src/data/families";
import { PARTS } from "../../src/data/parts";
import type { Family, Part } from "../../src/data/types";

const HERE = dirname(fileURLToPath(import.meta.url));

const esc = (value: string | number): string =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

function glyph(
  slug: string,
  size: number,
  opts: { strokeWidth?: number; title?: string; className?: string } = {},
): string {
  return renderToStaticMarkup(
    <PartGlyph
      name={slug}
      size={size}
      strokeWidth={opts.strokeWidth}
      title={opts.title}
      className={opts.className}
    />,
  );
}

function regMark(extraClass = ""): string {
  return `<svg class="reg ${extraClass}" viewBox="0 0 28 28" aria-hidden="true"><path d="M14 0v28M0 14h28" stroke="currentColor" stroke-width="1" fill="none"/><circle cx="14" cy="14" r="5" fill="none" stroke="currentColor" stroke-width="1"/></svg>`;
}

const FAMILY_VARS: Record<string, { fc: string; fs: string }> = {
  orient: { fc: "var(--blue)", fs: "var(--blue-soft)" },
  widen: { fc: "var(--orange)", fs: "var(--orange-soft)" },
  test: { fc: "var(--green)", fs: "var(--green-soft)" },
  decide: { fc: "var(--violet)", fs: "var(--violet-soft)" },
};

function contactCell(part: Part, family: Family): string {
  const v = FAMILY_VARS[family.id];
  return `
        <article class="cell" data-part="${esc(part.slug)}">
          <div class="cell-top mono"><span>${String(part.no).padStart(2, "0")}</span><span>${esc(part.slug)}</span></div>
          <div class="cell-glyph" style="color:${v.fc}">${glyph(part.slug, 48)}</div>
          <div class="cell-small">
            <span class="cell-glyph22">${glyph(part.slug, 22)}</span>
            <span class="cell-name">${esc(part.name)}</span>
          </div>
        </article>`;
}

function familyBlock(family: Family): string {
  const parts = PARTS.filter((p) => p.family === family.id);
  const v = FAMILY_VARS[family.id];
  return `
      <section class="family" aria-labelledby="family-${family.id}">
        <aside class="family-rail" style="--fc:${v.fc};--fs:${v.fs}">
          <span class="family-no mono">${esc(family.no)} <i>/ 04</i></span>
          <h3 class="family-name" id="family-${family.id}">${esc(family.name)}</h3>
          <p class="family-job mono">${esc(family.job)}</p>
          <span class="family-swatch" aria-hidden="true"></span>
        </aside>
        <div class="family-cells">
          ${parts.map((p) => contactCell(p, family)).join("")}
        </div>
      </section>`;
}

function rampRow(size: number, note: string, dark = false, stroke?: number): string {
  const items = PARTS.map((part) => {
    const v = FAMILY_VARS[part.family];
    return `<span class="ramp__item" style="color:${dark ? "var(--paper)" : v.fc}">${glyph(part.slug, size, { strokeWidth: stroke })}<span class="ramp__n mono">${String(part.no).padStart(2, "0")}</span></span>`;
  }).join("");
  return `
        <div class="ramp__row${dark ? " ramp__row--dark" : ""}${size === 22 && !dark ? " ramp__row--key" : ""}">
          <div class="ramp__label mono"><b>${size} px</b><span>${esc(note)}</span></div>
          <div class="ramp__glyphs">${items}</div>
        </div>`;
}

function proofCard(part: Part, family: Family): string {
  const v = FAMILY_VARS[family.id];
  const note = PART_GLYPH_NOTES[part.slug as keyof typeof PART_GLYPH_NOTES];
  return `
        <article class="proof-card" style="--fc:${v.fc};--fs:${v.fs}">
          <div class="proof-top mono">
            <span>${String(part.no).padStart(2, "0")}</span>
            <span class="proof-family">${esc(family.name)}</span>
          </div>
          <div class="proof-glyph">${glyph(part.slug, 148)}</div>
          <h3 class="proof-name">${esc(part.name)}</h3>
          <div class="proof-slug mono">${esc(part.slug)}</div>
          <p class="proof-note">${esc(note)}</p>
        </article>`;
}

function proofSection(): string {
  return FAMILIES.map(
    (family) => `
      <div class="proof-row" data-family="${family.id}">
        ${PARTS.filter((p) => p.family === family.id)
          .map((p) => proofCard(p, family))
          .join("")}
      </div>`,
  ).join("");
}

const colorKey = FAMILIES.map(
  (f) =>
    `<span class="key" style="--fc:${FAMILY_VARS[f.id].fc}"><i></i>${esc(f.name)} <em>${esc(f.color)}</em></span>`,
).join("");

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>The Thinking Library — Part Glyph Specimen</title>
<style>
  @font-face { font-family:"Instrument Serif"; src:url("../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2") format("woff2"); font-weight:400; font-style:normal; font-display:block; }
  @font-face { font-family:"Instrument Serif"; src:url("../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2") format("woff2"); font-weight:400; font-style:italic; font-display:block; }
  @font-face { font-family:"Archivo Variable"; src:url("../../node_modules/@fontsource-variable/archivo/files/archivo-latin-wght-normal.woff2") format("woff2"); font-weight:100 900; font-style:normal; font-display:block; }
  @font-face { font-family:"IBM Plex Mono"; src:url("../../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2") format("woff2"); font-weight:400; font-style:normal; font-display:block; }
  @font-face { font-family:"IBM Plex Mono"; src:url("../../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2") format("woff2"); font-weight:500; font-style:normal; font-display:block; }

  :root {
    --paper:#f2eee2; --paper-2:#eae4d3; --paper-3:#e3dccb; --white:#fbf9f3;
    --ink:#151510; --ink-2:#2b2a23; --muted:#6c6759;
    --hair:rgba(21,21,16,.16); --hair-2:rgba(21,21,16,.34);
    --blue:#1d3fd8; --blue-soft:#e7e9fb;
    --orange:#ef4a1a; --orange-soft:#fbe8e0;
    --green:#0d6b46; --green-soft:#e0efe6;
    --violet:#6b2db6; --violet-soft:#ece3f7;
    --serif:"Instrument Serif","Iowan Old Style",Georgia,serif;
    --sans:"Archivo Variable","Archivo","Helvetica Neue",Helvetica,Arial,sans-serif;
    --mono:"IBM Plex Mono",ui-monospace,SFMono-Regular,Menlo,monospace;
  }
  * { box-sizing:border-box; }
  html { background:var(--paper); }
  body { margin:0; background:var(--paper); color:var(--ink); font-family:var(--sans); font-size:14px; line-height:1.45; -webkit-font-smoothing:antialiased; text-rendering:optimizeLegibility; }
  h1,h2,h3,p { margin:0; }
  svg { display:block; }
  .mono { font-family:var(--mono); }
  .page { max-width:1600px; margin:0 auto; }
  .reg { width:22px; height:22px; opacity:.5; }

  /* ---- Masthead ---- */
  .masthead { background:var(--ink); color:var(--paper); padding:24px 44px 46px; position:relative; overflow:hidden; }
  .masthead .reg { position:absolute; color:var(--paper); opacity:.45; }
  .masthead .reg--tl { top:18px; left:16px; }
  .masthead .reg--tr { top:18px; right:16px; }
  .masthead .reg--bl { bottom:18px; left:16px; }
  .masthead .reg--br { bottom:18px; right:16px; }
  .masthead__top { display:flex; justify-content:space-between; gap:16px; padding:0 26px; font-size:10.5px; letter-spacing:.13em; text-transform:uppercase; color:rgba(242,238,226,.62); }
  .masthead__main { display:grid; grid-template-columns:minmax(0,1fr) 360px; gap:40px; align-items:end; padding:58px 26px 0; }
  .eyebrow { font-family:var(--mono); font-size:11px; letter-spacing:.12em; text-transform:uppercase; color:var(--paper); }
  .eyebrow b { color:var(--orange); font-weight:500; }
  h1 { font-family:var(--serif); font-weight:400; font-size:112px; line-height:.86; letter-spacing:-.025em; margin:18px 0 0 -4px; }
  h1 .dot { color:var(--orange); }
  .lede { max-width:34em; margin-top:22px; font-size:16.5px; line-height:1.5; color:rgba(242,238,226,.82); }
  .specs { list-style:none; margin:0 0 6px; padding:0; border-top:1px solid rgba(242,238,226,.32); }
  .specs li { display:flex; justify-content:space-between; gap:16px; padding:9px 0; border-bottom:1px solid rgba(242,238,226,.16); font-family:var(--mono); font-size:10.5px; letter-spacing:.06em; text-transform:uppercase; }
  .specs li span:first-child { color:rgba(242,238,226,.5); }
  .specs li span:last-child { color:var(--paper); }
  .famkey { display:flex; gap:16px; margin-top:20px; padding:0 26px; }
  .famkey .key { display:flex; align-items:center; gap:7px; font-family:var(--mono); font-size:10px; letter-spacing:.08em; text-transform:uppercase; color:rgba(242,238,226,.74); }
  .key i { width:9px; height:9px; background:var(--fc); border-radius:50%; display:inline-block; }
  .key em { font-style:normal; color:rgba(242,238,226,.4); letter-spacing:.02em; }

  /* ---- Section chrome ---- */
  section.block { padding:46px 44px 54px; }
  .sec-head { display:flex; align-items:flex-end; justify-content:space-between; gap:24px; border-top:2px solid var(--ink); padding-top:13px; margin-bottom:24px; }
  .sec-kicker { font-family:var(--mono); font-size:10.5px; letter-spacing:.14em; text-transform:uppercase; color:var(--muted); }
  .sec-kicker b { color:var(--ink); font-weight:500; }
  .sec-title { font-family:var(--serif); font-weight:400; font-size:46px; line-height:1; letter-spacing:-.012em; margin-top:5px; }
  .sec-note { max-width:38ch; font-size:12.5px; line-height:1.45; color:var(--muted); text-align:right; }
  .sec-note b { color:var(--ink); font-weight:600; }

  /* ---- 01 Contact sheet ---- */
  .family { display:grid; grid-template-columns:150px minmax(0,1fr); gap:28px; border-top:1px solid var(--hair-2); padding:20px 0 24px; }
  .family:first-of-type { border-top:0; }
  .family-rail { position:relative; padding-right:16px; }
  .family-no { font-size:10px; letter-spacing:.08em; color:var(--muted); display:block; }
  .family-no i { font-style:normal; opacity:.55; }
  .family-name { font-family:var(--serif); font-weight:400; font-size:42px; line-height:1; color:var(--fc); margin-top:8px; letter-spacing:-.01em; }
  .family-job { font-size:9px; letter-spacing:.07em; line-height:1.45; text-transform:uppercase; color:var(--muted); margin-top:8px; max-width:15ch; }
  .family-swatch { display:block; width:32px; height:5px; background:var(--fc); margin-top:14px; }
  .family-cells { display:grid; grid-template-columns:repeat(6,minmax(0,1fr)); gap:6px 18px; }
  .cell { border-left:1px solid var(--hair); padding:2px 0 6px 12px; display:flex; flex-direction:column; min-height:134px; }
  .cell-top { display:flex; justify-content:space-between; font-size:9.5px; letter-spacing:.07em; color:var(--muted); text-transform:uppercase; }
  .cell-glyph { height:66px; display:flex; align-items:center; margin:4px 0 2px; }
  .cell-small { display:flex; align-items:center; gap:8px; margin-top:auto; }
  .cell-glyph22 { flex:0 0 22px; height:22px; display:block; }
  .cell-name { font-size:13px; font-weight:610; letter-spacing:-.012em; line-height:1.1; }

  /* ---- 02 Working sizes ---- */
  .ramp { padding:26px 44px 46px; }
  .ramp__row { display:grid; grid-template-columns:118px minmax(0,1fr); align-items:center; gap:20px; border-top:1px solid var(--hair); padding:13px 0; }
  .ramp__row--key { border-top:1px solid var(--ink); border-bottom:1px solid var(--ink); background:rgba(251,249,243,.55); margin:0 -14px; padding-left:14px; padding-right:14px; }
  .ramp__label { font-size:10px; letter-spacing:.08em; text-transform:uppercase; color:var(--muted); display:flex; flex-direction:column; gap:4px; }
  .ramp__label b { color:var(--ink); font-weight:500; font-size:11.5px; }
  .ramp__glyphs { display:flex; justify-content:space-between; align-items:flex-end; gap:8px; }
  .ramp__item { display:flex; flex-direction:column; align-items:center; gap:4px; flex:0 0 auto; }
  .ramp__n { font-size:8px; letter-spacing:.03em; color:var(--muted); }
  .ramp__row--dark { background:var(--ink); color:var(--paper); border-top:0; margin:0 -14px; padding:18px 14px; }
  .ramp__row--dark .ramp__label { color:rgba(242,238,226,.55); }
  .ramp__row--dark .ramp__label b { color:var(--paper); }
  .ramp__row--dark .ramp__n { color:rgba(242,238,226,.45); }
  .ramp__row--dark + .ramp__row { border-top:0; }

  /* ---- 03 Big proof ---- */
  .proof { padding:46px 44px 54px; }
  .proof-row { display:grid; grid-template-columns:repeat(6,minmax(0,1fr)); gap:12px; margin-bottom:12px; }
  .proof-card { background:var(--white); border:1px solid var(--hair); padding:11px 14px 16px; display:flex; flex-direction:column; min-height:282px; position:relative; overflow:hidden; }
  .proof-card::after { content:""; position:absolute; top:0; left:0; width:100%; height:3px; background:var(--fc); }
  .proof-top { display:flex; justify-content:space-between; font-size:9.5px; letter-spacing:.08em; text-transform:uppercase; color:var(--muted); }
  .proof-family { color:var(--fc); }
  .proof-glyph { width:100%; height:164px; display:flex; align-items:center; justify-content:center; color:var(--fc); background-image:linear-gradient(to right, rgba(21,21,16,.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(21,21,16,.055) 1px, transparent 1px); background-size:calc(100% / 8) calc(100% / 8); margin:4px 0 8px; }
  .proof-name { font-family:var(--serif); font-weight:400; font-size:30px; line-height:1; letter-spacing:-.012em; }
  .proof-slug { font-size:9px; letter-spacing:.06em; color:var(--muted); margin-top:3px; }
  .proof-note { font-size:11.5px; line-height:1.38; color:var(--ink-2); margin-top:8px; max-width:30ch; }

  /* ---- 04 Notes ---- */
  .notes { padding:8px 44px 48px; }
  .notes-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:0; border-top:2px solid var(--ink); border-bottom:1px solid var(--hair-2); }
  .note { padding:16px 22px 20px 0; border-right:1px solid var(--hair); margin-right:22px; }
  .note:last-child { border-right:0; margin-right:0; padding-right:0; }
  .note-no { font-family:var(--mono); font-size:9.5px; letter-spacing:.1em; color:var(--muted); display:block; margin-bottom:8px; }
  .note h3 { font-family:var(--serif); font-weight:400; font-size:24px; line-height:1.05; letter-spacing:-.01em; margin-bottom:6px; }
  .note p { font-size:12px; line-height:1.5; color:var(--ink-2); }
  .colorkey { display:flex; flex-wrap:wrap; gap:20px; margin-top:18px; font-family:var(--mono); font-size:9.5px; letter-spacing:.06em; color:var(--muted); text-transform:uppercase; }
  .colorkey .key { display:flex; align-items:center; gap:6px; }
  .colorkey .key i { width:8px; height:8px; border-radius:50%; background:var(--fc); display:inline-block; }
  .colorkey em { font-style:normal; opacity:.6; }
  footer { padding:14px 44px 40px; display:flex; justify-content:space-between; gap:20px; font-family:var(--mono); font-size:9px; letter-spacing:.08em; text-transform:uppercase; color:var(--muted); border-top:1px solid var(--hair); }

  @media print { .masthead { -webkit-print-color-adjust:exact; print-color-adjust:exact; } }
</style>
</head>
<body>
<div class="page">
  <header class="masthead" id="masthead">
    ${regMark("reg--tl")}${regMark("reg--tr")}${regMark("reg--bl")}${regMark("reg--br")}
    <div class="masthead__top mono">
      <span>The Thinking Library</span>
      <span>Parts Catalogue — Specimen Sheet</span>
      <span>24 Parts / 4 Families / Rev. 01</span>
    </div>
    <div class="masthead__main">
      <div>
        <p class="eyebrow">Design QA &nbsp;<b>/</b>&nbsp; 24 of 24 glyphs</p>
        <h1>The 24 part glyphs<span class="dot">.</span></h1>
        <p class="lede">A diagrammatic alphabet for the work of thinking. One 48-unit grid, one stroke, one way of drawing an arrow — and a solid dot marking the point each move turns on.</p>
      </div>
      <div>
        <ul class="specs">
          <li><span>ViewBox</span><span>0 0 48 48</span></li>
          <li><span>Stroke</span><span>2 units · round caps &amp; joins</span></li>
          <li><span>Optical field</span><span>8 → 40</span></li>
          <li><span>Filled shapes</span><span>Dots · 1 overlap</span></li>
          <li><span>Icon libraries</span><span>None</span></li>
        </ul>
      </div>
    </div>
    <div class="famkey">${colorKey}</div>
  </header>

  <section class="block" id="contact">
    <header class="sec-head">
      <div>
        <p class="sec-kicker"><b>01</b> &nbsp;/&nbsp; Contact sheet</p>
        <h2 class="sec-title">Every part, at 48 and 22.</h2>
      </div>
      <p class="sec-note">Family colour on the large mark; ink at small size. Every glyph is drawn from the same primitives — nodes, chevrons, rules and solid dots.</p>
    </header>
    ${FAMILIES.map(familyBlock).join("")}
  </section>

  <section class="ramp" id="ramp">
    <header class="sec-head">
      <div>
        <p class="sec-kicker"><b>02</b> &nbsp;/&nbsp; Working size</p>
        <h2 class="sec-title">Read at the density of the catalogue.</h2>
      </div>
      <p class="sec-note">The same 24 marks at <b>27</b>, <b>22</b>, <b>17</b> and <b>15 px</b> — from catalogue rows to picker chips — then reversed on ink at 22 px. The PartPage hero (150 px at a 1.45 stroke) was also checked at size.</p>
    </header>
    ${rampRow(27, "Catalogue rows · stroke 1.8", false, 1.8)}
    ${rampRow(22, "Dense rows · key test · stroke 1.8", false, 1.8)}
    ${rampRow(17, "Recipe flows · stroke 1.8", false, 1.8)}
    ${rampRow(15, "Picker chips · stroke 1.9", false, 1.9)}
    ${rampRow(22, "Reversed · stroke 1.8", true, 1.8)}
  </section>

  <section class="proof" id="proof">
    <header class="sec-head">
      <div>
        <p class="sec-kicker"><b>03</b> &nbsp;/&nbsp; Big proof</p>
        <h2 class="sec-title">The same 24, at 148 pixels.</h2>
      </div>
      <p class="sec-note">A drafting grid sits behind each mark. House rules: a solid dot is the decision point; a dashed stroke is what is unselected, implied, or removed.</p>
    </header>
    ${proofSection()}
  </section>

  <section class="notes" id="notes">
    <div class="notes-grid">
      <div class="note">
        <span class="note-no">A / GRID</span>
        <h3>One 48-unit field.</h3>
        <p>All 24 marks share one grid and one optical centre. Nodes are about 8 units across, the accent dot 4.6, the pen 2. Most marks sit inside the 8–40 field; arrowheads and chart axes break it a little.</p>
      </div>
      <div class="note">
        <span class="note-no">B / STROKE</span>
        <h3>One pen, no fills.</h3>
        <p>2-unit strokes, round caps and joins throughout. The only filled marks are the solid dots and the shared overlap in Combine — “the third thing”.</p>
      </div>
      <div class="note">
        <span class="note-no">C / HOT DOT</span>
        <h3>The move turns here.</h3>
        <p>The choice in Frame, the sample in Smallest Test, the fulcrum in Tradeoff, the outcome in Causal Map, the same point in two hosts for Analogy. Solid dots mark whatever a move turns on.</p>
      </div>
      <div class="note">
        <span class="note-no">D / DASHED</span>
        <h3>Ghosts and exits.</h3>
        <p>Dashes mean “not this / not yet”: the unchosen arm in Decide, the reflected goal in Invert, the removed tile in Subtract, the altered world in What If.</p>
      </div>
    </div>
    <div class="colorkey">${colorKey}</div>
  </section>

  <footer>
    <span>The Thinking Library · Part Glyph Specimen · qa/glyphs</span>
    <span>24 glyphs · src/components/PartGlyph.tsx · generated from the live component</span>
  </footer>
</div>
</body>
</html>
`;

writeFileSync(join(HERE, "contact-sheet.html"), html, "utf8");
console.log(`Wrote contact-sheet.html (${(html.length / 1024).toFixed(1)} kB)`);
