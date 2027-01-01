import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const PAGES = [
  "/",
  "/library",
  "/parts/frame",
  "/stacks",
  "/specimen",
  "/about",
  "/workbench?recipe=one-way-door",
];

test.describe("accessibility", () => {
  for (const route of PAGES) {
    test(`no serious or critical axe violations on ${route}`, async ({ page }) => {
      await page.goto(route);
      await page.waitForTimeout(350);
      const results = await new AxeBuilder({ page }).analyze();
      const serious = results.violations.filter(
        (violation) => violation.impact === "serious" || violation.impact === "critical",
      );
      expect(serious.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
    });
  }

  test("workbench run, prompt, and record states stay clean", async ({ page }) => {
    await page.goto("/workbench?recipe=one-way-door");
    await page.getByRole("button", { name: /Compile the run sheet/i }).click();
    await page.waitForTimeout(300);
    let results = await new AxeBuilder({ page }).analyze();
    expect(
      results.violations
        .filter((v) => v.impact === "serious" || v.impact === "critical")
        .map((v) => v.id),
    ).toEqual([]);

    await page.locator("#wb-answer").fill("A decision frame for the test.");
    await page.getByRole("tab", { name: /Prompt for a model/i }).click();
    await page.waitForTimeout(250);
    results = await new AxeBuilder({ page }).analyze();
    expect(
      results.violations
        .filter((v) => v.impact === "serious" || v.impact === "critical")
        .map((v) => v.id),
    ).toEqual([]);

    await page.getByRole("tab", { name: /Record/i }).click();
    await page.waitForTimeout(250);
    results = await new AxeBuilder({ page }).analyze();
    expect(
      results.violations
        .filter((v) => v.impact === "serious" || v.impact === "critical")
        .map((v) => v.id),
    ).toEqual([]);
  });

  test("the part picker dialog is labelled and accessible", async ({ page }) => {
    await page.goto("/workbench?recipe=one-way-door");
    await page.getByRole("button", { name: /Add another part/i }).click();
    await page.waitForTimeout(350);
    const results = await new AxeBuilder({ page }).analyze();
    expect(
      results.violations
        .filter((v) => v.impact === "serious" || v.impact === "critical")
        .map((v) => v.id),
    ).toEqual([]);
  });
});
