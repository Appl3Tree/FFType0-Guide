import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const sourceRoot = new URL('../src/', import.meta.url);
const srcDir = fileURLToPath(sourceRoot);

async function loadGuide(entries) {
  const { outputFiles } = await build({
    stdin: {
      contents: entries.map((entry) => `export * from './${entry}.ts';`).join('\n'),
      resolveDir: srcDir,
      loader: 'ts',
    },
    bundle: true,
    write: false,
    platform: 'node',
    format: 'esm',
    logLevel: 'silent',
  });
  return import(
    `data:text/javascript;base64,${Buffer.from(outputFiles[0].contents).toString('base64')}`
  );
}

function createAudit(name) {
  const errors = [];
  function check(condition, message) {
    if (!condition) errors.push(message);
  }
  function finish(summary) {
    if (errors.length) {
      console.error(
        `${name} failed (${errors.length}):\n${errors.map((error) => `- ${error}`).join('\n')}`,
      );
      process.exitCode = 1;
    } else {
      console.log(`${name} passed: ${summary}`);
    }
  }
  return { check, finish };
}

const { check, finish } = createAudit('audit-search');

const guide = await loadGuide([
  'lib/search',
  'data/chapterMeta',
  'data/campaignWalkthrough',
  'data/freeTimeAndTasks',
  'data/collectiblesAndEndgame',
  'data/rubicusBestiary',
  'data/arsenalAndShops',
  'data/trophiesAndEditions',
]);

const safe = guide.getSearchIndex(true);
const full = guide.getSearchIndex(false);

// Memoization check
check(guide.getSearchIndex(true) === safe, 'getSearchIndex(true) must be memoized');
check(guide.getSearchIndex(false) === full, 'getSearchIndex(false) must be memoized');

const validViews = new Set([
  'walkthrough',
  'freetime',
  'collectibles',
  'bestiary',
  'arsenal',
  'trophies',
]);

const validAnchorsByView = {
  walkthrough: new Set(guide.CAMPAIGN_WALKTHROUGH.map((s) => s.id)),
  freetime: new Set([
    ...guide.EXPERT_TRIALS.map((t) => t.id),
    ...guide.TASKS.map((t) => t.id),
    ...guide.MOGLIN_LECTURES.map((l) => l.id),
    ...guide.CLASS_ZERO_RECRUITS.map((r) => r.id),
    ...guide.CH8_MISSABLE_SCENES.map((s) => s.id),
  ]),
  collectibles: new Set([
    ...guide.LCIE_CRYSTALS.map((c) => c.id),
    ...guide.EIDOLONS.map((e) => e.id),
    ...guide.ENDGAME_MILESTONES.map((e) => e.id),
  ]),
  bestiary: new Set(guide.RUBICUS_BESTIARY.map((b) => b.id)),
  arsenal: new Set([
    ...guide.CADET_WEAPON_PROFILES.map((c) => c.id),
    ...guide.WEAPONS.map((w) => w.id),
    ...guide.ACCESSORIES.map((a) => a.id),
    ...guide.ALTOCRYSTARIUM_SPELLS.map((s) => s.id),
    ...guide.PHANTOMA_CATALOG.map((p) => p.id),
    ...guide.CONSUMABLES_AND_SPOILS.map((i) => i.id),
    ...guide.ORIENCE_SHOPS.map((s) => s.id),
  ]),
  trophies: new Set(guide.TYPE0_ACHIEVEMENTS.map((a) => a.id)),
};

const expectedKindCounts = {
  Chapter: 8,
  'Walkthrough Step': 32,
  'Expert Trial': 20,
  Task: 77,
  'Moglin Lecture': 60,
  Recruit: 5,
  'Ch. 8 Missable': 4,
  "l'Cie Crystal": 43,
  Eidolon: 22,
  Endgame: 8,
  'Rubicus Bestiary': 84,
  'Cadet & Weapon': 14,
  Weapon: 224,
  Accessory: 253,
  'Altocrystarium Spell': 60,
  Phantoma: 6,
  'Item & Spoil': 123,
  Shop: 23,
  'Trophy / Achievement': 50,
};
const EXPECTED_TOTAL = Object.values(expectedKindCounts).reduce((a, b) => a + b, 0); // 1116

