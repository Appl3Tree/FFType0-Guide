# Final Fantasy Type-0 HD — Multi-Pass Independent Review & Remediation Log

**Repository:** `FFType0-Guide` (`VITE_GUIDE_SLUG=ff-type-0`, base `/FFType0-Guide/`)  
**Review Methodology:** Six independent specialist review passes (`Type0ReviewCore` Passes 1, 2, 3, 5, 6 + `Type0SecurityReview` Pass 4) plus live 3-viewport Dark + Light headless Chromium QA.  
**Final Sign-Off Status:** **PASS** — 100% of High, Medium, and clean Low code/data/UI/a11y/perf/security findings remediated and verified (`typecheck`, `lint`, `test`, `audit:data`, `audit:missables`, `audit:search`, `npm audit`, `build`, and Chromium QA all exit `0` with zero warnings/errors).

---

## Executive Summary

| Pass | Reviewer Persona | Findings Raised | Code/Data Fixes Applied | Deployment / Infra Advisories |
|---|---|---|---|---|
| **Pass 1** | Senior Full-Stack Developer | 1 High, 3 Medium, 3 Low | 5 resolved (`P1-1`..`P1-5`) | — |
| **Pass 2** | Principal UI/UX Designer | 1 High, 1 Medium, 2 Low | All 4 resolved (`P2-1`..`P2-4`) | — |
| **Pass 3** | Veteran FF Type-0 HD 100% Completionist & Fact-Checker | 1 High, 1 Low | Both resolved (`P3-1`, `P3-2`) + SVG spoiler catch | — |
| **Pass 4** | Application Security Engineer (`security-reviewer`) | 0 Critical, 2 High, 2 Medium, 1 Low | All 5 resolved (`SEC-01`..`SEC-05`) | 3 deployment-tier advisories (`DEP-01`..`DEP-03`) |
| **Pass 5** | Performance Engineer | 2 Medium | Both resolved (`P5-1`, `P5-2`) | — |
| **Pass 6** | QA & Accessibility Engineer | 2 Medium, 2 Low | All 4 resolved (`P6-1`..`P6-4`) | — |
| **Visual QA** | Multi-Viewport Chromium Inspection (`1440`, `768`, `390`) | 3 Catches | All 3 resolved (`public/favicon.svg`, single `<h1>` per view, SVG spoiler-safe text) | — |

---

## Pass 1 — Senior Full-Stack Developer

| ID | Severity | Location | Finding | Resolution |
|---|---|---|---|---|
| **P1-1** | **High** | `src/lib/syncEngine.ts:528-533` | Calling `persistSyncMeta(loopUid)` before `raiseConflict` on a `concurrent-write` conflict broadcast the remote hash to sibling tabs before conflict resolution, risking silent remote overwrite from a sibling tab. | Removed `this.persistSyncMeta(loopUid)` before `raiseConflict(...)`; `SyncMeta` now persists only after reconciliation or a clean cloud commit. |
| **P1-2** | **Medium** | `FreeTimePlannerView.tsx`, `CrystalsEidolonsView.tsx`, `CampaignWalkthroughView.tsx` | Missing `scroll-mt-36` on jumped anchors (and `scroll-mt-24` on `<md` in walkthrough) aligned scrolled targets beneath the sticky header. | Added `scroll-mt-36` across all anchor targets in `FreeTimePlannerView` & `CrystalsEidolonsView` and upgraded `CampaignWalkthroughView` to `scroll-mt-36`. |
| **P1-3** | **Medium** | `src/components/ui/SyncConflictModal.tsx` | Modal omitted `conflict.differingWatchpointIds`, showing an empty diff when only reviewed watchpoint flags differed. | Rendered explicit `Reviewed Cutoff Alerts` diff summary alongside `Differing Notes`. |
| **P1-4** | **Medium** | `src/components/views/CommandHubView.tsx`, `src/App.tsx` | Left Command Rail (`0/49`) disagreed with Hub PS4 card (`0/50`), and checking `ach-01` alone could show `1/50 (0%)`. | Unified both readouts on `summary.achievementsDone / summary.achievementsTotal` (`49` core objectives) with `"+ Auto Platinum on PS4 at 49/49"` note on PS4. |
| **P1-5** | **Low** | `src/App.tsx` | `activeOverlay` was not reset when `conflict` arrived, reopening stale modals after conflict resolution. | Added `useEffect` clearing `setActiveOverlay('none')` and capturing pre-`inert` focus when `conflict` becomes non-null. |

