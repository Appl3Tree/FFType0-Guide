# Final Fantasy Type-0 HD — Automated & Browser QA Report

## 1. Automated Verification Results (Post-Final-Edit, Exit Code 0)
- **`npm run typecheck` (`tsc -b`):** Passed — **0 errors**.
- **`npm run lint` (`eslint .`):** Passed — **0 errors, 0 warnings**.
- **`npm test` (`vitest run` v5.1.2):** Passed — **2 test files, 26/26 tests passed**:
  - `tests/storage.test.ts` — 1:1 `firestore.rules` lockstep (`ff-type-0`, `schemaVersion == 2`, `c.size() <= 800`, `joined.size() <= 26000`, 14 note keys, 8 watchpoints), 416-ID `VALID_TRACKABLE_ID_SET` allowlist guard, BiDi/control-char stripping, prototype-pollution guards, backup export/import round-trip, and spoiler redaction.
  - `tests/syncEngine.test.ts` — optimistic concurrency sync, 3-way merge, offline sign-out `lastSyncedBase` retention (including full-clear reset), **`SEC-01`** concurrent `drainCloudWrites()` awaiting in-flight write, and **`SEC-04`** `hasLocalDataToPreserve()` preventing phantom `:uid:` leakage on unloaded sign-out.
- **`npm run audit:data`:** Passed — `8 chapters, 8 watchpoints, 32 steps, 12 breaks, 20 trials, 77 tasks (58/2/17), 60 lectures (30/30), 5 recruits, 4 Ch.8 scenes, 43 crystals, 22 eidolons (6 classes), 8 endgame, 81+3 Rubicus, 14 cadets, 224 weapons (16×14), 253 accessories (48 tomes) + 2 unobtainable, 60 spells (44+16), 123 items (8 categories; 100% drop parity), 23 concrete shops (390 rows, 0 placeholders), 50 achievements (1000G; 12 Ch.7 cutoff), 416/800 trackables (100% labeled & linked)`, recursive chunk isolation (`bestiaryDropLookup.ts` & `textSearch.ts` zero-import), strict CSP/DOM-sink scan, `index.html` 43-crystal check, and `firestore.rules` lockstep verified.
- **`npm run audit:missables`:** Passed — all 8 watchpoints, Ch. 7 Mission 2 cutoff banner, 12 Ch. 7 cutoff trophies, 4 PT1-mandatory Ch. 8 Rubicus scenes, *Setzer* via *Operation Homecoming* + Sakuya order, 43-vs-44 crystal correction, repeatable Class Eight Moogle Knowing Tags, 6h Free Time Chocobo breeding, Bahamut ZERO scripted-only rule, PT3 True Gilgamesh minimum, HD 120k/150k SPP, Kazusa/Emina Secret Ending myth clarification, Ch. 7 168h/144h math & 7 missable tasks verified.
- **`npm run audit:search`:** Passed — `safe=1116 items (0 spoiler leaks, guarded terms intact), full=1116 items, 6 target views, 8-chapter empty jump, 42 relevance queries, 4 top-1 tie-breaks & "2x exp" folding verified`.
- **`npm audit --omit=dev --audit-level=moderate` & `npm audit --audit-level=high`:** Passed — **0 vulnerabilities**.
- **`npm run build`:** Passed — `dist/404.html` SPA fallback copied, `assetsInlineLimit: 0`, strict `style-src 'self'` CSP, `public/favicon.svg` bundled.

## 2. Production Bundle & Lazy Chunk Isolation
- **`dist/assets/index-*.js`:** **132.05 kB** (`35.08 kB` gzip) — strictly within `<= 150 kB` & `<= 45 kB` gzip budget (zero heavy catalog imports).
- **`dist/assets/entryBodies-*.js`:** Zero runtime catalog imports.
- **`dist/assets/ArsenalAndShopsView-*.js`:** Strictly isolated via zero-import `bestiaryDropLookup.ts` and `textSearch.ts` — verified via live Chromium network requests to **never** fetch `rubicusBestiary-*.js` on load.
- **`dist/assets/firebase-*.js`:** **328.49 kB** (`72.62 kB` gzip) — strictly dynamic-imported on demand.

