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

const { check, finish } = createAudit('audit-missables');

const guide = await loadGuide([
  'data/progressIds',
  'data/chapterMeta',
  'data/campaignWalkthrough',
  'data/freeTimeAndTasks',
  'data/collectiblesAndEndgame',
  'data/arsenalAndShops',
  'data/trophiesAndEditions',
]);

const normalize = (value) =>
  String(value ?? '')
    .replace(/[’‘]/g, "'")
    .replace(/[–—]/g, '-');

function requireCues(label, text, ...patterns) {
  const haystack = normalize(text);
  for (const pat of patterns) {
    check(pat.test(haystack), `${label}: missing required safeguard cue ${pat}`);
  }
}

const validViews = new Set([
  'hub',
  'walkthrough',
  'freetime',
  'collectibles',
  'bestiary',
  'arsenal',
  'trophies',
]);

const stepById = new Map(guide.CAMPAIGN_WALKTHROUGH.map((s) => [s.id, s]));
const stepIdx = (id) => guide.CAMPAIGN_WALKTHROUGH.findIndex((s) => s.id === id);
const wpById = new Map(guide.CRITICAL_WATCHPOINTS.map((w) => [w.id, w]));
const achById = new Map(guide.TYPE0_ACHIEVEMENTS.map((a) => [a.id, a]));
const endById = new Map(guide.ENDGAME_MILESTONES.map((e) => [e.id, e]));
const taskById = new Map(guide.TASKS.map((t) => [t.id, t]));
const trialById = new Map(guide.EXPERT_TRIALS.map((t) => [t.id, t]));

// =========================================================================
// 1. All 8 Critical Watchpoints Integrity
// =========================================================================
check(
  guide.CRITICAL_WATCHPOINTS.length === 8,
  `Expected 8 CRITICAL_WATCHPOINTS, got ${guide.CRITICAL_WATCHPOINTS.length}`,
);
for (const wpId of guide.VALID_WATCHPOINT_IDS) {
  const wp = wpById.get(wpId);
  check(Boolean(wp), `Missing critical watchpoint "${wpId}"`);
  if (!wp) continue;
  check(
    wp.chapter >= 1 &&
      wp.chapter <= 8 &&
      validViews.has(wp.targetView) &&
      wp.title.trim().length > 0 &&
      wp.cutoff.trim().length > 0 &&
      wp.summary.trim().length > 0 &&
      wp.action.trim().length > 0,
    `Watchpoint "${wpId}" has incomplete metadata`,
  );
}

// =========================================================================
// 2. Ch. 7 Mission 2 Cutoff Banner Before Capturing the Imperial Capital
// =========================================================================
check(
  stepIdx('step-27') >= 0 && stepIdx('step-27') < stepIdx('step-28'),
  'step-27 (Ch. 7 FT2) MUST strictly precede step-28 (Capturing the Imperial Capital)',
);
const step27 = stepById.get('step-27');
const step28 = stepById.get('step-28');
const wpCh7 = wpById.get('wp-ch7-imperial-capital-cutoff');
check(
  Boolean(step27?.warningBanner && step28?.warningBanner),
  'Both step-27 and step-28 MUST carry warningBanner cutoff warnings',
);
requireCues(
  'Ch. 7 Point of No Return Banner',
  `${step27?.warningBanner ?? ''} ${step28?.warningBanner ?? ''} ${wpCh7?.cutoff ?? ''} ${wpCh7?.summary ?? ''}`,
  /POINT\s+OF\s+NO\s+RETURN/i,
  /Capturing\s+the\s+Imperial\s+Capital/i,
  /overworld/i,
  /Chocobo\s+Ranch/i,
  /Setzer/i,
  /12\s+(?:Ch\.\s*7-cutoff|cutoff-sensitive)/i,
);