// =========================================================================
// 1. Structure, Exact Totals (>= 1,000), All 6 Target Views & Valid Anchors
// =========================================================================
for (const [mode, index] of [
  ['safe', safe],
  ['full', full],
]) {
  check(
    index.length >= 1000 && index.length === EXPECTED_TOTAL,
    `[${mode}] Expected exact ${EXPECTED_TOTAL} (>= 1000) search items, got ${index.length}`,
  );

  for (const [kind, expectedCount] of Object.entries(expectedKindCounts)) {
    const actualCount = index.filter((item) => item.kind === kind).length;
    check(
      actualCount === expectedCount,
      `[${mode}] Expected ${expectedCount} "${kind}" items, got ${actualCount}`,
    );
  }

  const seenIds = new Set();
  const coveredViews = new Set();
  for (const item of index) {
    check(
      Boolean(item.id && item.kind && item.title && item.subtitle && item.keywords),
      `[${mode}] Incomplete search item "${item.id}"`,
    );
    check(
      validViews.has(item.targetView),
      `[${mode}] Invalid targetView "${item.targetView}" on "${item.id}"`,
    );
    check(!seenIds.has(item.id), `[${mode}] Duplicate search ID "${item.id}"`);
    seenIds.add(item.id);
    coveredViews.add(item.targetView);

    if (item.kind === 'Chapter') {
      check(
        typeof item.targetChapter === 'number' &&
          item.targetChapter >= 1 &&
          item.targetChapter <= 8,
        `[${mode}] Chapter item "${item.id}" must set targetChapter 1..8`,
      );
    } else {
      check(
        Boolean(item.targetAnchorId && validAnchorsByView[item.targetView]?.has(item.targetAnchorId)),
        `[${mode}] Invalid anchor "${item.targetAnchorId}" for view "${item.targetView}" on "${item.id}"`,
      );
    }
  }

  for (const v of validViews) {
    check(coveredViews.has(v), `[${mode}] Missing search coverage for view "${v}"`);
  }
}

// =========================================================================
// 2. ZERO Spoiler Leaks in getSearchIndex(true)
// =========================================================================
const normalize = (value) =>
  String(value ?? '')
    .normalize('NFC')
    .replace(/[’‘]/g, "'")
    .replace(/[‐‑–—]/g, '-');

