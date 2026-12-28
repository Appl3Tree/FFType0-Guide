# Final Fantasy Type-0 HD — Automated & Browser QA Report

## 1. Automated Verification Results (Post-Final-Edit, Exit Code 0)
- **`npm run typecheck` (`tsc -b`):** Passed — **0 errors**.
- **`npm run lint` (`eslint .`):** Passed — **0 errors, 0 warnings**.
- **`npm test` (`vitest run` v5.1.2):** Passed — **2 test files, 26/26 tests passed**:
  - `tests/storage.test.ts` — 1:1 `firestore.rules` lockstep (`ff-type-0`, `schemaVersion == 2`, `c.size() <= 800`, `joined.size() <= 26000`, 14 note keys, 8 watchpoints), 416-ID `VALID_TRACKABLE_ID_SET` allowlist guard, BiDi/control-char stripping, prototype-pollution guards, backup export/import round-trip, and spoiler redaction.
  - `tests/syncEngine.test.ts` — optimistic concurrency sync, 3-way merge, offline sign-out `lastSyncedBase` retention (including full-clear reset), **`SEC-01`** concurrent `drainCloudWrites()` awaiting in-flight write, and **`SEC-04`** `hasLocalDataToPreserve()` preventing phantom `:uid:` leakage on unloaded sign-out.
- **`npm run audit:data`:** Passed — `8 chapters, 8 watchpoints, 32 steps, 12 breaks, 20 trials, 77 tasks (58/2/17), 60 lectures (30/30), 5 recruits, 4 Ch.8 scenes, 43 crystals, 22 eidolons (6 classes), 8 endgame, 81+3 Rubicus, 14 cadets, 48 accessories, 60 spells (44+16), 18 spoils (100% drop parity), 23 shops, 50 achievements (1000G; 12 Ch.7 cutoff), 416/800 trackables (100% labeled & linked)`, strict CSP/DOM-sink scan, chunk isolation, `index.html` 43-crystal check, and `firestore.rules` lockstep verified.
- **`npm run audit:missables`:** Passed — all 8 watchpoints, Ch. 7 Mission 2 cutoff banner, 12 Ch. 7 cutoff trophies, 4 PT1-mandatory Ch. 8 Rubicus scenes, *Setzer* via *Operation Homecoming* + Sakuya order, 43-vs-44 crystal correction, repeatable Class Eight Moogle Knowing Tags, 6h Free Time Chocobo breeding, Bahamut ZERO scripted-only rule, PT3 True Gilgamesh minimum, HD 120k/150k SPP, Kazusa/Emina Secret Ending myth clarification, Ch. 7 168h/144h math & 7 missable tasks verified.
- **`npm run audit:search`:** Passed — `safe=609 items (0 spoiler leaks, guarded terms intact), full=609 items, 6 target views, 8-chapter empty jump & 28 relevance queries verified`.
- **`npm audit --omit=dev --audit-level=moderate` & `npm audit --audit-level=high`:** Passed — **0 vulnerabilities**.
- **`npm run build`:** Passed — `dist/404.html` SPA fallback copied, `assetsInlineLimit: 0`, strict `style-src 'self'` CSP, `public/favicon.svg` bundled.

## 2. Production Bundle & Lazy Chunk Isolation
- **`dist/assets/index-Bx0qYMDz.js`:** **130.70 kB** (`34.79 kB` gzip) — strictly within `<= 150 kB` budget (zero heavy catalog imports).
- **`dist/assets/entryBodies-*.js`:** Zero runtime catalog imports.
- **`dist/assets/ArsenalAndShopsView-*.js`:** Strictly isolated via `bestiaryDropLookup.ts` (`arsenalAndShops` + `rubicusBestiary` only).
- **`dist/assets/firebase-BTKzbK67.js`:** **328.49 kB** (`72.62 kB` gzip) — strictly dynamic-imported on demand.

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
- **Interactive Akademeia Free Time Slot Calculator:** Focused break `<select>`, added 5 Expert Trials (`60h`) exceeding break hours, and confirmed live crimson `role="alert"` over-budget warning.
- **Monster Spoil `"Dropped By"` → Rubicus Bestiary Jump:** Clicked `Tonberry` drop chip in `Arsenal & Shops`, landed directly on focused `#best-76` (`Tonberry`) in `Rubicus Bestiary`, and toggled its Rubicus checkbox.
- **Diacritic Search (`P5-1`):** Typed `"meroe"` in `Trophies & Editions` and verified exact match on `#ach-44` (*The Great Liberator*, containing `"Meroë"`).
- **Reload Persistence & Backup Round-Trip:** Checked `#best-76`, `#crys-01`, `#ach-44`, reloaded the page, verified persistence, copied exported backup text, appended `eid-01`, clicked `Restore Pasted Backup` (`"Restored 4 completed items and 0 saved notes."`), and confirmed Hub updated live to `Crystals 1/43`, `Eidolons 1/22`, `Rubicus 1/81`, `4/415 (1%)`.
- **Post-`inert` & `<Suspense>` Overlay Focus Restoration:** Verified live in Chromium that pressing `Escape` restores focus directly back to `#best-76` (after first lazy `Ctrl+K` Command Palette open), `Save & Sync` button (after Auth modal), `Backup & Restore Progress` button (after Backup modal), `Dossier` trigger (`aria-controls="t0-command-drawer"` after mobile drawer `Escape`), and active desktop rail item `00Command Hub` (`aria-current="page"`, body scroll unlocked) after `390px -> 1440px` resize.
- **Custom Inline SVG Visual Inspection:** Visually inspected centered screenshots of all 3 schematic SVGs (`MultiPlaythroughBranchSvg`, `FreeTimeClockBudgetSvg`, `ChocoboAndEndgameSvg`) in Dark & Light themes — verified spoiler-safe copy, generous margins, zero clipping, zero text overlap, and crisp contrast.
