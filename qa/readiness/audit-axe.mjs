// Full axe scan (all impacts) on the final live build.
import { chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { writeFileSync } from "node:fs";

const BASE = (process.argv[2] ?? "https://the-thinking-library.vercel.app").replace(/\/$/, "");
const out = { base: BASE, at: new Date().toISOString(), routes: {} };

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
const page = await ctx.newPage();

const routes = ["/", "/library", "/parts/frame", "/stacks", "/specimen", "/about", "/workbench", "/no-such-page"];
for (const route of routes) {
  await page.goto(BASE + route, { waitUntil: "networkidle" });
  await page.waitForTimeout(350);
  const results = await new AxeBuilder({ page }).analyze();
  out.routes[route] = results.violations.map((v) => ({
    id: v.id,
    impact: v.impact,
    help: v.help,
    nodes: v.nodes.length,
    targets: v.nodes.slice(0, 4).map((n) => n.target),
  }));
}

// Workbench states
await page.goto(BASE + "/workbench?recipe=one-way-door", { waitUntil: "networkidle" });
await page.getByRole("button", { name: /Compile the run sheet/i }).click();
await page.waitForTimeout(300);
out.routes["workbench:worksheet"] = (await new AxeBuilder({ page }).analyze()).violations.map((v) => ({
  id: v.id, impact: v.impact, nodes: v.nodes.length, targets: v.nodes.slice(0, 4).map((n) => n.target),
}));
await page.locator("#wb-answer").fill("Axe answer");
await page.getByRole("tab", { name: /Prompt for a model/i }).click();
await page.waitForTimeout(200);
out.routes["workbench:prompt"] = (await new AxeBuilder({ page }).analyze()).violations.map((v) => ({
  id: v.id, impact: v.impact, nodes: v.nodes.length,
}));
await page.getByRole("tab", { name: /Record/i }).click();
await page.waitForTimeout(200);
out.routes["workbench:record"] = (await new AxeBuilder({ page }).analyze()).violations.map((v) => ({
  id: v.id, impact: v.impact, nodes: v.nodes.length,
}));
await ctx.close();

// Mobile home
const mctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
const mp = await mctx.newPage();
await mp.goto(BASE + "/", { waitUntil: "networkidle" });
await mp.waitForTimeout(300);
out.routes["mobile:/"] = (await new AxeBuilder({ page: mp }).analyze()).violations.map((v) => ({
  id: v.id, impact: v.impact, nodes: v.nodes.length,
}));
await mctx.close();
await browser.close();

writeFileSync("qa/readiness/evidence/axe-live-final.json", JSON.stringify(out, null, 2));
for (const [route, v] of Object.entries(out.routes)) {
  console.log(`${route}: ${v.length ? v.map((x) => `${x.impact}:${x.id}(${x.nodes})`).join(", ") : "clean"}`);
}
