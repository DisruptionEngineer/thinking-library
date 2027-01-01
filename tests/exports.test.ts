import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { PARTS } from "../src/data/parts";
import { RECIPES } from "../src/data/stacks";
import { SITE_URL } from "../src/lib/site";

const PUBLIC = join(process.cwd(), "public");
const ORIGIN = (process.env.SITE_URL ?? SITE_URL).replace(/\/$/, "");

describe("the generated public exports", () => {
  it("ships no hard-coded localhost origin", () => {
    for (const file of ["llms.txt", "llms-full.txt", "robots.txt", "thinking-library.json"]) {
      const text = readFileSync(join(PUBLIC, file), "utf8");
      expect(text, file).not.toContain("localhost");
      expect(text, file).not.toContain("127.0.0.1");
    }
  });

  it("uses the production origin for absolute links, sitemap and robots", () => {
    const json = JSON.parse(readFileSync(join(PUBLIC, "thinking-library.json"), "utf8")) as {
      meta: { url: string };
      parts: { url: string }[];
      stacks: { url: string }[];
    };
    expect(json.meta.url).toBe(ORIGIN);
    expect(json.parts).toHaveLength(PARTS.length);
    expect(json.parts[0].url).toBe(`${ORIGIN}/parts/frame`);
    expect(json.stacks).toHaveLength(RECIPES.length);
    expect(json.stacks[0].url).toBe(`${ORIGIN}/workbench?recipe=one-way-door`);

    expect(existsSync(join(PUBLIC, "sitemap.xml"))).toBe(true);
    const sitemap = readFileSync(join(PUBLIC, "sitemap.xml"), "utf8");
    expect(sitemap).toContain(`<loc>${ORIGIN}/</loc>`);
    expect(sitemap).toContain(`<loc>${ORIGIN}/parts/frame</loc>`);
    expect(sitemap).toContain(`<loc>${ORIGIN}/specimen</loc>`);
    const robots = readFileSync(join(PUBLIC, "robots.txt"), "utf8");
    expect(robots).toContain(`Sitemap: ${ORIGIN}/sitemap.xml`);
  });

  it("exports every part and its complete prompt", () => {
    const json = JSON.parse(readFileSync(join(PUBLIC, "thinking-library.json"), "utf8")) as {
      parts: { slug: string; prompt: string; output: unknown[] }[];
      stacks: { prompt: string }[];
      specimen: { parts: unknown[] };
    };
    expect(json.parts.map((p) => p.slug)).toEqual(PARTS.map((p) => p.slug));
    for (const part of json.parts) {
      expect(part.prompt.length).toBeGreaterThan(400);
      expect(part.output.length).toBeGreaterThanOrEqual(3);
    }
    expect(json.stacks.every((stack) => stack.prompt.length > 1000)).toBe(true);
    expect(json.specimen.parts).toHaveLength(7);
  });
});