// =========================================================================
// 3. All 12 Ch. 7 Cutoff Trophies / Achievements
// =========================================================================
const ch7CutoffAchs = guide.TYPE0_ACHIEVEMENTS.filter((a) => a.tag === 'Ch. 7 Cutoff');
check(
  ch7CutoffAchs.length === 12 &&
    JSON.stringify(ch7CutoffAchs.map((a) => a.id)) ===
      JSON.stringify(guide.CH7_CUTOFF_ACHIEVEMENT_IDS),
  `Expected exact 12 Ch. 7 Cutoff achievements matching CH7_CUTOFF_ACHIEVEMENT_IDS`,
);
for (const expectedId of guide.CH7_CUTOFF_ACHIEVEMENT_IDS) {
  const ach = achById.get(expectedId);
  check(
    Boolean(ach && ach.tag === 'Ch. 7 Cutoff' && ach.guideTip.trim().length > 15),
    `Ch. 7 Cutoff achievement ${expectedId} missing or improperly tagged`,
  );
}
requireCues(
  'Ch. 7 Cutoff Trophies Guidance',
  ch7CutoffAchs.map((a) => `${a.name}: ${a.guideTip}`).join(' '),
  /The\s+Ark\s+of\s+Agito/i,
  /Master\s+Marksman/i,
  /One\s+Big\s+Happy\s+Flock/i,
  /The\s+Great\s+Liberator/i,
  /Moogle\s+Mingler/i,
  /Capturing\s+the\s+Imperial\s+Capital/i,
);

// =========================================================================
// 4. Four PT1-Mandatory Ch. 8 Rubicus Scenes (HD Permanent Missable Rule)
// =========================================================================
check(
  guide.CH8_MISSABLE_SCENES.length === 4,
  `Expected 4 Ch. 8 PT1-mandatory Rubicus scenes, got ${guide.CH8_MISSABLE_SCENES.length}`,
);
const expectedCh8 = [
  ['ch8-01', 'Quon', 'Crystarium', 'Tempus Finis Hat Come'],
  ['ch8-02', 'Carla', 'Crystarium', 'The Melancholy of Carla Ayatsugi'],
  ['ch8-03', 'Ryid', 'Central Command', 'A Test of Our Mettle'],
  ['ch8-04', 'Mutsuki', 'Central Command', 'Kablooey!'],
];
for (const [id, npc, location, title] of expectedCh8) {
  const sc = guide.CH8_MISSABLE_SCENES.find((s) => s.id === id);
  check(
    Boolean(sc && sc.npc === npc && sc.location === location && sc.annalsTitle === title),
    `Ch. 8 scene ${id} mismatch (expected ${npc} / ${location} / ${title})`,
  );
  requireCues(
    `Ch. 8 Scene ${id} HD PT1 Rule`,
    sc?.hdWarning ?? '',
    /Playthrough\s+1/i,
    /NG\+/i,
  );
}
const step30 = stepById.get('step-30');
const wpCh8 = wpById.get('wp-ch8-four-pt1-rubicus-scenes');
const diffCh8 = guide.PSP_VS_HD_DIFFERENCES.find((d) => d.id === 'diff-ch8-scenes');
requireCues(
  'Ch. 8 Four PT1 Rubicus Scenes Safeguard',
  `${step30?.warningBanner ?? ''} ${wpCh8?.summary ?? ''} ${wpCh8?.action ?? ''} ${diffCh8?.hdRemaster ?? ''}`,
  /Playthrough\s+1/i,
  /New\s+Game\+/i,
  /Quon/i,
  /Carla/i,
  /Ryid/i,
  /Mutsuki/i,
);

