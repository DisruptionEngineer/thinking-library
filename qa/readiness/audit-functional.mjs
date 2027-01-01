// Functional + edge-case audit of the production build (local preview).
// Usage: node qa/readiness/audit-functional.mjs <base-url> <label>
import { chromium } from "@playwright/test";
import { writeFileSync, readFileSync } from "node:fs";

const BASE = (process.argv[2] ?? "http://127.0.0.1:4175").replace(/\/$/, "");
const LABEL = process.argv[3] ?? "local";
const out = { base: BASE, label: LABEL, at: new Date().toISOString(), checks: {} };
const log = (k, v) => {
  out.checks[k] = v;
  console.log(`\n## ${k}\n${JSON.stringify(v, null, 2)}`);
};

const browser = await chromium.launch();
const perms = ["clipboard-read", "clipboard-write"];

// ---------------------------------------------------------------------------
// A. Share-link round-trip in a brand-new browser context (no localStorage)
// ---------------------------------------------------------------------------
{
  const c1 = await browser.newContext({ viewport: { width: 1440, height: 1000 }, permissions: perms });
  const p1 = await c1.newPage();
  await p1.goto(BASE + "/workbench?recipe=one-way-door", { waitUntil: "networkidle" });
  await p1.getByRole("button", { name: /Compile the run sheet/i }).click();
  const answer = "Evaluation answer for share test. <b>not html</b> <img src=x onerror=window.__xss=1>";
  await p1.locator("#wb-answer").fill(answer);
  await p1.getByRole("button", { name: /Copy link/i }).click();
  const link = await p1.evaluate(() => navigator.clipboard.readText());
  const shared = new URL(link);
  const hasAnswers = [...shared.searchParams.keys()].some((k) => /answer/i.test(k)) || link.includes("answer");
  const htmlInLink = link.includes("Evaluation+answer") || link.includes("Evaluation%20answer");
  log("share_roundtrip.link", {
    link,
    keys: [...shared.searchParams.keys()],
    hasAnswersParam: hasAnswers,
    containsAnswerText: htmlInLink,
  });

  // Fresh context: no localStorage, no prior page state.
  const c2 = await browser.newContext({ viewport: { width: 1440, height: 1000 }, permissions: perms });
  const p2 = await c2.newPage();
  const errs = [];
  p2.on("pageerror", (e) => errs.push(String(e)));
  await p2.goto(link, { waitUntil: "networkidle" });
  await p2.waitForTimeout(500);
  const fresh = await p2.evaluate(() => ({
    stackName: document.querySelector(".wb-stack-name")?.textContent?.trim() ?? null,
    items: [...document.querySelectorAll(".wb-item__name")].map((n) => n.textContent?.trim()),
    brief: document.querySelector("#wb-brief")?.value ?? null,
    url: location.pathname + location.search,
    ls: Object.keys(localStorage),
    storage: localStorage.getItem("thinking-library.draft.v1"),
  }));
  await p2.getByRole("button", { name: /Compile the run sheet/i }).click();
  const firstAnswer = await p2.locator("#wb-answer").inputValue();
  log("share_roundtrip.fresh_context", {
    ...fresh,
    firstAnswerEmpty: firstAnswer === "",
    pageErrors: errs,
  });
  await c2.close();
  await c1.close();
}

// ---------------------------------------------------------------------------
// B. Share / query-param edge cases: invalid, duplicate, mismatched recipe, added
// ---------------------------------------------------------------------------
{
  const cases = [
    ["dupes+invalid", "/workbench?stack=frame,frame,bogus,crux&brief=Dupes%20test"],
    ["invalid-recipe", "/workbench?recipe=nope&brief=Bad%20recipe"],
    ["mismatched-recipe", "/workbench?recipe=clean-no&stack=frame&brief=Mismatch"],
    ["valid-recipe-no-stack", "/workbench?recipe=one-way-door&brief=No%20stack"],
    ["added-valid", "/workbench?added=crux"],
    ["added-invalid", "/workbench?added=bogus"],
    ["suggest-empty", "/workbench?suggest=1"],
    ["view-run-no-stack", "/workbench?view=run"],
    ["view-run-with-stack", "/workbench?view=run&stack=frame,decide&brief=Run%20view"],
    ["brief-alone-ignored", "/workbench?brief=Only%20a%20brief"],
    ["huge-brief-suggest", "/workbench?suggest=1&brief=" + encodeURIComponent("x".repeat(2000))],
    ["html-in-brief", "/workbench?stack=frame&brief=" + encodeURIComponent("<img src=x onerror=window.__xss=1><script>window.__xss=2</script>")],
  ];
  const results = [];
  for (const [name, route] of cases) {
    const c = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
    const p = await c.newPage();
    c.setDefaultTimeout(8000);
    const errs = [];
    p.on("pageerror", (e) => errs.push(String(e)));
    const started = Date.now();
    await p.goto(BASE + route, { waitUntil: "load", timeout: 12000 });
    await p.waitForTimeout(350);
    results.push({
      name,
      url: p.url().replace(BASE, ""),
      stack: await p.locator(".wb-item").count(),
      briefLen: (await p.locator("#wb-brief").count()) ? await p.locator("#wb-brief").inputValue().then((v) => v.length) : null,
      runHead: await p.locator(".wb-runhead h1").count(),
      toast: (await p.locator(".toast").count()) ? await p.locator(".toast").innerText() : null,
      bodyText: (await p.locator("main").innerText()).slice(0, 200).replace(/\n/g, " | "),
      xss: await p.evaluate(() => window.__xss ?? null),
      errs,
      ms: Date.now() - started,
    });
    console.log("edge case:", name, "->", results.at(-1).stack, "items,", results.at(-1).ms, "ms");
    await c.close();
  }
  log("share_edge_cases", results);
}

