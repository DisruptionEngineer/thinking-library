import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { FAMILIES, TYPE_DESCRIPTIONS, TYPE_LABELS, typeList } from "../src/data/families";
import { PARTS } from "../src/data/parts";
import { RECIPES } from "../src/data/stacks";
import { SPECIMEN } from "../src/data/specimen";
import { SITE_URL } from "../src/lib/site";
import { compilePartPrompt, compileStackPrompt } from "../src/lib/stack";

const BASE_URL = (process.env.SITE_URL ?? SITE_URL).trim().replace(/\/$/, "");
const url = (path: string) => `${BASE_URL}${path}`;
const siteLine = BASE_URL
  ? `Canonical URL: ${BASE_URL}`
  : "Links in this file are site-relative; resolve them against the deployed origin.";
const OUT = join(process.cwd(), "public");
mkdirSync(OUT, { recursive: true });

const RULES = [
  {
    no: "01",
    text: "If a human could answer it within 15 seconds, answer it and proceed.",
    note: "Not every question earns a stack. Some earn a decision.",
  },
  {
    no: "02",
    text: "If it doesn’t change what you do next, it isn’t thinking yet.",
    note: "An insight that changes nothing is a remark. Make it move.",
  },
];

const meta = {
  name: "The Thinking Library",
  tagline: "Have a second thought.",
  description:
    "A component library for the work of thinking: 24 small, typed, reusable moves for framing, widening, testing, and deciding.",
  edition: "Vol. 01",
  url: BASE_URL || "/",
  licence: "Free to use and copy. Attribution appreciated, not required.",
};

/* -------------------------------------------------------------------------- */
/* thinking-library.json                                                      */
/* -------------------------------------------------------------------------- */

const json = {
  meta,
  rules: RULES,
  families: FAMILIES,
  types: Object.entries(TYPE_LABELS).map(([id, label]) => ({
    id,
    label,
    description: TYPE_DESCRIPTIONS[id as keyof typeof TYPE_DESCRIPTIONS],
  })),
  parts: PARTS.map((part) => ({
    ...part,
    url: url(`/parts/${part.slug}`),
    prompt: compilePartPrompt(part),
  })),
  stacks: RECIPES.map((recipe) => ({
    ...recipe,
    url: url(`/workbench?recipe=${recipe.id}`),
    minutes: recipe.parts.reduce(
      (sum, slug) => sum + (PARTS.find((part) => part.slug === slug)?.minutes ?? 0),
      0,
    ),
    prompt: compileStackPrompt(recipe.brief, recipe.parts),
  })),
  specimen: {
    ...SPECIMEN,
    url: url("/specimen"),
  },
};
writeFileSync(join(OUT, "thinking-library.json"), JSON.stringify(json, null, 2) + "\n");

/* -------------------------------------------------------------------------- */
/* llms.txt — a compact index for language models                             */
/* -------------------------------------------------------------------------- */

const llms = `# The Thinking Library — Vol. 01

> A component library for the work of thinking. 24 small, typed, reusable moves for framing, widening, testing, and deciding.

${meta.description}

${siteLine}
Full text for models: ${url("/llms-full.txt")}
Structured JSON: ${url("/thinking-library.json")}

## The two rules

1. If a human could answer it within 15 seconds, answer it and proceed.
2. If it doesn’t change what you do next, it isn’t thinking yet.

## How the library works

Each part has one job, a declared input, a declared output, a short method, a runnable prompt, and a failure mode. Parts can be stacked when one part’s output type is in the next part’s accepted input types. A stack, compiled into instructions, is a run sheet. Five prebuilt stacks are ready to use or adapt.

## The four jobs

${FAMILIES.map((family) => `- **${family.name}** — ${family.job}. ${family.blurb}`).join("\n")}

## The 24 parts

${PARTS.map(
  (part) =>
    `- [${String(part.no).padStart(2, "0")} ${part.name}](${url(`/parts/${part.slug}`)}) — ${part.tagline} (${typeList(part.takes)} → ${TYPE_LABELS[part.makes]})`,
).join("\n")}

## The five stacks

${RECIPES.map(
  (recipe) =>
    `- [${recipe.name}](${url(`/workbench?recipe=${recipe.id}`)}) — ${recipe.tagline} Parts: ${recipe.parts
      .map((slug) => PARTS.find((part) => part.slug === slug)?.name ?? slug)
      .join(" → ")}.`,
).join("\n")}

## Where to start

- Read the argument: ${url("/about")}
- Browse the library: ${url("/library")}
- Bring a brief and build a stack: ${url("/workbench")}
- See a full worked record: ${url("/specimen")}

Everything is free to copy and use. No account, no tracking. Answers typed into the workbench stay in the reader’s browser.
`;
writeFileSync(join(OUT, "llms.txt"), llms);

/* -------------------------------------------------------------------------- */
/* llms-full.txt — the whole library, as plain text                           */
/* -------------------------------------------------------------------------- */

const full: string[] = [];
full.push(`# The Thinking Library — Vol. 01`);
full.push("");
full.push(`> ${meta.description}`);
full.push("");
full.push(siteLine);
full.push("");
full.push("## The two rules");
full.push("");
for (const rule of RULES) full.push(`${rule.no}. ${rule.text}`);
full.push("");
full.push("## How the library works");
full.push("");
full.push(
  "Each part is one move with one job: a declared input, a declared output, a short method, a runnable prompt, and a failure mode. Parts can be stacked when one part’s output type is accepted by the next part. A stack, compiled into instructions, is a run sheet.",
);
full.push("");
full.push(
  "Ports are typed with a small shared vocabulary: " +
    Object.entries(TYPE_LABELS)
      .map(([id, label]) => `\`${id}\` (${label})`)
      .join(", ") +
    ".",
);
full.push("");

