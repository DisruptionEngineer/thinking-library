// Read-only launch audit of a deployed (or local) origin.
// Usage: node qa/readiness/audit-live.mjs <base-url> <label>
import { chromium } from "@playwright/test";
import { writeFileSync } from "node:fs";

const BASE = (process.argv[2] ?? "https://the-thinking-library.vercel.app").replace(/\/$/, "");
const LABEL = process.argv[3] ?? "live";
const ROUTES = [
  "/",
  "/library",
  "/parts/frame",
  "/parts/crux",
  "/stacks",
  "/specimen",
  "/about",
  "/workbench",
  "/workbench?recipe=one-way-door",
  "/not-a-real-page",
];

const out = { base: BASE, label: LABEL, at: new Date().toISOString(), routes: {} };

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 } });

for (const route of ROUTES) {
  const page = await ctx.newPage();
  const external = new Set();
  const requests = [];
  const consoleErrors = [];
  const pageErrors = [];
  page.on("request", (r) => {
    const u = new URL(r.url());
    requests.push({ url: r.url(), type: r.resourceType() });
    if (u.origin !== new URL(BASE).origin) external.add(u.origin);
  });
  page.on("console", (m) => {
    if (m.type() === "error") consoleErrors.push(m.text());
  });
  page.on("pageerror", (e) => pageErrors.push(String(e)));
  let respStatus = null;
  try {
    const resp = await page.goto(BASE + route, { waitUntil: "networkidle", timeout: 30000 });
    respStatus = resp?.status() ?? null;
    await page.waitForTimeout(400);
    const meta = await page.evaluate(() => {
      const get = (sel) => document.querySelector(sel)?.getAttribute("content") ?? null;
      return {
        title: document.title,
        description: get('meta[name="description"]'),
        canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? null,
        ogTitle: get('meta[property="og:title"]'),
        ogDescription: get('meta[property="og:description"]'),
        ogUrl: get('meta[property="og:url"]'),
        ogImage: get('meta[property="og:image"]'),
        ogImageWidth: get('meta[property="og:image:width"]'),
        ogImageHeight: get('meta[property="og:image:height"]'),
        ogImageAlt: get('meta[property="og:image:alt"]'),
        twitterCard: get('meta[name="twitter:card"]'),
        twitterImage: get('meta[name="twitter:image"]'),
        robots: get('meta[name="robots"]'),
        h1: [...document.querySelectorAll("h1")].map((h) => h.innerText.trim().slice(0, 120)),
        imgsNoAlt: [...document.querySelectorAll("img")].filter((i) => !i.hasAttribute("alt")).length,
        links: [...document.querySelectorAll("a[href]")].map((a) => ({
          href: a.getAttribute("href"),
          text: a.innerText.trim().slice(0, 60),
          target: a.getAttribute("target"),
          rel: a.getAttribute("rel"),
        })),
        h1count: document.querySelectorAll("h1").length,
      };
    });
    out.routes[route] = {
      status: respStatus,
      meta,
      externalHosts: [...external],
      requestCount: requests.length,
      consoleErrors,
      pageErrors,
    };
  } catch (e) {
    out.routes[route] = { status: respStatus, error: String(e), externalHosts: [...external], consoleErrors, pageErrors };
  }
  await page.close();
}

await ctx.close();
await browser.close();

const file = `qa/readiness/evidence/audit-${LABEL}.json`;
writeFileSync(file, JSON.stringify(out, null, 2));
console.log(`Wrote ${file}`);

for (const [route, r] of Object.entries(out.routes)) {
  if (r.error) {
    console.log(`${route} ERROR ${r.error}`);
    continue;
  }
  const m = r.meta;
  console.log(
    `${route} :: status=${r.status} h1=${JSON.stringify(m.h1)} title=${JSON.stringify(m.title)} canonical=${m.canonical} ogImage=${m.ogImage} robots=${m.robots} external=${r.externalHosts.join(",") || "-"} reqs=${r.requestCount} consoleErr=${r.consoleErrors.length} pageErr=${r.pageErrors.length}`,
  );
}
