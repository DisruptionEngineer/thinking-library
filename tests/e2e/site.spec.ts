import { test, expect } from "@playwright/test";
import { SITE_URL } from "../../src/lib/site";

test.describe("the cover", () => {
  test("loads with the headline, the rule band, and all 24 parts in the catalogue", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { level: 1, name: /Have a second thought\./ }),
    ).toBeVisible();
    await expect(page.locator("#rules")).toBeVisible();
    await expect(page.locator("#rules")).toContainText("15 seconds");
    await expect(page.locator("#rules")).toContainText("it isn’t thinking yet");
    await expect(page.locator(".family-col")).toHaveCount(4);
    await expect(page.locator(".part-row")).toHaveCount(24);
    await expect(page.locator(".recipe-card")).toHaveCount(3);
    await expect(page.locator('.specimen-band')).toContainText("Should we hire a full-time designer?");
  });

  test("turns a hero brief into a suggested stack in the workbench", async ({ page }) => {
    await page.goto("/");
    await page
      .getByLabel("What are you trying to think through?")
      .fill("Should we hire a full-time designer?");
    await page.getByRole("button", { name: /Find a stack/i }).click();

    await expect(page).toHaveURL(/\/workbench\/?$/);
    await expect(page.locator(".wb-stack-name")).toHaveText("The One-Way Door");
    await expect(page.locator(".wb-textarea")).toHaveValue(
      "Should we hire a full-time designer?",
    );
    await expect(page.locator(".wb-item")).toHaveCount(7);
    await expect(page.locator(".wb-suggest__inuse")).toContainText("In use");
  });
});

test.describe("the library", () => {
  test("searches, filters, and opens a part", async ({ page }) => {
    await page.goto("/library");
    await expect(page.locator(".part-card")).toHaveCount(24);

    const search = page.getByRole("searchbox", { name: /Search the library/i });
    await search.fill("premortem");
    await expect(page.locator(".part-card")).toHaveCount(2);
    await expect(page.locator(".part-card").first()).toContainText("Premortem");
    await expect(page.locator("#library-results")).toContainText("2 parts");

    await page.locator(".part-card").first().click();
    await expect(page).toHaveURL(/\/parts\/premortem$/);
    await expect(page.locator("h1")).toHaveText("Premortem");
    await expect(page).toHaveTitle(/^Premortem: .* — The Thinking Library$/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `${SITE_URL}/parts/premortem`,
    );
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
      "content",
      `${SITE_URL}/parts/premortem`,
    );
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      `${SITE_URL}/og.png`,
    );
  });

  test("filters by job and clears through the URL-backed controls", async ({ page }) => {
    await page.goto("/library?family=test");
    await expect(page.locator(".part-card")).toHaveCount(6);
    await expect(page.locator(".part-card").first()).toContainText("Premortem");
    await expect(page.locator("#library-results")).toContainText("6 parts in Test");

    await page.locator(".lib-filter", { hasText: /^All/ }).click();
    await expect(page.locator(".part-card")).toHaveCount(24);
    await expect(page).toHaveURL(/\/library$/);
  });

  test("has a useful empty state and a slash shortcut", async ({ page }) => {
    await page.goto("/library");
    const search = page.getByRole("searchbox", { name: /Search the library/i });
    await page.keyboard.press("/");
    await expect(search).toBeFocused();

    await search.fill("zzzzzz");
    await expect(page.locator(".lib-empty")).toBeVisible();
    await expect(page.locator(".lib-empty")).toContainText("No part by that name.");
    await page
      .locator(".lib-empty")
      .getByRole("button", { name: /Clear filters/i })
      .click();
    await expect(page.locator(".part-card")).toHaveCount(24);
  });
});

test.describe("a part page", () => {
  test("shows its spec, copies its prompt, and adds itself to a stack", async ({ page }) => {
    await page.goto("/parts/frame");
    await expect(page.locator("h1")).toHaveText("Frame");
    await expect(page.locator(".part-hero__plate")).toContainText("a decision frame");
    await expect(page.locator("#prompt")).toContainText("The Thinking Library: FRAME");

    await page.getByRole("button", { name: /Copy the prompt/i }).click();
    await expect(page.getByRole("button", { name: /Prompt copied/i })).toBeVisible();
    const clipboard = await page.evaluate(() => navigator.clipboard.readText());
    expect(clipboard).toContain("FRAME");
    expect(clipboard).toContain("Decision question:");
    expect(clipboard).toContain("WHAT TO AVOID");

    await page.getByRole("button", { name: "Add to a stack" }).first().click();
    await expect(page).toHaveURL(/\/workbench\/?$/);
    await expect(page.locator(".wb-item__name")).toHaveText("Frame");
    await expect(page.locator(".toast")).toContainText("Frame added");
  });
});

test.describe("stacks and navigation", () => {
  test("lists five stacks and opens one in the workbench", async ({ page }) => {
    await page.goto("/stacks");
    await expect(
      page.getByRole("heading", { level: 1, name: /Five ways through\./ }),
    ).toBeVisible();
    await expect(page.locator(".stack-row")).toHaveCount(5);
    await page.locator(".stack-row").first().getByRole("link", { name: /Run this stack/i }).click();

    await expect(page).toHaveURL(/\/workbench\/?$/);
    await expect(page.locator(".wb-stack-name")).toHaveText("The One-Way Door");
    await expect(page.locator(".wb-item")).toHaveCount(7);
  });

  test("offers a real 404 route", async ({ page }) => {
    await page.goto("/not-a-real-page");
    await expect(
      page.getByRole("heading", { level: 1, name: /That page isn’t in the library\./ }),
    ).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
    await page.getByRole("link", { name: /Browse the library/i }).click();
    await expect(page).toHaveURL(/\/library$/);
    await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${SITE_URL}/library`);
  });
});