## 3. Real Headless Chromium Browser QA (`vite preview`)
Tested against production build (`http://127.0.0.1:4178/FFType0-Guide/`) across all three target viewports in both **Akademeia War Room (Dark Default)** and **Rubrum Classified Archive (Light)** themes:

| Viewport | Width × Height | Overflow-X | Live `[style]` Nodes | Visible `<h1>` | Console / Page / Network Errors |
| --- | --- | --- | --- | --- | --- |
| Desktop (Dark & Light) | `1440 × 900` | `false` (`scrollWidth === 1440`) | `0` | `1` | `0 / 0 / 0` |
| Tablet (Light) | `768 × 1024` | `false` (`scrollWidth === 768`) | `0` | `1` | `0 / 0 / 0` |
| Mobile (Light) | `390 × 844` | `false` (`scrollWidth === 390`) | `0` | `1` | `0 / 0 / 0` |

### Verified Interactive Flows & Open-State Visual Inspections
- **Unified Dual-Track Hub Telemetry:** Verified Left Command Rail and Command Hub Platform 100% card both report `0/49 (0%)` initially and `1/49 (2%)` after checking `ach-44`, alongside `4/415 (1%)` True 100% Perfect.
- **Zero-Redirect Story Walkthrough (Ch. 8):** Expanded inline `<details>` dossiers inside Chapter 8 without leaving the walkthrough, confirming spoiler-safe titles and PT1-mandatory Rubicus warnings.
- **Interactive Akademeia Free Time Slot Calculator & Native `<select>` QA (Dark + Light):** Physically clicked open both `<select>` controls (`FreeTimePlannerView` break selector and `TrophiesView` platform selector) in both Dark and Light modes, verifying `color-scheme: dark`/`light`, `select option` theme colors (`rgb(20, 22, 29)` / `rgb(242, 236, 225)` dark; `rgb(249, 245, 236)` / `rgb(23, 21, 26)` light), zero `backdrop-filter` occlusion, off-screen `iframe[src*='/__/auth/iframe']` CSP hiding rule, and live crimson `role="alert"` over-budget warning when adding 5 Expert Trials (`60h`).
- **Monster Spoil `"Dropped By"` → Rubicus Bestiary Jump:** Clicked `Tonberry` drop chip in `Arsenal & Shops`, landed directly on focused `#best-76` (`Tonberry`) in `Rubicus Bestiary`, and toggled its Rubicus checkbox.
- **Diacritic Search (`P5-1`):** Typed `"meroe"` in `Trophies & Editions` and verified exact match on `#ach-44` (*The Great Liberator*, containing `"Meroë"`).
- **Reload Persistence & Backup Round-Trip:** Checked `#best-76`, `#crys-01`, `#ach-44`, reloaded the page, verified persistence, copied exported backup text, appended `eid-01`, clicked `Restore Pasted Backup` (`"Restored 4 completed items and 0 saved notes."`), and confirmed Hub updated live to `Crystals 1/43`, `Eidolons 1/22`, `Rubicus 1/81`, `4/415 (1%)`.
- **Post-`inert` & `<Suspense>` Overlay Focus Restoration:** Verified live in Chromium that pressing `Escape` restores focus directly back to `#best-76` (after first lazy `Ctrl+K` Command Palette open), `Save & Sync` button (after Auth modal), `Backup & Restore Progress` button (after Backup modal), `Dossier` trigger (`aria-controls="t0-command-drawer"` after mobile drawer `Escape`), and active desktop rail item `00Command Hub` (`aria-current="page"`, body scroll unlocked) after `390px -> 1440px` resize.
- **Full Reference Encyclopedia & Chunk Isolation QA:** Verified in live Chromium that opening `Arsenal & Shops` never requests `rubicusBestiary-*.js`; all 4 ARIA `role="tab"` `aria-controls` resolve to mounted `role="tabpanel"` nodes; `Spoiler-Safe: ON` hides `Invasion of the Rursus`/`Pandæmonium`; `"2x exp"` matches all 14 Double-EXP weapons; `"Fire Tome"` matches 13 Fire Tomes; non-first-page `Ctrl+K` jump to `#wpn-207` auto-expands pagination and reveals `"Machina's Struggle"` via its per-item `Reveal spoiler` button; `Ctrl+K` `"Atra's Shop"` auto-expands `#shop-iscah` to all 31 concrete rows and clicking `Amulet of Mwynn` jumps directly to `#acc-211`; `Ferrum Medica` has 0 fabricated enemy chips; one-click `44px` `Reset Filters` clears zero-match states cleanly; accessibility tree (`ariaSnapshot`) confirms exactly **1** `heading [level=1]` at `1440×900`, `768×1024`, and `390×844`; and `390px` mobile 2×2 Arsenal tab grid & header render without clipping or overflow.
- **Custom Inline SVG Visual Inspection:** Visually inspected centered screenshots of all 3 schematic SVGs (`MultiPlaythroughBranchSvg`, `FreeTimeClockBudgetSvg`, `ChocoboAndEndgameSvg`) in Dark & Light themes — verified spoiler-safe copy, generous margins, zero clipping, zero text overlap, and crisp contrast.

