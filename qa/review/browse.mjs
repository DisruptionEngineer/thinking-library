import { chromium } from "/Users/disruptionengineer/Code/thinking-library/node_modules/@playwright/test/index.mjs";
import fs from "node:fs";
import path from "node:path";

const BASE = "http://127.0.0.1:5173";
const OUT = "/Users/disruptionengineer/Code/thinking-library/qa/review/shots";
fs.mkdirSync(OUT, { recursive: true });

const notes = { console: [], pageErrors: [], checks: {} };
const browser = await chromium.launch();

async function shot(page, name, opts = {}) {
  await page.screenshot({ path: path.join(OUT, name), ...opts });
}

async function newPage(viewport) {
  const ctx = await browser.newContext({
    viewport,
    deviceScaleFactor: 1,
    permissions: ["clipboard-read", "clipboard-write"],
  });
  const page = await ctx.newPage();
  page.on("console", (m) => {
    if (["error", "warning"].includes(m.type())) notes.console.push(`${m.type()}: ${m.text()}`);
  });
  page.on("pageerror", (e) => notes.pageErrors.push(String(e)));
  return { ctx, page };
}

const waitFonts = async (page) => {
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
};

// ============ DESKTOP ============
{
  const { ctx, page } = await newPage({ width: 1440, height: 1000 });
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await waitFonts(page);
  notes.checks.home = {
    title: await page.title(),
    description: await page.locator('meta[name="description"]').getAttribute("content"),
    scrollHeight: await page.evaluate(() => document.documentElement.scrollHeight),
    h1: await page.locator("h1").innerText(),
    h2s: await page.locator("h2").allInnerTexts(),
  };
  await shot(page, "desk-home.png");
  await shot(page, "desk-home-full.png", { fullPage: true });

  // sections by scroll
  for (const [name, sel] of [
    ["rules", "#rules"],
    ["why", ".why"],
    ["catalog", ".catalog"],
    ["stacks", ".stacks-home"],
    ["specimen", ".specimen-band"],
  ]) {
    await page.locator(sel).scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await shot(page, `desk-home-${name}.png`);
  }

  // check all links from home for target + broken
  const hrefs = await page.locator("a[href]").evaluateAll((els) =>
    [...new Set(els.map((e) => e.getAttribute("href")))].filter(Boolean),
  );
  notes.checks.homeLinks = hrefs;

  // hero brief flow
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await waitFonts(page);
  await page.getByLabel("What are you trying to think through?").fill("Should we hire a full-time designer?");
  await page.getByRole("button", { name: /Find a stack/i }).click();
  await page.waitForURL(/\/workbench/);
  await page.waitForTimeout(900);
  await waitFonts(page);
  notes.checks.heroFlow = {
    url: page.url(),
    heading: await page.locator("h1").allInnerTexts(),
    bodyTop: (await page.locator("main").innerText()).slice(0, 3000),
    ctaLabels: await page.locator("button, a.btn, a.tlink").allInnerTexts(),
  };
  await shot(page, "desk-wb-suggest.png");
  await shot(page, "desk-wb-suggest-full.png", { fullPage: true });

  // try suggestion button "Use this stack" if exists, otherwise it's in use
  const useBtn = page.getByRole("button", { name: /Use this stack/i });
  if (await useBtn.count()) {
    await useBtn.first().click();
    await page.waitForTimeout(500);
  }

  // Compile
  await page.getByRole("button", { name: /Compile the run sheet/i }).click();
  await page.waitForTimeout(800);
  await waitFonts(page);
  notes.checks.run = {
    url: page.url(),
    h1: await page.locator("h1").allInnerTexts(),
    tabs: await page.locator('[role="tab"]').allInnerTexts(),
    stepTitle: await page.locator(".wb-step h2").allInnerTexts(),
  };
  await shot(page, "desk-wb-run.png");
  await shot(page, "desk-wb-run-full.png", { fullPage: true });

  // fill answer
  await page.locator("#wb-answer").fill("Decision question: Should we commit to a full-time product designer by 1 March?\nChooser: the two partners.\nDeadline: 24 January.");
  await page.getByRole("button", { name: /Next part/i }).click();
  await page.waitForTimeout(500);
  await shot(page, "desk-wb-run-step2.png");

  await page.getByRole("tab", { name: /Prompt for a model/i }).click();
  await page.waitForTimeout(400);
  await shot(page, "desk-wb-prompt.png");
  notes.checks.promptTab = {
    tabs: await page.locator('[role="tab"]').allInnerTexts(),
    body: (await page.locator(".wb-promptbox").innerText()).slice(0, 1200),
  };

  await page.getByRole("tab", { name: /Record/i }).click();
  await page.waitForTimeout(400);
  await shot(page, "desk-wb-record.png");
  await shot(page, "desk-wb-record-full.png", { fullPage: true });
  notes.checks.recordTab = (await page.locator(".wb-record, .wb-pane").first().innerText()).slice(0, 1500);

  // did the record survive reload?
  await page.reload({ waitUntil: "networkidle" });
  await page.waitForTimeout(600);
  notes.checks.afterReload = {
    url: page.url(),
    h1: await page.locator("h1").allInnerTexts(),
    recordTabVisible: await page.getByRole("tab", { name: /Record/i }).count(),
    body: (await page.locator("main").innerText()).slice(0, 500),
  };
  await shot(page, "desk-wb-after-reload.png");

  // library
  await page.goto(BASE + "/library", { waitUntil: "networkidle" });
  await waitFonts(page);
  await shot(page, "desk-library.png");
  await shot(page, "desk-library-full.png", { fullPage: true });
  notes.checks.library = {
    cards: await page.locator(".part-card").count(),
    filters: await page.locator(".lib-filter").allInnerTexts(),
    sort: await page.locator("select, .lib-sort, [aria-label*=sort i]").count(),
  };
  await page.getByRole("searchbox", { name: /Search the library/i }).fill("premortem");
  await page.waitForTimeout(400);
  await shot(page, "desk-library-search.png");
  await page.getByRole("searchbox", { name: /Search the library/i }).fill("zzzzzz");
  await page.waitForTimeout(400);
  await shot(page, "desk-library-empty.png");
  notes.checks.libraryEmpty = await page.locator(".lib-empty").innerText().catch(() => "(none)");

  // part page
  await page.goto(BASE + "/parts/frame", { waitUntil: "networkidle" });
  await waitFonts(page);
  await shot(page, "desk-part-frame.png");
  await shot(page, "desk-part-frame-full.png", { fullPage: true });
  notes.checks.part = {
    title: await page.title(),
    h1: await page.locator("h1").allInnerTexts(),
    h2s: await page.locator("h2").allInnerTexts(),
    body: (await page.locator("main").innerText()).slice(0, 2500),
  };

  // stacks
  await page.goto(BASE + "/stacks", { waitUntil: "networkidle" });
  await waitFonts(page);
  await shot(page, "desk-stacks.png");
  await shot(page, "desk-stacks-full.png", { fullPage: true });
  notes.checks.stacks = {
    h1: await page.locator("h1").allInnerTexts(),
    body: (await page.locator("main").innerText()).slice(0, 2000),
  };
  // stacks -> run link
  const runLink = page.locator(".stack-row").first().getByRole("link", { name: /Run this stack/i });
  await runLink.click();
  await page.waitForTimeout(800);
  notes.checks.stacksToWorkbench = { url: page.url(), stack: await page.locator(".wb-stack-name").innerText().catch(() => null) };

  // specimen
  await page.goto(BASE + "/specimen", { waitUntil: "networkidle" });
  await waitFonts(page);
  await shot(page, "desk-specimen.png");
  await shot(page, "desk-specimen-full.png", { fullPage: true });
  notes.checks.specimen = {
    title: await page.title(),
    h1: await page.locator("h1").allInnerTexts(),
    h2s: await page.locator("h2").allInnerTexts(),
    meta: await page.locator("meta[name=description]").getAttribute("content"),
  };

  // about
  await page.goto(BASE + "/about", { waitUntil: "networkidle" });
  await waitFonts(page);
  await shot(page, "desk-about.png");
  await shot(page, "desk-about-full.png", { fullPage: true });

  // 404
  await page.goto(BASE + "/not-a-real-page", { waitUntil: "networkidle" });
  await shot(page, "desk-404.png");

  // all routes titles/meta and horizontal overflow desktop
  const routes = ["/", "/library", "/parts/frame", "/parts/premortem", "/stacks", "/specimen", "/about", "/workbench", "/workbench?recipe=one-way-door"];
  notes.checks.routes = [];
  for (const r of routes) {
    await page.goto(BASE + r, { waitUntil: "networkidle" });
    await page.waitForTimeout(400);
    notes.checks.routes.push({
      route: r,
      title: await page.title(),
      desc: await page.locator('meta[name="description"]').getAttribute("content"),
      h1: await page.locator("h1").allInnerTexts(),
      overflowDesktop: await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth),
    });
  }

  await ctx.close();
}

