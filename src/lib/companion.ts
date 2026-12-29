import {
  ALL_CH8_SCENE_IDS,
  CH7_CUTOFF_ACHIEVEMENT_IDS,
  getPlaystyleStepIds,
} from '../data/progressIds';
import { cleanSpoilerText } from './spoiler';
import { GUIDE_SLUG, isPlainRecord } from './storage';
import type { GuidePersistedState, PlaystyleMode, RecoveryStatus } from '../types/guide';

export const COMPANION_MIRROR_KEY = `ff-guides:companion:${GUIDE_SLUG}` as const;

export const ALL_PLAYSTYLE_MODES: readonly PlaystyleMode[] = ['story', 'platinum', '100%'];

const VALID_PLAYSTYLES: Record<PlaystyleMode, true> = {
  story: true,
  platinum: true,
  '100%': true,
};

export interface CompanionSettings {
  playstyle: PlaystyleMode;
  focusMode: boolean;
}

export interface CompanionMirrorSummary {
  playstyle: PlaystyleMode;
  focusMode: boolean;
  currentLabel: string;
  nextCutoff: string;
  updatedAt: string;
}

export interface NextCutoffInfo {
  label: string;
  chapter: number;
  stepId: string;
  recoveryStatus: RecoveryStatus;
  remainingCount: number;
}

export function isValidPlaystyleMode(value: unknown): value is PlaystyleMode {
  return (
    typeof value === 'string' &&
    Object.prototype.hasOwnProperty.call(VALID_PLAYSTYLES, value)
  );
}

export function parseCompanionSettings(raw: unknown): CompanionSettings {
  if (!isPlainRecord(raw)) {
    return { playstyle: '100%', focusMode: false };
  }
  return {
    playstyle: isValidPlaystyleMode(raw.playstyle) ? raw.playstyle : '100%',
    focusMode: typeof raw.focusMode === 'boolean' ? raw.focusMode : false,
  };
}

export function readCompanionSettings(
  storage?: Pick<Storage, 'getItem'> | null,
): CompanionSettings {
  try {
    const target =
      storage !== undefined
        ? storage
        : typeof window !== 'undefined'
          ? window.localStorage
          : null;
    if (!target) return { playstyle: '100%', focusMode: false };
    const raw = target.getItem(COMPANION_MIRROR_KEY);
    if (!raw) return { playstyle: '100%', focusMode: false };
    return parseCompanionSettings(JSON.parse(raw));
  } catch {
    return { playstyle: '100%', focusMode: false };
  }
}