// ---------------------------------------------------------------------------
// C. Empty workbench "Copy link" behavior
// ---------------------------------------------------------------------------
{
  const c = await browser.newContext({ viewport: { width: 1440, height: 1000 }, permissions: perms });
  const p = await c.newPage();
  c.setDefaultTimeout(8000);
  await p.goto(BASE + "/workbench", { waitUntil: "load" });
  await p.waitForTimeout(400);
  const copyButtons = await p.getByRole("button", { name: /Copy link/i }).count();
  let link = null;
  if (copyButtons) {
    await p.getByRole("button", { name: /Copy link/i }).click();
    link = await p.evaluate(() => navigator.clipboard.readText());
  }
  log("empty_workbench_copy_link", { copyLinkPresent: copyButtons > 0, link });
  await c.close();
}

// ---------------------------------------------------------------------------
// D. Persistence, localStorage isolation, malformed storage
// ---------------------------------------------------------------------------
{
  const c = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const p = await c.newPage();
  await p.goto(BASE + "/workbench?recipe=one-way-door", { waitUntil: "networkidle" });
  await p.getByRole("button", { name: /Compile the run sheet/i }).click();
  await p.locator("#wb-answer").fill("Persistence answer");
  await p.waitForTimeout(300);
  await p.reload({ waitUntil: "networkidle" });
  await p.waitForTimeout(300);
  await p.getByRole("tab", { name: /Record/i }).click();
  const afterReload = await p.locator(".wb-record").innerText().catch(() => null);
  const cookies = await c.cookies();
  const ls1 = await p.evaluate(() => ({
    keys: Object.keys(localStorage),
    ss: Object.keys(sessionStorage),
    cookie: document.cookie,
    draftBytes: localStorage.getItem("thinking-library.draft.v1")?.length,
  }));

  // Corrupt the draft and reload: does the app still boot?
  await p.evaluate(() => localStorage.setItem("thinking-library.draft.v1", "{not json"));
  const errs = [];
  p.on("pageerror", (e) => errs.push(String(e)));
  await p.reload({ waitUntil: "networkidle" });
  await p.waitForTimeout(400);
  const h1 = await p.locator("h1").first().innerText();
  log("persistence", {
    persistedAfterReload: afterReload?.includes("Persistence answer") ?? false,
    ls: ls1,
    cookies: cookies.length,
    corruptDraft: { h1: h1.replace(/\n/g, " "), pageErrors: errs },
  });
  await c.close();
}

