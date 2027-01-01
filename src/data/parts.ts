import { ORIENT_PARTS } from "./parts.orient";
import { WIDEN_PARTS } from "./parts.widen";
import { TEST_PARTS } from "./parts.testing";
import { DECIDE_PARTS } from "./parts.decide";
import type { FamilyId, Part } from "./types";

export const PARTS: Part[] = [
  ...ORIENT_PARTS,
  ...WIDEN_PARTS,
  ...TEST_PARTS,
  ...DECIDE_PARTS,
];

export const PARTS_BY_SLUG: Record<string, Part> = Object.fromEntries(
  PARTS.map((part) => [part.slug, part]),
);

export const PARTS_BY_FAMILY: Record<FamilyId, Part[]> = {
  orient: ORIENT_PARTS,
  widen: WIDEN_PARTS,
  test: TEST_PARTS,
  decide: DECIDE_PARTS,
};

export const PART_COUNT = PARTS.length;

export function getPart(slug: string): Part | undefined {
  return PARTS_BY_SLUG[slug];
}

export function neighbours(slug: string): { prev?: Part; next?: Part } {
  const index = PARTS.findIndex((part) => part.slug === slug);
  if (index < 0) return {};
  return {
    prev: index > 0 ? PARTS[index - 1] : undefined,
    next: index < PARTS.length - 1 ? PARTS[index + 1] : undefined,
  };
}

export function searchParts(query: string): Part[] {
  const q = query.trim().toLowerCase();
  if (!q) return PARTS;
  const terms = q.split(/\s+/).filter(Boolean);
  const scored: { part: Part; score: number }[] = [];

  for (const part of PARTS) {
    const name = part.name.toLowerCase();
    const tagline = part.tagline.toLowerCase();
    const oneLiner = part.oneLiner.toLowerCase();
    const tags = part.tags.join(" ").toLowerCase();
    const body = [
      part.rule,
      part.thesis,
      ...part.when,
      ...part.skip,
      ...part.steps,
      ...part.questions,
      ...part.output.map((field) => `${field.label} ${field.hint}`),
    ]
      .join(" ")
      .toLowerCase();
    const haystack = [name, tagline, oneLiner, tags, body].join(" ");
    if (!terms.every((term) => haystack.includes(term))) continue;

    let score = 0;
    if (name === q) score += 1000;
    else if (name.startsWith(q)) score += 500;
    else if (name.includes(q)) score += 300;
    if (tagline.includes(q)) score += 160;
    if (oneLiner.includes(q)) score += 90;
    if (tags.includes(q)) score += 60;
    for (const term of terms) {
      if (name.includes(term)) score += 40;
      if (tags.includes(term)) score += 10;
    }
    scored.push({ part, score });
  }

  return scored
    .sort((a, b) => b.score - a.score || a.part.no - b.part.no)
    .map((entry) => entry.part);
}
