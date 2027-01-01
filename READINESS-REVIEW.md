# Launch readiness review — The Thinking Library

**Verdict: GO for launch.** No open P0 or P1 issues at sign-off. Two pre-post checks are administrative, not product fixes: use the correct URL (`the-thinking-library.vercel.app`), and confirm the LinkedIn link preview before publishing (or use the link-in-comments variant in `docs/linkedin-follow-up.md`).

**Date:** 1 January 2027 · **Runtime commit:** `ce7a304` · **Release commit:** `96ffc36` on `main` · **Final deployment:** 06:43:26Z · **Live:** https://the-thinking-library.vercel.app · **Repo:** public GitHub [DisruptionEngineer/thinking-library](https://github.com/DisruptionEngineer/thinking-library) · **Vercel project:** `thinking-library` (team: disruptionengineer’s projects, Pro) · **Hosting:** Vercel, Git-connected to `main` (auto-deploy on push)

**Scope:** launch-readiness review for sharing the site in a public LinkedIn post: content and promise, key flows, accessibility, responsive, performance, metadata/social sharing, deployment/routing, privacy/security, and maintenance ownership. Not a re-litigation of visual taste; the pre-launch design critique is in [`qa/review/CRITIQUE.md`](qa/review/CRITIQUE.md) and the fixes are logged in [`qa/review/RESPONSE.md`](qa/review/RESPONSE.md).

**Evidence:** [`qa/launch/live-audit.json`](qa/launch/live-audit.json) (live production audit, PASS), [`qa/launch/lighthouse-mobile.json`](qa/launch/lighthouse-mobile.json), [`qa/launch/e2e-final.log`](qa/launch/e2e-final.log), [`qa/readiness/REVIEW.md`](qa/readiness/REVIEW.md) (independent audit), [`qa/launch/live-home-desktop.png`](qa/launch/live-home-desktop.png), [`qa/launch/live-home-mobile.png`](qa/launch/live-home-mobile.png).

---

## 1. What is being launched

The Thinking Library — **24 typed thinking parts across four jobs** (Orient, Widen, Test, Decide), **five prebuilt stacks**, a **Workbench** that turns a brief into a compiled prompt, a worksheet or a Thinking Record, a complete worked **Specimen** (*Should we hire a full-time designer?*), 24 custom diagrammatic glyphs, and an About page that states the argument. No account, no backend, no model call, no analytics, no cookies.

The second house rule — blank in the original brief — is filled in as **“If it doesn’t change what you do next, it isn’t thinking yet.”** Both rules are enforced in the product: a conservative 15-second gate stops obvious everyday briefs before suggesting a stack, and a Thinking Record remains a draft with export disabled until a next move is named.

## 2. Checks run