// ---------------------------------------------------------------------------
// E. Record: gating, download, print (PDF)
// ---------------------------------------------------------------------------
{
  const c = await browser.newContext({ viewport: { width: 1440, height: 1000 }, acceptDownloads: true });
  const p = await c.newPage();
  await p.goto(BASE + "/workbench?recipe=clean-no", { waitUntil: "networkidle" });
  await p.getByRole("button", { name: /Compile the run sheet/i }).click();
  await p.locator("#wb-answer").fill("Answer one for the record.");
  await p.getByRole("tab", { name: /Record/i }).click();
  const before = {
    copyDisabled: await p.getByRole("button", { name: /Copy Markdown/i }).isDisabled(),
    mdDisabled: await p.locator(".wb-record-actions button", { hasText: ".md" }).isDisabled(),
    printDisabled: await p.getByRole("button", { name: /^Print$/i }).isDisabled(),
    rule: await p.locator(".wb-record-rule").innerText().catch(() => null),
  };
  await p.locator("#wb-next-move").fill("Send the note by Friday.");
  await p.waitForTimeout(200);
  const after = {
    copyDisabled: await p.getByRole("button", { name: /Copy Markdown/i }).isDisabled(),
    printDisabled: await p.getByRole("button", { name: /^Print$/i }).isDisabled(),
    ruleCount: await p.locator(".wb-record-rule").count(),
  };
  const dl = p.waitForEvent("download");
  await p.locator(".wb-record-actions button", { hasText: ".md" }).click();
  const download = await dl;
  const dlPath = await download.path();
  const md = readFileSync(dlPath, "utf8");
  log("record", {
    before,
    after,
    download: {
      suggestedFilename: download.suggestedFilename(),
      bytes: md.length,
      hasBrief: md.includes("Our cheapest package eats our week"),
      hasAnswer: md.includes("Answer one for the record."),
      hasNextMove: md.includes("Send the note by Friday."),
      head: md.slice(0, 220),
    },
  });

  // Print media: header/footer hidden, record visible.
  await p.emulateMedia({ media: "print" });
  await p.waitForTimeout(200);
  const print = await p.evaluate(() => {
    const vis = (sel) => {
      const el = document.querySelector(sel);
      if (!el) return "absent";
      const s = getComputedStyle(el);
      return s.display === "none" || s.visibility === "hidden" || s.opacity === "0" ? "hidden" : "visible";
    };
    return {
      header: vis(".site-header"),
      footer: vis(".site-footer"),
      record: vis(".wb-record"),
      recordTextLen: document.querySelector(".wb-record")?.innerText.length ?? 0,
      docHeight: document.documentElement.scrollHeight,
    };
  });
  const pdf = await p.pdf({ format: "A4", printBackground: true });
  writeFileSync(`qa/readiness/evidence/record-print-${LABEL}.pdf`, pdf);
  log("print", { ...print, pdfBytes: pdf.length });
  await p.screenshot({ path: `qa/readiness/screenshots/print-record-${LABEL}.png`, fullPage: false });
  await p.emulateMedia({ media: "screen" });
  await p.screenshot({ path: `qa/readiness/screenshots/record-desktop-${LABEL}.png`, fullPage: false });
  await c.close();
}

// ---------------------------------------------------------------------------
// F. 404 (status + client behavior) and deep-link status
// ---------------------------------------------------------------------------
{
  const c = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const p = await c.newPage();
  const r = await p.goto(BASE + "/definitely-not-a-page", { waitUntil: "networkidle" });
  await p.waitForTimeout(300);
  const info = await p.evaluate(() => ({
    h1: document.querySelector("h1")?.innerText.replace(/\n/g, " "),
    robots: document.querySelector('meta[name="robots"]')?.getAttribute("content"),
    canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href"),
    title: document.title,
  }));
  await p.screenshot({ path: `qa/readiness/screenshots/404-desktop-${LABEL}.png` });
  log("404", { status: r?.status(), ...info });
  await c.close();
}

// ---------------------------------------------------------------------------
// G. All routes: titles, canonicals, headings, console errors; all part pages
// ---------------------------------------------------------------------------
{
  const c = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const p = await c.newPage();
  const errs = [];
  p.on("pageerror", (e) => errs.push(String(e)));
  p.on("console", (m) => { if (m.type() === "error") errs.push("console: " + m.text()); });
  const routes = ["/", "/library", "/stacks", "/specimen", "/about", "/workbench", "/workbench?recipe=one-way-door"];
  const parts = JSON.parse(readFileSync("public/thinking-library.json", "utf8")).parts.map((x) => `/parts/${x.slug}`);
  const all = [...routes, ...parts];
  const rows = [];
  for (const route of all) {
    await p.goto(BASE + route, { waitUntil: "domcontentloaded" });
    await p.waitForTimeout(120);
    rows.push(await p.evaluate(() => ({
      route: location.pathname + location.search,
      title: document.title,
      h1: document.querySelector("h1")?.innerText.replace(/\n/g, " ") ?? null,
      canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? null,
      ogUrl: document.querySelector('meta[property="og:url"]')?.getAttribute("content") ?? null,
      descLen: document.querySelector('meta[name="description"]')?.getAttribute("content")?.length ?? 0,
      h1Count: document.querySelectorAll("h1").length,
      imgNoAlt: [...document.querySelectorAll("img")].filter((i) => !i.hasAttribute("alt")).length,
    })));
  }
  log("all_routes", { count: rows.length, rows, errors: errs.slice(0, 20) });
  await c.close();
}