// ============ MOBILE ============
{
  const { ctx, page } = await newPage({ width: 390, height: 844 });
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await waitFonts(page);
  await shot(page, "mob-home.png");
  await shot(page, "mob-home-full.png", { fullPage: true });

  // menu
  await page.getByRole("button", { name: /Menu/i }).click();
  await page.waitForTimeout(400);
  await shot(page, "mob-menu.png");
  notes.checks.mobileMenu = {
    links: await page.locator("#mobile-menu a").allInnerTexts(),
    bodyLocked: await page.evaluate(() => document.body.className),
    menuOverflow: await page.evaluate(() => {
      const m = document.querySelector("#mobile-menu");
      if (!m) return null;
      const r = m.getBoundingClientRect();
      return { top: r.top, bottom: r.bottom, height: r.height, innerHeight: window.innerHeight, scrollH: m.scrollHeight };
    }),
    headerZ: await page.evaluate(() => {
      const h = document.querySelector(".site-header");
      const m = document.querySelector("#mobile-menu");
      return { header: getComputedStyle(h).zIndex, menu: m ? getComputedStyle(m).zIndex : null };
    }),
  };
  // open a nav item through menu
  await page.locator("#mobile-menu").getByRole("link", { name: /Library/ }).click();
  await page.waitForTimeout(700);
  notes.checks.mobileMenuNav = { url: page.url(), menuStill: await page.locator("#mobile-menu").count() };
  await shot(page, "mob-library.png");

  // mobile overflow all routes
  const routes = ["/", "/library", "/parts/frame", "/stacks", "/specimen", "/about", "/workbench", "/workbench?recipe=one-way-door", "/not-a-real-page"];
  notes.checks.mobileRoutes = [];
  for (const r of routes) {
    await page.goto(BASE + r, { waitUntil: "networkidle" });
    await page.waitForTimeout(400);
    notes.checks.mobileRoutes.push({
      route: r,
      overflow: await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth),
      h1: await page.locator("h1").innerText().catch(() => ""),
      overflowEls: await page.evaluate(() =>
        [...document.querySelectorAll("body *")]
          .filter((el) => {
            const b = el.getBoundingClientRect();
            return b.width > 0 && b.right > window.innerWidth + 1;
          })
          .slice(0, 5)
          .map((el) => `${el.tagName}.${el.className.toString().slice(0, 60)} right=${Math.round(el.getBoundingClientRect().right)}`),
      ),
    });
  }

  // mobile workbench flow
  await page.goto(BASE + "/workbench?recipe=one-way-door", { waitUntil: "networkidle" });
  await page.waitForTimeout(500);
  await shot(page, "mob-wb.png");
  await shot(page, "mob-wb-full.png", { fullPage: true });
  await page.getByRole("button", { name: /Compile the run sheet/i }).click();
  await page.waitForTimeout(700);
  await shot(page, "mob-wb-run.png");
  await shot(page, "mob-wb-run-full.png", { fullPage: true });
  // tap target sizes on mobile
  const small = await page.evaluate(() =>
    [...document.querySelectorAll("button, a, input, select, [role=tab]")]
      .map((el) => {
        const b = el.getBoundingClientRect();
        return { text: (el.innerText || el.getAttribute("aria-label") || el.id || "").trim().slice(0, 40), w: Math.round(b.width), h: Math.round(b.height), cls: el.className.toString().slice(0, 50) };
      })
      .filter((x) => x.w > 0 && x.h > 0 && x.h < 30),
  );
  notes.checks.mobileSmallTargets = small.slice(0, 40);

  // mobile part page
  await page.goto(BASE + "/parts/frame", { waitUntil: "networkidle" });
  await waitFonts(page);
  await shot(page, "mob-part-frame.png");

  // mobile specimen
  await page.goto(BASE + "/specimen", { waitUntil: "networkidle" });
  await waitFonts(page);
  await shot(page, "mob-specimen.png");

  await ctx.close();
}

fs.writeFileSync("/Users/disruptionengineer/Code/thinking-library/qa/review/browse-notes.json", JSON.stringify(notes, null, 2));
console.log("DONE", JSON.stringify({ console: notes.console.length, pageErrors: notes.pageErrors.length }));
console.log(notes.console.join("\n"));
console.log("PAGE ERRORS", notes.pageErrors.join("\n"));
await browser.close();