---

## Pass 2 — Principal UI/UX Designer

| ID | Severity | Location | Finding | Resolution |
|---|---|---|---|---|
| **P2-1** | **High** | `src/index.css`, `MultiPlaythroughBranchSvg.tsx` | Dark-mode `--accent-crimson-strong` (`#f05a68`) on translucent `--accent-crimson-soft` (`rgba(...)`) dropped to `4.07:1–4.42:1` when nested or over elevated plates; SVG PT3 steel badge text measured `4.48:1`. | Upgraded `.dark` `--accent-crimson-soft: #29151c` (opaque) and `--accent-crimson-strong: #ff7582` (`>= 6.43:1` AA across surfaces, `>= 4.74:1` even at `opacity-80`), and switched `MultiPlaythroughBranchSvg` PT3 text to `var(--accent-steel-strong)` (`6.50:1`). |
| **P2-2** | **Medium** | `src/index.css` | `.t0-control` inputs omitted `::placeholder` styling, falling back to low-contrast `#9ca3af` (`1.98:1` on Light Mode parchment). | Added `.t0-control::placeholder { color: var(--text-muted); opacity: 1; }` (`5.66:1` Light / `6.11:1` Dark). |
| **P2-3** | **Low** | `CommandHubView.tsx`, `FreeTimePlannerView.tsx`, `CrystalsEidolonsView.tsx` | Whole-card `opacity-80`/`opacity-85` on checked items lowered `--text-muted` below `4.5:1`. | Replaced whole-card opacity dimming with crisp `border-l-[3px] border-l-[var(--accent-crystal)]` completion accents. |
| **P2-4** | **Low** | `FreeTimeClockBudgetSvg.tsx`, `MultiPlaythroughBranchSvg.tsx` | Row 3 subtitle approached proportional bar `x="728"`; PT1 card hardcoded `"50 Trophies"`. | Tightened Row 3 subtitle copy for generous margin and updated PT1 badge to `"50 PS4 / 49 XB·PC"`. |

---

## Pass 3 — Veteran FF Type-0 HD 100% Completionist & Fact-Checker

| ID | Severity | Location | Finding | Resolution |
|---|---|---|---|---|
| **P3-1** | **High** | `index.html:10`, `scripts/audit-data.mjs` | `<meta name="description">` still said `"all 44 l'Cie Crystals"` instead of the verified **43**; `audit-data.mjs` did not scan `index.html`. | Corrected `index.html` to `"all 43 l'Cie Crystals"` and extended `audit-data.mjs` to assert `index.html` against `staleCrystal44Pattern`. |
| **P3-2** | **Low** | `src/components/views/CampaignWalkthroughView.tsx`, `MultiPlaythroughBranchSvg.tsx` | Inline crystal dossiers rendered bare `"Rem's"` / `"Machina's"` when revealed; `MultiPlaythroughBranchSvg` displayed unredacted `"Machina's Struggle"` in default Spoiler-Safe mode. | Unified full `l'Cie ${name}'s Crystal` title formatter in `CampaignWalkthroughView` and replaced SVG copy with spoiler-safe `"Ch. 7 Code Crimson finale unlocks PT3 Gilgamesh"`. |

---

## Pass 4 — Application Security Engineer (`Type0SecurityReview`)

