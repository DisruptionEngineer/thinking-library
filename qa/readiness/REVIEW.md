# Independent launch-readiness review — The Thinking Library

**Verdict: GO** for the planned launch (a LinkedIn post linking the root URL). **No P0 launch blockers and no open P1 should-fix items.** The site delivers what the launch copy claims, the build/domain/metadata/headers state is the final one, and the flows hold up. A short list of P2 post-launch items follows; P2-1 matters only if a part or library URL (not the root) is shared on LinkedIn.

- **Reviewed:** 1 January 2027, 06:20–06:45 UTC (01:20–01:45 ET), independently of the lead's root `READINESS-REVIEW.md`. All findings below come from my own curl/Playwright/Vitest runs.
- **Runtime:** `ce7a304` on `main` · **Live:** https://the-thinking-library.vercel.app
- **Build observed live:** `Last-Modified: Fri, 01 Jan 2027 06:29:05 GMT`; `index-Bx8HsNYs.js` + `index-B1yF6vnh.css`. A local `vite build` of `ce7a304` produced the **same two hashes**, so the live site is current HEAD. Re-checked before sign-off (`evidence/final-state.txt`, and again at 06:41 UTC): unchanged last-modified, hashes, canonical/OG and all five headers.
- **Limits:** LinkedIn Post Inspector needs a logged-in LinkedIn session (not run — I fetched the root as `LinkedInBot` instead); no real-device or throttled-network run (Lighthouse figures are the lead's `../launch/lighthouse-mobile.json`); no penetration test.

## Verdict rationale

The core promise holds end to end. 24 parts, four jobs, five type-clean stacks, 17 types, a 7-part/25-minute specimen, a workbench whose worksheet/prompt/record all compile from the same data, and two rules that change behaviour (Rule 01 gate; Rule 02 blocks record export until a next move is named). Copy counts match the data; no placeholders, stale dates or overclaims survived. The 24 part pages, five recipes, share links, downloads, print sheet and 404 all work. Live metadata is now absolute and correct on every route after hydration, the 1200×630 OG image is served from the production origin, sitemap (30 URLs) and robots are live, security headers are present, and there are no third-party requests or cookies.

**One real pre-launch defect was found and fixed during this audit:** after commit `80886ea`, Vite's dev fallback prefixed the `__SITE_URL__`-derived `og:image`/`canonical` with `/` on every deep route, so `site.spec.ts` failed deterministically (25/26) and dev metadata was wrong. `ce7a304` fixed the plugin order and added a runtime `og:image`; dev URLs are now absolute and the full suite is **26/26**. (First run's `/specimen` failure was an HMR navigation flake from concurrent edits, not a site defect; preserved in `evidence/e2e-run.log` / `evidence/e2e-run-final.log`.)

I agree with the lead that the soft 404 is **P2, not a blocker**: users get the designed 404, and `noindex` is applied after hydration.

## P0 — launch blockers

None.

## P1 — should fix before launch

None open. Items that were P1-class during the review and are now closed: dev deep-route metadata (`ce7a304`, re-tested), missing absolute OG/canonical/sitemap/headers in the initial 06:19:08Z deploy (superseded by 06:29:05Z), README links to missing review/copy files (files now exist), stale 2026-only year (now 2026–2027).

## P2 — post-launch / explicit non-blockers

