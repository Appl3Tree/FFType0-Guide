import { ALL_CH8_SCENE_IDS } from '../data/progressIds';
import type { PlaystyleMode, PreCutoffGateConfig, RecoveryStatus } from '../types/guide';

export interface PreCutoffGateItem {
  id: string;
  isPermanentMissable: boolean;
}

export interface PreCutoffGateEvaluation {
  gateId: string;
  chapter: number;
  title: string;
  cutoffLabel: string;
  recoveryStatus: RecoveryStatus;
  summary: string;
  totalTracked: number;
  completedCount: number;
  remainingItems: readonly PreCutoffGateItem[];
  safeToAdvance: boolean;
  manualReminders: readonly string[];
}

const PERMANENT_MISSABLE_MAP: Readonly<Record<string, true>> = Object.fromEntries(
  ALL_CH8_SCENE_IDS.map((id) => [id, true]),
);

const EMPTY_GATE_IDS: readonly string[] = [];

export function getGateTrackableIdsForMode(
  gate: PreCutoffGateConfig,
  playstyle: PlaystyleMode,
  options?: { showLaterRuns?: boolean },
): readonly string[] {
  const showLaterRuns = options?.showLaterRuns ?? true;
  const base =
    playstyle === 'story'
      ? (gate.storyTrackableIds ?? EMPTY_GATE_IDS)
      : playstyle === 'platinum' && gate.platinumTrackableIds !== undefined
        ? gate.platinumTrackableIds
        : gate.trackableIds;

  // Never drop permanent missable IDs from any gate regardless of playstyle.
  const out = new Set<string>(base);
  if (!showLaterRuns && gate.replayOnlyTrackableIds) {
    for (const id of gate.replayOnlyTrackableIds) {
      if (!PERMANENT_MISSABLE_MAP[id]) {
        out.delete(id);
      }
    }
  }
  for (const id of gate.trackableIds) {
    if (PERMANENT_MISSABLE_MAP[id]) {
      out.add(id);
    }
  }
  return Array.from(out);
}

export function evaluatePreCutoffGate(
  gate: PreCutoffGateConfig,
  checked: Record<string, true>,
  playstyle: PlaystyleMode,
  options?: { showLaterRuns?: boolean },
): PreCutoffGateEvaluation {
  const ids = getGateTrackableIdsForMode(gate, playstyle, options);
  const remainingItems: PreCutoffGateItem[] = [];
  let completedCount = 0;

  for (const id of ids) {
    if (checked[id]) {
      completedCount += 1;
    } else {
      remainingItems.push({
        id,
        isPermanentMissable: Boolean(PERMANENT_MISSABLE_MAP[id]),
      });
    }
  }

  return {
    gateId: gate.id,
    chapter: gate.chapter,
    title: gate.title,
    cutoffLabel: gate.cutoffLabel,
    recoveryStatus: gate.recoveryStatus,
    summary: gate.summary,
    totalTracked: ids.length,
    completedCount,
    remainingItems,
    safeToAdvance: remainingItems.length === 0,
    manualReminders: gate.manualReminders ?? [],
  };
}