// =========================================================================
// 5. Airship Setzer via Operation Homecoming + Sakuya Rumble in the Ruins
// =========================================================================
const homecoming = trialById.get('trial-16');
const rumbleTask = taskById.get('task-65');
const setzerEnd = endById.get('end-01');
const wpSetzer = wpById.get('wp-setzer-homecoming-sakuya');
check(
  homecoming?.name === 'Operation Homecoming' && homecoming?.chapter === 7,
  'trial-16 must be Chapter 7 Expert Trial Operation Homecoming',
);
check(
  rumbleTask?.name === 'Rumble in the Ruins' && Boolean(rumbleTask?.missableWarning),
  'task-65 must be Rumble in the Ruins with a missableWarning',
);
requireCues(
  'Setzer & Sakuya Missable Task Order',
  `${wpSetzer?.summary ?? ''} ${wpSetzer?.action ?? ''} ${setzerEnd?.summary ?? ''} ${setzerEnd?.steps.join(' ') ?? ''} ${rumbleTask?.missableWarning ?? ''} ${achById.get('ach-35')?.guideTip ?? ''} ${achById.get('ach-36')?.guideTip ?? ''}`,
  /Operation\s+Homecoming/i,
  /Bazz/i,
  /Silent\s+Key/i,
  /Sakuya/i,
  /Rumble\s+in\s+the\s+Ruins/i,
  /Iron\s+Giant/i,
  /4\s+Dynamo|four\s+Dynamo/i,
  /Growth\s+Egg/i,
  /vanishes\s+permanently|vanishes\s+from\s+Bazz/i,
  /50\s+(?:airborne|sky)/i,
);

// =========================================================================
// 6. 43-vs-44 l'Cie Crystal Correction
// =========================================================================
check(
  guide.LCIE_CRYSTALS.length === 43,
  `Expected exact 43 l'Cie Crystals, got ${guide.LCIE_CRYSTALS.length}`,
);
requireCues(
  "43 l'Cie Crystal Note",
  guide.LCIE_CRYSTAL_NOTE,
  /\b43\s+l'Cie\s+Crystals\b/i,
  /Atra/i,
  /Ring\s+of\s+Pulse/i,
  /Glove\s+of\s+Lindzei/i,
  /Armlet\s+of\s+Etro/i,
  /Amulet\s+of\s+Mwynn/i,
);
const crystalAuditCorpus = normalize(
  [
    guide.LCIE_CRYSTAL_NOTE,
    ...guide.CHAPTER_META.map((c) => c.summary),
    ...guide.CRITICAL_WATCHPOINTS.map((w) => `${w.summary} ${w.action}`),
    ...guide.CAMPAIGN_WALKTHROUGH.map(
      (s) => `${s.summary} ${s.objectives.join(' ')} ${s.tactics ?? ''} ${s.warningBanner ?? ''}`,
    ),
    ...guide.ENDGAME_MILESTONES.map((e) => `${e.summary} ${e.steps.join(' ')}`),
    ...guide.TYPE0_ACHIEVEMENTS.map((a) => `${a.description} ${a.guideTip}`),
  ].join('\n'),
);
check(
  !/(?<!\b(?:not|miscount|miscounts|miscounting|instead\s+of|rather\s+than|vs\.?)\s+)\b44\s+(?:l'Cie\s+)?crystals?\b/i.test(
    crystalAuditCorpus,
  ),
  'Detected stale "44 l\'Cie Crystals" claim in guide data',
);

// =========================================================================
// 7. Repeatable Class Eight Moogle Knowing Tags
// =========================================================================
const kt = guide.KNOWING_TAG_GUIDE;
check(
  kt.isFiniteSet === false,
  'KNOWING_TAG_GUIDE.isFiniteSet MUST be false (repeatable pickups, not a finite checklist)',
);
requireCues(
  'Knowing Tags Class Eight Moogle Rules',
  `${kt.headline} ${kt.summary} ${kt.turnInNpc} ${kt.tradeRule} ${kt.trophyThresholds.map((t) => `${t.count} ${t.name}`).join(' ')} ${kt.rewardTiers.map((r) => `${r.quantity} ${r.reward}`).join(' ')}`,
  /Repeatable/i,
  /respawn/i,
  /Class\s+Eight\s+Moogle/i,
  /SINGLE\s+transaction/i,
  /5\s+Collector\s+of\s+Memories/i,
  /25\s+Mortal\s+Validation/i,
  /99\s*\(Exact\)\s+Phoenix\s+Pinion/i,
);