for (const family of FAMILIES) {
  full.push(`## ${family.name} — ${family.job}`);
  full.push("");
  full.push(family.blurb);
  full.push("");

  for (const part of PARTS.filter((p) => p.family === family.id)) {
    full.push(`### ${String(part.no).padStart(2, "0")} · ${part.name}`);
    full.push("");
    full.push(`*${part.tagline}* — ${part.oneLiner}`);
    full.push("");
    full.push(`**Rule of thumb:** ${part.rule}`);
    full.push("");
    full.push(part.thesis);
    full.push("");
    full.push(
      `**Takes:** ${typeList(part.takes)}  **Returns:** ${TYPE_LABELS[part.makes]}  **Time:** ~${part.minutes} min`,
    );
    full.push("");
    full.push("**Reach for it when:**");
    for (const item of part.when) full.push(`- ${item}`);
    full.push("");
    full.push("**Skip it when:**");
    for (const item of part.skip) full.push(`- ${item}`);
    full.push("");
    full.push(`**The move:** ${part.instruction}`);
    full.push("");
    full.push("**Method:**");
    part.steps.forEach((step, index) => full.push(`${index + 1}. ${step}`));
    full.push("");
    full.push("**Questions to answer:**");
    for (const question of part.questions) full.push(`- ${question}`);
    full.push("");
    full.push("**Output contract:**");
    for (const field of part.output) full.push(`- **${field.label}:** ${field.hint}`);
    full.push("");
    full.push("**Where it goes wrong:**");
    for (const item of part.watch) full.push(`- ${item}`);
    full.push("");
    full.push("**Worked example**");
    full.push("");
    full.push(`Brief: ${part.example.brief}`);
    full.push("");
    for (const block of part.example.blocks) {
      full.push(`- **${block.label}:** ${block.text}`);
    }
    full.push("");
    full.push("**Prompt**");
    full.push("");
    full.push("```text");
    full.push(compilePartPrompt(part));
    full.push("```");
    full.push("");
    full.push(
      `Read it on the site: ${url(`/parts/${part.slug}`)}`,
    );
    full.push("");
  }
}

full.push("## The five stacks");
full.push("");
for (const recipe of RECIPES) {
  full.push(`### ${recipe.name}`);
  full.push("");
  full.push(`*${recipe.tagline}*`);
  full.push("");
  full.push(recipe.when);
  full.push("");
  full.push(`Sequence: ${recipe.sequence}`);
  full.push("");
  full.push(`You leave with: ${recipe.outcome}`);
  full.push("");
  full.push(`Example brief: ${recipe.brief}`);
  full.push("");
  full.push(
    `Parts: ${recipe.parts
      .map((slug) => PARTS.find((part) => part.slug === slug)?.name ?? slug)
      .join(" → ")}`,
  );
  full.push("");
  full.push(`Run it: ${url(`/workbench?recipe=${recipe.id}`)}`);
  full.push("");
}

full.push("## Specimen 001 — " + SPECIMEN.title);
full.push("");
full.push(SPECIMEN.standfirst);
full.push("");
full.push(`**Original brief:** ${SPECIMEN.brief}`);
full.push("");
full.push(`**The call:** ${SPECIMEN.result}`);
full.push("");
full.push(`**What changed:** ${SPECIMEN.shift}`);
full.push("");
for (const item of SPECIMEN.parts) {
  const part = PARTS.find((p) => p.slug === item.slug);
  full.push(`### ${part?.name ?? item.slug}`);
  full.push("");
  for (const block of item.blocks) full.push(`- **${block.label}:** ${block.text}`);
  full.push("");
}
full.push(`Read the full record: ${url("/specimen")}`);
full.push("");
full.push("---");
full.push("");
full.push(
  "The Thinking Library is a BuildUseful project. Free to use and copy. No account, no tracking.",
);
full.push("");

writeFileSync(join(OUT, "llms-full.txt"), full.join("\n"));

/* -------------------------------------------------------------------------- */
/* sitemap + robots                                                           */
/* -------------------------------------------------------------------------- */

const routes = [
  "/",
  "/library",
  "/stacks",
  "/workbench",
  "/specimen",
  "/about",
  ...PARTS.map((part) => `/parts/${part.slug}`),
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map((route) => `  <url><loc>${BASE_URL}${route === "/" ? "/" : route}</loc></url>`)
  .join("\n")}
</urlset>
`;
if (BASE_URL) {
  writeFileSync(join(OUT, "sitemap.xml"), sitemap);
  writeFileSync(
    join(OUT, "robots.txt"),
    `User-agent: *\nAllow: /\nSitemap: ${BASE_URL}/sitemap.xml\n`,
  );
} else {
  // Site-relative exports need no origin. Remove any stale absolute sitemap.
  rmSync(join(OUT, "sitemap.xml"), { force: true });
  writeFileSync(join(OUT, "robots.txt"), "User-agent: *\nAllow: /\n");
}

console.log(
  `Exported library: ${PARTS.length} parts, ${RECIPES.length} stacks → public/{thinking-library.json,llms.txt,llms-full.txt,robots.txt}${
    BASE_URL ? ",sitemap.xml" : " (set SITE_URL for absolute links + sitemap)"
  }`,
);