// Lightweight step labels so the entry chunk never imports campaignWalkthrough.ts.
const COMPACT_STEP_LABELS: Readonly<Record<string, { chapter: number; label: string }>> = {
  'step-01': { chapter: 1, label: 'Ch. 1 · Mission 0 — The Akademeia Liberation' },
  'step-02': { chapter: 2, label: 'Ch. 2 · Free Time 1 (6h)' },
  'step-03': { chapter: 2, label: "Ch. 2 · Mission 1 — The Cadets' First Deployment" },
  'step-04': { chapter: 2, label: 'Ch. 2 · Free Time 2 (12h)' },
  'step-05': { chapter: 2, label: 'Ch. 2 · Mission 2 — Operation Reconquista (RTS)' },
  'step-06': { chapter: 2, label: 'Ch. 2 · Free Time 3 (24h)' },
  'step-07': { chapter: 2, label: 'Ch. 2 · Mission 3 — Capture of Togoreth Stronghold' },
  'step-08': { chapter: 2, label: 'Ch. 2 · NG+ Code Crimson — Operation Breakthrough' },
  'step-09': { chapter: 3, label: 'Ch. 3 · Free Time 1 (48h)' },
  'step-10': { chapter: 3, label: 'Ch. 3 · Mission 4 — The Infiltration of Iscah' },
  'step-11': { chapter: 3, label: 'Ch. 3 · Free Time 2 (48h)' },
  'step-12': { chapter: 3, label: 'Ch. 3 · Mission 5 — Operation MA Demolition' },
  'step-13': { chapter: 3, label: 'Ch. 3 · NG+ Code Crimson — A Fog-Laden Foray' },
  'step-14': { chapter: 4, label: 'Ch. 4 · Free Time 1: Ingram VIP Suite (12h)' },
  'step-15': { chapter: 4, label: 'Ch. 4 · Mission 6 — Escaping the Imperial Capital' },
  'step-16': { chapter: 4, label: 'Ch. 4 · NG+ Code Crimson — Mission Under Ceasefire' },
  'step-17': { chapter: 4, label: 'Ch. 4 · Free Time 2: Deserted House (8h)' },
  'step-18': { chapter: 5, label: 'Ch. 5 · Free Time 1 (60h)' },
  'step-19': { chapter: 5, label: 'Ch. 5 · Mission 7 — The Reclamation of Eibon (RTS)' },
  'step-20': { chapter: 5, label: 'Ch. 5 · Free Time 2 (60h)' },
  'step-21': { chapter: 5, label: 'Ch. 5 · Mission 8 — The Battle of Judecca' },
  'step-22': { chapter: 5, label: 'Ch. 5 · NG+ Code Crimson — Operation Vulturnus' },
  'step-23': { chapter: 6, label: 'Ch. 6 · Mission 9 — The Clash on Big Bridge' },
  'step-24': { chapter: 6, label: 'Ch. 6 · NG+ Code Crimson — The Last Line of Defense' },
  'step-25': { chapter: 7, label: 'Ch. 7 · Free Time 1 (96h · 6 Expiring Trials)' },
  'step-26': { chapter: 7, label: "Ch. 7 · Mission 10 — The Kingdom's Final Hours (RTS)" },
  'step-27': { chapter: 7, label: 'Ch. 7 · Free Time 2: Final Open Break (72h)' },
  'step-28': { chapter: 7, label: 'Ch. 7 · Mission 11 — Capturing the Imperial Capital' },
  'step-29': { chapter: 7, label: 'Ch. 7 · NG+ Code Crimson — Chapter 7 Alternate Operation' },
  'step-30': { chapter: 8, label: 'Ch. 8 · Final Preparations (0h · 4 PT1 Scenes)' },
  'step-31': { chapter: 8, label: 'Ch. 8 · Mission 12 — Final Dungeon Descent' },
  'step-32': { chapter: 8, label: 'Ch. 8 · Finale — Final Confrontation & Postgame' },
};

function countRemaining(checked: Record<string, true>, ids: readonly string[]): number {
  let n = 0;
  for (const id of ids) {
    if (!checked[id]) n += 1;
  }
  return n;
}