// =========================================================================
// 8. 6h Free Time Chocobo Breeding Rule
// =========================================================================
const wpChocobo = wpById.get('wp-chocobo-6h-freetime');
const chocoboEnd = endById.get('end-06');
const achEggs = achById.get('ach-39');
const achFlock = achById.get('ach-40');
requireCues(
  '6h Free Time Chocobo Breeding Rule',
  `${wpChocobo?.summary ?? ''} ${wpChocobo?.action ?? ''} ${chocoboEnd?.summary ?? ''} ${chocoboEnd?.steps.join(' ') ?? ''} ${achEggs?.guideTip ?? ''} ${achFlock?.guideTip ?? ''}`,
  /6\s+(?:hours\s+of\s+Akademeia\s+)?Free\s+Time/i,
  /4\s*h(?:ours)?\s+to\s+(?:inspect|hatch)/i,
  /2\s*h(?:ours)?\s+to\s+(?:collect|mature)/i,
  /skipping\s+to\s+Mission\s+Day/i,
  /Chapter\s+2\s+Free\s+Time\s+3/i,
  /Master\s+Chocobo/i,
  /100\s+hatch/i,
);
check(
  guide.CHOCOBO_BREEDING_ROUTES.some((r) => r.result === 'Master'),
  'CHOCOBO_BREEDING_ROUTES must include the Master Chocobo route',
);

// =========================================================================
// 9. Bahamut ZERO Scripted-Only Note
// =========================================================================
const step21 = stepById.get('step-21');
check(
  !guide.EIDOLONS.some((e) => /Bahamut\s+ZERO/i.test(e.name)),
  'Bahamut ZERO MUST NOT be listed as a permanent Eidolon',
);
requireCues(
  'Bahamut ZERO Scripted-Only Rule',
  `${guide.BAHAMUT_ZERO_NOTE} ${step21?.objectives.join(' ') ?? ''} ${step21?.tactics ?? ''}`,
  /22\s+permanently\s+unlockable\s+Eidolons/i,
  /no\s+playable\s+Siren/i,
  /Bahamut\s+ZERO\s+is\s+NOT\s+a\s+permanent\s+covenant/i,
  /scripted\s+emergency\s+summon/i,
  /Shinryu\s+Celestia/i,
  /Fire\s+MIS/i,
);

// =========================================================================
// 10. Playthrough 3 True Gilgamesh Minimum & Weapon Steal Warning
// =========================================================================
const gilGuide = guide.TRUE_GILGAMESH_GUIDE;
const wpGil = wpById.get('wp-gilgamesh-pt3-minimum');
const step17 = stepById.get('step-17');
requireCues(
  'PT3 True Gilgamesh Minimum',
  `${gilGuide.minimumPlaythrough} ${gilGuide.whyPlaythrough3} ${gilGuide.duelRules.join(' ')} ${wpGil?.summary ?? ''} ${wpGil?.action ?? ''} ${step17?.objectives.join(' ') ?? ''}`,
  /Playthrough\s+3/i,
  /Chapter\s+4\s+Free\s+Time\s+2/i,
  /six\s+(?:New\s+Game\+\s+)?Code\s+Crimson/i,
  /Machina's\s+Struggle/i,
  /steal|forfeits/i,
  /save/i,
);
check(
  guide.CADET_WEAPON_PROFILES.length === 14 && gilGuide.portalRotation.length === 4,
  'True Gilgamesh guide must document 4 rotating portals and 14 Class Zero Ultimate Weapons',
);

