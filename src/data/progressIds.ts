// Strictly ZERO runtime imports so core entry chunk & storage.ts stay lightweight.
import type { GuidePlatform, PlaystyleMode } from '../types/guide';

function numberedIds(prefix: string, count: number, padWidth = 2): string[] {
  return Array.from(
    { length: count },
    (_, i) => `${prefix}-${String(i + 1).padStart(padWidth, '0')}`,
  );
}

// 32 Sequential Campaign Steps (Ch. 1–8: 13 Story Missions, 6 NG+ Code Crimson, 11 Free Time Breaks, Finale)
export const ALL_STEP_IDS: string[] = numberedIds('step', 32);

// 20 Expert Trials (4 Ch. 3 + 4 Ch. 5 + 12 Ch. 7)
export const ALL_TRIAL_IDS: string[] = numberedIds('trial', 20);

// 77 Tasks (58 Akademeia + 2 Ingram + 17 Town)
export const ALL_TASK_IDS: string[] = numberedIds('task', 77);

// 60 Moglin Lectures (30 PT1 + 30 NG+)
export const ALL_PT1_LECTURE_IDS: string[] = numberedIds('lec-pt1', 30);
export const ALL_NG_LECTURE_IDS: string[] = numberedIds('lec-ng', 30);
export const ALL_LECTURE_IDS: string[] = [...ALL_PT1_LECTURE_IDS, ...ALL_NG_LECTURE_IDS];

// 5 Class Zero Recruits (Naghi, Quon, Carla, Mutsuki, Ryid)
export const ALL_RECRUIT_IDS: string[] = numberedIds('rec', 5);

// 4 True First-Playthrough Rubicus Missable Scenes in Chapter 8
export const ALL_CH8_SCENE_IDS: string[] = numberedIds('ch8', 4);

// 43 l'Cie Crystals (verified exact total across Prima, Gamer Guides, TrueAchievements, GameFAQs)
export const ALL_CRYSTAL_IDS: string[] = numberedIds('crys', 43);

// 22 Permanently Unlockable Eidolons across 6 classes (Bahamut ZERO is scripted-only)
export const ALL_EIDOLON_IDS: string[] = numberedIds('eid', 22);

// 14 Playthrough-3 True Gilgamesh Ultimate Weapons (1 per Class Zero cadet)
export const ALL_ULTIMATE_WEAPON_IDS: string[] = numberedIds('ult', 14);

// 8 Major Endgame & Side-System Milestones (Setzer, Tower of Agito, Nox Suzaku, Kazusa, Emina, Master Chocobo, SP Crystal, Ultima/l'Cie Mode)
export const ALL_ENDGAME_IDS: string[] = numberedIds('end', 8);

// 81 Rubicus Enemy Compendium Entries
export const ALL_BESTIARY_IDS: string[] = numberedIds('best', 81);

// 50 PS4 Trophies (ach-01 = Platinum; ach-02..ach-50 = 49 core objectives shared with Xbox 1,000G & Steam 49)
export const ALL_ACHIEVEMENT_IDS: string[] = numberedIds('ach', 50);
export const CORE_ACHIEVEMENT_IDS: string[] = ALL_ACHIEVEMENT_IDS.slice(1); // 49 non-Platinum

export const CH7_CUTOFF_ACHIEVEMENT_IDS: string[] = [
  'ach-27', // The Hunted Becomes the Hunter
  'ach-28', // Total Domination
  'ach-35', // The Ark of Agito
  'ach-36', // Master Marksman
  'ach-37', // Rookie Wrangler
  'ach-38', // The Chocobo Whisperer
  'ach-39', // Eggs-citing Development
  'ach-40', // One Big Happy Flock
  'ach-41', // Hard Work's Reward
  'ach-44', // The Great Liberator
  'ach-45', // Teacher's Pet
  'ach-46', // Moogle Mingler
];

export const ALL_TRACKABLE_IDS: string[] = [
  ...ALL_STEP_IDS,
  ...ALL_TRIAL_IDS,
  ...ALL_TASK_IDS,
  ...ALL_LECTURE_IDS,
  ...ALL_RECRUIT_IDS,
  ...ALL_CH8_SCENE_IDS,
  ...ALL_CRYSTAL_IDS,
  ...ALL_EIDOLON_IDS,
  ...ALL_ULTIMATE_WEAPON_IDS,
  ...ALL_ENDGAME_IDS,
  ...ALL_BESTIARY_IDS,
  ...ALL_ACHIEVEMENT_IDS,
]; // Exact total: 416 IDs