| Check | Result |
|---|---|
| TypeScript (`npx tsc --noEmit`) | clean |
| Unit tests (`npx vitest run`) | **31 / 31** pass |
| End-to-end (`npx playwright test`) | **26 / 26** pass — desktop 1440, mobile 390, a11y, focus trap, rule gates, picker warning, share state |
| Axe accessibility | 0 serious/critical violations across pages and Workbench states (in e2e suite) |
| Production build (`npm run build`) | pass; `dist/` = 1.5 MB static, JS 472.6 kB (145.0 kB gzip), CSS 139.6 kB (29.8 kB gzip), 22 local font files |
| Dependency audit (`npm audit --omit=dev`) | 0 vulnerabilities |
| Live routes | `/`, `/library`, `/parts/frame`, `/parts/premortem`, `/stacks`, `/specimen`, `/about`, `/workbench?recipe=one-way-door` all 200; deep links work |
| Live flow | hero brief → 15-second gate → override → stack → compile → worksheet → record; export locked until next move; library search + empty state; mobile menu |
| Live internal links | **41 / 41** tested links return 200 |
| Live crawl/metadata | 30 sitemap URLs; `robots.txt` points to sitemap; per-route title + description + canonical + `og:url`; `og:image` absolute + 1200×630; 404 is noindex |
| Live hygiene | 0 console errors, 0 page errors, 0 failed requests, 0 external hosts, 0 cookies |
| Live performance — Lighthouse mobile | **Performance 79 · Accessibility 100 · Best Practices 100 · SEO 100**; LCP 1.1 s, CLS 0, TBT 940 ms |
| Live HTTP headers | `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, HSTS (Vercel) |

## 3. Launch-readiness findings

### P0 — open: none

No broken key flow, no false claim about the product, no exposed credential, no missing metadata, no privacy contradiction, no unreachable URL.

### P1 — fixed before sign-off

| # | Finding | Resolution |
|---|---|---|
| 1 | No public URL / deployment | Claimed and transferred the Vercel deployment into the user’s team, renamed project `thinking-library`, attached **https://the-thinking-library.vercel.app/** (verified 200 + deep links). |
| 2 | Canonical and OG tags pointed to no origin (or relative paths); sitemap absent; no social image URL | `SITE_URL` now central: absolute canonical, `og:url`, `og:image`, Twitter image; 1200×630 `/og.png`; `sitemap.xml` 30 URLs; `robots.txt` sitemap line; export URLs absolute. |
| 3 | Dev-server deep links served `/https://…` metadata | Vite `transformIndexHtml` plugin now runs `order: "pre"`; runtime `usePageMeta` also sets canonical/OG image. Verified dev curl and e2e. |
| 4 | No Git-based deploy or durable ownership | Private GitHub repo `DisruptionEngineer/thinking-library`, connected to the Vercel project; `main` auto-deploys to production. Runtime commit `ce7a304` is the live deployment (Ready). |
| 5 | No security headers | Added `nosniff`, frame denial, referrer policy and permissions policy in `vercel.json`; confirmed live. |
| 6 | README links to missing review/copy; stale year | `READINESS-REVIEW.md`, `docs/linkedin-follow-up.md` and `.txt` added; year corrected to 2026–2027. |
| 7 | Typed-port contradiction, 32-vs-25 min specimen, unenforced rules from the design critique | Fixed earlier: incoming types derive from real dataflow; specimen duration derives from `checkStack`; Rule 01 gate and Rule 02 export gate implemented and tested. |

### P2 — post-launch / explicit non-blockers

| # | Observation | Why it is not a launch blocker | Suggested next move |
|---|---|---|---|
| 1 | Unknown routes return HTTP 200 with the client 404 page (soft 404) | Users see the designed 404; page is `noindex`; no dead-end. SEO-only issue. | Add explicit route list/edge 404 if SEO becomes important. |
| 2 | No analytics or visitor measurement | Deliberate: the site claims “No cookies · No tracking”; adding analytics would change that claim. LinkedIn’s own post analytics + Vercel deployment logs are enough for the first post. | Decide on privacy-first analytics later; disclose it in footer if added. |
| 3 | Mobile Lighthouse Performance 79; TBT 940 ms | LCP 1.1 s, CLS 0; content renders immediately; the cost is hydration of the interactive Workbench/route code. | Code-split Workbench and secondary routes; subset fonts further. |
| 4 | No Content-Security-Policy header | No third-party origins, no inline scripts, no cookies; basic isolation headers already set. | Add a tested CSP (style-src needs `'unsafe-inline'` for React inline styles) as a hardening pass. |
| 5 | Tests run locally, not in CI | Vercel Git integration builds every push; test suite is one command; no CI workflow yet. | Add GitHub Actions for `tsc`, `vitest`, `playwright` on push. |
| 6 | No custom domain under builduseful.io | `.vercel.app` URL is fine for the post; custom domain needs DNS access. | Add `thinking.builduseful.io` later and rebuild with `SITE_URL` set. |
| 7 | Non-JS deep-route metadata is the home card | Every link in the post uses the root URL, which previews correctly; after hydration all 31 routes have path-correct canonical/title; 24 part pages and 5 stacks have unique titles. | Pre-render `<head>` if a part or specimen URL will be shared/indexed. |
| 8 | No `www.` certificate | Every link uses the apex. | Add `www` + 301 if it is ever printed on a card. |
| 9 | Hashed assets revalidated on every visit | Fixed in this pass: `/assets/(.*)` now gets `Cache-Control: public, max-age=31536000, immutable` via `vercel.json`; HTML still revalidates. Verified after redeploy. | — |
| 10 | Static home description (140 chars) differed from the hydrated default (188 chars) | Fixed in this pass: `index.html` now matches `SITE_DESCRIPTION`. | — |