| # | Finding | Evidence | Concrete fix |
|---|---|---|---|
| P2-1 | **Non-JS deep-route metadata is the home card.** `LinkedInBot` on `/parts/frame`, `/library`, `/no-such-page` gets the home title, `og:url` `/`, canonical `/`; only the root URL (the link in the post) previews correctly. After JS, all 31 routes have unique titles and path-correct canonicals. | `evidence/audit-live-final.json`; `curl -A LinkedInBot …` in `evidence/live-final-linkedinbot-home.html`; static HTML is `evidence/live-final-home.html` | Pre-render the 30 routes' `<head>` (SSG/prerender or edge injection) if part links will be shared/indexed. Until then, **share only the root URL**; don't put `/specimen` or a part URL in the LinkedIn post without checking its preview. |
| P2-2 | **Soft 404.** `/no-such-page` returns HTTP 200 `text/html`; raw HTML is the home card, and `noindex` is client-side only (post-hydration). UI is the designed 404. | `evidence/live-final-404-headers.txt`, `evidence/live-final-404.html`; `functional-live-final.json → 404` | Add a real 404 status (Vercel edge/path list or `404.html`) when SEO matters; otherwise accept. |
| P2-3 | **Rule 01 gate is a keyword heuristic, not a general 15-second test.** It catches lunch/rain/gym/reply; it misses "What time is it?", "What is 2+2?", "What day is it?", "Who owns this task?", "Can you send me the file?", "Is the meeting at 3?" — each gets a stack suggestion (e.g. The Stuck Problem). The launch post's exact lunch example passes. | `evidence/rule01-probe.txt`; `isFifteenSecondQuestion` in `src/lib/stack.ts` | Broaden cues or reword the gate as "This looks like a 15-second question"; avoid claiming full enforcement for arbitrary briefs. Not a blocker. |
| P2-4 | **Docs/ownership loose ends.** README's "Repo" link → **404** (repo exists but is private: SSH `ls-remote` works); `READINESS-REVIEW.md`, `docs/linkedin-follow-up.md` and `qa/` additions were **untracked/uncommitted** at check time; README has no contact email (About page does: howdy@builduseful.io); footer says "Built in the open". Root `READINESS-REVIEW.md` also quotes 462/140 KB JS, 136/29 KB CSS, while ce7a304 builds 472.6/145.0 KB JS and 139.6/29.8 KB CSS. | `curl -o /dev/null -w '%{http_code}' https://github.com/DisruptionEngineer/thinking-library` → 404; `git status`; `vite build` output | Commit the review/copy files; make the repo public if "built in the open" and the README Repo link are meant for readers (or drop/qualify both); add contact to README; correct the size figures. Not visitor-visible while the repo is private. |
| P2-5 | **Hashed assets revalidate every visit.** JS, CSS, fonts and OG all send `Cache-Control: public, max-age=0, must-revalidate`. | `evidence/live-final-header-matrix.txt` | Add a `vercel.json` header rule for `/assets/(.*)`: `Cache-Control: public, max-age=31536000, immutable` (keep HTML revalidating). Repeat visits currently re-check ~380 KB / 10 requests. |
| P2-6 | **No Content-Security-Policy** (other isolation headers are present on every resource). | `evidence/live-final-header-matrix.txt` | Add a tested CSP, e.g. `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'`. Low risk: no inline scripts, no third parties. |
| P2-7 | **`www.` host has no certificate.** `https://www.the-thinking-library.vercel.app/` fails TLS (no SAN match); apex HTTP → HTTPS is a 308. | `curl -sSI https://www.the-thinking-library.vercel.app/` → SSL error 60 | Add `www` in Vercel and 301 to apex — or leave; every link uses the apex. |
| P2-8 | **Mobile Lighthouse Performance 79, TBT 940 ms** (LCP 1.1 s, CLS 0, A11y/Best Practices/SEO 100). First load ≈386 KB transfer: JS 148 KB br, CSS 33 KB br, fonts ≈205 KB, 10 requests. | `../launch/lighthouse-mobile.json`; `functional-live-final.json → perf_home` | Code-split the Workbench/secondary routes, drop unused JS and font subsets; re-run Lighthouse. Not a blocker for a mostly-read LinkedIn visit. |
| P2-9 | **No analytics** (deliberate; matches "No cookies · No tracking"). LinkedIn post metrics + Vercel logs only. | 0 external hosts, 0 cookies in `functional-live-final.json` | Decide on privacy-first analytics post-launch and update the footer/About copy if added. |
| P2-10 | **No CI.** No `.github/` workflow; Vercel auto-builds `main`, but tests only run manually. | repo tree; tests pass locally | Add GitHub Actions on push/PR: `npx tsc --noEmit`, `npx vitest run`, `npx playwright test`. |
| P2-11 | **Home meta description differs static vs hydrated:** 140 chars in `index.html`, 188 chars after `usePageMeta`; one part title is 76 chars (Falsify) and may be SERP-truncated. | `evidence/live-final-home.html`; `evidence/audit-live-final.json` | Align home description to the 140-char static version; consider shortening the two longest titles. |

## Verified clean (own evidence)

**Build, deploy, routes.** Live is a build of `ce7a304` (hash match, `evidence/final-state.txt`). `/`, `/library`, `/parts/frame`, `/parts/premortem`, `/stacks`, `/specimen`, `/about`, `/workbench?recipe=one-way-door` and all 24 part pages: 200, one `<h1>`, no console/page errors; 30 unique titles, every post-hydration canonical equals `https://the-thinking-library.vercel.app` + path. Five recipe deep links load 6–7 correct parts; `/library?q=premortem` restores search (2 cards). Sitemap has 30 URLs, all 200. `robots.txt` allows crawling and points at the sitemap. HTTP→HTTPS 308. (Evidence: `evidence/audit-live-final.json`, `evidence/functional-live-final.json → all_routes`, `evidence/live-final-sitemap.xml`.)

**Tests/quality gates.** `npx tsc --noEmit` clean; Vitest **31/31** (`evidence/unit-run.log`); Playwright **26/26** in 52.0 s after the dev fix (`evidence/e2e-run-final2.log`); `npm audit --omit=dev` → 0 vulnerabilities. Full-impact axe scan (not just serious/critical): **0 violations** across 8 routes, 3 Workbench states and mobile home (`evidence/axe-live-final.json`). Keyboard: skip link works, dialog focuses search, Escape closes and returns focus to "Add another part", mobile menu focus trap and Escape pass (e2e). Full build succeeds (`vite build` to `qa/readiness/tmp-dist`); 22 woff2 files.