export function getNextMissableCutoff(
  checked: Record<string, true>,
  playstyle: PlaystyleMode,
): NextCutoffInfo | null {
  if (playstyle !== 'story') {
    if (!checked['step-06'] && !checked['end-06']) {
      return {
        label: 'Ch. 2 FT3 — Start 6h Chocobo Breeding Clock before Togoreth',
        chapter: 2,
        stepId: 'step-06',
        recoveryStatus: 'next-playthrough',
        remainingCount: countRemaining(checked, ['end-06', 'step-06']),
      };
    }

    if (!checked['step-09'] && !checked['task-17']) {
      return {
        label: 'Ch. 3 FT1 — Clear Secret Agent Agito II before United Front & claim Glass Pendant',
        chapter: 3,
        stepId: 'step-09',
        recoveryStatus: 'next-playthrough',
        remainingCount: countRemaining(checked, ['task-17', 'trial-02']),
      };
    }

    if (!checked['step-11'] && (!checked['task-26'] || !checked['task-27'])) {
      return {
        label: "Ch. 3 FT2 — Secret Agent Agito III & Iscah Rebuild (The People's Hero)",
        chapter: 3,
        stepId: 'step-11',
        recoveryStatus: 'next-playthrough',
        remainingCount: countRemaining(checked, ['task-26', 'task-27']),
      };
    }
  }

  if (!checked['step-14']) {
    return {
      label: 'Ch. 4 FT1 — Watch Trey, Sice & Rem inside Ingram VIP Suite before exiting',
      chapter: 4,
      stepId: 'step-14',
      recoveryStatus: 'next-playthrough',
      remainingCount: 1,
    };
  }

  if (playstyle !== 'story' && !checked['step-20']) {
    const ch5Remaining = countRemaining(checked, ['task-46', 'task-51']);
    if (ch5Remaining > 0 || !checked['step-20']) {
      return {
        label: 'Ch. 5 FT2 — Finish Kazusa Part 1, Secret Agent Agito V & Buzzkill on the Beach',
        chapter: 5,
        stepId: 'step-20',
        recoveryStatus: 'next-playthrough',
        remainingCount: Math.max(1, ch5Remaining),
      };
    }
  }

  if (playstyle === '100%' && !checked['step-25']) {
    const ft1TrialsLeft = countRemaining(checked, [
      'trial-09',
      'trial-10',
      'trial-11',
      'trial-12',
      'trial-13',
      'trial-14',
    ]);
    if (ft1TrialsLeft > 0) {
      return {
        label: `Ch. 7 FT1 — ${ft1TrialsLeft} Expiring Expert Trial${ft1TrialsLeft === 1 ? '' : 's'} Before Mission Day`,
        chapter: 7,
        stepId: 'step-25',
        recoveryStatus: 'next-playthrough',
        remainingCount: ft1TrialsLeft,
      };
    }
  }

  const ch7CutoffLeft = countRemaining(checked, CH7_CUTOFF_ACHIEVEMENT_IDS);
  const ch7Open =
    playstyle === 'story'
      ? !checked['step-27'] && !checked['step-28']
      : !checked['step-28'] || ch7CutoffLeft > 0;

  if (ch7Open) {
    const remaining =
      playstyle === 'story'
        ? 1
        : Math.max(ch7CutoffLeft, checked['step-27'] ? 0 : 1);
    return {
      label:
        playstyle === 'story'
          ? 'Ch. 7 Point of No Return — Overworld & Towns close at Capturing the Imperial Capital'
          : `Ch. 7 Point of No Return — Finish ${ch7CutoffLeft}/12 Cutoff Awards & Setzer before Ch. 7 Mission 2`,
      chapter: 7,
      stepId: 'step-27',
      recoveryStatus: 'next-playthrough',
      remainingCount: Math.max(1, remaining),
    };
  }

  const ch8ScenesLeft = countRemaining(checked, ALL_CH8_SCENE_IDS);
  if (ch8ScenesLeft > 0) {
    return {
      label: `Ch. 8 Permanent Cutoff — Watch ${ch8ScenesLeft}/4 PT1 Rubicus Farewell Scenes & grab 11 Knowing Tags`,
      chapter: 8,
      stepId: 'step-30',
      recoveryStatus: 'permanent',
      remainingCount: ch8ScenesLeft,
    };
  }

  return null;
}

export function buildCompanionSummary(
  state: GuidePersistedState,
  playstyle: PlaystyleMode,
  focusMode: boolean,
  nowIso: string = new Date().toISOString(),
): CompanionMirrorSummary {
  const { spoilerSafe } = state.preferences;
  const stepIds = getPlaystyleStepIds(playstyle);
  const nextStepId = stepIds.find((id) => !state.checked[id]);
  const rawCurrentLabel = nextStepId
    ? (COMPACT_STEP_LABELS[nextStepId]?.label ?? nextStepId)
    : playstyle === '100%'
      ? 'Campaign Cleared — True 100% Postgame'
      : playstyle === 'platinum'
        ? 'PT1 Route Cleared — Trophy Cleanup'
        : 'Story Campaign Cleared';

  const nextCutoffInfo = getNextMissableCutoff(state.checked, playstyle);
  const rawCutoff = nextCutoffInfo
    ? nextCutoffInfo.label
    : 'All Critical Cutoffs Cleared';

  return {
    playstyle,
    focusMode,
    currentLabel: cleanSpoilerText(rawCurrentLabel, spoilerSafe),
    nextCutoff: cleanSpoilerText(rawCutoff, spoilerSafe),
    updatedAt: nowIso,
  };
}

export function writeCompanionMirror(
  state: GuidePersistedState,
  playstyle: PlaystyleMode,
  focusMode: boolean,
  storage?: Pick<Storage, 'setItem'> | null,
): boolean {
  try {
    const target =
      storage !== undefined
        ? storage
        : typeof window !== 'undefined'
          ? window.localStorage
          : null;
    if (!target) return false;
    const payload = buildCompanionSummary(state, playstyle, focusMode);
    target.setItem(COMPANION_MIRROR_KEY, JSON.stringify(payload));
    return true;
  } catch {
    return false;
  }
}