export const VALID_WATCHPOINT_IDS: readonly string[] = [
  'wp-ch7-imperial-capital-cutoff',
  'wp-ch8-four-pt1-rubicus-scenes',
  'wp-setzer-homecoming-sakuya',
  'wp-chocobo-6h-freetime',
  'wp-ch7-168h-vs-144h-trials',
  'wp-gilgamesh-pt3-minimum',
  'wp-missable-tasks-before-liberation',
  'wp-hd-spp-120k-150k',
];

export const VALID_NOTE_KEYS: readonly string[] = [
  'hub-notes',
  'walkthrough-notes',
  'freetime-notes',
  'collectibles-notes',
  'bestiary-notes',
  'arsenal-notes',
  'ch-1',
  'ch-2',
  'ch-3',
  'ch-4',
  'ch-5',
  'ch-6',
  'ch-7',
  'ch-8',
];

export interface ProgressSummary {
  stepsDone: number;
  stepsTotal: number;
  trialsDone: number;
  trialsTotal: number;
  tasksDone: number;
  tasksTotal: number;
  lecturesPt1Done: number;
  lecturesNgDone: number;
  lecturesTotal: number;
  recruitsDone: number;
  recruitsTotal: number;
  ch8ScenesDone: number;
  ch8ScenesTotal: number;
  crystalsDone: number;
  crystalsTotal: number;
  eidolonsDone: number;
  eidolonsTotal: number;
  ultWeaponsDone: number;
  ultWeaponsTotal: number;
  endgameDone: number;
  endgameTotal: number;
  bestiaryDone: number;
  bestiaryTotal: number;
  achievementsDone: number;
  achievementsTotal: number;
  ch7CutoffAchDone: number;
  ch7CutoffAchTotal: number;
  platformPercent: number;
  overallDone: number;
  overallTotal: number;
  overallPercent: number;
}

function countChecked(checked: Record<string, true>, ids: readonly string[]): number {
  let n = 0;
  for (const id of ids) {
    if (checked[id]) n += 1;
  }
  return n;
}

export function getPlatformAchievementIds(platform: GuidePlatform): string[] {
  return platform === 'ps4' ? ALL_ACHIEVEMENT_IDS : CORE_ACHIEVEMENT_IDS;
}

export function getProgressSummary(
  checked: Record<string, true>,
  platform: GuidePlatform,
): ProgressSummary {
  const stepsDone = countChecked(checked, ALL_STEP_IDS);
  const trialsDone = countChecked(checked, ALL_TRIAL_IDS);
  const tasksDone = countChecked(checked, ALL_TASK_IDS);
  const lecturesPt1Done = countChecked(checked, ALL_PT1_LECTURE_IDS);
  const lecturesNgDone = countChecked(checked, ALL_NG_LECTURE_IDS);
  const recruitsDone = countChecked(checked, ALL_RECRUIT_IDS);
  const ch8ScenesDone = countChecked(checked, ALL_CH8_SCENE_IDS);
  const crystalsDone = countChecked(checked, ALL_CRYSTAL_IDS);
  const eidolonsDone = countChecked(checked, ALL_EIDOLON_IDS);
  const ultWeaponsDone = countChecked(checked, ALL_ULTIMATE_WEAPON_IDS);
  const endgameDone = countChecked(checked, ALL_ENDGAME_IDS);
  const bestiaryDone = countChecked(checked, ALL_BESTIARY_IDS);

  // Exclude Platinum (ach-01) from core achievement progress denominator on PS4 so 49/49 = 100%
  const coreAchDone = countChecked(checked, CORE_ACHIEVEMENT_IDS);
  const achievementsTotal = CORE_ACHIEVEMENT_IDS.length; // 49 core across PS4/Xbox/Steam
  const ch7CutoffAchDone = countChecked(checked, CH7_CUTOFF_ACHIEVEMENT_IDS);

  const platformPercent =
    achievementsTotal > 0 ? Math.round((coreAchDone / achievementsTotal) * 100) : 0;

  // True 100% Perfect Game overall total = 415 (all 416 minus auto-award Platinum ach-01)
  const overallDone =
    stepsDone +
    trialsDone +
    tasksDone +
    lecturesPt1Done +
    lecturesNgDone +
    recruitsDone +
    ch8ScenesDone +
    crystalsDone +
    eidolonsDone +
    ultWeaponsDone +
    endgameDone +
    bestiaryDone +
    coreAchDone;

  const overallTotal =
    ALL_STEP_IDS.length +
    ALL_TRIAL_IDS.length +
    ALL_TASK_IDS.length +
    ALL_LECTURE_IDS.length +
    ALL_RECRUIT_IDS.length +
    ALL_CH8_SCENE_IDS.length +
    ALL_CRYSTAL_IDS.length +
    ALL_EIDOLON_IDS.length +
    ALL_ULTIMATE_WEAPON_IDS.length +
    ALL_ENDGAME_IDS.length +
    ALL_BESTIARY_IDS.length +
    achievementsTotal;

  // platform is accepted for future platform-scoped expansions; currently all 3 HD platforms share the 49 core objectives
  void platform;

  return {
    stepsDone,
    stepsTotal: ALL_STEP_IDS.length,
    trialsDone,
    trialsTotal: ALL_TRIAL_IDS.length,
    tasksDone,
    tasksTotal: ALL_TASK_IDS.length,
    lecturesPt1Done,
    lecturesNgDone,
    lecturesTotal: ALL_LECTURE_IDS.length,
    recruitsDone,
    recruitsTotal: ALL_RECRUIT_IDS.length,
    ch8ScenesDone,
    ch8ScenesTotal: ALL_CH8_SCENE_IDS.length,
    crystalsDone,
    crystalsTotal: ALL_CRYSTAL_IDS.length,
    eidolonsDone,
    eidolonsTotal: ALL_EIDOLON_IDS.length,
    ultWeaponsDone,
    ultWeaponsTotal: ALL_ULTIMATE_WEAPON_IDS.length,
    endgameDone,
    endgameTotal: ALL_ENDGAME_IDS.length,
    bestiaryDone,
    bestiaryTotal: ALL_BESTIARY_IDS.length,
    achievementsDone: coreAchDone,
    achievementsTotal,
    ch7CutoffAchDone,
    ch7CutoffAchTotal: CH7_CUTOFF_ACHIEVEMENT_IDS.length,
    platformPercent,
    overallDone,
    overallTotal,
    overallPercent: overallTotal > 0 ? Math.round((overallDone / overallTotal) * 100) : 0,
  };
}

