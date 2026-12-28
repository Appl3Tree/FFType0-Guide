# Final Fantasy Type-0 HD — Bespoke Design & Engineering Specification

**Repository:** `FFType0-Guide`  
**`VITE_GUIDE_SLUG`:** `ff-type-0`  
**Vite Base Path:** `/FFType0-Guide/`  
**Target Editions:** PC (Steam, 49 Achievements) · PS4 (50 Trophies w/ Platinum) · Xbox One (49 Achievements / 1,000G)

---

## 1. Bespoke Visual Identity — Orience Military-Academy Crimson Codex
- **Atmosphere:** Dominion of Rubrum classified tactical briefing binder & Class Zero Crimson Codex dossier — sharp 2px architectural plates, Vermilion Bird crimson command stripes, cadet brass typography accents, and monospace clock/telemetry readouts.
- **Themes:**
  - **Dark Default (`Akademeia War Room Obsidian`):** `#0c0d11` ground, `#14161d` dossier plates, `#1b1e28` elevated strips, `#d93848` Vermilion Crimson, `#d4a246` Cadet Brass, `#689cd2` Militesi Steel, `#3ab38a` Phantoma Emerald.
  - **Light Mode (`Rubrum Classified Archive Parchment`):** `#efe8da` ground, `#f9f5ec` dossier plates, `#9f1b28` Vermilion Ink, `#8a5e10` Brass Ink, `#274f78` Steel, `#17694f` Crystal Emerald.
  - **WCAG AA Compliance:** `--border-control` (`#6e758d` dark / `#786a52` light) achieves `>= 3.5:1` non-text contrast on every surface; zero `backdrop-filter` on content containers.
- **Typography (Self-Hosted `@fontsource`):**
  - Headings: `Cinzel` (`font-codex`)
  - Body / UI: `IBM Plex Sans` (`font-sans`)
  - Timers / Levels / Stats: `IBM Plex Mono` (`font-mono`)
- **Navigation Paradigm (Distinct from Prior Waves):**
  - **Persistent Left-Docked Vertical Akademeia Command Rail (`252px` on `lg+`)** featuring Vermilion Bird Crest SVG, Dual-Track Progress Meters (`Platform 100%` vs `True 100% Perfect`), 7 primary tactical dossier sections, and Quick Chapter Jump.
  - **Slim Top Tactical Utility Bar:** Global Search (`Ctrl+K`), Spoiler-Safe toggle (`ON` by default), Cloud Sync (`Save & Sync`), Backup & Restore, Light/Dark Theme toggle, and `<lg` slide-over Tactical Drawer (`#t0-command-drawer`).

---

## 2. Seven Core Views & Zero-Redirect Walkthrough Architecture
1. **`CommandHubView.tsx` (`hub`):** Dual-track Completion Ledger (Platform Platinum/1,000G vs True 100% Perfect), Critical Cutoff Alerts (Ch. 7 before *Capturing the Imperial Capital*, Ch. 8 4 PT1-mandatory Rubicus scenes, *Setzer* Silent Key window, 6h Free Time Chocobo breeding rule), Quick Resume Bookmark, and `MultiPlaythroughBranchSvg` (PT1 → PT2 Code Crimson/Finis → PT3 True Gilgamesh/l'Cie Mode).
2. **`CampaignWalkthroughView.tsx` (`walkthrough`):** Sequential **Chapters 1–8** walkthrough (**32 steps** covering all **13 Primary Story Missions**, **6 NG+ Code Crimson replacements**, **11 Free Time Breaks** with exact `Xd 12h = Nh` hour conversions, and Ch. 8 Finale) with **zero-redirect inline collapsible `<details>` dossiers** for that step's Boss/Enemy Bestiary, Free Time NPC Events/Lectures, Tasks, Expert Trials, l'Cie Crystals, Eidolons, and Trophies.
3. **`FreeTimePlannerView.tsx` (`freetime`):** Interactive **Akademeia Free Time Hour-Budget Planner** (`6h / 12h / 24h / 48h / 48h / 12h / 8h / 60h / 60h / 0h / 96h / 72h / 0h`), `FreeTimeClockBudgetSvg`, plus tabbed checklists for all **20 Expert Trials**, **77 Tasks** (`58 Akademeia + 2 Ingram + 17 Town`), **60 Moglin Lectures** (`30 PT1 + 30 NG+`), **5 Class Zero Recruits**, **Kazusa (Part 1+2)**, and **Emina (8 gifts / 42k Gil cheapest route)**.
4. **`CrystalsEidolonsView.tsx` (`collectibles`):** All **43 l'Cie Crystals** (spoiler-safe `#42/#43`), all **22 Permanent Unlockable Eidolons** across 6 classes (Bahamut ZERO flagged scripted-only), **Airship *Setzer* Silent Key** guide, **Tower of Agito** 6-chamber Lv. 128 breakdown, **Chocobo Breeding** Master chain, **Knowing Tags** Class Eight Moogle turn-in tiers, **HD Solo SPP / SP Rank Ladder** (`120k God SP Crystal / 150k Ultima`), and `ChocoboAndEndgameSvg`.
5. **`RubicusBestiaryView.tsx` (`bestiary`):** Open & searchable by default **81-Entry Rubicus Enemy Compendium** (+ `Lookup Only` Historical Personae bosses: Gilgamesh / True 8-Armed Gilgamesh, Nimbus, Qun'mi) with separated Damage Affinities, Status Immunities, Breaksight/Killsight %, Drops/Phantoma, Tactics, and checkable Rubicus progress (`best-01..best-81`).
6. **`ArsenalAndShopsView.tsx` (`arsenal`):** Tabbed encyclopedia for all **14 Class Zero Cadets & Key Weapons** (200-KS Armory, 300-KS 2× EXP SPP, Finis Armory, checkable PT3 True Gilgamesh **14 Ultimate Weapons**), **Accessories & SP Rank Ladder**, **Altocrystarium Magic (44 permanent + 16 temporary SP Class = 60) & 29 Phantoma Types**, and **Consumables / 18 Monster Spoils / Orience Shops** with clickable `"Dropped By"` Bestiary cross-links via isolated `bestiaryDropLookup.ts`.
7. **`TrophiesView.tsx` (`trophies`):** Platform-scoped **50 PS4 Trophies / 49 Xbox One (`1,000G`) / 49 Steam Achievements** with Ch. 7 Mission 2 cutoff filter (`12` urgent achievements), one-click view/step jumps, Platform-vs-True-100% comparison, and HD-vs-PSP caveats.

---

## 3. Data Schema, Trackable IDs (`416`) & Security Contract
- **Zero-import `src/data/progressIds.ts`:** Exports `416` trackable IDs (`32` steps, `20` trials, `77` tasks, `60` lectures, `5` recruits, `4` Ch. 8 PT1 scenes, `43` l'Cie Crystals, `22` Eidolons, `14` Ultimate Weapons, `8` endgame milestones, `81` Rubicus bestiary entries, `50` achievements).
- **Storage & Firestore Rules Lockstep:** `schemaVersion: 2`, `guideSlug: 'ff-type-0'`, `MAX_CHECKED_KEYS = 800`, `joined.size() <= 26000`, strict `VALID_TRACKABLE_ID_SET` allowlist, prototype-pollution guards, offline sign-out `lastSyncedBase` retention, and strict `style-src 'self'` production CSP.
- **Performance Budget:** Core entry `dist/assets/index-*.js <= 150 kB`, zero runtime catalog imports in `App.tsx`, `CommandHubView.tsx`, or `entryBodies.tsx`, and strict chunk isolation for `ArsenalAndShopsView.tsx`.
