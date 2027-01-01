/**
 * Screenshot the glyph specimen sheet.
 *
 *   node qa/glyphs/capture.mjs
 *
 * Serves the repository root over a throwaway localhost port (so the local
 * Fontsource files load), opens the sheet in system Chrome via Playwright,
 * and writes the PNGs next to this script.
 */
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { dirname, extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = normalize(join(HERE, "..", ".."));
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".json": "application/json",
};

const server = createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    const file = normalize(join(REPO, pathname));
    if (!file.startsWith(REPO)) {
      res.writeHead(403).end("forbidden");
      return;
    }
    const data = await readFile(file);
    res.writeHead(200, { "content-type": MIME[extname(file)] ?? "application/octet-stream" });
    res.end(data);
  } catch {
    res.writeHead(404).end("not found");
  }
});

await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const { port } = server.address();
const url = `http://127.0.0.1:${port}/qa/glyphs/contact-sheet.html`;

const browser = await chromium.launch({
  executablePath: CHROME,
  headless: true,
  args: ["--force-color-profile=srgb", "--hide-scrollbars"],
});

try {
  const page = await browser.newPage({
    viewport: { width: 1600, height: 1200 },
    deviceScaleFactor: 1.5,
  });
  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(async () => {
    await document.fonts.ready;
  });
  await page.waitForTimeout(400);

  const fonts = await page.evaluate(() => ({
    serif: document.fonts.check('16px "Instrument Serif"'),
    sans: document.fonts.check('16px "Archivo Variable"'),
    mono: document.fonts.check('16px "IBM Plex Mono"'),
  }));
  console.log("fonts loaded:", fonts);

  // Optical audit: ink bounding box of each large proof glyph in 48-unit space.
  const audit = await page.evaluate(() =>
    Array.from(document.querySelectorAll("#proof .proof-card")).map((card) => {
      const svg = card.querySelector("svg");
      const b = svg.getBBox();
      const slug = card.querySelector(".proof-slug")?.textContent ?? "?";
      return { slug, x0: +b.x.toFixed(1), x1: +(b.x + b.width).toFixed(1), y0: +b.y.toFixed(1), y1: +(b.y + b.height).toFixed(1) };
    }),
  );
  console.table(audit);

  // 1. Core contact sheet: masthead + 48/22 sheet + working-size ramp.
  const ramp = await page.locator("#ramp").boundingBox();
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  await page.screenshot({
    path: join(HERE, "contact-sheet.png"),
    fullPage: true,
    clip: { x: 0, y: 0, width: 1600, height: Math.ceil(ramp.y + ramp.height) },
  });

  // 2. Big proof section.
  await page.locator("#proof").screenshot({ path: join(HERE, "large-proof.png") });

  // 3. Working-size ramp.
  await page.locator("#ramp").screenshot({ path: join(HERE, "working-sizes.png") });

  // 4. Full specimen.
  await page.screenshot({ path: join(HERE, "full-specimen.png"), fullPage: true });

  console.log("wrote contact-sheet.png, large-proof.png, working-sizes.png, full-specimen.png");
  console.log("full page height:", total);
} finally {
  await browser.close();
  server.close();
}
