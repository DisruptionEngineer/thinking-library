import { describe, expect, it } from "vitest";
import { FAMILIES, TYPE_DESCRIPTIONS, TYPE_LABELS } from "../src/data/families";
import { PARTS, PARTS_BY_FAMILY, PARTS_BY_SLUG, searchParts } from "../src/data/parts";
import { RECIPES } from "../src/data/stacks";
import { SPECIMEN } from "../src/data/specimen";
import { checkStack } from "../src/lib/stack";
import { isFifteenSecondQuestion } from "../src/lib/stack";

describe("the library data", () => {
  it("has 24 unique numbered parts", () => {
    expect(PARTS).toHaveLength(24);
    expect(new Set(PARTS.map((part) => part.slug)).size).toBe(24);
    expect(PARTS.map((part) => part.no)).toEqual(
      Array.from({ length: 24 }, (_, i) => i + 1),
    );
  });

  it("ships six parts in each of four families", () => {
    expect(FAMILIES).toHaveLength(4);
    for (const family of FAMILIES) {
      expect(PARTS_BY_FAMILY[family.id]).toHaveLength(6);
      expect(PARTS_BY_FAMILY[family.id].every((p) => p.family === family.id)).toBe(true);
    }
  });

  it("gives every part its six pieces", () => {
    for (const part of PARTS) {
      expect(part.tagline.length, part.slug).toBeGreaterThan(3);
      expect(part.oneLiner.length, part.slug).toBeGreaterThan(20);
      expect(part.rule.length, part.slug).toBeGreaterThan(20);
      expect(part.thesis.length, part.slug).toBeGreaterThan(70);
      expect(part.instruction.length, part.slug).toBeGreaterThan(20);
      expect(part.when.length, part.slug).toBe(3);
      expect(part.skip.length, part.slug).toBe(2);
      expect(part.steps.length, part.slug).toBeGreaterThanOrEqual(3);
      expect(part.questions.length, part.slug).toBeGreaterThanOrEqual(3);
      expect(part.output.length, part.slug).toBeGreaterThanOrEqual(3);
      expect(part.watch.length, part.slug).toBe(2);
      expect(part.minutes, part.slug).toBeGreaterThanOrEqual(2);
      expect(part.minutes, part.slug).toBeLessThanOrEqual(12);
    }
  });

  it("keeps examples aligned with the output contract", () => {
    for (const part of PARTS) {
      expect(part.example.brief.length, part.slug).toBeGreaterThan(20);
      expect(part.example.blocks.length, part.slug).toBe(part.output.length);
      part.example.blocks.forEach((block, i) => {
        expect(block.label, `${part.slug} block ${i}`).toBe(part.output[i].label);
        expect(block.text.length, `${part.slug} block ${i}`).toBeGreaterThan(8);
      });
    }
  });

  it("uses only defined types and valid pair / tag references", () => {
    const typeIds = new Set(Object.keys(TYPE_LABELS));
    for (const type of typeIds) {
      expect(TYPE_DESCRIPTIONS[type as keyof typeof TYPE_DESCRIPTIONS]).toBeTruthy();
    }
    for (const part of PARTS) {
      expect(typeIds.has(part.makes), part.slug).toBe(true);
      for (const take of part.takes) expect(typeIds.has(take), part.slug).toBe(true);
      expect(part.takes.length, part.slug).toBeGreaterThan(0);
      expect(part.pairs.length, part.slug).toBe(3);
      for (const pair of part.pairs) {
        expect(PARTS_BY_SLUG[pair], `${part.slug} → ${pair}`).toBeTruthy();
        expect(pair, part.slug).not.toBe(part.slug);
      }
      expect(new Set(part.tags).size, part.slug).toBe(part.tags.length);
    }
  });

  it("has five stacks, each typed end to end", () => {
    expect(RECIPES).toHaveLength(5);
    for (const recipe of RECIPES) {
      expect(recipe.parts.length).toBeGreaterThanOrEqual(6);
      expect(new Set(recipe.parts).size).toBe(recipe.parts.length);
      const check = checkStack(recipe.parts);
      expect(check.issues, `${recipe.id}: ${JSON.stringify(check.issues)}`).toEqual([]);
      expect(check.isClean).toBe(true);
      expect(check.parts[0].takes).toContain("situation");
      for (const slug of recipe.parts) expect(PARTS_BY_SLUG[slug]).toBeTruthy();
    }
  });

  it("has a complete specimen that follows the One-Way Door stack", () => {
    const recipe = RECIPES.find((r) => r.id === SPECIMEN.stackId);
    expect(recipe).toBeTruthy();
    expect(SPECIMEN.parts.map((p) => p.slug)).toEqual(recipe?.parts);
    for (const item of SPECIMEN.parts) {
      const part = PARTS_BY_SLUG[item.slug];
      expect(part, item.slug).toBeTruthy();
      expect(item.blocks.length, item.slug).toBeGreaterThanOrEqual(3);
      for (const block of item.blocks) {
        expect(block.label.length).toBeGreaterThan(2);
        expect(block.text.length).toBeGreaterThan(20);
      }
    }
    expect(checkStack(SPECIMEN.parts.map((p) => p.slug)).minutes).toBe(25);
  });

  it("ranks exact name matches ahead of related mentions", () => {
    const results = searchParts("premortem");
    expect(results[0].slug).toBe("premortem");
    expect(searchParts("frame")[0].slug).toBe("frame");
    expect(searchParts("no such word at all")).toEqual([]);
    expect(searchParts("   ")).toHaveLength(24);
  });
});

describe("the 15-second gate", () => {
  it("catches obvious everyday calls", () => {
    expect(isFifteenSecondQuestion("What should we have for lunch?")).toBe(true);
    expect(isFifteenSecondQuestion("Is it raining?")).toBe(true);
    expect(isFifteenSecondQuestion("Should I reply to Sam now?")).toBe(true);
    expect(isFifteenSecondQuestion("Can I skip the gym today?")).toBe(true);
  });

  it("never stops a real decision", () => {
    expect(isFifteenSecondQuestion("Should we hire a full-time designer?")).toBe(false);
    expect(isFifteenSecondQuestion("Why is retention flat?")).toBe(false);
    expect(isFifteenSecondQuestion("Should we move to annual billing?")).toBe(false);
    expect(isFifteenSecondQuestion("Should I quit my job today?")).toBe(false);
    expect(isFifteenSecondQuestion("We’re launching the new pricing next month.")).toBe(false);
    expect(isFifteenSecondQuestion("")).toBe(false);
  });
});
