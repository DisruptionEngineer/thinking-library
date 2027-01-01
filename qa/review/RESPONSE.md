# Response to the independent critique

All findings in `CRITIQUE.md` were reviewed and the top three plus the five smaller fixes were addressed. (The line-number references in the critique point at the pre-fix files.)

## Top 3

1. **The two rules now govern the workbench.**
   - Rule 01: `isFifteenSecondQuestion()` in `src/lib/stack.ts` catches obvious everyday calls (lunch, weather, the gym, replying now) conservatively; real decisions are never caught. The hero-suggestion path and the in-workbench suggestion both stop at a **“Could a human answer this in 15 seconds?”** panel with only an explicit “I still want a stack →” override. Compiling is disabled while the gate is showing. Tests: unit cases for both sides of the gate + e2e direct-link flow.
   - Rule 02: a record is a draft until a next move is named. Copy Markdown, `.md` and Print are disabled with a visible House rule 02 note; the footer says “Unfinished draft” instead of claiming Rule 02; `compileRecordMarkdown` omits the two-rules footer when no next move is given. The prompt already ends with `THE NEXT MOVE`; that requirement is kept. Tests: unit draft test + e2e gating assertions.
2. **Workbench type chips now match their connectors.** Ports are actual dataflow: the first part receives `situation` (the brief), and every later part receives the previous part’s `makes`. Invert reads `in decision`, Crux `in risks`, Decide `in test`, etc.; a Premortem-led stack now starts `situation → risks`. Picker rows now say `accepts frame +5 more → risks` rather than presenting the first accepted type as the only input. Tests: e2e ports assertion against the One-Way Door stack and the Premortem-led Too-Good Plan.
3. **Numbers reconcile.**
   - Specimen duration is derived from `checkStack(...).minutes` on both the home excerpt and the Specimen page → **~25 min**, matching hero, Stacks, Workbench and Markdown.
   - About now says “Six or seven is a full route; four or five is a good short stack.”
   - Dated weekday references were removed where they disagreed with the 2027 calendar (23 January, 16 May, 7 February).

## Smaller fixes

1. **Mobile menu focus trap.** Main/footer/brand are set `inert` while the menu is open; Tab cycles between the menu links and its toggle; Escape closes and returns focus to the toggle; the overlay is `role="dialog" aria-modal="true"`. Mobile e2e now asserts first-link focus, trap, Escape close and focus return.
2. **Suggested route above the fold.** The suggestion/15-second panel moved directly under the brief textarea (inside the panel). At 1440×1000 it now sits at ~y=782 instead of ~986; mobile textarea is shortened at ≤600 so the suggestion starts higher as well.
3. **Part titles fixed.** Now `Frame: Turn a fog into a choice — The Thinking Library`; Library is `The 24 parts — The Thinking Library`.
4. **Exports no longer canonicalise to localhost.** Without `SITE_URL`, exports use site-relative URLs and no sitemap is emitted (stale sitemap removed; robots has no sitemap line). Set `SITE_URL` before `npm run build` to generate absolute links, sitemap and the robots sitemap line. New `tests/exports.test.ts` asserts no localhost and relative URLs in the default build. README updated.
5. **Finished-stack picker warns before adding.** When no part in the library accepts the last output type, the picker shows an “End of the line” note (“Anything you add next is a loose link—allowed, and flagged in the workbench”) and labels the group **Loose links**. Stuck Problem / Too-Good Plan etc. do not get the notice because fits exist elsewhere.

## Honourable mentions

- Phone tap targets raised to at least 24px: `.tlink`, footer column links, back-to-top, Workbench backlink, start over, quick briefs, showcase tabs, picker chips, part recipes. Measured 24–29px at 390px.
- No `Start fresh` confirm was added: it clears only the local draft and is paired with an explicit “Start fresh”/“Start over” action; adding a browser confirm would interrupt the paper-workbench feel. (Open to a two-step button if desired.)

## Verification after fixes

- `npx tsc --noEmit` — clean.
- `npx vitest run` — **31/31** unit tests pass (was 25).
- `npx playwright test` — **26/26** e2e pass (was 24), including axe pages/states, mobile overflow, focus trap, 15-second gate, record gating and picker notice.
- Default exports after `npm run export`: no `localhost`/`127.0.0.1` anywhere in `public/`; site-relative URLs; no sitemap without `SITE_URL`.
