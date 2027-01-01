import { test, expect } from "@playwright/test";

const ROUTES = [
  "/",
  "/library",
  "/parts/frame",
  "/stacks",
  "/specimen",
  "/about",
  "/workbench?recipe=one-way-door",
];

test.describe("mobile", () => {
  test("no route scrolls sideways at 390px and the menu works", async ({ page }) => {
    for (const route of ROUTES) {
      await page.goto(route);
      await page.waitForTimeout(350);
      const overflow = await page.evaluate(() => ({
        doc: document.documentElement.scrollWidth,
        win: window.innerWidth,
      }));
      expect(overflow.doc, `horizontal overflow on ${route}`).toBeLessThanOrEqual(
        overflow.win + 1,
      );
      await expect(page.locator("h1").first()).toBeVisible();
    }

    await page.goto("/");
    await page.locator(".site-header__menu-btn").click();
    await expect(page.locator(".mobile-menu")).toBeVisible();
    await expect(page.locator("body")).toHaveClass(/is-locked/);
    await expect(page.locator(".mobile-menu__link").first()).toBeFocused();
    for (let i = 0; i < 6; i++) await page.keyboard.press("Tab");
    const focusIsTrapped = await page.evaluate(() => {
      const active = document.activeElement as HTMLElement | null;
      return Boolean(
        active &&
          (active.closest(".mobile-menu") ||
            active.classList.contains("site-header__menu-btn")),
      );
    });
    expect(focusIsTrapped).toBe(true);
    await page.keyboard.press("Escape");
    await expect(page.locator(".mobile-menu")).toHaveCount(0);
    await expect(page.locator(".site-header__menu-btn")).toBeFocused();

    await page.locator(".site-header__menu-btn").click();
    await expect(page.locator(".mobile-menu")).toBeVisible();
    await page.locator(".mobile-menu__link", { hasText: "Library" }).click();
    await expect(page).toHaveURL(/\/library$/);
    await expect(page.locator(".mobile-menu")).toHaveCount(0);
    await expect(page.locator("body")).not.toHaveClass(/is-locked/);
  });

  test("a hero brief and a workbench session work at phone width", async ({ page }) => {
    await page.goto("/");
    await page.getByLabel("What are you trying to think through?").fill(
      "Users sign up, then disappear after week one.",
    );
    await page.getByRole("button", { name: /Find a stack/i }).click();
    await expect(page.locator(".wb-stack-name")).toHaveText("The Stuck Problem");
    await expect(page.locator(".wb-item")).toHaveCount(6);

    await page.getByRole("button", { name: /Compile the run sheet/i }).click();
    await expect(page.locator(".wb-step h2")).toHaveText("Decompose");
    await page.locator("#wb-answer").fill("A first pass at decomposing the problem.");
    await page.getByRole("button", { name: /Next part/i }).click();
    await expect(page.locator(".wb-step h2")).toHaveText("Causal Map");

    await page.getByRole("tab", { name: /Record/i }).click();
    await expect(page.locator(".wb-record")).toContainText(
      "A first pass at decomposing the problem.",
    );
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(1);
  });
});
