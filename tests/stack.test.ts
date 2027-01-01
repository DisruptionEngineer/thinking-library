import { describe, expect, it } from "vitest";
import { PARTS, PARTS_BY_SLUG } from "../src/data/parts";
import { RECIPES } from "../src/data/stacks";
import {
  checkStack,
  compilePartPrompt,
  compileRecordMarkdown,
  compileStackPrompt,
  decodeShareState,
  encodeShareState,
  recommendRecipe,
} from "../src/lib/stack";

describe("stack checking", () => {
  it("passes every prebuilt stack", () => {
    for (const recipe of RECIPES) {
      expect(checkStack(recipe.parts).issues).toEqual([]);
    }
  });

  it("sums minutes and reports the end type", () => {
    const check = checkStack(["frame", "decide"]);
    expect(check.minutes).toBe(PARTS_BY_SLUG.frame.minutes + PARTS_BY_SLUG.decide.minutes);
    expect(check.endType).toBe("record");
  });

  it("flags a loose link without dropping the part", () => {
    const check = checkStack(["frame", "review"]);
    expect(check.parts.map((p) => p.slug)).toEqual(["frame", "review"]);
    expect(check.issues).toHaveLength(1);
    expect(check.issues[0].kind).toBe("link");
    expect(check.issues[0].index).toBe(1);
  });

  it("flags a loose start", () => {
    const check = checkStack(["reversibility", "decide"]);
    expect(check.issues.some((issue) => issue.kind === "start")).toBe(true);
  });

  it("drops duplicates and unknown slugs with an explanation", () => {
    const check = checkStack(["frame", "nonsense", "frame"]);
    expect(check.parts.map((p) => p.slug)).toEqual(["frame"]);
    expect(check.issues.map((i) => i.kind).sort()).toEqual(["duplicate", "unknown"]);
  });
});

describe("recommendations", () => {
  it("maps each prebuilt stack's brief back to itself", () => {
    for (const recipe of RECIPES) {
      expect(recommendRecipe(recipe.brief)?.recipe.id, recipe.brief).toBe(recipe.id);
    }
  });

  it("reads common briefs sensibly", () => {
    expect(recommendRecipe("Why is retention flat?")?.recipe.id).toBe("stuck-problem");
    expect(recommendRecipe("We’re launching the new pricing next month.")?.recipe.id).toBe(
      "too-good-plan",
    );
    expect(recommendRecipe("Should we stop the newsletter?")?.recipe.id).toBe("clean-no");
    expect(recommendRecipe("Should we hire a designer?")?.recipe.id).toBe("one-way-door");
    expect(recommendRecipe("How do we make onboarding feel lighter?")?.recipe.id).toBe(
      "blank-page",
    );
  });

  it("stays quiet for an empty brief", () => {
    expect(recommendRecipe("")).toBeNull();
    expect(recommendRecipe("   ")).toBeNull();
  });
});

describe("prompt compiler", () => {
  const frame = PARTS_BY_SLUG.frame;

  it("turns a single part into a runnable prompt", () => {
    const prompt = compilePartPrompt(frame, "Should we move offices?");
    expect(prompt).toContain("FRAME");
    expect(prompt).toContain("Should we move offices?");
    expect(prompt).toContain("Decision question:");
    expect(prompt).toContain("WHAT TO AVOID");
    expect(prompt).toContain("Keep it under 350 words.");
  });

  it("uses an obvious placeholder when no brief is supplied", () => {
    const prompt = compilePartPrompt(frame);
    expect(prompt).toContain("[Paste your brief here");
  });

  it("compiles a stack with every part in order, the brief, and a next-move ending", () => {
    const prompt = compileStackPrompt("Should we hire a designer?", RECIPES[0].parts);
    for (const slug of RECIPES[0].parts) {
      expect(prompt).toContain(PARTS_BY_SLUG[slug].name.toUpperCase());
      expect(prompt).toContain(PARTS_BY_SLUG[slug].instruction);
    }
    expect(prompt).toContain("Should we hire a designer?");
    expect(prompt).toContain("THE NEXT MOVE");
    expect(prompt.indexOf("FRAME")).toBeLessThan(prompt.indexOf("REVIEW"));
  });

  it("adds a bridge note for a loose link, but not for a clean stack", () => {
    const clean = compileStackPrompt("A brief", ["frame", "decide"]);
    const loose = compileStackPrompt("A brief", ["frame", "review"]);
    expect(clean).not.toContain("link is loose");
    expect(loose).toContain("link is loose");
    expect(loose).toContain("bridge the gap");
  });

  it("returns nothing for an empty stack", () => {
    expect(compileStackPrompt("A brief", [])).toBe("");
  });
});

describe("thinking record", () => {
  it("includes answers, skipped parts, and the next move", () => {
    const md = compileRecordMarkdown({
      brief: "Should we launch?",
      slugs: ["frame", "decide"],
      answers: { frame: "The decision: should we launch in May?" },
      nextMove: "Send the survey on Monday.",
      createdAt: "2026-12-31",
    });
    expect(md).toContain("Should we launch?");
    expect(md).toContain("## 01 · Frame");
    expect(md).toContain("The decision: should we launch in May?");
    expect(md).toContain("## 02 · Decide");
    expect(md).toContain("_Not answered._");
    expect(md).toContain("## The next move");
    expect(md).toContain("Send the survey on Monday.");
    expect(md).toContain("If it doesn’t change what you do next, it isn’t thinking yet.");
  });

  it("does not claim rule 02 on an unfinished draft", () => {
    const md = compileRecordMarkdown({
      brief: "Should we launch?",
      slugs: ["frame"],
      answers: { frame: "A frame." },
      createdAt: "2026-12-31",
    });
    expect(md).toContain("unfinished draft");
    expect(md).not.toContain("Two rules:");
    expect(md).not.toContain("it isn’t thinking yet");
  });
});

describe("share state", () => {
  it("round-trips a brief and stack through URL params", () => {
    const state = {
      brief: "Should we hire a designer? A note with & symbols, too.",
      stack: ["frame", "decide"],
    };
    const encoded = encodeShareState(state);
    const decoded = decodeShareState(`?${encoded}`);
    expect(decoded.brief).toBe(state.brief);
    expect(decoded.stack).toEqual(state.stack);
  });

  it("decodes gracefully from empty input", () => {
    expect(decodeShareState("")).toEqual({ brief: undefined, stack: [] });
  });
});

describe("catalogue assumptions", () => {
  it("every part is reachable by its own prompt and output labels", () => {
    for (const part of PARTS) {
      const prompt = compilePartPrompt(part);
      expect(prompt).toContain(`The Thinking Library: ${part.name.toUpperCase()}`);
      for (const field of part.output) expect(prompt).toContain(field.label);
    }
  });
});
