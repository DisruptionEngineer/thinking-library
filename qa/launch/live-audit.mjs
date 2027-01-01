import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';

const BASE = 'https://the-thinking-library.vercel.app';
const out = { base: BASE, startedAt: new Date().toISOString(), checks: {}, failures: [] };
const fail = (name, detail) => { out.failures.push({ name, detail }); };

const browser = await chromium.launch();
const desktop = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
const page = await desktop.newPage();
const consoleErrors = [];
const pageErrors = [];
const failedRequests = [];
const externalHosts = new Set();
page.on('console', m => { if (m.type() === 'error') consoleErrors.push(m.text()); });
page.on('pageerror', e => pageErrors.push(String(e)));
page.on('requestfailed', r => failedRequests.push({ url: r.url(), err: r.failure()?.errorText }));
page.on('request', r => { const u = new URL(r.url()); if (u.origin !== BASE && u.protocol.startsWith('http')) externalHosts.add(u.origin); });

const routes = ['/', '/library', '/parts/frame', '/parts/premortem', '/stacks', '/specimen', '/about', '/workbench?recipe=one-way-door'];
out.checks.routes = {};
for (const route of routes) {
  await page.goto(BASE + route, { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);
  const info = await page.evaluate(() => ({
    title: document.title,
    canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? null,
    ogUrl: document.querySelector('meta[property="og:url"]')?.getAttribute('content') ?? null,
    ogImage: document.querySelector('meta[property="og:image"]')?.getAttribute('content') ?? null,
    h1: document.querySelector('h1')?.innerText.replace(/\s+/g, ' ').trim() ?? null,
    overflow: document.documentElement.scrollWidth - window.innerWidth,
    robots: document.querySelector('meta[name="robots"]')?.getAttribute('content') ?? null,
  }));
  out.checks.routes[route] = info;
  if (info.overflow > 1) fail(`overflow ${route}`, info.overflow);
  if (!info.canonical?.startsWith(BASE)) fail(`canonical ${route}`, info.canonical);
  if (info.ogImage !== `${BASE}/og.png`) fail(`og:image ${route}`, info.ogImage);
}
await page.goto(BASE + '/', { waitUntil: 'networkidle' });
await page.waitForTimeout(400);
await page.screenshot({ path: 'qa/launch/live-home-desktop.png' });

// 404 / noindex
await page.goto(BASE + '/not-a-real-page', { waitUntil: 'networkidle' });
await page.waitForTimeout(300);
out.checks.notFound = await page.evaluate(() => ({
  h1: document.querySelector('h1')?.innerText.replace(/\s+/g, ' ').trim() ?? null,
  robots: document.querySelector('meta[name="robots"]')?.getAttribute('content') ?? null,
  title: document.title,
}));
if (out.checks.notFound.robots !== 'noindex') fail('404 noindex', out.checks.notFound.robots);

// Live flow: hero → lunch gate → override → use stack → compile
await page.goto(BASE + '/', { waitUntil: 'networkidle' });
await page.locator('.hero-brief input, .hero-brief textarea, input[name="brief"], #hero-brief').first().fill('What should we have for lunch?').catch(async () => {
  // fall back to any visible brief-like field
  await page.locator('form input[type="text"]').first().fill('What should we have for lunch?');
});
const findSubmit = page.getByRole('button', { name: /find a stack/i }).first();
await findSubmit.click();
await page.waitForTimeout(600);
out.checks.quickGate = {
  url: page.url(),
  quickVisible: await page.locator('.wb-quick').isVisible().catch(() => false),
  items: await page.locator('.wb-item').count(),
};
if (!out.checks.quickGate.quickVisible || out.checks.quickGate.items !== 0) fail('live Rule 01 gate', out.checks.quickGate);
await page.getByRole('button', { name: /I still want a stack/i }).click();
await page.waitForTimeout(300);
await page.getByRole('button', { name: /Use this stack/i }).click();
await page.waitForTimeout(300);
out.checks.quickGate.afterOverrideItems = await page.locator('.wb-item').count();
await page.getByRole('button', { name: /Compile the run sheet/i }).click();
await page.waitForTimeout(500);
await page.locator('#wb-answer').fill('Live readiness check — a frame answer.');
await page.getByRole('tab', { name: /Record/i }).click();
await page.waitForTimeout(400);
out.checks.recordGate = {
  copyDisabledBeforeMove: await page.getByRole('button', { name: /Copy Markdown/i }).isDisabled(),
  ruleVisible: await page.locator('.wb-record-rule').isVisible().catch(() => false),
};
if (!out.checks.recordGate.copyDisabledBeforeMove || !out.checks.recordGate.ruleVisible) fail('live Rule 02 gate', out.checks.recordGate);
await page.locator('#wb-next-move').fill('Send the two sprint offers by Tuesday.');
await page.waitForTimeout(300);
out.checks.recordGate.copyEnabledAfterMove = await page.getByRole('button', { name: /Copy Markdown/i }).isEnabled();
out.checks.recordGate.ruleGoneAfterMove = (await page.locator('.wb-record-rule').count()) === 0;

// Library search
await page.goto(BASE + '/library?q=premortem', { waitUntil: 'networkidle' });
await page.waitForTimeout(300);
out.checks.librarySearch = await page.locator('.part-card__name, .part-card h3, .part-card').count();
await page.goto(BASE + '/library?q=zzzzzz', { waitUntil: 'networkidle' });
await page.waitForTimeout(300);
out.checks.libraryEmpty = (await page.locator('body').innerText()).includes('No part');

// Mobile
const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
const mp = await mobile.newPage();
const mobileOverflow = [];
for (const route of routes) {
  await mp.goto(BASE + route, { waitUntil: 'networkidle' });
  await mp.waitForTimeout(250);
  const o = await mp.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  mobileOverflow.push({ route, o });
  if (o > 1) fail(`mobile overflow ${route}`, o);
}
out.checks.mobileOverflow = mobileOverflow;
await mp.goto(BASE + '/', { waitUntil: 'networkidle' });
await mp.waitForTimeout(400);
await mp.screenshot({ path: 'qa/launch/live-home-mobile.png' });
await mp.locator('.site-header__menu-btn').click();
await mp.waitForTimeout(300);
out.checks.mobileMenu = { visible: await mp.locator('.mobile-menu').isVisible(), locked: await mp.evaluate(() => document.body.classList.contains('is-locked')) };
await mp.keyboard.press('Escape');

// Static assets and metadata
const sitemap = await (await desktop.request.get(BASE + '/sitemap.xml')).text();
out.checks.sitemap = { hasHome: sitemap.includes(`<loc>${BASE}/</loc>`), hasPart: sitemap.includes(`<loc>${BASE}/parts/frame</loc>`), count: (sitemap.match(/<loc>/g) || []).length };
const ogResp = await desktop.request.get(BASE + '/og.png');
const ogBuf = await ogResp.body();
out.checks.og = { status: ogResp.status(), type: ogResp.headers()['content-type'], bytes: ogBuf.length, png: ogBuf.slice(1,4).toString() === 'PNG' };
const json = await (await desktop.request.get(BASE + '/thinking-library.json')).json();
out.checks.exports = { parts: json.parts.length, stacks: json.stacks.length, url: json.meta.url };
const llms = await (await desktop.request.get(BASE + '/llms.txt')).text();
out.checks.llms = { hasCanonical: llms.includes('Canonical URL: ' + BASE), bytes: llms.length };

// Headers / cookies / third parties
const hres = await desktop.request.get(BASE + '/');
const h = hres.headers();
out.checks.headers = Object.fromEntries(['x-content-type-options','x-frame-options','referrer-policy','permissions-policy','strict-transport-security','cache-control'].map(k => [k, h[k] ?? null]));
out.checks.externalHosts = [...externalHosts];
out.checks.cookies = (await desktop.cookies(BASE)).map(c => c.name);
out.checks.consoleErrors = consoleErrors;
out.checks.pageErrors = pageErrors;
out.checks.failedRequests = failedRequests.filter(r => !r.url.includes('favicon'));
if (out.checks.consoleErrors.length) fail('console errors', out.checks.consoleErrors);
if (out.checks.pageErrors.length) fail('page errors', out.checks.pageErrors);
if (out.checks.failedRequests.length) fail('failed requests', out.checks.failedRequests);
if (out.checks.externalHosts.length) fail('external hosts', out.checks.externalHosts);
if (out.checks.cookies.length) fail('cookies set', out.checks.cookies);

// link crawl from main routes
const links = new Set();
for (const route of ['/', '/library', '/stacks', '/specimen', '/about']) {
  await page.goto(BASE + route, { waitUntil: 'networkidle' });
  const hrefs = await page.locator('a[href]').evaluateAll(as => as.map(a => a.getAttribute('href')));
  for (const href of hrefs) {
    if (!href || href.startsWith('#') || href.startsWith('mailto:')) continue;
    const u = new URL(href, BASE);
    if (u.origin === BASE) links.add(u.pathname + u.search);
  }
}
const brokenLinks = [];
for (const href of links) {
  const r = await desktop.request.get(BASE + href);
  if (r.status() !== 200) brokenLinks.push({ href, status: r.status() });
}
out.checks.linkCrawl = { count: links.size, brokenLinks };

out.finishedAt = new Date().toISOString();
out.verdict = out.failures.length ? 'FAIL' : 'PASS';
console.log(JSON.stringify(out, null, 2));
await browser.close();
