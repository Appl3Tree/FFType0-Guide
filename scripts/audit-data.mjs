import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import ts from 'typescript';

const sourceRoot = new URL('../src/', import.meta.url);
const srcDir = fileURLToPath(sourceRoot);
const dataDir = path.join(srcDir, 'data');

async function loadGuide(entries, namespaced = {}) {
  const lines = [
    ...entries.map((entry) => `export * from './${entry}.ts';`),
    ...Object.entries(namespaced).map(([alias, entry]) => `export * as ${alias} from './${entry}.ts';`),
  ];
  const { outputFiles } = await build({
    stdin: {
      contents: lines.join('\n'),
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
  function equal(actual, expected, message) {
    check(
      JSON.stringify(actual) === JSON.stringify(expected),
      `${message}: expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`,
    );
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
  return { check, equal, finish };
}

const { check, equal, finish } = createAudit('audit-data');

const guide = await loadGuide(
  [
    'data/progressIds',
    'data/chapterMeta',
    'data/campaignWalkthrough',
    'data/freeTimeAndTasks',
    'data/collectiblesAndEndgame',
    'data/rubicusBestiary',
    'data/arsenalAndShops',
    'data/trophiesAndEditions',
    'data/progressLabels',
    'lib/spoiler',
  ],
  {
    storage: 'lib/storage',
    bestiaryLookup: 'components/views/bestiaryDropLookup',
  },
);

function uniqueIds(label, list) {
  const set = new Set();
  for (const item of list) {
    check(Boolean(item?.id), `${label}: missing id`);
    check(!set.has(item.id), `${label}: duplicate id "${item.id}"`);
    set.add(item.id);
  }
  return set;
}

function collectImports(fileName, sourceText) {
  const sf = ts.createSourceFile(fileName, sourceText, ts.ScriptTarget.ES2022, true);
  const refs = [];
  function visit(node) {
    if (ts.isImportDeclaration(node) && ts.isStringLiteral(node.moduleSpecifier)) {
      refs.push({
        spec: node.moduleSpecifier.text,
        typeOnly: Boolean(node.importClause?.isTypeOnly),
      });
    } else if (
      ts.isExportDeclaration(node) &&
      node.moduleSpecifier &&
      ts.isStringLiteral(node.moduleSpecifier)
    ) {
      refs.push({
        spec: node.moduleSpecifier.text,
        typeOnly: Boolean(node.isTypeOnly),
      });
    } else if (
      ts.isCallExpression(node) &&
      node.expression.kind === ts.SyntaxKind.ImportKeyword
    ) {
      const arg = node.arguments[0];
      refs.push({
        spec: arg && ts.isStringLiteral(arg) ? arg.text : '<dynamic>',
        typeOnly: false,
      });
    }
    ts.forEachChild(node, visit);
  }
  visit(sf);
  return refs;
}

async function collectFiles(dir, extensions) {
  const out = [];
  try {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        out.push(...(await collectFiles(fullPath, extensions)));
      } else if (extensions.some((ext) => entry.name.endsWith(ext))) {
        out.push(fullPath);
      }
    }
  } catch {
    // directory absent
  }
  return out;
}

function stripComments(text) {
  return text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');
}

async function resolveRelativeTsModule(fromRelPath, spec) {
  const basePath = path.resolve(path.dirname(path.join(srcDir, fromRelPath)), spec);
  const candidates = [
    basePath,
    `${basePath}.ts`,
    `${basePath}.tsx`,
    `${basePath}.js`,
    `${basePath}.mjs`,
    path.join(basePath, 'index.ts'),
    path.join(basePath, 'index.tsx'),
  ];
  for (const candidate of candidates) {
    try {
      const stat = await fs.stat(candidate);
      if (stat.isFile()) {
        return path.relative(srcDir, candidate).replace(/\\/g, '/');
      }
    } catch {
      // candidate does not exist
    }
  }
  return null;
}

async function collectTransitiveRelativeRuntimeImports(entryRelPath) {
  const visited = new Set();
  const stack = [entryRelPath];
  while (stack.length > 0) {
    const current = stack.pop();
    if (!current || visited.has(current)) continue;
    visited.add(current);
    let src = '';
    try {
      src = await fs.readFile(path.join(srcDir, current), 'utf8');
    } catch {
      continue;
    }
    const runtimeRefs = collectImports(current, src).filter((ref) => !ref.typeOnly);
    for (const ref of runtimeRefs) {
      if (!ref.spec.startsWith('.')) continue;
      const resolved = await resolveRelativeTsModule(current, ref.spec);
      if (resolved && !visited.has(resolved)) {
        stack.push(resolved);
      }
    }
  }
  visited.delete(entryRelPath);
  return visited;
}

// =========================================================================
// 1. AST Bundle-Splitting & Chunk Isolation Guards
// =========================================================================
const HEAVY_CATALOG_PATTERN =
  /campaignWalkthrough|freeTimeAndTasks|collectiblesAndEndgame|rubicusBestiary|arsenalAndShops|trophiesAndEditions|catalogMaps|progressLabels/;

for (const relPath of ['data/progressIds.ts', 'data/chapterMeta.ts']) {
  const fullPath = path.join(srcDir, relPath);
  const src = await fs.readFile(fullPath, 'utf8');
  const runtimeImports = collectImports(relPath, src).filter((ref) => !ref.typeOnly);
  check(
    runtimeImports.length === 0,
    `src/${relPath} MUST have ZERO runtime imports, found: ${JSON.stringify(runtimeImports)}`,
  );
}

for (const relPath of [
  'components/views/entryBodies.tsx',
  'App.tsx',
  'components/views/CommandHubView.tsx',
]) {
  const fullPath = path.join(srcDir, relPath);
  let src = '';
  try {
    src = await fs.readFile(fullPath, 'utf8');
  } catch {
    check(false, `Missing required file: src/${relPath}`);
    continue;
  }
  const runtimeRefs = collectImports(relPath, src).filter((ref) => !ref.typeOnly);
  check(
    !runtimeRefs.some((ref) => HEAVY_CATALOG_PATTERN.test(ref.spec)),
    `src/${relPath} MUST NEVER import heavy catalogs at runtime: ${JSON.stringify(runtimeRefs)}`,
  );
  if (relPath === 'components/views/entryBodies.tsx') {
    check(
      !runtimeRefs.some((ref) => /(?:^|\/)data\//.test(ref.spec)),
      `src/${relPath} MUST have ZERO runtime data catalog imports: ${JSON.stringify(runtimeRefs)}`,
    );
  }
}

{
  const relPath = 'components/views/ArsenalAndShopsView.tsx';
  const fullPath = path.join(srcDir, relPath);
  let src = '';
  try {
    src = await fs.readFile(fullPath, 'utf8');
  } catch {
    check(false, `Missing required file: src/${relPath}`);
  }
  if (src) {
    const runtimeRefs = collectImports(relPath, src).filter((ref) => !ref.typeOnly);
    const forbiddenInArsenal = runtimeRefs.filter((ref) =>
      /campaignWalkthrough|freeTimeAndTasks|collectiblesAndEndgame|rubicusBestiary|trophiesAndEditions|catalogMaps|progressLabels/.test(
        ref.spec,
      ),
    );
    check(
      forbiddenInArsenal.length === 0,
      `src/${relPath} MUST NOT import unrelated heavy catalogs or catalogMaps: ${JSON.stringify(forbiddenInArsenal)}`,
    );
    const dataRefs = runtimeRefs.filter(
      (ref) => /(?:^|\/)data\//.test(ref.spec) || /bestiaryDropLookup/.test(ref.spec),
    );
    check(
      dataRefs.some((ref) => ref.spec.includes('arsenalAndShops')),
      `src/${relPath} must import arsenalAndShops`,
    );
    check(
      dataRefs.some((ref) => ref.spec.includes('bestiaryDropLookup')),
      `src/${relPath} must import bestiaryDropLookup for isolated drop navigation`,
    );
    check(
      dataRefs.every(
        (ref) => ref.spec.includes('arsenalAndShops') || ref.spec.includes('bestiaryDropLookup'),
      ),
      `src/${relPath} may ONLY import arsenalAndShops and bestiaryDropLookup among catalog/lookup modules, found: ${JSON.stringify(dataRefs)}`,
    );

    const transitive = await collectTransitiveRelativeRuntimeImports(relPath);
    const forbiddenTransitive = [...transitive].filter((modPath) =>
      /campaignWalkthrough|freeTimeAndTasks|collectiblesAndEndgame|rubicusBestiary|trophiesAndEditions|catalogMaps|progressLabels|lib\/search\.ts$/i.test(
        modPath,
      ),
    );
    check(
      forbiddenTransitive.length === 0,
      `src/${relPath} MUST NEVER transitively import rubicusBestiary or unrelated heavy catalogs, found: ${JSON.stringify(forbiddenTransitive)}`,
    );
  }
}

for (const relPath of ['components/views/bestiaryDropLookup.ts', 'lib/textSearch.ts']) {
  const fullPath = path.join(srcDir, relPath);
  let src = '';
  try {
    src = await fs.readFile(fullPath, 'utf8');
  } catch {
    check(false, `Missing required file: src/${relPath}`);
    continue;
  }
  const runtimeImports = collectImports(relPath, src).filter((ref) => !ref.typeOnly);
  check(
    runtimeImports.length === 0,
    `src/${relPath} MUST have ZERO runtime imports, found: ${JSON.stringify(runtimeImports)}`,
  );
}

// =========================================================================
// 2. Chapters (8), Watchpoints (8), Walkthrough Steps (32)
// =========================================================================
const chapters = guide.CHAPTER_META;
check(chapters.length === 8, `Expected 8 chapters, got ${chapters.length}`);
equal(
  chapters.map((c) => c.chapter),
  [1, 2, 3, 4, 5, 6, 7, 8],
  'CHAPTER_META sequential chapters 1..8',
);

const watchpoints = guide.CRITICAL_WATCHPOINTS;
check(watchpoints.length === 8, `Expected 8 watchpoints, got ${watchpoints.length}`);
equal(
  watchpoints.map((w) => w.id),
  [...guide.VALID_WATCHPOINT_IDS],
  'CRITICAL_WATCHPOINTS 1:1 parity with progressIds.VALID_WATCHPOINT_IDS',
);
equal(
  [...guide.storage.VALID_WATCHPOINT_IDS],
  [...guide.VALID_WATCHPOINT_IDS],
  'storage.VALID_WATCHPOINT_IDS 1:1 parity with progressIds.VALID_WATCHPOINT_IDS',
);
equal(
  [...guide.storage.VALID_NOTE_KEYS],
  [...guide.VALID_NOTE_KEYS],
  'storage.VALID_NOTE_KEYS 1:1 parity with progressIds.VALID_NOTE_KEYS',
);

const steps = guide.CAMPAIGN_WALKTHROUGH;
check(steps.length === 32, `Expected 32 walkthrough steps, got ${steps.length}`);
const stepIds = uniqueIds('Campaign Walkthrough Steps', steps);
equal(
  steps.map((s) => s.id),
  guide.ALL_STEP_IDS,
  'CAMPAIGN_WALKTHROUGH vs ALL_STEP_IDS parity',
);
for (let i = 0; i < steps.length; i += 1) {
  check(
    steps[i].order === i + 1,
    `Step ${steps[i].id}: expected order=${i + 1}, got ${steps[i].order}`,
  );
  if (i > 0) {
    check(
      steps[i].chapter >= steps[i - 1].chapter,
      `Step ${steps[i].id} chapter ${steps[i].chapter} regressed below ${steps[i - 1].chapter}`,
    );
  }
}

const rankedMissions = steps.filter((s) => ['mission', 'rts', 'code-crimson'].includes(s.kind));
for (const step of rankedMissions) {
  const rank = step.sRank;
  check(
    rank &&
      /^(?:\d{2}:[0-5]\d|Fixed)$/.test(rank.clearTime) &&
      Number.isInteger(rank.target) && rank.target >= 0 &&
      Number.isInteger(rank.casualties) && rank.casualties >= 0 &&
      rank.firstClear.length > 0 &&
      rank.firstClear.every(({ officer, agito, finis }) => officer && agito && finis),
    `${step.title}: missing S-Rank thresholds or first-clear rewards`,
  );
}

// =========================================================================
// 3. Free Time Breaks (12), Trials (20), Tasks (77), Lectures (60), Recruits (5), Ch. 8 Scenes (4)
// =========================================================================
const breaks = guide.FREE_TIME_BREAKS;
check(breaks.length === 12, `Expected 12 Free Time breaks, got ${breaks.length}`);
const breakIds = uniqueIds('Free Time Breaks', breaks);

const trials = guide.EXPERT_TRIALS;
check(trials.length === 20, `Expected 20 Expert Trials, got ${trials.length}`);
const trialIds = uniqueIds('Expert Trials', trials);
equal(
  trials.map((t) => t.id),
  guide.ALL_TRIAL_IDS,
  'EXPERT_TRIALS vs ALL_TRIAL_IDS parity',
);
equal(
  {
    ch3: trials.filter((t) => t.chapter === 3).length,
    ch5: trials.filter((t) => t.chapter === 5).length,
    ch7: trials.filter((t) => t.chapter === 7).length,
    ch7Ft1Only: trials.filter((t) => t.chapter === 7 && t.ft1Only).length,
  },
  { ch3: 4, ch5: 4, ch7: 12, ch7Ft1Only: 6 },
  'EXPERT_TRIALS chapter distribution (4/4/12; 6 FT1-only)',
);

const tasks = guide.TASKS;
check(tasks.length === 77, `Expected 77 Tasks, got ${tasks.length}`);
const taskIds = uniqueIds('Tasks', tasks);
equal(
  tasks.map((t) => t.id),
  guide.ALL_TASK_IDS,
  'TASKS vs ALL_TASK_IDS parity',
);
equal(
  {
    Akademeia: tasks.filter((t) => t.category === 'Akademeia').length,
    Ingram: tasks.filter((t) => t.category === 'Ingram').length,
    Town: tasks.filter((t) => t.category === 'Town').length,
  },
  { Akademeia: 58, Ingram: 2, Town: 17 },
  'TASKS category split (58 Akademeia + 2 Ingram + 17 Town = 77)',
);

const lectures = guide.MOGLIN_LECTURES;
check(lectures.length === 60, `Expected 60 Moglin Lectures, got ${lectures.length}`);
const lectureIds = uniqueIds('Moglin Lectures', lectures);
equal(
  lectures.map((l) => l.id),
  guide.ALL_LECTURE_IDS,
  'MOGLIN_LECTURES vs ALL_LECTURE_IDS parity',
);
equal(
  lectures.filter((l) => l.playthrough === 'PT1').map((l) => l.id),
  guide.ALL_PT1_LECTURE_IDS,
  'PT1 Moglin Lectures (30) parity',
);
equal(
  lectures.filter((l) => l.playthrough === 'NG+').map((l) => l.id),
  guide.ALL_NG_LECTURE_IDS,
  'NG+ Moglin Lectures (30) parity',
);

const recruits = guide.CLASS_ZERO_RECRUITS;
check(recruits.length === 5, `Expected 5 Class Zero Recruits, got ${recruits.length}`);
const recruitIds = uniqueIds('Class Zero Recruits', recruits);
equal(
  recruits.map((r) => r.id),
  guide.ALL_RECRUIT_IDS,
  'CLASS_ZERO_RECRUITS vs ALL_RECRUIT_IDS parity',
);

const ch8Scenes = guide.CH8_MISSABLE_SCENES;
check(ch8Scenes.length === 4, `Expected 4 Ch. 8 Missable Scenes, got ${ch8Scenes.length}`);
const ch8Ids = uniqueIds('Ch. 8 Missable Scenes', ch8Scenes);
equal(
  ch8Scenes.map((s) => s.id),
  guide.ALL_CH8_SCENE_IDS,
  'CH8_MISSABLE_SCENES vs ALL_CH8_SCENE_IDS parity',
);

// =========================================================================
// 4. l'Cie Crystals (43), Eidolons (22 / 6 classes), Endgame Milestones (8)
// =========================================================================
const crystals = guide.LCIE_CRYSTALS;
check(crystals.length === 43, `Expected exact 43 l'Cie Crystals, got ${crystals.length}`);
const crystalIds = uniqueIds("l'Cie Crystals", crystals);
equal(
  crystals.map((c) => c.id),
  guide.ALL_CRYSTAL_IDS,
  'LCIE_CRYSTALS vs ALL_CRYSTAL_IDS parity',
);
for (let i = 0; i < crystals.length; i += 1) {
  check(
    crystals[i].number === i + 1,
    `Crystal ${crystals[i].id}: expected number=${i + 1}, got ${crystals[i].number}`,
  );
}

const eidolons = guide.EIDOLONS;
check(eidolons.length === 22, `Expected 22 permanently unlockable Eidolons, got ${eidolons.length}`);
const eidolonIds = uniqueIds('Eidolons', eidolons);
equal(
  eidolons.map((e) => e.id),
  guide.ALL_EIDOLON_IDS,
  'EIDOLONS vs ALL_EIDOLON_IDS parity',
);
const eidolonClasses = new Set(eidolons.map((e) => e.eidolonClass));
equal(
  [...eidolonClasses].sort(),
  ['Bahamut', 'Diabolos', 'Golem', 'Ifrit', 'Odin', 'Shiva'],
  'EIDOLONS exact 6 classes (no Siren)',
);
check(
  !eidolons.some((e) => /Bahamut\s+ZERO/i.test(e.name)),
  'Bahamut ZERO is scripted-only and MUST NOT appear as a permanent Eidolon in EIDOLONS',
);

const endgame = guide.ENDGAME_MILESTONES;
check(endgame.length === 8, `Expected 8 Endgame Milestones, got ${endgame.length}`);
const endgameIds = uniqueIds('Endgame Milestones', endgame);
equal(
  endgame.map((e) => e.id),
  guide.ALL_ENDGAME_IDS,
  'ENDGAME_MILESTONES vs ALL_ENDGAME_IDS parity',
);

// =========================================================================
// 5. Rubicus Bestiary (81 tracked + 3 lookupOnly Personae = 84)
// =========================================================================
const bestiary = guide.RUBICUS_BESTIARY;
check(bestiary.length === 84, `Expected 84 RUBICUS_BESTIARY entries (81 + 3), got ${bestiary.length}`);
const bestiaryIds = uniqueIds('Rubicus Bestiary', bestiary);
const trackedBestiary = bestiary.filter((b) => !b.lookupOnly);
const personaeBestiary = bestiary.filter((b) => b.lookupOnly);
check(
  trackedBestiary.length === 81,
  `Expected 81 tracked Rubicus entries, got ${trackedBestiary.length}`,
);
check(
  personaeBestiary.length === 3,
  `Expected 3 lookupOnly Historical Personae entries, got ${personaeBestiary.length}`,
);
equal(
  trackedBestiary.map((b) => b.id),
  guide.ALL_BESTIARY_IDS,
  'Tracked RUBICUS_BESTIARY vs ALL_BESTIARY_IDS parity',
);
equal(
  personaeBestiary.map((b) => b.id),
  ['persona-01', 'persona-02', 'persona-03'],
  'Historical Personae IDs (persona-01..03)',
);
for (let i = 0; i < trackedBestiary.length; i += 1) {
  check(
    trackedBestiary[i].rubicusNumber === i + 1,
    `Rubicus ${trackedBestiary[i].id}: expected rubicusNumber=${i + 1}, got ${trackedBestiary[i].rubicusNumber}`,
  );
}
const bestiaryNames = new Set(bestiary.map((b) => b.name));

const bestiaryTargetRecords = guide.bestiaryLookup.BESTIARY_TARGET_RECORDS;
check(
  Array.isArray(bestiaryTargetRecords) && bestiaryTargetRecords.length === bestiary.length,
  `BESTIARY_TARGET_RECORDS length mismatch: expected ${bestiary.length}, got ${bestiaryTargetRecords?.length}`,
);
equal(
  bestiaryTargetRecords.map((record) =>
    record.spoilerSafeName === undefined
      ? { id: record.id, name: record.name }
      : { id: record.id, name: record.name, spoilerSafeName: record.spoilerSafeName },
  ),
  bestiary.map((entry) =>
    entry.spoilerSafeName === undefined
      ? { id: entry.id, name: entry.name }
      : { id: entry.id, name: entry.name, spoilerSafeName: entry.spoilerSafeName },
  ),
  'BESTIARY_TARGET_RECORDS 1:1 parity (id, name, spoilerSafeName) with RUBICUS_BESTIARY',
);

// =========================================================================
// 6. Full Arsenal & Shops Encyclopedia:
//    14 Cadets, 224 Weapons (16×14), 253 Obtainable Accessories (48 Tomes) + 2 Unobtainable,
//    60 Spells (44+16), 6 Phantoma, 123 Items across 8 Categories, 23 Concrete Shops
// =========================================================================
const cadets = guide.CADET_WEAPON_PROFILES;
check(cadets.length === 14, `Expected 14 Class Zero Cadets, got ${cadets.length}`);
const cadetIds = uniqueIds('Cadet Weapon Profiles', cadets);
equal(
  cadets.map((c) => c.id),
  guide.ALL_ULTIMATE_WEAPON_IDS,
  'CADET_WEAPON_PROFILES vs ALL_ULTIMATE_WEAPON_IDS parity',
);

const weapons = guide.WEAPONS;
check(weapons.length === 224, `Expected 224 Weapons (16 tiers × 14 cadets), got ${weapons.length}`);
const weaponIds = uniqueIds('Weapons', weapons);
for (const profile of cadets) {
  const cadetWeapons = weapons.filter((w) => w.cadet === profile.cadet);
  check(
    cadetWeapons.length === 16,
    `Expected exact 16 weapons for ${profile.cadet}, got ${cadetWeapons.length}`,
  );
  equal(
    cadetWeapons.map((w) => w.tier),
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
    `${profile.cadet} weapon tiers 1..16`,
  );
  const tier16Weapon = cadetWeapons.find((w) => w.tier === 16);
  check(
    tier16Weapon?.name === profile.ultimateWeapon,
    `${profile.cadet} Tier 16 weapon "${tier16Weapon?.name}" must match CADET_WEAPON_PROFILES ultimateWeapon "${profile.ultimateWeapon}"`,
  );
}

const accessories = guide.ACCESSORIES;
check(
  accessories.length === 253,
  `Expected exact 253 Obtainable Accessories, got ${accessories.length}`,
);
const accessoryIds = uniqueIds('Accessories', accessories);
const magicTomes = accessories.filter((a) => a.category === 'Magic Tomes');
check(magicTomes.length === 48, `Expected exact 48 Magic Tomes, got ${magicTomes.length}`);
check(
  Array.isArray(guide.UNOBTAINABLE_ACCESSORIES) && guide.UNOBTAINABLE_ACCESSORIES.length === 2,
  `Expected 2 documented unobtainable accessories, got ${guide.UNOBTAINABLE_ACCESSORIES?.length}`,
);

const spells = guide.ALTOCRYSTARIUM_SPELLS;
check(spells.length === 60, `Expected 60 Altocrystarium Spells, got ${spells.length}`);
const spellIds = uniqueIds('Altocrystarium Spells', spells);
const tempSpells = spells.filter((s) => s.category === 'SP Class (Temporary)');
const permSpells = spells.filter((s) => s.category !== 'SP Class (Temporary)');
check(
  permSpells.length === 44 && tempSpells.length === 16,
  `Expected 44 permanent + 16 temporary SP Class spells, got ${permSpells.length} + ${tempSpells.length}`,
);

const phantoma = guide.PHANTOMA_CATALOG;
check(phantoma.length === 6, `Expected 6 Phantoma families, got ${phantoma.length}`);
const phantomaIds = uniqueIds('Phantoma Catalog', phantoma);

const consumablesAndSpoils = guide.CONSUMABLES_AND_SPOILS;
check(
  consumablesAndSpoils.length === 123,
  `Expected 123 Non-Equipment Items, Spoils & Costumes, got ${consumablesAndSpoils.length}`,
);
const itemIds = uniqueIds('Consumables & Spoils', consumablesAndSpoils);

const requiredItemCategories = [
  'Recovery',
  'Militesi & Concordian',
  'Monster Spoil',
  'Resale & Collector',
  'Stat Enhancer',
  'Present & Green',
  'Key Item',
  'Costume',
];
for (const cat of requiredItemCategories) {
  const count = consumablesAndSpoils.filter((item) => item.category === cat).length;
  check(count > 0, `CONSUMABLES_AND_SPOILS missing entries for category "${cat}"`);
}

const megalixir = consumablesAndSpoils.find((item) => item.id === 'item-12');
check(
  Boolean(megalixir && megalixir.name === 'Megalixir' && megalixir.droppedBy?.length >= 2),
  'item-12 (Megalixir) must include verified droppedBy entries (Iron Giant, Red Giant)',
);

const militesiConcordian = consumablesAndSpoils.filter(
  (item) => item.category === 'Militesi & Concordian',
);
check(
  militesiConcordian.length === 10,
  `Expected 10 Militesi & Concordian items, got ${militesiConcordian.length}`,
);
const nonDropMcNames = {
  'item-mc-06': 'Ferrum Medica',
  'item-mc-10': 'Draco Medica',
};
for (const mc of militesiConcordian) {
  if (mc.id in nonDropMcNames) {
    check(
      mc.name === nonDropMcNames[mc.id],
      `Expected ${mc.id} to be "${nonDropMcNames[mc.id]}", got "${mc.name}"`,
    );
    check(
      mc.droppedBy === undefined,
      `Militesi & Concordian item ${mc.id} (${mc.name}) must have droppedBy === undefined`,
    );
  } else {
    check(
      Array.isArray(mc.droppedBy) && mc.droppedBy.length > 0,
      `Militesi & Concordian item ${mc.id} (${mc.name}) must have non-empty droppedBy`,
    );
  }
}

const monsterSpoils = consumablesAndSpoils.filter((item) => item.category === 'Monster Spoil');
check(monsterSpoils.length === 18, `Expected 18 Monster Spoils, got ${monsterSpoils.length}`);
const spoilsWithDrops = monsterSpoils.filter(
  (spoil) => Array.isArray(spoil.droppedBy) && spoil.droppedBy.length > 0,
);
check(
  spoilsWithDrops.length >= 17,
  `Expected >= 17 Monster Spoils with droppedBy links (Rigid Scaleskin is chest-only), got ${spoilsWithDrops.length}`,
);
for (const item of consumablesAndSpoils) {
  for (const dropper of item.droppedBy ?? []) {
    check(
      bestiaryNames.has(dropper),
      `Item/Spoil ${item.id} (${item.name}): droppedBy "${dropper}" does not match any RUBICUS_BESTIARY name`,
    );
  }
}

const shops = guide.ORIENCE_SHOPS;
check(shops.length === 23, `Expected 23 Orience Shops, got ${shops.length}`);
const shopIds = uniqueIds('Orience Shops', shops);
const forbiddenShopPlaceholder =
  /\b(?:Varies|Standard town rate|Regular Shop)\b|Starter Upgrade Weapons \(14 cadets\)|200-Killsight Armory Weapons \(14 cadets\)|Finis Mission Armory Weapons \(14 cadets\)|30-Kill Cadet Weapons \(14 cadets\)|700-Kill Cadet Weapons \(14 cadets\)|300-Killsight Double-EXP Weapons \(14 cadets\)/i;
const exactShopPricePattern = /^(?:[\d,]+\s+(?:Gil|SPP)|40×\s+[A-Za-z]+\s+Phantoma)$/;
const normalizeCatalogName = (name) => name.trim().normalize('NFC').toLowerCase();
const canonicalWeaponFullNames = new Set(
  weapons.map((w) => normalizeCatalogName(`${w.name} (${w.cadet})`)),
);
const canonicalWeaponBareNames = new Set(weapons.map((w) => normalizeCatalogName(w.name)));
const cadetNamesLower = new Set(cadets.map((c) => normalizeCatalogName(c.cadet)));
const canonicalCatalogNames = new Set();
const registerCanonicalName = (rawName, allowParentheticalAlias) => {
  canonicalCatalogNames.add(normalizeCatalogName(rawName));
  const parenMatch = rawName.match(/^(.*?)\s*\(([^()]+)\)$/);
  if (parenMatch) {
    canonicalCatalogNames.add(normalizeCatalogName(parenMatch[1]));
    if (allowParentheticalAlias) {
      const inner = normalizeCatalogName(parenMatch[2]);
      if (inner !== 'default' && inner !== 'visual toggle') {
        canonicalCatalogNames.add(inner);
      }
    }
  }
};
for (const acc of accessories) registerCanonicalName(acc.name, true);
for (const item of consumablesAndSpoils) registerCanonicalName(item.name, true);
for (const phan of phantoma) {
  canonicalCatalogNames.add(normalizeCatalogName(`${phan.color} Phantoma`));
  for (const segment of phan.tiers.split(/[→·]/)) {
    const tierName = segment
      .replace(/^\s*T\d+\s+/i, '')
      .replace(/\s*\([^)]*\)\s*$/, '')
      .trim();
    if (tierName) {
      canonicalCatalogNames.add(normalizeCatalogName(`${tierName} Phantoma`));
    }
  }
}
const resolvesToCanonicalShopEntry = (rawItem) => {
  const key = normalizeCatalogName(rawItem);
  if (canonicalWeaponFullNames.has(key) || canonicalCatalogNames.has(key)) return true;
  const cadetSuffix = rawItem.trim().match(/^(.*?)\s*\(([^()]+)\)$/);
  if (cadetSuffix && cadetNamesLower.has(normalizeCatalogName(cadetSuffix[2]))) {
    return canonicalWeaponFullNames.has(key);
  }
  return canonicalWeaponBareNames.has(key);
};

let totalShopStockRows = 0;
for (const shop of shops) {
  check(
    Array.isArray(shop.stock) && shop.stock.length > 0,
    `Shop ${shop.id} (${shop.name}): stock must be non-empty`,
  );
  totalShopStockRows += shop.stock.length;
  for (const row of shop.stock) {
    check(
      !forbiddenShopPlaceholder.test(row.item) && !forbiddenShopPlaceholder.test(row.price),
      `Shop ${shop.id} (${shop.name}): placeholder stock/price detected -> ${JSON.stringify(row)}`,
    );
    check(
      exactShopPricePattern.test(row.price),
      `Shop ${shop.id} (${shop.name}): non-exact price "${row.price}" on "${row.item}"`,
    );
    check(
      resolvesToCanonicalShopEntry(row.item),
      `Shop ${shop.id} (${shop.name}): stock item "${row.item}" does not resolve to a canonical entry in WEAPONS, ACCESSORIES, CONSUMABLES_AND_SPOILS, or PHANTOMA_CATALOG`,
    );
  }
}

// =========================================================================
// 7. Achievements & Trophies (50; Xbox sum === 1000G; 12 Ch. 7 Cutoff)
// =========================================================================
const achievements = guide.TYPE0_ACHIEVEMENTS;
check(achievements.length === 50, `Expected 50 Achievements, got ${achievements.length}`);
const achievementIds = uniqueIds('Achievements', achievements);
equal(
  achievements.map((a) => a.id),
  guide.ALL_ACHIEVEMENT_IDS,
  'TYPE0_ACHIEVEMENTS vs ALL_ACHIEVEMENT_IDS parity',
);
const xboxSum = achievements.reduce((sum, a) => sum + a.xboxGamerscore, 0);
check(xboxSum === 1000, `Expected exact 1,000G Xbox Gamerscore sum, got ${xboxSum}G`);
check(
  achievements[0]?.id === 'ach-01' &&
    achievements[0]?.psGrade === 'Platinum' &&
    achievements[0]?.xboxGamerscore === 0,
  'ach-01 must be PS4-exclusive Platinum (0G)',
);
equal(
  {
    Platinum: achievements.filter((a) => a.psGrade === 'Platinum').length,
    Gold: achievements.filter((a) => a.psGrade === 'Gold').length,
    Silver: achievements.filter((a) => a.psGrade === 'Silver').length,
    Bronze: achievements.filter((a) => a.psGrade === 'Bronze').length,
  },
  { Platinum: 1, Gold: 2, Silver: 9, Bronze: 38 },
  'PS4 trophy grade distribution (1/2/9/38 = 50)',
);
const ch7CutoffAchs = achievements.filter((a) => a.tag === 'Ch. 7 Cutoff');
check(
  ch7CutoffAchs.length === 12,
  `Expected exact 12 'Ch. 7 Cutoff' achievements, got ${ch7CutoffAchs.length}`,
);
equal(
  ch7CutoffAchs.map((a) => a.id),
  guide.CH7_CUTOFF_ACHIEVEMENT_IDS,
  "Achievements tagged 'Ch. 7 Cutoff' vs CH7_CUTOFF_ACHIEVEMENT_IDS parity",
);

// =========================================================================
// 8. 100% Walkthrough Trackable Cross-Link Coverage Invariant
// =========================================================================
const seenTrials = new Set();
const seenTasks = new Set();
const seenLectures = new Set();
const seenRecruits = new Set();
const seenCh8 = new Set();
const seenCrystals = new Set();
const seenEidolons = new Set();
const seenEndgame = new Set();
const seenAchievements = new Set();

function trackUniqueLinks(stepId, label, ids, validSet, seenSet) {
  for (const id of ids ?? []) {
    check(validSet.has(id), `Step ${stepId}: invalid ${label} "${id}"`);
    check(!seenSet.has(id), `Step ${stepId}: duplicate ${label} "${id}" across walkthrough`);
    seenSet.add(id);
  }
}

for (const step of steps) {
  trackUniqueLinks(step.id, 'linkedTrialId', step.linkedTrialIds, trialIds, seenTrials);
  trackUniqueLinks(step.id, 'linkedTaskId', step.linkedTaskIds, taskIds, seenTasks);
  trackUniqueLinks(step.id, 'linkedLectureId', step.linkedLectureIds, lectureIds, seenLectures);
  trackUniqueLinks(step.id, 'linkedRecruitId', step.linkedRecruitIds, recruitIds, seenRecruits);
  trackUniqueLinks(step.id, 'linkedCh8SceneId', step.linkedCh8SceneIds, ch8Ids, seenCh8);
  trackUniqueLinks(step.id, 'linkedCrystalId', step.linkedCrystalIds, crystalIds, seenCrystals);
  trackUniqueLinks(step.id, 'linkedEidolonId', step.linkedEidolonIds, eidolonIds, seenEidolons);
  trackUniqueLinks(step.id, 'linkedEndgameId', step.linkedEndgameIds, endgameIds, seenEndgame);

  for (const id of step.linkedBestiaryIds ?? []) {
    check(bestiaryIds.has(id), `Step ${step.id}: invalid linkedBestiaryId "${id}"`);
  }
  for (const id of step.linkedAchievementIds ?? []) {
    check(achievementIds.has(id), `Step ${step.id}: invalid linkedAchievementId "${id}"`);
    seenAchievements.add(id);
  }
}

for (const [label, validSet, seenSet] of [
  ['Expert Trials', trialIds, seenTrials],
  ['Tasks', taskIds, seenTasks],
  ['Moglin Lectures', lectureIds, seenLectures],
  ['Class Zero Recruits', recruitIds, seenRecruits],
  ['Ch. 8 Missable Scenes', ch8Ids, seenCh8],
  ["l'Cie Crystals", crystalIds, seenCrystals],
  ['Eidolons', eidolonIds, seenEidolons],
  ['Endgame Milestones', endgameIds, seenEndgame],
  ['Achievements', achievementIds, seenAchievements],
]) {
  for (const id of validSet) {
    check(seenSet.has(id), `${label}: "${id}" is missing from CAMPAIGN_WALKTHROUGH inline links`);
  }
}

// =========================================================================
// 9. Global ID Uniqueness, ALL_TRACKABLE_IDS (416), Labels, Progress Summary
// =========================================================================
const globalIds = new Set();
for (const [label, set] of [
  ['Steps', stepIds],
  ['Free Time Breaks', breakIds],
  ['Trials', trialIds],
  ['Tasks', taskIds],
  ['Lectures', lectureIds],
  ['Recruits', recruitIds],
  ['Ch. 8 Scenes', ch8Ids],
  ['Crystals', crystalIds],
  ['Eidolons', eidolonIds],
  ['Endgame', endgameIds],
  ['Bestiary', bestiaryIds],
  ['Cadets', cadetIds],
  ['Weapons', weaponIds],
  ['Accessories', accessoryIds],
  ['Spells', spellIds],
  ['Phantoma', phantomaIds],
  ['Items & Spoils', itemIds],
  ['Shops', shopIds],
  ['Achievements', achievementIds],
]) {
  for (const id of set) {
    check(!globalIds.has(id), `Global ID collision across catalogs: "${id}" (${label})`);
    globalIds.add(id);
  }
}

const uniqueTrackables = new Set(guide.ALL_TRACKABLE_IDS);
check(
  guide.ALL_TRACKABLE_IDS.length === 416 && uniqueTrackables.size === 416,
  `Expected 416 unique ALL_TRACKABLE_IDS, got ${guide.ALL_TRACKABLE_IDS.length} (${uniqueTrackables.size} unique)`,
);
check(
  guide.storage.MAX_CHECKED_KEYS === 800 &&
    guide.ALL_TRACKABLE_IDS.length <= guide.storage.MAX_CHECKED_KEYS,
  `Expected 416 <= MAX_CHECKED_KEYS (${guide.storage.MAX_CHECKED_KEYS})`,
);

const labelLeakPatterns = [
  /\bRurs(?:an|us)\s+Arbiter\b/i,
  /\bRursan\s+Reaver/i,
  /\bNox\s+Suzaku\b/i,
  /\bMachina['’]s\s+Struggle\b/i,
  /\bRem['’]s\s+Crystal\b/i,
  /\bMachina['’]s\s+Crystal\b/i,
  /\bTempus\s+Finis\b/i,
  /\bVerdict:\s*Finis\b/i,
  /\bInvasion\s+of\s+the\s+Rursus\b/i,
  /\bPand(?:ae|æ)monium\b/i,
  /\bBecome\s+l['’]Cie\b/i,
];

for (const id of guide.ALL_TRACKABLE_IDS) {
  check(
    guide.storage.isSafeStorageKey(id),
    `Trackable ID "${id}" fails storage/Firestore key contract`,
  );
  const safeLabel = guide.getProgressLabel(id, true);
  const fullLabel = guide.getProgressLabel(id, false);
  check(
    safeLabel !== id && fullLabel !== id && safeLabel.trim().length > 0,
    `Missing progress label for "${id}"`,
  );
  for (const pat of labelLeakPatterns) {
    check(!pat.test(safeLabel), `Spoiler leak in safe progress label for "${id}": "${safeLabel}"`);
  }
}

const allChecked = Object.fromEntries(guide.ALL_TRACKABLE_IDS.map((id) => [id, true]));
for (const platform of ['ps4', 'xbox', 'steam']) {
  const sum = guide.getProgressSummary(allChecked, platform);
  check(
    sum.overallDone === 415 &&
      sum.overallTotal === 415 &&
      sum.overallPercent === 100 &&
      sum.achievementsDone === 49 &&
      sum.achievementsTotal === 49 &&
      sum.platformPercent === 100 &&
      sum.ch7CutoffAchDone === 12 &&
      sum.ch7CutoffAchTotal === 12,
    `100% progress summary mismatch on ${platform}: ${JSON.stringify(sum)}`,
  );
}

// =========================================================================
// 10. Firestore Rules 1:1 Lockstep
// =========================================================================
const firestoreRulesRaw = await fs.readFile(
  fileURLToPath(new URL('../firestore.rules', sourceRoot)),
  'utf8',
);
const keyAtom = guide.storage.SAFE_STORAGE_KEY_PATTERN.source.slice(1, -1);
check(
  firestoreRulesRaw.includes(`data.guideSlug == '${guide.storage.GUIDE_SLUG}'`) &&
    firestoreRulesRaw.includes(`match /users/{userId}/guides/${guide.storage.GUIDE_SLUG}`),
  `firestore.rules guideSlug drifted from "${guide.storage.GUIDE_SLUG}"`,
);
check(
  firestoreRulesRaw.includes(`data.schemaVersion == ${guide.storage.SCHEMA_VERSION}`),
  `firestore.rules schemaVersion drifted from ${guide.storage.SCHEMA_VERSION}`,
);
check(
  firestoreRulesRaw.includes(`c.size() <= ${guide.storage.MAX_CHECKED_KEYS}`) &&
    firestoreRulesRaw.includes('joined.size() <= 26000') &&
    firestoreRulesRaw.includes(`joined.matches('^${keyAtom}(,${keyAtom})*$')`),
  'firestore.rules validChecked contract drifted from src/lib/storage.ts',
);
check(
  guide.ALL_TRACKABLE_IDS.join(',').length <= 26000,
  `Joined ALL_TRACKABLE_IDS exceeds 26000 bytes: ${guide.ALL_TRACKABLE_IDS.join(',').length}`,
);
for (const noteKey of guide.storage.VALID_NOTE_KEYS) {
  check(
    firestoreRulesRaw.includes(`'${noteKey}'`),
    `firestore.rules missing VALID_NOTE_KEY "${noteKey}"`,
  );
}
for (const wpId of guide.storage.VALID_WATCHPOINT_IDS) {
  check(
    firestoreRulesRaw.includes(`'${wpId}'`),
    `firestore.rules missing VALID_WATCHPOINT_ID "${wpId}"`,
  );
}
for (const scope of guide.storage.ALL_SCOPES) {
  check(
    firestoreRulesRaw.includes(`'${scope}'`),
    `firestore.rules missing scope "${scope}"`,
  );
}

// =========================================================================
// 11. Strict CSP (Zero style={{ / style={), Zero backdrop-blur/backdrop-filter,
//     Zero Stale 44-Crystal Claims, Zero Forbidden Developer Jargon
// =========================================================================
const allSrcFiles = await collectFiles(srcDir, ['.ts', '.tsx', '.css']);
const forbiddenDomSinks = [
  [/dangerouslySetInnerHTML/, 'dangerouslySetInnerHTML'],
  [/\binnerHTML\b/, 'innerHTML'],
  [/\bouterHTML\b/, 'outerHTML'],
  [/\binsertAdjacentHTML\b/, 'insertAdjacentHTML'],
  [/\bdocument\.write\b/, 'document.write'],
  [/\beval\s*\(/, 'eval('],
  [/\bnew\s+Function\b/, 'new Function'],
  [/javascript\s*:/i, 'javascript: URI'],
];
for (const fullPath of allSrcFiles) {
  const rel = path.relative(srcDir, fullPath).replace(/\\/g, '/');
  const raw = await fs.readFile(fullPath, 'utf8');
  const uncommented = stripComments(raw);
  if (fullPath.endsWith('.tsx')) {
    check(
      !/\bstyle\s*=\s*(?:\{|['"])/.test(uncommented),
      `src/${rel}: forbidden inline style attribute violates strict style-src 'self' CSP`,
    );
  }
  if (fullPath.endsWith('.ts') || fullPath.endsWith('.tsx')) {
    check(
      !/\.style\.|setAttribute\s*\(\s*['"]style['"]/.test(uncommented),
      `src/${rel}: forbidden imperative .style. / setAttribute('style') mutation violates strict CSP`,
    );
    for (const [pattern, label] of forbiddenDomSinks) {
      check(!pattern.test(uncommented), `src/${rel}: forbidden unsafe DOM sink "${label}"`);
    }
  }
  check(
    !/backdrop-blur|backdrop-filter/i.test(uncommented),
    `src/${rel}: forbidden backdrop-blur / backdrop-filter detected`,
  );
}

const staleCrystal44Pattern =
  /(?<!\b(?:not|miscount|miscounts|miscounting|instead\s+of|rather\s+than|vs\.?)\s+)\b44\s+(?:l['’]Cie\s+)?crystals?\b/i;

const forbiddenJargon = [
  [/(?<![./])\bJSON\b/i, 'JSON'],
  [/\bFirebase\b/i, 'Firebase'],
  [/\bFirestore\b/i, 'Firestore'],
  [/\blocalStorage\b/, 'localStorage'],
  [/\bUID\b/, 'UID'],
  [/\bschema\b/i, 'schema'],
  [/\bregex\b/i, 'regex'],
  [/(?<!Sacrificial\s)\bslug\b/i, 'slug'],
  [/\bTODO\b/, 'TODO'],
  [/\bTBD\b/, 'TBD'],
  [/\bFIXME\b/, 'FIXME'],
];

const indexHtmlRaw = await fs.readFile(new URL('../index.html', import.meta.url), 'utf8');
check(
  !/\bstyle\s*=/i.test(indexHtmlRaw),
  "index.html: forbidden inline style attribute violates strict style-src 'self' CSP",
);
check(
  !staleCrystal44Pattern.test(indexHtmlRaw),
  'index.html: stale 44-crystal reference detected (verified count is 43)',
);

const dataFiles = await collectFiles(dataDir, ['.ts']);
for (const fullPath of dataFiles) {
  const file = path.basename(fullPath);
  const raw = await fs.readFile(fullPath, 'utf8');
  check(
    !staleCrystal44Pattern.test(raw),
    `src/data/${file}: contains stale "44 l'Cie Crystals" claim (verified exact count is 43)`,
  );
  if (file === 'progressIds.ts') continue;
  for (const [pat, label] of forbiddenJargon) {
    check(!pat.test(raw), `src/data/${file}: contains forbidden dev jargon "${label}"`);
  }
}

const componentFiles = await collectFiles(path.join(srcDir, 'components'), ['.tsx']);
for (const fullPath of componentFiles) {
  const rel = path.relative(srcDir, fullPath).replace(/\\/g, '/');
  const raw = await fs.readFile(fullPath, 'utf8');
  check(
    !staleCrystal44Pattern.test(raw),
    `src/${rel}: contains stale "44 l'Cie Crystals" claim (verified exact count is 43)`,
  );
  for (const [pat, label] of forbiddenJargon) {
    check(!pat.test(raw), `src/${rel}: contains forbidden dev jargon "${label}"`);
  }
}

finish(
  `${chapters.length} chapters, ${watchpoints.length} watchpoints, ${steps.length} steps, ${breaks.length} breaks, ${trials.length} trials, ${tasks.length} tasks (58/2/17), ${lectures.length} lectures (30/30), ${recruits.length} recruits, ${ch8Scenes.length} Ch.8 scenes, ${crystals.length} crystals, ${eidolons.length} eidolons (6 classes), ${endgame.length} endgame, ${trackedBestiary.length}+${personaeBestiary.length} Rubicus, ${cadets.length} cadets, ${weapons.length} weapons (16×14), ${accessories.length} accessories (${magicTomes.length} tomes) + ${guide.UNOBTAINABLE_ACCESSORIES.length} unobtainable, ${spells.length} spells (44+16), ${consumablesAndSpoils.length} items (8 categories; 100% drop parity), ${shops.length} concrete shops (${totalShopStockRows} rows, 0 placeholders), ${achievements.length} achievements (${xboxSum}G; 12 Ch.7 cutoff), ${guide.ALL_TRACKABLE_IDS.length}/${guide.storage.MAX_CHECKED_KEYS} trackables (100% labeled & linked), strict CSP/chunk/Firestore lockstep verified`,
);
