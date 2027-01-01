// Crawl all internal links from all indexable routes on the live build.
import { chromium } from "@playwright/test";
import { readFileSync, writeFileSync } from "node:fs";

const BASE = (process.argv[2] ?? "https://the-thinking-library.vercel.app").replace(/\/$/, "");
const parts = JSON.parse(readFileSync("public/thinking-library.json", "utf8")).parts.map((p) => `/parts/${p.slug}`);
const routes = ["/", "/library", "/stacks", "/specimen", "/about", "/workbench", ...parts];

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
const page = await ctx.newPage();
const links = new Map();
for (const route of routes) {
  await page.goto(BASE + route, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(150);
  const found = await page.evaluate(() =>
    [...document.querySelectorAll("a[href]")].map((a) => ({
      href: a.getAttribute("href"),
      text: a.innerText.trim().slice(0, 70),
      target: a.getAttribute("target"),
      rel: a.getAttribute("rel"),
    })),
  );
  for (const l of found) {
    const key = l.href;
    if (!links.has(key)) links.set(key, { ...l, from: [route] });
    else links.get(key).from.push(route);
  }
}
await ctx.close();
await browser.close();

const internal = [...links.entries()].filter(([h]) => h && !/^https?:|^mailto:|^#/.test(h));
const external = [...links.entries()].filter(([h]) => /^https?:/.test(h || ""));
const mailto = [...links.entries()].filter(([h]) => /^mailto:/.test(h || ""));
const anchors = [...links.entries()].filter(([h]) => /^#/.test(h || ""));

const results = [];
for (const [href, meta] of internal) {
  const u = new URL(href, BASE);
  let status = null;
  try {
    const r = await fetch(u.toString(), { redirect: "manual" });
    status = r.status;
  } catch (e) {
    status = "ERR " + String(e);
  }
  results.push({ href, status });
}
const bad = results.filter((r) => r.status !== 200);
const ext = [];
for (const [href] of external) {
  let status = null;
  try {
    const r = await fetch(href, { redirect: "follow" });
    status = r.status;
  } catch (e) { status = "ERR"; }
  ext.push({ href, status });
}
const blank = [...links.values()].filter((l) => l.target === "_blank" && !/noreferrer|noopener/.test(l.rel || ""));

const out = {
  base: BASE,
  routesCrawled: routes.length,
  internalUnique: internal.length,
  badInternal: bad,
  external: ext,
  mailto: mailto.map(([h]) => h),
  anchors: anchors.map(([h]) => h),
  targetBlankWithoutNoopener: blank,
};
writeFileSync("qa/readiness/evidence/links-live-final.json", JSON.stringify(out, null, 2));
console.log(JSON.stringify({ internalUnique: internal.length, bad, external: ext, mailto: out.mailto, anchors: out.anchors, targetBlankWithoutNoopener: blank, routesCrawled: routes.length }, null, 1));