// =========================================================================
// Playstyle Mode Membership & Dynamic Progress Summary
// Permanent missables (ch8-01..04) & Points of No Return are NEVER hidden.
// =========================================================================
export const CODE_CRIMSON_STEP_IDS: readonly string[] = [
  'step-08',
  'step-13',
  'step-16',
  'step-22',
  'step-24',
  'step-29',
];

const CODE_CRIMSON_STEP_MAP: Readonly<Record<string, true>> = {
  'step-08': true,
  'step-13': true,
  'step-16': true,
  'step-22': true,
  'step-24': true,
  'step-29': true,
};

export const STORY_STEP_IDS: readonly string[] = [
  'step-01',
  'step-03',
  'step-05',
  'step-07',
  'step-10',
  'step-12',
  'step-14', // Ch. 4 VIP Suite lockout — never hide cutoff warnings
  'step-15',
  'step-19',
  'step-21',
  'step-23',
  'step-26',
  'step-27', // Ch. 7 Point of No Return — never hide PONR
  'step-28',
  'step-30', // Ch. 8 4 Permanent Missables — never hide permanent missables
  'step-31',
  'step-32',
];

const STORY_STEP_MAP: Readonly<Record<string, true>> = {
  'step-01': true,
  'step-03': true,
  'step-05': true,
  'step-07': true,
  'step-10': true,
  'step-12': true,
  'step-14': true,
  'step-15': true,
  'step-19': true,
  'step-21': true,
  'step-23': true,
  'step-26': true,
  'step-27': true,
  'step-28': true,
  'step-30': true,
  'step-31': true,
  'step-32': true,
};

export const PLATINUM_STEP_IDS: readonly string[] = ALL_STEP_IDS.filter(
  (id) => !CODE_CRIMSON_STEP_MAP[id],
);

export const STORY_TRACKABLE_IDS: readonly string[] = [
  ...STORY_STEP_IDS,
  ...ALL_CH8_SCENE_IDS,
]; // 17 story/PONR steps + 4 permanent Ch. 8 PT1 scenes = 21

export const PLATINUM_TRACKABLE_IDS: readonly string[] = [
  ...PLATINUM_STEP_IDS,
  'trial-16', // Operation Homecoming (Airship Setzer unlock)
  ...ALL_CH8_SCENE_IDS, // 4 permanent Ch. 8 PT1 scenes (never hidden)
  'end-01', // Airship Setzer
  'end-06', // Chocobo Breeding (100 hatches)
  ...CORE_ACHIEVEMENT_IDS, // 49 core platform awards (incl. 12 Ch. 7 cutoffs)
]; // 26 + 1 + 4 + 2 + 49 = 82