## 4. T2-03 Follow-Up Verification (Complete Rubicus Bestiary & Ch. 2 `step-03`/`step-05` Deepening)
- **Automated Suite:** `typecheck` (0 errors), `lint` (0 errors/warnings), `vitest run` (**3 files, 32/32 passed**), `audit:data` (PASS), `audit:missables` (PASS), `audit:search` (**PASS — 1,116 safe/full items, 53 relevance queries, 0 spoiler leaks**), `audit-player-voice --check` (**0 copy candidates**), `build` (PASS — `rubicusBestiary-*.js` cleanly code-split at `72.27 kB` / `19.56 kB` gzip).
- **4-Viewport Headless Chromium QA (`1440×900`, `1024×768`, `768×1024`, `390×844`):** Verified zero horizontal overflow (`scrollWidth === innerWidth`), `h1Count === 1`, **0 console errors**, **0 page errors**, and **0 failed network requests** across both Walkthrough and Rubicus Bestiary views (Dark & Light themes visually inspected via screenshots).
- **Interactive Checks Verified Live:**
  - Bestiary search for `"Golem"` in Spoiler-Safe mode confirmed zero `"Machina’s Struggle"` DOM leak and zero double-redaction (`NG+ Chapter 7 Code Crimson Mission`).
  - Bestiary search for `"Glasya Labolas"` matched `#best-56` (`Wendigo`), `"Five-Star Dragon"` matched `#nonrub-02` with live status `"No Rubicus entries match; showing 1 non-Rubicus battlefield encounter below"`, and `"Bosses Only"` hid non-Rubicus cards cleanly.
  - Global Command Palette `"Juggernaut"` navigated directly to `#best-55` (`Diceratops`).
  - Chapter 2 `step-03` & `step-05` `<details>` route & bestiary disclosures verified all 5 route stages, both mutually exclusive Area 5 SOs (`Ferric Ring` + `Iron Bangle`), corrected Area 1/3 Trooper counts (`3`/`4`), Nazuna's full trigger sequence, `Blizzard BOM or Fire RF/SHG` (no Ch. 2 `Fire BOM` anachronism), `Nymurod`/`Shock Trooper` inline links (zero `#07`/`#12` leaks), and checkbox reload persistence (`false` → `true` after reload).