// ---------------------------------------------------------------------------
// H. Mobile: horizontal overflow for every route at 390x844
// ---------------------------------------------------------------------------
{
  const c = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  const p = await c.newPage();
  const parts = JSON.parse(readFileSync("public/thinking-library.json", "utf8")).parts.map((x) => `/parts/${x.slug}`);
  const all = ["/", "/library", "/stacks", "/specimen", "/about", "/workbench", "/workbench?recipe=one-way-door", "/no-such-page", ...parts];
  const bad = [];
  for (const route of all) {
    await p.goto(BASE + route, { waitUntil: "domcontentloaded" });
    await p.waitForTimeout(120);
    const o = await p.evaluate(() => ({
      route: location.pathname + location.search,
      sw: document.documentElement.scrollWidth,
      iw: window.innerWidth,
    }));
    if (o.sw > o.iw + 1) bad.push(o);
  }
  await p.goto(BASE + "/", { waitUntil: "networkidle" });
  await p.waitForTimeout(300);
  await p.screenshot({ path: `qa/readiness/screenshots/home-mobile-${LABEL}.png`, fullPage: false });
  await p.goto(BASE + "/workbench?recipe=one-way-door", { waitUntil: "networkidle" });
  await p.waitForTimeout(300);
  await p.screenshot({ path: `qa/readiness/screenshots/workbench-build-mobile-${LABEL}.png`, fullPage: false });
  log("mobile_overflow", { checked: all.length, overflow: bad });
  await c.close();
}

// ---------------------------------------------------------------------------
// I. Desktop screenshots + transfer metrics for the home page
// ---------------------------------------------------------------------------
{
  const c = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const p = await c.newPage();
  const reqs = [];
  p.on("response", async (r) => {
    try {
      const h = r.headers();
      reqs.push({
        url: r.url().replace(BASE, ""),
        type: r.request().resourceType(),
        status: r.status(),
        len: Number(h["content-length"] ?? 0),
      });
    } catch {}
  });
  const t0 = Date.now();
  await p.goto(BASE + "/", { waitUntil: "load" });
  const loadMs = Date.now() - t0;
  await p.waitForTimeout(800);
  const m = await p.evaluate(() => {
    const nav = performance.getEntriesByType("navigation")[0];
    const res = performance.getEntriesByType("resource");
    const bytes = res.reduce((s, r) => s + (r.transferSize || 0), 0);
    const byType = {};
    for (const r of res) {
      const t = r.initiatorType || "other";
      byType[t] = byType[t] || { count: 0, transfer: 0 };
      byType[t].count++;
      byType[t].transfer += r.transferSize || 0;
    }
    return {
      domContentLoaded: Math.round(nav.domContentLoadedEventEnd),
      loadEvent: Math.round(nav.loadEventEnd),
      fcp: performance.getEntriesByName("first-contentful-paint")[0]?.startTime ?? null,
      resources: res.length,
      transferBytes: bytes,
      byType,
      fontFaces: [...document.fonts].map((f) => ({ family: f.family, weight: f.weight, style: f.style, status: f.status })),
    };
  });
  const fontsLoaded = reqs.filter((r) => r.url.includes(".woff2"));
  const totalLen = reqs.reduce((s, r) => s + r.len, 0);
  await p.screenshot({ path: `qa/readiness/screenshots/home-desktop-${LABEL}.png`, fullPage: false });
  await p.goto(BASE + "/library", { waitUntil: "networkidle" });
  await p.screenshot({ path: `qa/readiness/screenshots/library-desktop-${LABEL}.png`, fullPage: false });
  await p.goto(BASE + "/specimen", { waitUntil: "networkidle" });
  await p.screenshot({ path: `qa/readiness/screenshots/specimen-desktop-${LABEL}.png`, fullPage: false });
  await p.goto(BASE + "/about", { waitUntil: "networkidle" });
  await p.screenshot({ path: `qa/readiness/screenshots/about-desktop-${LABEL}.png`, fullPage: false });
  log("perf_home", {
    loadMs,
    metrics: m,
    requestCount: reqs.length,
    sumContentLength: totalLen,
    woff2: fontsLoaded.map((f) => ({ url: f.url, len: f.len })),
    biggest: reqs.sort((a, b) => b.len - a.len).slice(0, 8),
  });
  await c.close();
}

await browser.close();
writeFileSync(`qa/readiness/evidence/functional-${LABEL}.json`, JSON.stringify(out, null, 2));
console.log(`\nWrote qa/readiness/evidence/functional-${LABEL}.json`);