export const TRUE_100_TRACKABLE_IDS: readonly string[] = ALL_TRACKABLE_IDS.filter(
  (id) => id !== 'ach-01',
); // 415

export interface PlaystyleModeMeta {
  id: PlaystyleMode;
  label: string;
  shortLabel: string;
  tagline: string;
  description: string;
}

export const PLAYSTYLE_MODES_META: readonly PlaystyleModeMeta[] = [
  {
    id: 'story',
    label: 'Story / Casual · Zero Missables',
    shortLabel: 'Story / Casual',
    tagline: 'Zero Missables',
    description:
      'Primary story missions, Points of No Return, and the 4 permanent Chapter 8 Playthrough 1 Rubicus scenes.',
  },
  {
    id: 'platinum',
    label: 'Platinum / Trophies',
    shortLabel: 'Platinum / 1,000G',
    tagline: 'Single-Run Awards',
    description:
      'Single-playthrough route covering all 26 PT1 steps, 49 core awards (incl. all 12 Ch. 7 cutoffs), Airship Setzer, Chocobos, and 4 permanent Ch. 8 scenes.',
  },
  {
    id: '100%',
    label: 'True 100% Perfect',
    shortLabel: 'True 100%',
    tagline: '3-Playthrough Codex',
    description:
      'All 415 objectives across 3 runs: Code Crimson, Finis/l\'Cie Mode, all 43 Crystals, 22 Eidolons, 81 Rubicus entries, 77 Tasks, 60 Lectures & 14 True Gilgamesh Ultimates.',
  },
];

export interface PlaystyleProgressSummary {
  mode: PlaystyleMode;
  label: string;
  shortLabel: string;
  tagline: string;
  done: number;
  total: number;
  percent: number;
  stepsDone: number;
  stepsTotal: number;
  permanentMissablesDone: number;
  permanentMissablesTotal: number;
  ch7CutoffDone: number;
  ch7CutoffTotal: number;
}

export function getPlaystyleStepIds(mode: PlaystyleMode): readonly string[] {
  if (mode === 'story') return STORY_STEP_IDS;
  if (mode === 'platinum') return PLATINUM_STEP_IDS;
  return ALL_STEP_IDS;
}

export function getPlaystyleTrackableIds(mode: PlaystyleMode): readonly string[] {
  if (mode === 'story') return STORY_TRACKABLE_IDS;
  if (mode === 'platinum') return PLATINUM_TRACKABLE_IDS;
  return TRUE_100_TRACKABLE_IDS;
}

export function isStepVisibleForPlaystyle(stepId: string, mode: PlaystyleMode): boolean {
  if (mode === '100%') return true;
  if (mode === 'platinum') return !CODE_CRIMSON_STEP_MAP[stepId];
  return Boolean(STORY_STEP_MAP[stepId]);
}

export function canShowLaterRuns(
  checked: Record<string, true>,
  spoilerSafe: boolean,
): boolean {
  if (!spoilerSafe) return true;
  if (checked['step-32'] || checked['ach-09']) return true;
  for (const id of CODE_CRIMSON_STEP_IDS) {
    if (checked[id]) return true;
  }
  for (const id of ALL_NG_LECTURE_IDS) {
    if (checked[id]) return true;
  }
  return false;
}

export function getPlaystyleSummary(
  checked: Record<string, true>,
  mode: PlaystyleMode,
  platform: GuidePlatform,
): PlaystyleProgressSummary {
  void platform;
  const meta = PLAYSTYLE_MODES_META.find((m) => m.id === mode) ?? PLAYSTYLE_MODES_META[2]!;
  const trackableIds = getPlaystyleTrackableIds(mode);
  const stepIds = getPlaystyleStepIds(mode);
  const done = countChecked(checked, trackableIds);
  const total = trackableIds.length;
  const stepsDone = countChecked(checked, stepIds);
  const permanentMissablesDone = countChecked(checked, ALL_CH8_SCENE_IDS);
  const ch7CutoffDone = countChecked(checked, CH7_CUTOFF_ACHIEVEMENT_IDS);

  return {
    mode,
    label: meta.label,
    shortLabel: meta.shortLabel,
    tagline: meta.tagline,
    done,
    total,
    percent: total > 0 ? Math.round((done / total) * 100) : 0,
    stepsDone,
    stepsTotal: stepIds.length,
    permanentMissablesDone,
    permanentMissablesTotal: ALL_CH8_SCENE_IDS.length,
    ch7CutoffDone,
    ch7CutoffTotal: CH7_CUTOFF_ACHIEVEMENT_IDS.length,
  };
}