## 4. URL warning — do not use the short one

`thinking-library.vercel.app` belongs to an unrelated Vercel site. The launch URL is:

**https://the-thinking-library.vercel.app/**

This is the URL embedded in the README, both LinkedIn drafts, OG metadata and sitemap. The old temporary `rapid-fiddle-i7ho7xu.tmp.now` domain was detached from the project after the claim; do not use it.

## 5. Pre-post checklist

- [ ] Open https://the-thinking-library.vercel.app on a phone (or incognito) and let the cover render — 5 seconds.
- [ ] Paste the URL into the LinkedIn composer and confirm the title + cover preview. LinkedIn caches previews; if it looks wrong, run the URL through LinkedIn Post Inspector once, or use the link-in-comments version and attach `public/og.png`.
- [ ] Pick a post variant from [`docs/linkedin-follow-up.md`](docs/linkedin-follow-up.md); copy from [`docs/linkedin-follow-up.txt`](docs/linkedin-follow-up.txt) for the primary version.
- [ ] Confirm the link is `the-thinking-library.vercel.app` (not the short one).
- [ ] Post; make the first comment if using that variant; reply to the first hour of comments.
- [ ] After 24h: note impressions/comments (LinkedIn analytics) and decide whether page analytics are wanted.

## 6. Rollback and operations

- **Auto-deploy:** pushing to `main` on `DisruptionEngineer/thinking-library` triggers a production deploy in Vercel.
- **Rollback:** Vercel → project `thinking-library` → Deployments → choose the last `Ready` commit → Promote / Instant Rollback. No database, no migrations, no state to restore.
- **Rebuild with another origin:** `SITE_URL=https://your.domain npm run build` updates canonical/OG/exports/sitemap; then push.
- **Data:** only browser `localStorage` — no server data, no user accounts. Clearing site data is safe.
- **Monitoring:** Vercel deployment ready state + logs; no runtime server; static assets only.
- **Tests before any future push:** `npx tsc --noEmit && npx vitest run && npx playwright test && npm run build`.

## 7. Independent audit

A second readiness reviewer worked the live build independently (own curl / Playwright / Vitest runs, no source edits). Report: [`qa/readiness/REVIEW.md`](qa/readiness/REVIEW.md), evidence in [`qa/readiness/evidence/`](qa/readiness/evidence/).

**Verdict: GO — no P0, no open P1.** It independently confirmed: 31/31 unit, 26/26 e2e (52.0 s), full-impact axe **0 violations** on 8 routes + 3 workbench states + mobile, 41/41 internal links, 30 sitemap URLs, all 24 part pages + 5 recipe links, 32 routes with no 390 px overflow, share-link round-trip in a fresh browser context (brief + stack only, never answers), invalid/duplicate/XSS inputs handled, record export gates, download + print PDF, 0 external hosts, 0 cookies/sessionStorage, OG 1200×630 absolute and LinkedInBot-readable at root, `npm audit` 0.

It caught one real pre-launch defect — Vite's dev fallback prefixing `/` to absolute OG/canonical on deep routes, which broke one site test — and re-tested the fix at `ce7a304` (26/26). Its P2 items are reflected above; the ownership ones are closed in the release commit (docs committed, repo made public, README contact added, size figures corrected, asset caching added, meta description aligned). The independent audit observed runtime commit `ce7a304`; the lead re-ran the live audit after the final release deployment (06:43:26Z): PASS, 0 failures. The remaining P2s (non-JS deep-route metadata, soft 404, keyword-narrow Rule 01 heuristic, CSP, `www`, performance, analytics, CI, one long part title) are accepted post-launch items; none affects the planned root-URL LinkedIn post.

## 8. Sign-off

The site is ready to share. It does what the post says it does, the two rules govern behaviour rather than decoration, the live domain is verified, and failures are reversible. The remaining observations are post-launch improvements, not reasons to delay.

**Reviewed by:** lead agent (runtime, live audit, deploy) · **Independent audit:** readiness subagent — see [`qa/readiness/REVIEW.md`](qa/readiness/REVIEW.md) and its evidence folder.
