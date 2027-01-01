import { test, expect } from "@playwright/test";

test.describe("the workbench", () => {
  test("compiles a stack, runs the worksheet, and builds a thinking record", async ({ page }) => {
    await page.goto("/workbench?recipe=one-way-door");
    await expect(page.locator(".wb-stack-name")).toHaveText("The One-Way Door");
    await expect(page.locator(".wb-item")).toHaveCount(7);
    await expect(page.locator(".wb-textarea")).toHaveValue(
      "Should we hire a full-time designer?",
    );

    await page.getByRole("button", { name: /Compile the run sheet/i }).click();
    await expect(page).toHaveURL(/view=run/);
    await expect(page.locator(".wb-runhead h1")).toContainText("Your run sheet.");
    await expect(page.locator(".wb-step h2")).toHaveText("Frame");

    const answer =
      "Decision question: Should we commit to a full-time product designer by 1 March?\nChooser: the two partners.\nDeadline: 24 January.";
    await page.locator("#wb-answer").fill(answer);
    await page.getByRole("button", { name: /Next part/i }).click();
    await expect(page.locator(".wb-step h2")).toHaveText("Reversibility");
    await expect(page.locator(".wb-stepbtn.is-done")).toContainText("Frame");

    await page.getByRole("tab", { name: /Prompt for a model/i }).click();
    const promptText = await page.locator(".wb-promptbox__pre").innerText();
    expect(promptText).toContain("THE STACK");
    expect(promptText).toContain("1. FRAME");
    expect(promptText).toContain("7. REVIEW");
    await page.getByRole("button", { name: /Copy prompt/i }).click();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
      "1. FRAME",
    );

    await page.getByRole("tab", { name: /Record/i }).click();
    await expect(page.locator(".wb-record")).toContainText(answer);
    await expect(page.locator(".wb-record")).toContainText("Not answered.");
    await expect(page.getByRole("button", { name: /Copy Markdown/i })).toBeDisabled();
    await expect(page.locator(".wb-record-rule")).toContainText("House rule 02");
    await page.locator("#wb-next-move").fill("Send two design-sprint offers by Tuesday.");
    await expect(page.getByRole("button", { name: /Copy Markdown/i })).toBeEnabled();
    await expect(page.locator(".wb-record-rule")).toHaveCount(0);
    await page.getByRole("button", { name: /Copy Markdown/i }).click();
    const markdown = await page.evaluate(() => navigator.clipboard.readText());
    expect(markdown).toContain("## 01 · Frame");
    expect(markdown).toContain(answer);
    expect(markdown).toContain("## The next move");
    expect(markdown).toContain("Send two design-sprint offers by Tuesday.");

    // The run view and the answers survive a reload in the same browser.
    await page.reload({ waitUntil: "networkidle" });
    await expect(page.locator(".wb-runhead h1")).toContainText("Your run sheet.");
    await page.getByRole("tab", { name: /Record/i }).click();
    await expect(page.locator(".wb-record")).toContainText(answer);
    await expect(page.locator("#wb-next-move")).toHaveValue(
      "Send two design-sprint offers by Tuesday.",
    );
  });

  test("house rule 01 stops a 15-second question before suggesting a stack", async ({
    page,
  }) => {
    await page.goto(
      "/workbench?brief=What%20should%20we%20have%20for%20lunch%3F&suggest=1",
    );
    await expect(page.locator(".wb-quick")).toBeVisible();
    await expect(page.locator(".wb-quick")).toContainText("15 seconds");
    await expect(page.locator(".wb-item")).toHaveCount(0);
    await expect(page.locator(".wb-suggest")).toHaveCount(0);

    await page.getByRole("button", { name: /I still want a stack/i }).click();
    await expect(page.locator(".wb-suggest h2")).toHaveText("The One-Way Door");
    await page.getByRole("button", { name: /Use this stack/i }).click();
    await expect(page.locator(".wb-item")).toHaveCount(7);
  });

  test("shows the incoming type on each card and flags an end-of-route picker", async ({
    page,
  }) => {
    await page.goto("/workbench?recipe=one-way-door");
    const ports = await page.locator(".wb-item__ports").allInnerTexts();
    expect(ports[2]).toMatch(/in\s+decision\s+→\s+out\s+risks/i);
    expect(ports[3]).toMatch(/in\s+risks\s+→\s+out\s+question/i);
    expect(ports[6]).toMatch(/in\s+record\s+→\s+out\s+review/i);

    await page.getByRole("button", { name: /Add another part/i }).click();
    await expect(page.locator(".picker__notice")).toContainText("loose link");
    await expect(page.locator(".picker__notice")).toContainText("Review");
    await expect(
      page.locator(".picker__group-head h3").filter({ hasText: "Loose links" }),
    ).toBeVisible();

    // A recipe that opens on Premortem still receives a situation first.
    await page.goto("/workbench?recipe=too-good-plan");
    expect(await page.locator(".wb-item__ports").first().innerText()).toMatch(
      /in\s+situation\s+→\s+out\s+risks/i,
    );
  });

  test("suggests a route from the brief, then lets the picker add a loose link", async ({
    page,
  }) => {
    await page.goto("/workbench");
    await page.locator("#wb-brief").fill("Why is retention flat?");
    await expect(page.locator(".wb-suggest h2")).toHaveText("The Stuck Problem");
    await page.getByRole("button", { name: /Use this stack/i }).click();
    await expect(page.locator(".wb-stack-name")).toHaveText("The Stuck Problem");
    await expect(page.locator(".wb-item")).toHaveCount(6);

    await page.getByRole("button", { name: /Add another part/i }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.locator("#picker-search").fill("frame");
    await expect(page.locator(".picker-row").first()).toContainText("Frame");
    await page.locator(".picker-row").first().click();
    await expect(page.getByRole("dialog")).toHaveCount(0);

    await expect(page.locator(".wb-stack-name")).toHaveText("Custom stack");
    await expect(page.locator(".wb-item")).toHaveCount(7);
    await expect(page.locator(".wb-connector.is-loose")).toHaveCount(1);
    await expect(page.locator(".wb-fit--loose")).toContainText("1 loose link");

    await page.getByRole("button", { name: /Compile the run sheet/i }).click();
    await page.getByRole("tab", { name: /Prompt for a model/i }).click();
    await expect(page.locator(".wb-promptbox__pre")).toContainText("bridge the gap");
  });

  test("reorders, removes, and starts fresh; loose starts are flagged but runnable", async ({
    page,
  }) => {
    await page.goto("/workbench?stack=frame,decide&brief=Should%20we%20launch%3F");
    await expect(page.locator(".wb-item__name")).toHaveText(["Frame", "Decide"]);
    await page.getByRole("button", { name: /Move Decide up/i }).click();
    await expect(page.locator(".wb-item__name")).toHaveText(["Decide", "Frame"]);
    await expect(page.locator(".wb-warning")).toContainText("Loose start");

    await page.getByRole("button", { name: /Remove Frame from the stack/i }).click();
    await expect(page.locator(".wb-item")).toHaveCount(1);
    await expect(page.locator(".wb-item__name")).toHaveText("Decide");

    await page.getByRole("button", { name: /Start fresh/i }).click();
    await expect(page.locator(".wb-empty")).toBeVisible();
    await expect(page.locator("#wb-brief")).toHaveValue("");
    await expect(page.locator(".wb-item")).toHaveCount(0);
  });

  test("copies a share link that restores the brief and stack", async ({ page }) => {
    await page.goto("/workbench?recipe=clean-no");
    await expect(page.locator(".wb-stack-name")).toHaveText("The Clean No");
    await page.getByRole("button", { name: /Copy link/i }).click();
    const link = await page.evaluate(() => navigator.clipboard.readText());
    const shared = new URL(link);
    expect(shared.searchParams.get("recipe")).toBe("clean-no");
    expect(shared.searchParams.get("stack")).toBe(
      "frame,subtract,tradeoff,say-no,decide,review",
    );
    expect(shared.searchParams.get("brief")).toBe(
      "Our cheapest package eats our week. Should we drop it?",
    );

    await page.goto(link);
    await expect(page.locator(".wb-stack-name")).toHaveText("The Clean No");
    await expect(page.locator(".wb-item")).toHaveCount(6);
    await expect(page.locator(".wb-textarea")).toHaveValue(
      "Our cheapest package eats our week. Should we drop it?",
    );
  });

  test("adds a first part from the picker on a blank workbench", async ({ page }) => {
    await page.goto("/workbench");
    await expect(page.locator(".wb-empty")).toBeVisible();
    await page.getByRole("button", { name: /Add your first part/i }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.locator("#picker-search").fill("zoom");
    await expect(page.locator(".picker-row")).toHaveCount(1);
    await page.locator(".picker-row").click();
    await expect(page.locator(".wb-item__name")).toHaveText("Zoom");
    await expect(page.locator(".toast")).toContainText("Zoom added");

    await page.locator("#wb-brief").fill("How do we change the altitude on this problem?");
    await page.getByRole("button", { name: /Compile the run sheet/i }).click();
    await expect(page.locator(".wb-runhead h1")).toContainText("Your run sheet.");
  });
});