// =========================================================================
// 11. HD 120k / 150k Solo SPP Thresholds & 20k Formal Attire Cutoff
// =========================================================================
const wpSpp = wpById.get('wp-hd-spp-120k-150k');
const sppEnd = endById.get('end-07');
const ultimaEnd = endById.get('end-08');
const diffSpp = guide.PSP_VS_HD_DIFFERENCES.find((d) => d.id === 'diff-multiplayer-spp');
const godRank = guide.SPP_RANK_LADDER.find((r) => r.rank === 'God');
const ultimaRank = guide.SPP_RANK_LADDER.find((r) => r.lifetimeSpp === 150000);
check(
  godRank?.lifetimeSpp === 120000 && godRank?.reward === 'SP Crystal',
  'SPP_RANK_LADDER must map 120,000 SPP to God rank / SP Crystal',
);
check(
  ultimaRank?.lifetimeSpp === 150000 && /Ultima/i.test(ultimaRank?.reward ?? ''),
  'SPP_RANK_LADDER must map 150,000 SPP to Ultima',
);
requireCues(
  'HD 120k/150k Solo SPP Rules',
  `${wpSpp?.summary ?? ''} ${wpSpp?.action ?? ''} ${sppEnd?.summary ?? ''} ${sppEnd?.steps.join(' ') ?? ''} ${ultimaEnd?.summary ?? ''} ${diffSpp?.hdRemaster ?? ''}`,
  /20,000\s+(?:lifetime\s+)?SPP/i,
  /120,000\s+(?:lifetime\s+)?SPP/i,
  /150,000\s+(?:lifetime\s+)?SPP/i,
  /SP\s+Crystal/i,
  /Ultima/i,
  /Support\s+Personnel/i,
  /dies|die/i,
);

// =========================================================================
// 12. Kazusa / Emina Secret Ending Myth Clarification & Ch. 8 Route Choice
// =========================================================================
const kazEnd = endById.get('end-04');
const emiEnd = endById.get('end-05');
const step31 = stepById.get('step-31');
requireCues(
  'Kazusa & Emina Secret Ending Myth Clarification',
  `${guide.KAZUSA_GUIDE.windowRule} ${guide.KAZUSA_GUIDE.secretEndingMythNote} ${guide.EMINA_GUIDE.secretEndingMythNote} ${kazEnd?.steps.join(' ') ?? ''} ${emiEnd?.steps.join(' ') ?? ''} ${step31?.warningBanner ?? ''}`,
  /2h-6h\s+remain/i,
  /Neither\s+Kazusa\s+nor\s+Emina\s+unlocks\s+the\s+Secret\/Alternate\s+Ending/i,
  /Emina's\s+questline\s+does\s+NOT\s+unlock\s+the\s+Secret\/Alternate\s+Ending/i,
  /Remain\s+Mortal/i,
  /Become\s+l'Cie/i,
);

// =========================================================================
// 13. Ch. 7 168h vs 144h Time Math & 7 Missable Region-Liberation Tasks
// =========================================================================
const wpCh7Time = wpById.get('wp-ch7-168h-vs-144h-trials');
requireCues(
  'Ch. 7 168h vs 144h Trial Budget',
  `${wpCh7Time?.summary ?? ''} ${wpCh7Time?.action ?? ''}`,
  /168\s+hours/i,
  /144\s+hours/i,
  /12\s+Expert\s+Trials/i,
  /six\s+(?:trials|FT1-exclusive)/i,
);
const expectedMissableTaskIds = [
  'task-17',
  'task-28',
  'task-30',
  'task-48',
  'task-51',
  'task-65',
  'task-72',
];
for (const id of expectedMissableTaskIds) {
  const t = taskById.get(id);
  check(
    Boolean(t && t.missableWarning && t.missableWarning.trim().length > 10),
    `Expected missable region/spawn task ${id} to carry missableWarning`,
  );
}

finish(
  'all 8 critical watchpoints, Ch. 7 Mission 2 cutoff banner, 12 Ch. 7 cutoff trophies, 4 PT1-mandatory Ch. 8 Rubicus scenes, Setzer/Homecoming/Sakuya order, 43-vs-44 l\'Cie Crystal correction, repeatable Class Eight Moogle Knowing Tags, 6h Free Time Chocobo breeding, Bahamut ZERO scripted-only rule, PT3 True Gilgamesh minimum, HD 120k/150k SPP thresholds, Kazusa/Emina Secret Ending myth clarification, Ch. 7 168h/144h math & 7 missable tasks verified',
);
