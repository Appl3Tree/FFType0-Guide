import { cleanSpoilerText, safeTitle } from '../lib/spoiler';
import { CADET_WEAPON_PROFILES } from './arsenalAndShops';
import { CAMPAIGN_WALKTHROUGH } from './campaignWalkthrough';
import { EIDOLONS, ENDGAME_MILESTONES, LCIE_CRYSTALS } from './collectiblesAndEndgame';
import {
  CH8_MISSABLE_SCENES,
  CLASS_ZERO_RECRUITS,
  EXPERT_TRIALS,
  MOGLIN_LECTURES,
  TASKS,
} from './freeTimeAndTasks';
import { RUBICUS_BESTIARY } from './rubicusBestiary';
import { TYPE0_ACHIEVEMENTS } from './trophiesAndEditions';

interface ProgressLabelEntry {
  title: string;
  safeTitle?: string;
}

function formatStepLabel(chapter: number, text: string): string {
  return text.startsWith(`Chapter ${chapter}`) ? text : `Ch. ${chapter} · ${text}`;
}

function buildLabels(): Map<string, ProgressLabelEntry> {
  const labels = new Map<string, ProgressLabelEntry>();

  for (const step of CAMPAIGN_WALKTHROUGH) {
    labels.set(step.id, {
      title: formatStepLabel(step.chapter, step.title),
      safeTitle: step.spoilerSafeTitle
        ? formatStepLabel(step.chapter, step.spoilerSafeTitle)
        : undefined,
    });
  }

  for (const trial of EXPERT_TRIALS) {
    labels.set(trial.id, {
      title: `Expert Trial #${trial.number} (Ch. ${trial.chapter}): ${trial.name}`,
    });
  }

  for (const task of TASKS) {
    labels.set(task.id, {
      title: `Task #${task.number} (${task.breakLabel}): ${task.name}`,
    });
  }

  for (const lecture of MOGLIN_LECTURES) {
    labels.set(lecture.id, {
      title: `Moglin Lecture (${lecture.playthrough} · ${lecture.breakLabel}): ${lecture.code}`,
    });
  }

  for (const recruit of CLASS_ZERO_RECRUITS) {
    labels.set(recruit.id, {
      title: `Class Zero Recruit: ${recruit.name}`,
    });
  }

  for (const scene of CH8_MISSABLE_SCENES) {
    labels.set(scene.id, {
      title: `Ch. 8 Rubicus Scene (${scene.npc}): ${scene.annalsTitle}`,
    });
  }

  for (const crystal of LCIE_CRYSTALS) {
    const num = String(crystal.number).padStart(2, '0');
    const fullCrystalName = crystal.name.endsWith("'s")
      ? `${crystal.name} Crystal`
      : crystal.name;
    labels.set(crystal.id, {
      title: `l'Cie Crystal #${num}: ${fullCrystalName}`,
      safeTitle: crystal.spoilerSafeName
        ? `l'Cie Crystal #${num}: ${crystal.spoilerSafeName}`
        : undefined,
    });
  }

  for (const eidolon of EIDOLONS) {
    const num = String(eidolon.number).padStart(2, '0');
    labels.set(eidolon.id, {
      title: `Eidolon #${num} (${eidolon.eidolonClass}): ${eidolon.name}`,
    });
  }

  for (const cadet of CADET_WEAPON_PROFILES) {
    labels.set(cadet.id, {
      title: `Ultimate Weapon (${cadet.cadet}): ${cadet.ultimateWeapon}`,
    });
  }

  for (const milestone of ENDGAME_MILESTONES) {
    labels.set(milestone.id, {
      title: `Endgame: ${milestone.title}`,
      safeTitle: milestone.spoilerSafeTitle
        ? `Endgame: ${milestone.spoilerSafeTitle}`
        : undefined,
    });
  }

  for (const entry of RUBICUS_BESTIARY) {
    if (entry.lookupOnly || entry.rubicusNumber === undefined) continue;
    const num = String(entry.rubicusNumber).padStart(2, '0');
    labels.set(entry.id, {
      title: `Rubicus #${num}: ${entry.name}`,
      safeTitle: entry.spoilerSafeName
        ? `Rubicus #${num}: ${entry.spoilerSafeName}`
        : undefined,
    });
  }

  for (const ach of TYPE0_ACHIEVEMENTS) {
    const num = String(ach.number).padStart(2, '0');
    labels.set(ach.id, {
      title: `Trophy #${num}: ${ach.name}`,
    });
  }

  return labels;
}

let cachedLabels: Map<string, ProgressLabelEntry> | undefined;

export function getProgressLabel(id: string, spoilerSafe = true): string {
  const entry = (cachedLabels ??= buildLabels()).get(id);
  if (!entry) return cleanSpoilerText(id, spoilerSafe);
  return safeTitle(entry.title, entry.safeTitle, spoilerSafe);
}