**Functional flows.** Share link round-trip in a **fresh browser context**: brief + 7-part stack restored; link carries only `stack`, `brief`, `recipe` — never answers; first answer is empty. Invalid/duplicate slugs filtered (2 of 4 kept); bad/mismatched recipe ignored; `?added=` validated; `?view=run` with no stack falls back to build; 2,000-char brief handled; HTML/script in `brief` escaped, no XSS. Missing/malformed `localStorage` recovers to an empty workbench; draft persists across reload; only one localStorage key, no sessionStorage/cookies. Record exports are all disabled until a next move is named, then enabled; `.md` download (944 B, `thinking-record-2027-01-01.md`) contains brief, answer, next move; print hides chrome, shows the record, produces a 35,871-byte PDF and works at A4 (`evidence/record-print-live-final.pdf`, screenshot); 404 renders with `noindex`; 32 routes at 390 px have zero horizontal overflow; **41/41 internal links** 200, 36 anchor targets exist, `builduseful.io` 200, no `_blank` without `noopener/noreferrer`. (Evidence: `evidence/functional-live-final.json`, `evidence/links-live-final.json`, `screenshots/`.)

**Content truth.** 24 numbered unique parts = 6×4 families; 5 stacks all pass `checkStack` clean and open on `situation`; 17 types; specimen = One-Way Door, 7 parts, 25 min; all part times 3–8 min (matches "Three to eight minutes"); every part has 3–5 steps, 4 questions, 4–5 output fields, 3 pairs. No TODOs/placeholders/duplicate-word typos, no stale dates (specimen dates are relative and internally consistent). Launch-copy claims checked: lunch brief is gated; record without a next move stays a draft with copy/download/print locked; 24/5/1 counts and "no account, no chatbot, no tracking" are true. `/thinking-library.json`, `/llms.txt`, `/llms-full.txt` are live and absolute.

**Privacy/network.** Across the 10-route desktop crawl: **0 external hosts**, 0 failed requests, 0 console errors; fonts are self-hosted; 0 cookies, 0 sessionStorage, one localStorage draft key; no analytics/third-party scripts in source. The only outbound surfaces are the BuildUseful link and the contact `mailto:` (both intentional).

**Metadata/social.** Root: 45-char title, description, `og:title/description/url`, absolute `og:image` `https://the-thinking-library.vercel.app/og.png` (1200×630, 113,913 B, `image/png`, sha256 matches `public/og.png`), `og:image:width/height/alt`, `og:locale`, `twitter:card=summary_large_image`, absolute twitter image, absolute canonical; `LinkedInBot` GET returns all of it. 30-URL sitemap + robots line; 404 is `noindex` post-hydration. OG image is legible at feed size and well under LinkedIn's 5 MB limit.

**Headers/security.** On HTML, JS, CSS, OG, sitemap, robots and 404: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()`, HSTS `max-age=63072000; includeSubDomains; preload`; `http://` → 308 HTTPS. No CSP (P2-6). `access-control-allow-origin: *` on public static responses is not treated as a finding.

**Docs/ownership.** README local file links resolve (9/9 once `READINESS-REVIEW.md` exists), test counts match (31 unit / 26 e2e), route table matches, README build/export instructions match the script, MIT `LICENSE` (2026–2027), contact `howdy@builduseful.io` in About colophon, `builduseful.io` link 200. `docs/linkedin-follow-up.md/.txt` claims were spot-checked against behaviour and are accurate; they name the correct apex URL and warn against the unrelated `thinking-library.vercel.app`.

## Before posting (manual, ~2 minutes)

1. Confirm the URL is **https://the-thinking-library.vercel.app/** (not `thinking-library.vercel.app`; the short one is someone else's).
2. Paste the link into LinkedIn and confirm title + 1200×630 cover. If the card is stale/blank: run it once through LinkedIn Post Inspector, or use the link-in-comments variant and attach `og.png` (fallback already documented in `docs/linkedin-follow-up.md`).
3. Phone sanity check on the live URL (I tested 390 px in Chromium only).
4. After posting: use LinkedIn's post analytics; page analytics is the known P2-9 gap by design.

## Evidence index (all paths relative to `qa/readiness/`)

- `evidence/final-state.txt` — build hashes, HEAD, live Last-Modified
- `evidence/audit-live-final.json` — 10-route live crawl (meta, console, external hosts, request counts)
- `evidence/functional-live-final.json` / `.log` — share, edge cases, persistence, record, print, 404, 31 routes, 32 mobile routes, perf
- `evidence/axe-live-final.json` — full-impact axe, 12 surfaces
- `evidence/links-live-final.json` — 41 internal links, external, anchors
- `evidence/live-final-header-matrix.txt` — headers per resource type
- `evidence/live-final-home.html`, `-og.png`, `-sitemap.xml`, `-robots.txt`, `-404.html`, `-linkedinbot-home.html`
- `evidence/unit-run.log`, `evidence/e2e-run-final2.log`, `evidence/rule01-probe.txt`
- `evidence/record-print-live-final.pdf`; `screenshots/` — home, library, specimen, about, 404, record, print, mobile, workbench
- `audit-live.mjs`, `audit-functional.mjs`, `audit-axe.mjs`, `audit-links.mjs` — reproducible scripts
- Earlier state preserved: `evidence/audit-live-initial.json` (initial 06:19:08Z build, relative OG/no canonical), `evidence/e2e-run.log`, `evidence/e2e-run-final.log` (pre-fix failures)
