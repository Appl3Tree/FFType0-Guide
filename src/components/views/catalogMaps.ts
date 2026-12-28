// Prebuilt ID lookup maps used exclusively by CampaignWalkthroughView for zero-redirect inline dossiers.
// NEVER import this module from CommandHubView or ArsenalAndShopsView to preserve strict chunk isolation.
import {
  CH8_MISSABLE_SCENES,
  CLASS_ZERO_RECRUITS,
  EXPERT_TRIALS,
  MOGLIN_LECTURES,
  TASKS,
} from '../../data/freeTimeAndTasks';
import {
  EIDOLONS,
  ENDGAME_MILESTONES,
  LCIE_CRYSTALS,
} from '../../data/collectiblesAndEndgame';
import { RUBICUS_BESTIARY } from '../../data/rubicusBestiary';
import { TYPE0_ACHIEVEMENTS } from '../../data/trophiesAndEditions';
import type {
  AchievementEntry,
  BestiaryEntry,
  Ch8MissableScene,
  EidolonEntry,
  EndgameMilestoneEntry,
  ExpertTrialEntry,
  LcieCrystalEntry,
  MoglinLectureEntry,
  RecruitEntry,
  TaskEntry,
} from '../../types/guide';

function buildIdMap<T extends { id: string }>(entries: readonly T[]): ReadonlyMap<string, T> {
  const map = new Map<string, T>();
  for (const entry of entries) {
    map.set(entry.id, entry);
  }
  return map;
}

export const TRIAL_BY_ID: ReadonlyMap<string, ExpertTrialEntry> = buildIdMap(EXPERT_TRIALS);
export const TASK_BY_ID: ReadonlyMap<string, TaskEntry> = buildIdMap(TASKS);
export const LECTURE_BY_ID: ReadonlyMap<string, MoglinLectureEntry> = buildIdMap(MOGLIN_LECTURES);
export const RECRUIT_BY_ID: ReadonlyMap<string, RecruitEntry> = buildIdMap(CLASS_ZERO_RECRUITS);
export const CH8_SCENE_BY_ID: ReadonlyMap<string, Ch8MissableScene> =
  buildIdMap(CH8_MISSABLE_SCENES);
export const CRYSTAL_BY_ID: ReadonlyMap<string, LcieCrystalEntry> = buildIdMap(LCIE_CRYSTALS);
export const EIDOLON_BY_ID: ReadonlyMap<string, EidolonEntry> = buildIdMap(EIDOLONS);
export const ENDGAME_BY_ID: ReadonlyMap<string, EndgameMilestoneEntry> =
  buildIdMap(ENDGAME_MILESTONES);
export const BESTIARY_BY_ID: ReadonlyMap<string, BestiaryEntry> = buildIdMap(RUBICUS_BESTIARY);
export const ACHIEVEMENT_BY_ID: ReadonlyMap<string, AchievementEntry> =
  buildIdMap(TYPE0_ACHIEVEMENTS);