| ID | Severity | Location | Finding | Resolution / Status |
|---|---|---|---|---|
| **SEC-01** | **High** | `src/lib/syncEngine.ts`, `tests/syncEngine.test.ts` | Concurrent `drainCloudWrites()` (during `signOut()`) returned immediately while `writeInFlight === true`, skipping `:uid:`/`:meta:uid:` localStorage cleanup and racing the active cloud write. | Added `activeDrainPromise` wrapping the full drain loop + `drainPending` continuation so concurrent callers await completion; added regression test in `tests/syncEngine.test.ts`. |
| **SEC-02** | **High** | `src/components/ui/BackupModal.tsx`, `src/hooks/useGuideProgress.tsx` | `resetProgress()` in `BackupModal` omitted `openedAuthGenRef.current` and lacked `try/catch`, permitting stale-auth cross-account resets. | Made `generation: number` required on both `resetProgress` and `importBackup`, and wired `BackupModal` `handleReset` to `resetProgress(openedAuthGenRef.current)` inside `try/catch`. |
| **SEC-03** | **Medium** | `src/components/ui/BackupModal.tsx` | Unmounting `BackupModal` did not invalidate `sessionRef`, allowing a slow in-flight `file.text()` read to import after modal cancellation. | Added `useEffect` cleanup incrementing `sessionRef.current += 1` on close/unmount. |
| **SEC-04** | **Medium** | `src/lib/syncEngine.ts`, `src/hooks/useGuideProgress.tsx`, `tests/syncEngine.test.ts` | Signing out before initial `loadCloud()` finished on an unedited session wrote a phantom `:uid:<uid>` entry to `localStorage`. | Added `hasLocalDataToPreserve()` on `GuideSyncEngine`, guarded `signOut()`'s `writeScopedLocalState`, and added regression test in `tests/syncEngine.test.ts`. |
| **SEC-05** | **Low** | `scripts/audit-data.mjs` | Static CSP gate checked only `style={` in `.tsx`. | Expanded CI gate to scan all `src/**/*.{ts,tsx}` for inline `style=`, `.style.`, `setAttribute('style')`, `dangerouslySetInnerHTML`, `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `eval(`, `new Function`, and `javascript:`. |
| **DEP-01..03** | **Deployment Advisory** | Hosting / Firebase Console | Shared `*.github.io` origin isolation, `<meta>` CSP `frame-ancestors` / HTTP response headers, and Firebase Console App Check / API key referrer restrictions. | Documented deployment advisories cleanly; standalone `firestore.rules` includes explicit shared-project merge warning (`ff-guides`). |

---

## Pass 5 — Performance Engineer

| ID | Severity | Location | Finding | Resolution |
|---|---|---|---|---|
| **P5-1** | **Medium** | `src/components/views/TrophiesView.tsx` | Unmemoized `cleanSpoilerText()` hot-loop on every render & missing NFD diacritic folding (`"meroe"` missed `"Meroë"` in `ach-44`). | Precomputed NFD-folded spoiler-cleaned haystacks in `useMemo(..., [spoilerSafe])` and wrapped `results` in `useMemo`. |
| **P5-2** | **Medium** | `FreeTimePlannerView.tsx`, `CrystalsEidolonsView.tsx`, `ArsenalAndShopsView.tsx` | Inactive tabs recomputed `checked`-dependent filters and eager regex haystacks on initial mount / checkbox toggles. | Gated every tab haystack and filtered-list `useMemo` on `activeTab` using shared module-level empty arrays. |

---

## Pass 6 — QA & Accessibility Engineer + Visual QA Catches

| ID | Severity | Location | Finding | Resolution |
|---|---|---|---|---|
| **P6-1** | **Medium** | `src/App.tsx` | Header `Spoiler-Safe` `aria-pressed` toggles mutated their accessible name (`ON` / `OFF`). | Added stable `aria-label="Spoiler-Safe mode"` with `aria-hidden="true"` on visual `ON`/`OFF` text. |
| **P6-2** | **Medium** | `FreeTimePlannerView.tsx`, `CrystalsEidolonsView.tsx` | `tabIndex={0}` + `focus:outline-none` on 9 `role="tabpanel"` containers created invisible Tab stops. | Removed `tabIndex={0}` and `focus:outline-none` from all 9 tabpanel wrappers. |
| **P6-3** | **Low** | `src/components/ui/AuthSyncModal.tsx` | Email auth `role="tab"` buttons lacked `aria-controls` and matching `role="tabpanel"`. | Added `aria-controls="auth-panel"` and `<div id="auth-panel" role="tabpanel" aria-labelledby={...}>`. |
| **P6-4** | **Low** | `App.tsx`, `ArsenalAndShopsView.tsx`, all 3 schematic SVGs | Skip link `< 44px`, chapter buttons lacked `aria-current`, and `overflow-x-auto` SVG/table wrappers lacked keyboard-scroll landmarks. | Added `focus:inline-flex focus:min-h-[44px] focus:items-center` on skip link, `aria-current` + `.t0-btn-active` on active chapter buttons, and `tabIndex={0} role="region" aria-label="..."` on all horizontal-scroll SVG/table wrappers. |
| **Visual #1–#2** | **Visual QA** | `public/favicon.svg`, `index.html`, `src/App.tsx` | Missing `/favicon.ico` logged a 404 console error; header `<h1>` duplicated view `<h1>` (`h1Count: 2`). | Added Dominion Rubrum `public/favicon.svg` + `<link rel="icon">`, changed header brand wrapper to `<div>` (`h1Count === 1` on every view), and shortened `<sm` title cleanly. |

---

## Post-Review Full Reference Encyclopedia Upgrade & Independent Re-Audit

Following the initial 6-persona review, `FFType0-Guide` was upgraded from sampled highlights to a complete zero-placeholder Reference Encyclopedia (`224` weapons, `253` obtainable accessories + `2` unobtainable, `123` non-equipment items/spoils/enhancers/greens/presents/key items/costumes, `23` concrete shops / `390` stock rows), then independently re-audited by two fresh specialist reviewers (`Type0CatalogFactsReview` & `Type0CatalogUXReview`). Every release-blocking and material finding was remediated:

| ID | Area | Finding | Resolution |
|---|---|---|---|
| **ENC-F1** | **Weapon ATK Stats** (`arsenalAndShops.ts`) | 6 weapons copied GameFAQs/FFWiki transcription typos (`Voltaic Flute`, `Blessed Bow`, `MTek-II Prime`, `Mythril Saber`, `Dancing Daggers`, `Wildfire Daggers`). | Corrected all 6 ATK values (`46`, `56`, `46`, `36`, `8`, `36`) across `WEAPONS`, `CADET_WEAPON_PROFILES`, `ORIENCE_SHOPS`, and `CONTENT_VERIFICATION.md` against Prima eGuide, Ultimania, and TrueAchievements #12. |
| **ENC-F2** | **Enemy Drops vs. Surrender / Pickup Sources** (`arsenalAndShops.ts`, `rubicusBestiary.ts`, `ArsenalAndShopsView.tsx`, `audit-data.mjs`) | `Ferrum Medica` and `Draco Medica` are pickup/SO-only (never enemy-dropped/surrendered); `Imperial Officer` does not surrender; `Aes`/`Argentum`/`Aurum Medica` surrender from `Dracoknight`/`Wingvern`/`Skyvern`; UI labeled surrender/SO links as kill drops. | Removed fabricated `droppedBy` from `item-mc-06`/`item-mc-10`, corrected surrender unit arrays and `rubicusBestiary.ts` text, renamed UI heading to `'Bestiary Sources — Drop / Surrender / SO Target'`, and updated `audit-data.mjs` assertions. |
| **ENC-F3..F5** | **Accessory Stats, HD Bazz Price, Monster Spoils & Hourglasses** (`arsenalAndShops.ts`, `rubicusBestiary.ts`) | `Aria's Amulet` omitted `All Damage -10%`; `Iceblade Hilt` omitted `Piercing`; `Protector Ring` HD Bazz price is `6,500 Gil`; `Turtle Shell`/`Light Feather`/`Beast Flesh`/`Beast Horn` missed canonical Bestiary droppers; Hourglass NG+ S-Rank difficulty sources vague; 4 shop enhancer rows had trailing stat text. | Restored omitted resistance stats, updated HD Bazz price (`6,500 Gil`), completed all Monster Spoil drop links & `Ice Flan` `Ice Shard` text, specified exact Officer / Agito-Finis Code Crimson S-Rank sources, and canonicalized all 390 shop stock row names. |
| **ENC-U1** | **Concrete Shop Visibility & Jump Links** (`ArsenalAndShopsView.tsx`) | `SHOP_PREVIEW_ROWS = 14` hid non-weapon stock behind 14 cadet weapons; `#shop-*` `Ctrl+K` jumps left shops collapsed; stock items lacked encyclopedia links; expand toggled `lg:col-span-2` causing grid reflow. | Raised `SHOP_PREVIEW_ROWS` to `32`, auto-expanded `#shop-*` on `pendingNav`, rendered shops in a stable full-width stack, precomputed per-row folded haystacks, and linked concrete stock items directly to `#wpn-*`/`#acc-*`/`#item-*`/`#phan-*` cards. |
| **ENC-U2..U3** | **Global Search Ranking, Local Multi-Word & `2x exp` Filtering** (`textSearch.ts`, `search.ts`, `ArsenalAndShopsView.tsx`, `tabListNav.ts`) | Weapon titles with `(<Cadet>)` & parenthetical aliases couldn't hit exact `score = 5`; missing tracked-target tie-breaking; local filters used contiguous substring without `×`→`x`; `cadets` anchor didn't clear active weapon filters; 2-frame rAF retry too tight. | Created zero-import `src/lib/textSearch.ts` (`foldSearch` with `×`→`x`, `tokenizeQuery`); added alias `foldedTitles` + `tracked: boolean` tie-breaking in `search.ts`; enabled multi-word token search & unconditional `cadets` filter reset in `ArsenalAndShopsView`; raised `scheduleAnchorFocus` to 8 rAF frames. |
| **ENC-U4..U7** | **True Chunk Isolation, Valid ARIA `aria-controls`, Ch. 8 Spoiler Redaction, Per-Item Reveal, `Reset Filters`, 60-Item Pagination & Mobile 390px Grid** (`bestiaryDropLookup.ts`, `spoiler.ts`, `SpoilerText.tsx`, `ArsenalAndShopsView.tsx`, `RubicusBestiaryView.tsx`, `App.tsx`, `audit-*.mjs`) | `bestiaryDropLookup.ts` statically imported `rubicusBestiary.ts`; inactive tabpanels unmounted breaking `aria-controls`; `Invasion of the Rursus`/`Pandæmonium`/`Become l'Cie` unredacted; no per-card spoiler reveal; no `Reset Filters`; 40-item pagination `"Load More"`; 390px 4-column tab squeeze. | Replaced `bestiaryDropLookup.ts` with zero-import 84-entry `BESTIARY_TARGET_RECORDS` verified 1:1 by recursive `audit-data.mjs`; kept all 4 `role="tabpanel"` wrappers mounted with `hidden`; added Ch. 8 redaction rules + `SpoilerText` `spoilerSafe`/`allowReveal` props; added one-click `Reset Filters`; updated pagination to `60` + `"Show More"`; switched Arsenal tablist to `grid-cols-2 sm:grid-cols-4` and `<sm` brand to `Type-0`. |

---

## T2-03 Independent Multi-Pass Review (`ReviewType0T203` — Rubicus Bestiary & Ch. 2 `step-03`/`step-05` Deepening)

| ID | Severity | Location | Finding | Resolution |
|---|---|---|---|---|
| **T203-01** | **Critical** | `entryBodies.tsx:84,92,99`, `rubicusBestiary.ts:632` | `BestiaryDossierBody` rendered `affinities`, `sightWindow`, and `statusImmunities` raw without `<SpoilerText>`, exposing `"Machina’s Struggle"` in Spoiler-Safe DOM. | Wrapped all three fields in `<SpoilerText>` in `entryBodies.tsx` and rewrote `best-38.affinities` to `"Ch. 7 Code Crimson"`. |
| **T203-02** | **High** | `rubicusBestiary.ts:139-147`, `campaignWalkthrough.ts:425,437,570,577` | `best-07` (`Sniper`) was linked in Ch. 2 (`step-03`/`step-05`) even though Rubicus #07 spawns exclusively in NG+ Ch. 3 Code Crimson (`1` base HP, neutral ×1.0, 0 Phantoma); Ch. 2 balcony riflemen are regular `Imperial Troopers` (`best-01`). | Restored `best-07` NG+ exclusivity & neutral stats, removed `'best-07'` from `step-03`/`step-05`, and renamed `"balcony Snipers"` to `"balcony riflemen"`. |
| **T203-03** | **High** | `rubicusBestiary.ts:972-975`, `arsenalAndShops.ts:5281` | Inverted `Pretty Pelt` drop rule claiming `Lesser Coeurl (Leader)` dropped it instead of regular `Lesser Coeurls` surrendering 100% after room Leader defeat. | Corrected both files to instruct defeating the room Leader first (Corsi Cave Area 6/8) and searching surrendered regular `Lesser Coeurls`. |
| **T203-04** | **High** | `campaignWalkthrough.ts:570` | `step-05` (Ch. 2) told PT1 players to cast `Fire BOM`, which does not unlock until Ch. 3 FT2 (`FRMG-101`). | Changed to `Blizzard BOM or Fire RF/SHG`. |
| **T203-05** | **High** | `rubicusBestiary.ts:293-294,343-344`, `campaignWalkthrough.ts:185,2578` | Ch. 8 Milites Chapel called the two `Unidentified MA` bosses (`best-18` + `best-20`) `"Overclocked Helldivers"`, bleeding Ch. 8 & Wind ×1.3 onto `best-17` (`Helldiver`). | Updated Milites Chapel route & `step-31` `linkedBestiaryIds` (`best-18`, `best-20`), fixed `best-17` to Ch. 6 + neutral Wind, and clarified `best-20` vs. `#19`. |
| **T203-06..10** | **Medium** | `campaignWalkthrough.ts`, `collectiblesAndEndgame.ts`, `RubicusBestiaryView.tsx`, `search.ts`, `rubicusBestiary.ts` | Area 1/3 Trooper counts (`3`/`4`), missing Nazuna trigger steps (talk twice + follow southwest), `step-06` duplicate-buy risk after 0h town stops, `NON_RUBICUS_ENCOUNTERS` not filtered by local/global search, and 13+ voice polish (early crystal/spell glosses, `"poise"`, raw resistance integers, `"Compendium"`). | Fixed all counts, Nazuna steps, `step-06` wording, local + global `NON_RUBICUS_ENCOUNTERS` search/filtering, and plain 13+ English (`audit-player-voice --check` = **0 candidates**). |
| **T203-11..13** | **Low** | `rubicusBestiary.ts`, `RubicusBestiaryView.tsx` | Double-redaction on `NG+ Chapter 7 Code Crimson (Machina’s Struggle)`, `Balberith` → `Baalberith` spelling drift on `best-32`, and unnamed `<section>` landmark on Non-Rubicus section. | Removed redundant prefix before `Machina’s Struggle` (`best-38`, `persona-01`, `nonrub-03`), fixed `Baalberith`, and added `aria-labelledby="non-rubicus-heading"`. |

---

## Final Automated Verification Telemetry (Post-Final-Edit, Exit Code 0)
- `npm run typecheck` (`tsc -b`): **0 errors**
- `npm run lint` (`eslint .`): **0 errors, 0 warnings**
- `npm test` (`vitest run` v5.1.2): **3 test files, 32/32 passed**
- `npm run audit:data`: **PASSED** (`81+3` Rubicus, `224` weapons `16×14`, `253` accessories [`48` tomes] + `2` unobtainable, `60` spells [`44+16`], `123` items across 8 categories [100% drop parity], `23` concrete shops [`390` rows, `0` placeholders], `416/800` trackables 100% labeled & linked, recursive chunk isolation, strict CSP/DOM-sink & Firestore lockstep)
- `npm run audit:missables`: **PASSED**
- `npm run audit:search`: **PASSED** (`safe=1116`, `full=1116`, `0` spoiler leaks, `53` relevance queries, `4` top-1 tie-breaks & `"2x exp"` folding verified)
- `node ff-guides-orchestration/scripts/audit-player-voice.mjs --check FFType0-Guide`: **PASSED (0 copy candidates)**
- `npm run build` (Vite 6.4.6): **`dist/assets/index-*.js` = `157.63 kB` (`42.63 kB` gzip)**, lazy **`dist/assets/rubicusBestiary-*.js` = `72.27 kB` (`19.56 kB` gzip)**, `dist/404.html` copied.