const spoilerLeakPatterns = [
  [/\bRurs(?:an|us)\s+Arbiter\b/i, 'Rursan Arbiter'],
  [/\bRursan\s+Reaver/i, 'Rursan Reaver'],
  [/\bNox\s+Suzaku\b/i, 'Nox Suzaku'],
  [/\bMachina's\s+Struggle\b/i, "Machina's Struggle"],
  [/\bRem's\s+Crystal\b/i, "Rem's Crystal"],
  [/\bl'Cie\s+Rem\b/i, "l'Cie Rem"],
  [/\bMachina's\s+Crystal\b/i, "Machina's Crystal"],
  [/\bl'Cie\s+Machina\b/i, "l'Cie Machina"],
  [/\bChapter\s+of\s+Truth\b/i, 'Chapter of Truth'],
  [/\bChapter\s+of\s+Darkness\b/i, 'Chapter of Darkness'],
  [/\bTempus\s+Finis\b/i, 'Tempus Finis'],
  [/\bVerdict:\s*Finis\b/i, 'Verdict: Finis'],
  [/\bInvasion\s+of\s+the\s+Rursus\b/i, 'Invasion of the Rursus'],
  [/\bPand(?:ae|æ)monium\b/i, 'Pandæmonium'],
  [/\bBecome\s+l['’]Cie\b/i, "Become l'Cie"],
  [/\bCid's\s+Crucibles?\b/i, "Cid's Crucible"],
  [/\bIce\s+Reaper\s+Resurrected\b/i, 'Ice Reaper Resurrected'],
];

for (const item of safe) {
  const combined = normalize(`${item.title} ${item.subtitle} ${item.keywords}`);
  for (const [pat, label] of spoilerLeakPatterns) {
    check(
      !pat.test(combined),
      `Spoiler leak (${label}) in safe search item "${item.id}" (${item.title})`,
    );
  }
}

// =========================================================================
// 3. Guarded Non-Spoiler Terms Preserved in Safe Mode & Unredacted Terms in Full Mode
// =========================================================================
const safeCorpus = normalize(safe.map((i) => `${i.title} ${i.subtitle} ${i.keywords}`).join('\n'));
for (const preserved of [
  'Class Zero',
  'Machina',
  'Rem',
  'Gilgamesh',
  'Setzer',
  'Operation Homecoming',
  'Ultima',
  'Bahamut',
  'Tonberry',
  'Agito Insignia',
  'Knowing Tag',
]) {
  check(safeCorpus.includes(preserved), `Safe search index MUST preserve "${preserved}"`);
}

const fullCorpus = normalize(
  full.map((i) => `${i.title} ${i.subtitle} ${i.keywords}`).join('\n'),
).toLowerCase();
for (const expected of [
  'rursan arbiter',
  'rursan reaver',
  'nox suzaku',
  "machina's struggle",
  "rem's crystal",
  "machina's crystal",
  'tempus finis',
  'verdict: finis',
]) {
  check(
    fullCorpus.includes(expected),
    `Full search index missing unredacted late-game term "${expected}"`,
  );
}

// =========================================================================
// 4. Empty Query Quick Chapter Jump (All 8 Chapters)
// =========================================================================
const emptyRes = guide.runSearchWithTotal(safe, '', 40);
check(
  emptyRes.total === 8 &&
    emptyRes.items.length === 8 &&
    emptyRes.items.every((item, idx) => item.kind === 'Chapter' && item.targetChapter === idx + 1),
  `Empty query must return all 8 Chapters in order, got total=${emptyRes.total}`,
);

// =========================================================================
// 5. Player Relevance Queries (Safe Mode)
// =========================================================================
const relevanceQueries = [
  ['Setzer', 'collectibles', 'Setzer'],
  ['Operation Homecoming', 'freetime', 'Operation Homecoming'],
  ['Agito Insignia', 'arsenal', 'Agito Insignia'],
  ['Ultima', 'arsenal', 'Ultima'],
  ['Elysian Whistle', 'arsenal', 'Elysian Whistle'],
  ['Tonberry', 'bestiary', 'Tonberry'],
  ['Anima Lantern', 'arsenal', 'Anima Lantern'],
  ['Kazusa', 'collectibles', 'Kazusa'],
  ['Emina', 'collectibles', 'Emina'],
  ['Master Chocobo', 'collectibles', 'Master Chocobo'],
  ['Knowing Tag', 'trophies', 'Collector of Memories'],
  ['Gilgamesh', 'bestiary', 'Gilgamesh'],
  ['Rumble in the Ruins', 'freetime', 'Rumble in the Ruins'],
  ['Akatoki Amethyst', 'arsenal', 'Akatoki Amethyst'],
  ['Satori', 'collectibles', 'Satori'],
  ['Shankara', 'collectibles', 'Shankara'],
  ['Bahamut', 'collectibles', 'Bahamut'],
  ['Dainsleif', 'bestiary', 'Dáinsleif'],
  ['Tower of Agito', 'collectibles', 'Tower of Agito'],
  ['Super Ribbon', 'arsenal', 'Super Ribbon'],
  ['SP Crystal', 'arsenal', 'SP Crystal'],
  ['Growth Egg', 'arsenal', 'Growth Egg'],
  ['Quon', 'freetime', 'Quon'],
  ['Moogle Mingler', 'trophies', 'Moogle Mingler'],
  ['The Ark of Agito', 'trophies', 'The Ark of Agito'],
  ['FGHT-100', 'freetime', 'FGHT-100'],
  ['Red Phantoma', 'arsenal', 'Red Phantoma'],
  ['Armory', 'arsenal', 'Armory'],
  ['Playing Cards', 'arsenal', 'Playing Cards'],
  ["Cardshark's Deck", 'arsenal', "Cardshark's Deck"],
  ['Voltaic Spear', 'arsenal', 'Voltaic Spear'],
  ['Twin Laevateinns', 'arsenal', 'Twin Lævateinns'],
  ['Zircon Shield', 'arsenal', 'Zircon Shield'],
  ['Ignis Divinum', 'arsenal', 'Ignis Divinum'],
  ['Bulletproof Vest', 'arsenal', 'Bulletproof Vest'],
  ['Golden Tiger', 'arsenal', 'Golden Tiger'],
  ['Formal Attire', 'arsenal', 'Formal Attire'],
  ['Sylkis Greens', 'arsenal', 'Sylkis Greens'],
  ['HP Enhancer', 'arsenal', 'HP Enhancer'],
  ['Wrecked Balmung', 'arsenal', 'Wrecked Balmung'],
  ['MPV-B2 Trunk Key', 'arsenal', 'MPV-B2 Trunk Key'],
  ['Cetme', 'arsenal', 'Cetme'],
  ['Fire SHG Megalixir', 'walkthrough', 'The Akademeia Liberation'],
  ['Formation Charts', 'walkthrough', 'Escaping the Imperial Capital'],
  ['red ruby', 'walkthrough', 'Final Dungeon Descent'],
  ['Seven Avoid', 'collectibles', 'Conquer the Tower of Agito'],
  ['Glasya Labolas', 'bestiary', 'Wendigo'],
  ['Juggernaut', 'bestiary', 'Diceratops'],
  ['Pricklepede', 'bestiary', 'Hundlegs'],
  ['Creme Brulee', 'bestiary', 'Flame Flan'],
  ['Dracobaltian', 'bestiary', 'Dracobaltian'],
  ['Nazuna', 'walkthrough', 'Operation Reconquista'],
  ['Iron Bangle', 'walkthrough', "The Cadets' First Deployment"],
];

for (const [query, expectedView, expectedTitlePart] of relevanceQueries) {
  const { items, total } = guide.runSearchWithTotal(safe, query, 15);
  check(
    total > 0 &&
      items.some(
        (r) =>
          r.targetView === expectedView &&
          r.title.toLowerCase().includes(expectedTitlePart.toLowerCase()),
      ),
    `runSearchWithTotal(safe, "${query}") failed to match "${expectedTitlePart}" in view "${expectedView}"`,
  );
}

// =========================================================================
// 6. Top-1 Exact-Match, Alias & Tracked-vs-Encyclopedia Tie-Break Ranking
// =========================================================================
const topOneQueries = [
  ['Black Trump', 'search-ult-01'],
  ['Playing Cards', 'search-wpn-001'],
  ['ATK Enhancer', 'search-item-enh-03'],
  ['Assault Targe', 'search-acc-246'],
];

for (const [query, expectedTopId] of topOneQueries) {
  const { items } = guide.runSearchWithTotal(safe, query, 10);
  check(
    items[0]?.id === expectedTopId,
    `runSearchWithTotal(safe, "${query}") expected top-1 "${expectedTopId}", got "${items[0]?.id ?? '<none>'}" (${items[0]?.title ?? ''})`,
  );
}

const doubleExpRes = guide.runSearchWithTotal(safe, '2x exp', 30);
check(
  doubleExpRes.total >= 14 &&
    doubleExpRes.items.some((r) => r.targetView === 'arsenal' && r.title.includes('Hanafuda')),
  `runSearchWithTotal(safe, "2x exp") must fold "×" to "x" and return 2× EXP results, got total=${doubleExpRes.total}`,
);

finish(
  `safe=${safe.length} items (0 spoiler leaks, guarded terms intact), full=${full.length} items, 6 target views, 8-chapter empty jump, ${relevanceQueries.length} relevance queries, ${topOneQueries.length} top-1 tie-breaks & "2x exp" folding verified`,
);
