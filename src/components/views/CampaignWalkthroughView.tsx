import { memo, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Compass,
  Eye,
  EyeOff,
  Flame,
  Focus,
  Gem,
  GraduationCap,
  ListChecks,
  MapPin,
  ShieldAlert,
  Skull,
  Sparkles,
  Store,
  Sun,
  Swords,
  Users,
} from 'lucide-react';
import { CAMPAIGN_WALKTHROUGH } from '../../data/campaignWalkthrough';
import { CHAPTER_META } from '../../data/chapterMeta';
import {
  TOWER_OF_AGITO_FLOORS,
  TOWER_OF_AGITO_LOADOUTS,
  TOWER_OF_AGITO_PREPARATION,
} from '../../data/collectiblesAndEndgame';
import {
  canShowLaterRuns,
  getPlaystyleSummary,
  isStepVisibleForPlaystyle,
} from '../../data/progressIds';
import { getProgressLabel } from '../../data/progressLabels';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { useWakeLock } from '../../hooks/useWakeLock';
import { getNextMissableCutoff } from '../../lib/companion';
import { cleanSpoilerText, safeTitle, scrollAndFocusElement } from '../../lib/spoiler';
import { ALL_SCOPES, type ValidNoteKey } from '../../lib/storage';
import type {
  AchievementEntry,
  BestiaryEntry,
  Ch8MissableScene,
  EidolonEntry,
  EndgameMilestoneEntry,
  ExpertTrialEntry,
  GuidePlatform,
  GuidePreferences,
  GuideScopeTag,
  LcieCrystalEntry,
  MoglinLectureEntry,
  PlaystyleMode,
  RecruitEntry,
  TaskEntry,
  WalkthroughStep,
} from '../../types/guide';
import { BossQuickCardPanel } from '../ui/BossQuickCardPanel';
import { ClassZeroBladeCardIcon } from '../ui/GameIcons';
import { PlaystyleSelector } from '../ui/PlaystyleSelector';
import { PreCutoffGate } from '../ui/PreCutoffGate';
import { RecoveryBadge } from '../ui/RecoveryBadge';
import { ScopeFilterBar } from '../ui/scopeFilter';
import { matchesScope } from '../ui/scopeUtils';
import { ScratchpadBox } from '../ui/ScratchpadBox';
import { SpoilerRevealTitle, SpoilerText } from '../ui/SpoilerText';
import { T0Checkbox } from '../ui/T0Checkbox';
import { TacticalSortieMeter } from '../ui/TacticalSortieMeter';
import { scheduleAnchorFocus, type NavigationRequest } from '../ui/tabListNav';
import {
  ACHIEVEMENT_BY_ID,
  BESTIARY_BY_ID,
  CH8_SCENE_BY_ID,
  CRYSTAL_BY_ID,
  EIDOLON_BY_ID,
  ENDGAME_BY_ID,
  LECTURE_BY_ID,
  RECRUIT_BY_ID,
  TASK_BY_ID,
  TRIAL_BY_ID,
} from './catalogMaps';
import {
  AchievementDossierBody,
  BestiaryDossierBody,
  CrystalDossierBody,
  EidolonDossierBody,
  EndgameDossierBody,
  TaskDossierBody,
  TowerFloorTable,
  TowerPreparationGrid,
  TrialDossierBody,
} from './entryBodies';

interface CampaignWalkthroughViewProps {
  pendingNav: NavigationRequest | null;
  onConsumeNav: () => void;
}

const CHAPTER_NOTE_KEYS: readonly ValidNoteKey[] = [
  'ch-1',
  'ch-2',
  'ch-3',
  'ch-4',
  'ch-5',
  'ch-6',
  'ch-7',
  'ch-8',
];

const EMPTY_STEPS: readonly WalkthroughStep[] = [];

const EARLY_CHAPTER_SCOPES: readonly GuideScopeTag[] = [
  'story',
  'missable',
  'platform-specific',
];
const FIRST_RUN_SCOPES: readonly GuideScopeTag[] = [
  'story',
  'missable',
  'endgame',
  'platform-specific',
];

const STEP_BY_ID: ReadonlyMap<string, WalkthroughStep> = (() => {
  const map = new Map<string, WalkthroughStep>();
  for (const step of CAMPAIGN_WALKTHROUGH) {
    map.set(step.id, step);
  }
  return map;
})();

const STEPS_BY_CHAPTER: ReadonlyMap<number, readonly WalkthroughStep[]> = (() => {
  const grouped = new Map<number, WalkthroughStep[]>();
  for (const step of CAMPAIGN_WALKTHROUGH) {
    const existing = grouped.get(step.chapter);
    if (existing) {
      existing.push(step);
    } else {
      grouped.set(step.chapter, [step]);
    }
  }
  return grouped;
})();

const STEP_KIND_META: Record<
  WalkthroughStep['kind'],
  { label: string; badgeClass: string; borderClass: string }
> = {
  mission: {
    label: 'Story Mission',
    badgeClass: 't0-badge-crimson',
    borderClass: 'border-l-[var(--accent-crimson)]',
  },
  freetime: {
    label: 'Free Time',
    badgeClass: 't0-badge-brass',
    borderClass: 'border-l-[var(--accent-brass)]',
  },
  'code-crimson': {
    label: 'New Game+ · Code Crimson',
    badgeClass: 't0-stamp-crimson',
    borderClass: 'border-l-[var(--accent-crimson-strong)]',
  },
  rts: {
    label: 'Regional Dominance',
    badgeClass: 't0-badge-steel',
    borderClass: 'border-l-[var(--accent-steel)]',
  },
  finale: {
    label: 'Finale',
    badgeClass: 't0-badge-crimson',
    borderClass: 'border-l-[var(--accent-crimson-strong)]',
  },
};

function resolveLinkedEntries<T>(
  ids: readonly string[] | undefined,
  lookup: ReadonlyMap<string, T>,
): T[] {
  if (!ids || ids.length === 0) return [];
  const results: T[] = [];
  for (const id of ids) {
    const item = lookup.get(id);
    if (item !== undefined) {
      results.push(item);
    }
  }
  return results;
}

interface InlineDossierDisclosureProps {
  title: string;
  icon: ReactNode;
  doneCount?: number;
  totalCount?: number;
  badgeText?: string;
  accent?: 'default' | 'crimson' | 'brass' | 'crystal';
  children: () => ReactNode;
}

function InlineDossierDisclosure({
  title,
  icon,
  doneCount,
  totalCount,
  badgeText,
  accent = 'default',
  children,
}: InlineDossierDisclosureProps) {
  const [open, setOpen] = useState(false);
  const hasCounts = doneCount !== undefined && totalCount !== undefined;
  const allDone = hasCounts && totalCount > 0 && doneCount >= totalCount;
  const pillText = badgeText ?? (hasCounts ? `${doneCount}/${totalCount}` : undefined);

  const wrapperClass =
    accent === 'crimson'
      ? 'border border-[var(--accent-crimson)] bg-[var(--accent-crimson-soft)]'
      : 't0-inset';

  const countBadgeClass = allDone
    ? 't0-badge-crystal'
    : accent === 'crimson'
      ? 't0-badge-crimson'
      : accent === 'brass'
        ? 't0-badge-brass'
        : accent === 'crystal'
          ? 't0-badge-crystal'
          : 't0-badge-steel';

  return (
    <details
      open={open}
      onToggle={(e) => setOpen(e.currentTarget.open)}
      className={wrapperClass}
    >
      <summary className="t0-touch flex cursor-pointer list-none items-center justify-between gap-2 px-3 py-2 text-xs font-bold text-[var(--text-primary)] [&::-webkit-details-marker]:hidden">
        <span className="inline-flex min-w-0 items-center gap-2">
          <span className="shrink-0" aria-hidden="true">
            {icon}
          </span>
          <span className="truncate">{title}</span>
        </span>
        <span className="inline-flex shrink-0 items-center gap-2">
          {pillText && (
            <span
              className={`px-2 py-0.5 font-mono text-[11px] font-bold tabular-nums ${countBadgeClass}`}
            >
              {pillText}
            </span>
          )}
          {open ? (
            <ChevronDown className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
          ) : (
            <ChevronRight className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
          )}
        </span>
      </summary>

      {open && (
        <div className="space-y-2.5 border-t border-dashed border-[var(--border-dashed)] bg-[var(--bg-dossier)] p-3">
          {children()}
        </div>
      )}
    </details>
  );
}

interface WalkthroughStepCardProps {
  step: WalkthroughStep;
  checkedMap: Record<string, true>;
  isStepChecked: boolean;
  isBookmarked: boolean;
  spoilerSafe: boolean;
  showLaterRuns: boolean;
  platform: GuidePlatform;
  playstyle: PlaystyleMode;
  onToggleChecked: (id: string) => void;
  onToggleBookmark: (chapter: number, stepId: string, currentlyBookmarked: boolean) => void;
  onRevealLaterRuns?: () => void;
}

const PLATINUM_ENDGAME_MAP: Readonly<Record<string, true>> = {
  'end-01': true,
  'end-06': true,
};

const WalkthroughStepCard = memo(function WalkthroughStepCard({
  step,
  checkedMap,
  isStepChecked,
  isBookmarked,
  spoilerSafe,
  showLaterRuns,
  platform,
  playstyle,
  onToggleChecked,
  onToggleBookmark,
  onRevealLaterRuns,
}: WalkthroughStepCardProps) {
  const kindMeta = STEP_KIND_META[step.kind];
  const safeStepTitle = safeTitle(step.title, step.spoilerSafeTitle, spoilerSafe);
  const route = step.route;

  const linkedBestiary = useMemo<BestiaryEntry[]>(
    () => resolveLinkedEntries(step.linkedBestiaryIds, BESTIARY_BY_ID),
    [step.linkedBestiaryIds],
  );
  const linkedTrials = useMemo<ExpertTrialEntry[]>(
    () => resolveLinkedEntries(step.linkedTrialIds, TRIAL_BY_ID),
    [step.linkedTrialIds],
  );
  const linkedTasks = useMemo<TaskEntry[]>(
    () => resolveLinkedEntries(step.linkedTaskIds, TASK_BY_ID),
    [step.linkedTaskIds],
  );
  const linkedLectures = useMemo<MoglinLectureEntry[]>(
    () => resolveLinkedEntries(step.linkedLectureIds, LECTURE_BY_ID),
    [step.linkedLectureIds],
  );
  const linkedRecruits = useMemo<RecruitEntry[]>(
    () => resolveLinkedEntries(step.linkedRecruitIds, RECRUIT_BY_ID),
    [step.linkedRecruitIds],
  );
  const linkedCh8Scenes = useMemo<Ch8MissableScene[]>(
    () => resolveLinkedEntries(step.linkedCh8SceneIds, CH8_SCENE_BY_ID),
    [step.linkedCh8SceneIds],
  );
  const linkedCrystals = useMemo<LcieCrystalEntry[]>(
    () => resolveLinkedEntries(step.linkedCrystalIds, CRYSTAL_BY_ID),
    [step.linkedCrystalIds],
  );
  const linkedEidolons = useMemo<EidolonEntry[]>(
    () => resolveLinkedEntries(step.linkedEidolonIds, EIDOLON_BY_ID),
    [step.linkedEidolonIds],
  );
  const linkedEndgame = useMemo<EndgameMilestoneEntry[]>(
    () => resolveLinkedEntries(step.linkedEndgameIds, ENDGAME_BY_ID),
    [step.linkedEndgameIds],
  );
  const linkedAchievements = useMemo<AchievementEntry[]>(
    () =>
      resolveLinkedEntries(step.linkedAchievementIds, ACHIEVEMENT_BY_ID).filter((ach) =>
        ach.platforms.includes(platform),
      ),
    [step.linkedAchievementIds, platform],
  );

  const pt1Lectures = useMemo(
    () => linkedLectures.filter((lec) => lec.playthrough === 'PT1'),
    [linkedLectures],
  );
  const ngLectures = useMemo(
    () =>
      playstyle === '100%' && showLaterRuns
        ? linkedLectures.filter((lec) => lec.playthrough === 'NG+')
        : [],
    [linkedLectures, playstyle, showLaterRuns],
  );

  const visibleTrials = useMemo(
    () => (playstyle === 'story' ? [] : linkedTrials),
    [linkedTrials, playstyle],
  );
  const visibleTasks = useMemo(
    () =>
      playstyle === 'story'
        ? []
        : linkedTasks.filter((task) => showLaterRuns || task.id !== 'task-32'),
    [linkedTasks, playstyle, showLaterRuns],
  );
  const visibleLectures = useMemo(
    () => (playstyle === 'story' ? [] : [...pt1Lectures, ...ngLectures]),
    [playstyle, pt1Lectures, ngLectures],
  );
  const visibleRecruits = useMemo(
    () => (playstyle === 'story' ? [] : linkedRecruits),
    [linkedRecruits, playstyle],
  );
  const visibleCrystals = useMemo(
    () => (playstyle === '100%' ? linkedCrystals : []),
    [linkedCrystals, playstyle],
  );
  const visibleEidolons = useMemo(
    () =>
      playstyle === '100%' && showLaterRuns
        ? linkedEidolons
        : linkedEidolons.filter((eid) => !eid.requiresNgPlus),
    [linkedEidolons, playstyle, showLaterRuns],
  );

  const visibleShops = useMemo(() => {
    if (!step.shopUnlocks || step.shopUnlocks.length === 0) return [];
    return step.shopUnlocks
      .filter((shop) => showLaterRuns || !shop.afterStoryClear)
      .map((shop) => ({
        ...shop,
        recommendedBuys: shop.recommendedBuys.filter(
          (buy) => showLaterRuns || !buy.afterStoryClear,
        ),
        notableStock: shop.notableStock?.filter(
          (row) => showLaterRuns || !row.afterStoryClear,
        ),
      }))
      .filter(
        (shop) =>
          shop.recommendedBuys.length > 0 ||
          (shop.notableStock !== undefined && shop.notableStock.length > 0),
      );
  }, [step.shopUnlocks, showLaterRuns]);
  const visibleEndgame = useMemo(
    () =>
      playstyle === '100%'
        ? linkedEndgame
        : playstyle === 'platinum'
          ? linkedEndgame.filter((m) => Boolean(PLATINUM_ENDGAME_MAP[m.id]))
          : [],
    [linkedEndgame, playstyle],
  );
  const visibleAchievements = useMemo(
    () => (playstyle === 'story' ? [] : linkedAchievements),
    [linkedAchievements, playstyle],
  );

  const countDone = (items: readonly { id: string }[]): number => {
    let n = 0;
    for (const item of items) {
      if (checkedMap[item.id]) n += 1;
    }
    return n;
  };

  const trackableBestiary = useMemo(
    () => linkedBestiary.filter((entry) => !entry.lookupOnly),
    [linkedBestiary],
  );

  const hasLinkedDossiers =
    linkedCh8Scenes.length > 0 ||
    visibleTrials.length > 0 ||
    visibleTasks.length > 0 ||
    visibleLectures.length > 0 ||
    visibleRecruits.length > 0 ||
    visibleCrystals.length > 0 ||
    visibleEidolons.length > 0 ||
    visibleEndgame.length > 0 ||
    linkedBestiary.length > 0 ||
    visibleAchievements.length > 0;

  return (
    <article
      id={step.id}
      tabIndex={-1}
      className={`t0-dossier scroll-mt-36 border-l-[4px] p-4 focus:outline-none sm:p-5 ${
        isStepChecked ? 'border-l-[var(--accent-crystal)]' : kindMeta.borderClass
      }`}
    >
      {/* Card Header */}
      <div className="flex items-start gap-2.5">
        <T0Checkbox
          checked={isStepChecked}
          onChange={() => onToggleChecked(step.id)}
          ariaLabel={`Mark step ${step.order} complete: ${safeStepTitle}`}
        />

        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="t0-badge-muted px-2 py-0.5 font-mono text-xs font-bold tabular-nums">
                Step {String(step.order).padStart(2, '0')}
              </span>
              <span
                className={`px-2 py-0.5 text-xs font-bold ${kindMeta.badgeClass}`}
              >
                {kindMeta.label}
              </span>
              {step.recommendedLevel && (
                <span className="t0-badge-steel px-2 py-0.5 font-mono text-xs font-semibold">
                  {step.recommendedLevel}
                </span>
              )}
              {(step.freeTimeLabel || step.freeTimeHours !== undefined) && (
                <span className="t0-badge-brass inline-flex items-center gap-1 px-2 py-0.5 font-mono text-xs font-semibold">
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  <span>{step.freeTimeLabel ?? `${step.freeTimeHours}h`}</span>
                </span>
              )}
              {isStepChecked && (
                <span className="t0-badge-crystal px-2 py-0.5 font-mono text-xs font-bold">
                  Cleared
                </span>
              )}
            </div>

            <button
              type="button"
              aria-pressed={isBookmarked}
              aria-label={`Bookmark Step ${step.order}: ${safeStepTitle}`}
              onClick={() => onToggleBookmark(step.chapter, step.id, isBookmarked)}
              className={`t0-touch inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold ${
                isBookmarked ? 't0-btn-active' : 't0-btn-ghost'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span aria-hidden="true">{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
            </button>
          </div>

          <h3 className="text-[var(--text-primary)]">
            <SpoilerRevealTitle
              safeText={step.spoilerSafeTitle}
              realText={step.title}
              itemLabel={`Step ${step.order}`}
                className="font-codex text-lg font-bold leading-snug sm:text-xl"
            />
          </h3>
        </div>
      </div>

      {/* Prominent Crimson Warning Banner */}
      {step.warningBanner && (
        <div className="t0-callout-crimson mt-3.5 flex items-start gap-2.5 p-3 text-xs leading-relaxed text-[var(--text-primary)] sm:text-sm">
          <AlertTriangle
            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-crimson-strong)]"
            aria-hidden="true"
          />
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="t0-stamp-crimson px-2 py-0.5 font-mono text-[11px] font-bold uppercase">
                Missable · Critical Cutoff
              </span>
              {step.recoveryStatus && <RecoveryBadge status={step.recoveryStatus} />}
            </div>
            <p className="font-medium">
              <SpoilerText text={step.warningBanner} />
            </p>
          </div>
        </div>
      )}

      {/* Step Summary */}
      <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
        <SpoilerText text={step.summary} />
      </p>

      {/* First-Time Mechanic Introductions at Unlock */}
      {step.mechanicIntroductions && step.mechanicIntroductions.length > 0 && (
        <section
          aria-label="New mechanics introduced here"
          className="t0-callout-crystal mt-3 space-y-2 p-3 text-xs leading-relaxed text-[var(--text-primary)] sm:text-sm"
        >
          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-widest text-[var(--accent-crystal-strong)]">
            <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>How It Works</span>
          </p>
          <dl className="space-y-2">
            {step.mechanicIntroductions.map((intro) => (
              <div key={intro.title}>
                <dt className="font-codex text-sm font-bold text-[var(--text-primary)]">
                  <SpoilerText text={intro.title} />
                </dt>
                <dd className="mt-0.5 text-[var(--text-secondary)]">
                  <SpoilerText text={intro.text} />
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {/* Mid-Combat Boss Quick-Cards (Weakness · Immune · Drop · Sight Trigger · Kill-Move) */}
      {step.bossQuickCards && step.bossQuickCards.length > 0 && (
        <BossQuickCardPanel
          cards={step.bossQuickCards}
          playstyle={playstyle}
          showLaterRuns={showLaterRuns}
        />
      )}

      {/* Visible Tactical / Boss Mechanic Callout */}
      {step.tacticalCallout && (
        <div
          className={`${
            step.tacticalCallout.tone === 'crimson'
              ? 't0-callout-crimson'
              : 't0-callout-brass'
          } mt-3 flex items-start gap-2.5 p-3 text-xs leading-relaxed text-[var(--text-primary)] sm:text-sm`}
        >
          <ShieldAlert
            className={`mt-0.5 h-4 w-4 shrink-0 ${
              step.tacticalCallout.tone === 'crimson'
                ? 'text-[var(--accent-crimson-strong)]'
                : 'text-[var(--accent-brass-strong)]'
            }`}
            aria-hidden="true"
          />
          <div className="space-y-1">
            <span
              className={`${
                step.tacticalCallout.tone === 'crimson'
                  ? 't0-stamp-crimson'
                  : 't0-stamp-brass'
              } inline-block px-2 py-0.5 font-mono text-[11px] font-bold uppercase`}
            >
              <SpoilerText text={step.tacticalCallout.label} />
            </span>
            <p className="font-bold">
              <SpoilerText text={step.tacticalCallout.text} />
            </p>
          </div>
        </div>
      )}

      {/* Inline S-Rank Thresholds & First-Clear Rewards */}
      {step.sRank && (
        <section className="t0-inset mt-3.5 space-y-2.5 p-3 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-widest text-[var(--accent-crimson-strong)]">
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
              <span>S-Rank · AAA Targets</span>
            </h4>
            <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
              <span className="t0-badge-brass px-2 py-0.5">
                Time: {step.sRank.clearTime === 'Fixed' ? 'Fixed' : `≤ ${step.sRank.clearTime}`}
              </span>
              <span className="t0-badge-crystal px-2 py-0.5">
                {step.kind === 'rts' ? 'Objectives' : 'Phantoma'}: {step.sRank.target > 0 ? `≥ ${step.sRank.target}` : 0}
              </span>
              <span className="t0-badge-crimson px-2 py-0.5">
                Casualties: {step.sRank.casualties > 0 ? `≤ ${step.sRank.casualties}` : 0}
              </span>
            </div>
          </div>

          <div className="space-y-1.5 border-t border-dashed border-[var(--border-dashed)] pt-2">
            <h5 className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent-brass-strong)]">
              First-Clear Rewards
            </h5>
            {step.sRank.commonUnlock && (
              <p className="text-[var(--text-primary)]">
                <span className="font-mono font-bold text-[var(--accent-crystal-strong)]">
                  Any difficulty:{' '}
                </span>
                <SpoilerText text={step.sRank.commonUnlock} />
              </p>
            )}
            {step.sRank.firstClear.map((row, idx) => (
              <div key={idx} className="space-y-1">
                {row.condition && (
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    <SpoilerText text={row.condition} />
                  </p>
                )}
                <dl
                  className={
                    showLaterRuns ? 'grid gap-1.5 sm:grid-cols-3' : 'grid gap-1.5 sm:grid-cols-2'
                  }
                >
                  <div>
                    <dt className="font-mono text-[10px] uppercase text-[var(--text-muted)]">
                      Officer
                    </dt>
                    <dd className="font-semibold text-[var(--accent-crystal-strong)]">
                      <SpoilerText text={row.officer} />
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase text-[var(--text-muted)]">
                      Agito
                    </dt>
                    <dd className="font-medium text-[var(--text-primary)]">
                      <SpoilerText text={row.agito} />
                    </dd>
                  </div>
                  {showLaterRuns && (
                    <div>
                      <dt className="font-mono text-[10px] uppercase text-[var(--text-muted)]">
                        Finis
                      </dt>
                      <dd className="font-medium text-[var(--text-primary)]">
                        <SpoilerText text={row.finis} />
                      </dd>
                    </div>
                  )}
                </dl>
              </div>
            ))}
          </div>

          {step.sRank.note && (
            <p className="leading-relaxed text-[var(--text-secondary)]">
              <SpoilerText text={step.sRank.note} />
            </p>
          )}
          <p className="border-t border-dashed border-[var(--border-dashed)] pt-2 text-[11px] leading-relaxed text-[var(--text-muted)]">
            Where small-party bonuses apply, <em>Army of One</em> (1 cadet selected in a 14-slot
            mission) allows two total grades below AAA (e.g., ACA or BAB). <em>A Lonely Battle</em>{' '}
            (1–2 selected) allows one (e.g., BAA). Count the cadets selected at deployment, not
            the ones you use.{showLaterRuns ? ' Finis has no such bonuses; aim for AAA.' : ''}
          </p>
        </section>
      )}

      {/* Numbered Tactical Objectives */}
      <div className="mt-4 space-y-2">
        <h4 className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-widest text-[var(--accent-brass-strong)]">
          <ListChecks className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Tactical Objectives</span>
        </h4>
        <ol className="space-y-1.5">
          {step.objectives.map((objective, idx) => (
            <li
              key={idx}
              className="t0-inset flex items-start gap-2.5 px-3 py-2 text-xs leading-relaxed text-[var(--text-primary)] sm:text-sm"
            >
              <span className="mt-0.5 shrink-0 font-mono text-[11px] font-bold tabular-nums text-[var(--accent-crimson-strong)]">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span>
                <SpoilerText text={objective} />
              </span>
            </li>
          ))}
        </ol>
      </div>

      {/* Field Tactics Callout */}
      {step.tactics && (
        <div className="t0-callout-steel mt-3.5 p-3 text-xs leading-relaxed text-[var(--text-primary)] sm:text-sm">
          <p>
            <span className="font-bold text-[var(--accent-steel-strong)]">Field Tactics: </span>
            <SpoilerText text={step.tactics} />
          </p>
        </div>
      )}

      {/* Playthrough 2 / New Game+ Notes (Unlocked after Finale or on Chapter 8 Finale) */}
      {step.replayNotes &&
        step.replayNotes.length > 0 &&
        (showLaterRuns || step.id === 'step-32') && (
          <div className="mt-3.5">
            <InlineDossierDisclosure
              title={
                step.id === 'step-32'
                  ? 'After You Finish: Playthrough 2 (New Game+), Code Crimson & Finis'
                  : 'Playthrough 2 & Later Runs'
              }
              icon={<Flame className="h-4 w-4 text-[var(--accent-crimson-strong)]" />}
              badgeText={`${step.replayNotes.length} ${step.replayNotes.length === 1 ? 'note' : 'notes'}`}
              accent="crimson"
            >
              {() => (
                <div className="space-y-2.5 text-xs leading-relaxed text-[var(--text-primary)] sm:text-sm">
                  <ul className="space-y-2">
                    {step.replayNotes!.map((note, idx) => (
                      <li key={idx} className="t0-inset p-2.5">
                        <SpoilerText text={note} />
                      </li>
                    ))}
                  </ul>
                  {step.id === 'step-32' && !showLaterRuns && onRevealLaterRuns && (
                    <button
                      type="button"
                      onClick={onRevealLaterRuns}
                      className="t0-btn-ghost t0-touch px-3 py-1.5 text-xs font-bold"
                    >
                      Show Playthrough 2, Code Crimson &amp; Finis notes on earlier chapters
                    </button>
                  )}
                </div>
              )}
            </InlineDossierDisclosure>
          </div>
        )}

      {/* Inline New Shop Stock & Recommended Buys (Zero Tab Redirects) */}
      {visibleShops.length > 0 && (
        <div className="mt-3.5">
          <InlineDossierDisclosure
            title="New Shop Stock & Recommended Buys"
            icon={<Store className="h-4 w-4 text-[var(--accent-brass-strong)]" />}
            badgeText={`${visibleShops.length} ${visibleShops.length === 1 ? 'shop' : 'shops'}`}
            accent="brass"
          >
            {() => (
              <div className="space-y-3 text-xs">
                {visibleShops.map((shop) => (
                  <div
                    key={`${shop.shopId}-${shop.shopName}`}
                    className="t0-inset space-y-2 border-l-[3px] border-l-[var(--accent-brass)] p-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-codex text-sm font-bold text-[var(--text-primary)]">
                          <SpoilerText text={shop.shopName} />
                        </span>
                        <span className="t0-badge-steel px-2 py-0.5 font-mono text-[10px]">
                          {shop.region}
                        </span>
                      </div>
                      {shop.recoveryStatus && (
                        <RecoveryBadge status={shop.recoveryStatus} compact />
                      )}
                    </div>

                    <p className="text-[11px] font-medium text-[var(--text-secondary)]">
                      <span className="font-mono font-bold uppercase text-[var(--accent-brass-strong)]">
                        Unlock:{' '}
                      </span>
                      <SpoilerText text={shop.unlockCondition} />
                    </p>

                    <div className="space-y-1.5 border-t border-dashed border-[var(--border-dashed)] pt-2">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--accent-crystal-strong)]">
                        Recommended Buys
                      </p>
                      <ul className="space-y-1.5">
                        {shop.recommendedBuys.map((buy) => (
                          <li
                            key={`${buy.item}-${buy.cost}`}
                            className="border border-[var(--border-subtle)] bg-[var(--bg-dossier)] p-2"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-1.5">
                              <span className="font-bold text-[var(--text-primary)]">
                                <SpoilerText text={buy.item} />
                              </span>
                              <div className="flex flex-wrap items-center gap-1">
                                {buy.condition && (
                                  <span className="t0-badge-crimson px-1.5 py-0.5 font-mono text-[10px]">
                                    {buy.condition}
                                  </span>
                                )}
                                <span className="t0-badge-brass px-1.5 py-0.5 font-mono text-[10px] font-bold">
                                  {buy.cost}
                                </span>
                              </div>
                            </div>
                            <p className="mt-0.5 leading-relaxed text-[var(--text-secondary)]">
                              <SpoilerText text={buy.reason} />
                            </p>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {shop.notableStock && shop.notableStock.length > 0 && (
                      <div className="space-y-1 border-t border-dashed border-[var(--border-dashed)] pt-2">
                        <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                          Other New Stock
                        </p>
                        <ul className="space-y-1">
                          {shop.notableStock.map((row) => (
                            <li
                              key={`${row.item}-${row.price}`}
                              className="flex flex-wrap items-baseline justify-between gap-2 text-[11px]"
                            >
                              <span className="text-[var(--text-primary)]">
                                <strong>
                                  <SpoilerText text={row.item} />
                                </strong>
                                {row.notes && (
                                  <span className="text-[var(--text-muted)]">
                                    {' '}
                                    — <SpoilerText text={row.notes} />
                                  </span>
                                )}
                              </span>
                              <span className="font-mono font-semibold text-[var(--text-secondary)]">
                                {row.price}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </InlineDossierDisclosure>
        </div>
      )}

      {/* Inline Field Pickups, NPC Chains, Cactuar & Moogle Tables */}
      {step.fieldNotes && step.fieldNotes.length > 0 && (
        <div className="mt-3">
          <InlineDossierDisclosure
            title="Field Pickups, NPC Chains, Cactuar & Moogle Schedules"
            icon={<MapPin className="h-4 w-4 text-[var(--accent-crystal-strong)]" />}
            badgeText={`${step.fieldNotes.length} ${step.fieldNotes.length === 1 ? 'note' : 'notes'}`}
            accent="crystal"
          >
            {() => (
              <div className="space-y-3 text-xs">
                {step.fieldNotes!.map((note) => (
                  <div
                    key={note.title}
                    className="t0-inset space-y-2 border-l-[3px] border-l-[var(--accent-crystal)] p-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="t0-badge-crystal px-2 py-0.5 font-mono text-[10px] font-bold">
                          {note.category}
                        </span>
                        <h5 className="font-codex text-sm font-bold text-[var(--text-primary)]">
                          <SpoilerText text={note.title} />
                        </h5>
                      </div>
                      <RecoveryBadge status={note.recoveryStatus} compact />
                    </div>
                    <p className="leading-relaxed text-[var(--text-secondary)]">
                      <SpoilerText text={note.summary} />
                    </p>
                    {note.items && note.items.length > 0 && (
                      <dl className="grid gap-1.5 border-t border-dashed border-[var(--border-dashed)] pt-2 sm:grid-cols-2">
                        {note.items.map((item) => (
                          <div
                            key={item.label}
                            className="border border-[var(--border-subtle)] bg-[var(--bg-dossier)] p-2"
                          >
                            <dt className="font-mono text-[11px] font-bold text-[var(--accent-brass-strong)]">
                              <SpoilerText text={item.label} />
                            </dt>
                            <dd className="mt-0.5 text-[var(--text-primary)]">
                              <SpoilerText text={item.detail} />
                            </dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </div>
                ))}
              </div>
            )}
          </InlineDossierDisclosure>
        </div>
      )}

      {/* Live "Before You Leave / Safe to Advance?" Pre-Cutoff Gate */}
      {step.preCutoffGate && (
        <PreCutoffGate
          gate={step.preCutoffGate}
          checkedMap={checkedMap}
          playstyle={playstyle}
          spoilerSafe={spoilerSafe}
          showLaterRuns={showLaterRuns}
          resolveLabel={getProgressLabel}
          onToggleChecked={onToggleChecked}
        />
      )}

      {/* Inline Room Walkthrough, Special Orders & Boss Windows */}
      {route && (
        <div className="mt-3.5">
          <InlineDossierDisclosure
            title={step.kind === 'finale' ? 'Final Boss Fight Guide' : route.some((entry) => entry.orders)
              ? 'Room Route & Special Orders'
              : 'Room Route & Tactics'}
            icon={<Compass className="h-4 w-4 text-[var(--accent-crimson-strong)]" />}
            badgeText={`${route.length} ${route.length === 1 ? 'section' : 'sections'}`}
          >
            {() => (
              <ol className="space-y-2.5 text-xs">
                {route.map((entry) => (
                  <li
                    key={entry.title}
                    className={`space-y-1.5 p-3 ${
                      entry.warning ? 't0-callout-crimson' : 't0-inset'
                    }`}
                  >
                    <p className="font-codex text-sm font-bold text-[var(--text-primary)]">
                      <SpoilerText text={entry.title} />
                    </p>
                    {entry.instructions && (
                      <p className="leading-relaxed text-[var(--text-secondary)]">
                        <SpoilerText text={entry.instructions} />
                      </p>
                    )}
                    {entry.orders && (
                      <ul className="space-y-1.5 border-t border-dashed border-[var(--border-dashed)] pt-2">
                        {entry.orders.map((order) => (
                          <li
                            key={order.objective}
                            className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1 text-[var(--text-primary)]"
                          >
                            <span className="min-w-0 flex-1 basis-48">
                              <span className="t0-badge-brass mr-1.5 px-1.5 py-0.5 font-mono text-[10px]">
                                SO {order.time}
                              </span>
                              {order.effect && (
                                <span className="t0-badge-steel mr-1.5 px-1.5 py-0.5 font-mono text-[10px]">
                                  {order.effect}
                                </span>
                              )}
                              <SpoilerText text={order.objective} />
                            </span>
                            <span className="t0-badge-crystal px-1.5 py-0.5 font-mono text-[10px]">
                              Reward: <SpoilerText text={order.reward} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ol>
            )}
          </InlineDossierDisclosure>
        </div>
      )}

      {/* Inline Collapsible Step Checklists */}
      {hasLinkedDossiers && (
        <div className="mt-4 space-y-2 border-t border-dashed border-[var(--border-dashed)] pt-3.5">
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[var(--text-muted)]">
            Chapter Checklists — Check Off Directly Here
          </p>

          {/* 1. Ch. 8 PT1-Mandatory Missable Scenes (Crimson Framed) */}
          {linkedCh8Scenes.length > 0 && (
            <InlineDossierDisclosure
              title="Ch. 8 PT1-Mandatory Rubicus Scenes"
              icon={
                <ShieldAlert className="h-4 w-4 text-[var(--accent-crimson-strong)]" />
              }
              doneCount={countDone(linkedCh8Scenes)}
              totalCount={linkedCh8Scenes.length}
              accent="crimson"
            >
              {() =>
                linkedCh8Scenes.map((scene) => {
                  const sceneDone = Boolean(checkedMap[scene.id]);
                  const cleanTitle = cleanSpoilerText(scene.annalsTitle, spoilerSafe);
                  return (
                    <div
                      key={scene.id}
                      className="t0-callout-crimson flex items-start gap-2.5 p-3"
                    >
                      <T0Checkbox
                        checked={sceneDone}
                        onChange={() => onToggleChecked(scene.id)}
                        ariaLabel={`Mark Chapter 8 Playthrough 1 scene viewed: ${scene.npc} — ${cleanTitle}`}
                      />
                      <div className="min-w-0 flex-1 space-y-1 text-xs">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <RecoveryBadge status="permanent" />
                          <span className="font-bold text-[var(--text-primary)]">
                            {scene.npc} · {scene.location}
                          </span>
                          <span className="t0-badge-crystal px-2 py-0.5 font-semibold">
                            {scene.reward}
                          </span>
                        </div>
                        <p className="font-codex text-sm font-bold text-[var(--text-primary)]">
                          &ldquo;
                          <SpoilerText text={scene.annalsTitle} />
                          &rdquo;
                        </p>
                        <p className="leading-relaxed text-[var(--text-secondary)]">
                          <SpoilerText text={scene.hdWarning} />
                        </p>
                      </div>
                    </div>
                  );
                })
              }
            </InlineDossierDisclosure>
          )}

          {/* 2. Expert Trials */}
          {visibleTrials.length > 0 && (
            <InlineDossierDisclosure
              title="Expert Trials"
              icon={<Swords className="h-4 w-4 text-[var(--accent-crimson-strong)]" />}
              doneCount={countDone(visibleTrials)}
              totalCount={visibleTrials.length}
              accent="default"
            >
              {() =>
                visibleTrials.map((trial) => {
                  const done = Boolean(checkedMap[trial.id]);
                  const cleanName = cleanSpoilerText(trial.name, spoilerSafe);
                  return (
                    <div
                      key={trial.id}
                      className="t0-inset flex items-start gap-2.5 p-3"
                    >
                      <T0Checkbox
                        checked={done}
                        onChange={() => onToggleChecked(trial.id)}
                        ariaLabel={`Mark Expert Trial complete: ${cleanName}`}
                      />
                      <div className="min-w-0 flex-1 space-y-2">
                        <p className="font-codex text-sm font-bold text-[var(--text-primary)]">
                          <SpoilerText text={trial.name} />
                        </p>
                        <TrialDossierBody trial={trial} showFinis={showLaterRuns} />
                      </div>
                    </div>
                  );
                })
              }
            </InlineDossierDisclosure>
          )}

          {/* 3. Tasks */}
          {visibleTasks.length > 0 && (
            <InlineDossierDisclosure
              title="Akademeia & Town Tasks"
              icon={<Compass className="h-4 w-4 text-[var(--accent-brass-strong)]" />}
              doneCount={countDone(visibleTasks)}
              totalCount={visibleTasks.length}
              accent="brass"
            >
              {() =>
                visibleTasks.map((task) => {
                  const done = Boolean(checkedMap[task.id]);
                  const cleanName = cleanSpoilerText(task.name, spoilerSafe);
                  return (
                    <div
                      key={task.id}
                      className="t0-inset flex items-start gap-2.5 p-3"
                    >
                      <T0Checkbox
                        checked={done}
                        onChange={() => onToggleChecked(task.id)}
                        ariaLabel={`Mark Task complete: ${cleanName}`}
                      />
                      <div className="min-w-0 flex-1 space-y-2">
                        <p className="font-codex text-sm font-bold text-[var(--text-primary)]">
                          <SpoilerText text={task.name} />
                        </p>
                        <TaskDossierBody task={task} />
                      </div>
                    </div>
                  );
                })
              }
            </InlineDossierDisclosure>
          )}

          {/* 4. Moglin Lectures (PT1 & NG+) */}
          {visibleLectures.length > 0 && (
            <InlineDossierDisclosure
              title={
                playstyle === '100%' && showLaterRuns
                  ? 'Moglin Lectures (Playthrough 1 & New Game+)'
                  : 'Moglin Lectures'
              }
              icon={<GraduationCap className="h-4 w-4 text-[var(--accent-brass-strong)]" />}
              doneCount={countDone(visibleLectures)}
              totalCount={visibleLectures.length}
              accent="brass"
            >
              {() => (
                <div className="space-y-3">
                  {pt1Lectures.length > 0 && (
                    <div className="space-y-1.5">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent-brass-strong)]">
                        Playthrough 1 Lectures ({countDone(pt1Lectures)}/{pt1Lectures.length})
                      </p>
                      <div className="grid gap-1.5 sm:grid-cols-2">
                        {pt1Lectures.map((lec) => {
                          const done = Boolean(checkedMap[lec.id]);
                          return (
                            <div
                              key={lec.id}
                              className="t0-inset flex items-center gap-2 p-2 text-xs"
                            >
                              <T0Checkbox
                                checked={done}
                                onChange={() => onToggleChecked(lec.id)}
                                ariaLabel={`Mark Playthrough 1 Moglin lecture ${lec.code} complete`}
                              />
                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <span className="t0-badge-brass px-1.5 py-0.5 font-mono font-bold">
                                    {lec.code}
                                  </span>
                                  {lec.isSpellUnlock && (
                                    <span className="t0-badge-crystal px-1.5 py-0.5 font-bold">
                                      Spell Unlock
                                    </span>
                                  )}
                                </div>
                                <p className="mt-1 text-[var(--text-primary)]">
                                  <SpoilerText text={lec.reward} />
                                </p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {ngLectures.length > 0 && (
                    <div className="space-y-1.5">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent-crimson-strong)]">
                        New Game+ Upgraded Lectures ({countDone(ngLectures)}/{ngLectures.length})
                      </p>
                      <div className="grid gap-1.5 sm:grid-cols-2">
                        {ngLectures.map((lec) => {
                          const done = Boolean(checkedMap[lec.id]);
                          return (
                            <div
                              key={lec.id}
                              className="t0-inset flex items-center gap-2 p-2 text-xs"
                            >
                              <T0Checkbox
                                checked={done}
                                onChange={() => onToggleChecked(lec.id)}
                                ariaLabel={`Mark New Game+ Moglin lecture ${lec.code} complete`}
                              />
                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <span className="t0-badge-crimson px-1.5 py-0.5 font-mono font-bold">
                                    {lec.code}
                                  </span>
                                  <span className="t0-badge-muted px-1.5 py-0.5 font-mono text-[10px] font-semibold">
                                    NG+
                                  </span>
                                </div>
                                <p className="mt-1 text-[var(--text-primary)]">
                                  <SpoilerText text={lec.reward} />
                                </p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </InlineDossierDisclosure>
          )}

          {/* 5. Class Zero Recruits */}
          {visibleRecruits.length > 0 && (
            <InlineDossierDisclosure
              title="Class Zero Recruits"
              icon={<Users className="h-4 w-4 text-[var(--accent-crystal-strong)]" />}
              doneCount={countDone(visibleRecruits)}
              totalCount={visibleRecruits.length}
              accent="crystal"
            >
              {() =>
                visibleRecruits.map((recruit) => {
                  const done = Boolean(checkedMap[recruit.id]);
                  return (
                    <div
                      key={recruit.id}
                      className="t0-inset flex items-start gap-2.5 p-3 text-xs"
                    >
                      <T0Checkbox
                        checked={done}
                        onChange={() => onToggleChecked(recruit.id)}
                        ariaLabel={`Mark Class Zero recruit complete: ${recruit.name}`}
                      />
                      <div className="min-w-0 flex-1 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-codex text-sm font-bold text-[var(--text-primary)]">
                            {recruit.name}
                          </span>
                          <span className="t0-badge-crystal px-2 py-0.5 font-semibold">
                            Class Zero Recruit
                          </span>
                        </div>
                        <p className="leading-relaxed text-[var(--text-secondary)]">
                          <span className="font-semibold text-[var(--text-primary)]">
                            Route:{' '}
                          </span>
                          <SpoilerText text={recruit.stepsSummary} />
                        </p>
                        <p className="leading-relaxed text-[var(--accent-crystal-strong)]">
                          <span className="font-semibold text-[var(--text-primary)]">
                            Reward:{' '}
                          </span>
                          <SpoilerText text={recruit.finalReward} />
                        </p>
                        {recruit.ch8SceneTitle && (
                          <p className="text-[11px] font-semibold text-[var(--accent-crimson-strong)]">
                            Ch. 8 PT1 Farewell Scene: &ldquo;
                            <SpoilerText text={recruit.ch8SceneTitle} />
                            &rdquo;
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })
              }
            </InlineDossierDisclosure>
          )}

          {/* 6. l'Cie Crystals */}
          {visibleCrystals.length > 0 && (
            <InlineDossierDisclosure
              title="l'Cie Crystals"
              icon={<Gem className="h-4 w-4 text-[var(--accent-crystal-strong)]" />}
              doneCount={countDone(visibleCrystals)}
              totalCount={visibleCrystals.length}
              accent="crystal"
            >
              {() =>
                visibleCrystals.map((crystal) => {
                  const done = Boolean(checkedMap[crystal.id]);
                  const realTitle = crystal.name.endsWith("'s")
                    ? `l'Cie ${crystal.name} Crystal`
                    : `l'Cie ${crystal.name}'s Crystal`;
                  const safeName = safeTitle(realTitle, crystal.spoilerSafeName, spoilerSafe);
                  return (
                    <div
                      key={crystal.id}
                      className="t0-inset flex items-start gap-2.5 p-3"
                    >
                      <T0Checkbox
                        checked={done}
                        onChange={() => onToggleChecked(crystal.id)}
                        ariaLabel={`Mark l'Cie Crystal collected: ${safeName}`}
                      />
                      <div className="min-w-0 flex-1 space-y-2">
                        <p className="text-[var(--text-primary)]">
                          <SpoilerRevealTitle
                            safeText={crystal.spoilerSafeName}
                            realText={realTitle}
                            itemLabel={`Crystal #${crystal.number}`}
                            className="font-codex text-sm font-bold"
                          />
                        </p>
                        <CrystalDossierBody crystal={crystal} />
                      </div>
                    </div>
                  );
                })
              }
            </InlineDossierDisclosure>
          )}

          {/* 7. Eidolons */}
          {visibleEidolons.length > 0 && (
            <InlineDossierDisclosure
              title="Eidolons"
              icon={<Flame className="h-4 w-4 text-[var(--accent-crimson-strong)]" />}
              doneCount={countDone(visibleEidolons)}
              totalCount={visibleEidolons.length}
              accent="default"
            >
              {() =>
                visibleEidolons.map((eidolon) => {
                  const done = Boolean(checkedMap[eidolon.id]);
                  const cleanName = cleanSpoilerText(eidolon.name, spoilerSafe);
                  return (
                    <div
                      key={eidolon.id}
                      className="t0-inset flex items-start gap-2.5 p-3"
                    >
                      <T0Checkbox
                        checked={done}
                        onChange={() => onToggleChecked(eidolon.id)}
                        ariaLabel={`Mark Eidolon unlocked: ${cleanName}`}
                      />
                      <div className="min-w-0 flex-1 space-y-2">
                        <p className="font-codex text-sm font-bold text-[var(--text-primary)]">
                          <SpoilerText text={eidolon.name} />
                        </p>
                        <EidolonDossierBody eidolon={eidolon} />
                      </div>
                    </div>
                  );
                })
              }
            </InlineDossierDisclosure>
          )}

          {/* 8. Endgame & Side Activities */}
          {visibleEndgame.length > 0 && (
            <InlineDossierDisclosure
              title={showLaterRuns ? 'Endgame & Side Activities' : 'Side Activities'}
              icon={<Sparkles className="h-4 w-4 text-[var(--accent-brass-strong)]" />}
              doneCount={countDone(visibleEndgame)}
              totalCount={visibleEndgame.length}
              accent="brass"
            >
              {() =>
                visibleEndgame.map((milestone) => {
                  const done = Boolean(checkedMap[milestone.id]);
                  const safeMilestoneTitle = safeTitle(
                    milestone.title,
                    milestone.spoilerSafeTitle,
                    spoilerSafe,
                  );
                  return (
                    <div
                      key={milestone.id}
                      className="t0-inset flex items-start gap-2.5 p-3"
                    >
                      <T0Checkbox
                        checked={done}
                        onChange={() => onToggleChecked(milestone.id)}
                        ariaLabel={`Mark endgame milestone complete: ${safeMilestoneTitle}`}
                      />
                      <div className="min-w-0 flex-1 space-y-2">
                        <p className="text-[var(--text-primary)]">
                          <SpoilerRevealTitle
                            safeText={milestone.spoilerSafeTitle}
                            realText={milestone.title}
                            itemLabel={safeMilestoneTitle}
                            className="font-codex text-sm font-bold"
                          />
                        </p>
                        <EndgameDossierBody milestone={milestone} />
                        {milestone.id === 'end-02' && (
                          <div className="space-y-3 border-t border-dashed border-[var(--border-dashed)] pt-3">
                            <TowerPreparationGrid
                              prep={TOWER_OF_AGITO_PREPARATION}
                              loadouts={TOWER_OF_AGITO_LOADOUTS}
                            />
                            <TowerFloorTable floors={TOWER_OF_AGITO_FLOORS} />
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })
              }
            </InlineDossierDisclosure>
          )}

          {/* 9. Rubicus Bestiary */}
          {linkedBestiary.length > 0 && (
            <InlineDossierDisclosure
              title="Rubicus Bestiary Targets"
              icon={<Skull className="h-4 w-4 text-[var(--accent-steel-strong)]" />}
              doneCount={countDone(trackableBestiary)}
              totalCount={trackableBestiary.length}
              accent="default"
            >
              {() =>
                linkedBestiary.map((entry) => {
                  const done = Boolean(checkedMap[entry.id]);
                  const safeName = safeTitle(entry.name, entry.spoilerSafeName, spoilerSafe);
                  return (
                    <div
                      key={entry.id}
                      className="t0-inset flex items-start gap-2.5 p-3"
                    >
                      {!entry.lookupOnly ? (
                        <T0Checkbox
                          checked={done}
                          onChange={() => onToggleChecked(entry.id)}
                          ariaLabel={`Log Rubicus bestiary entry: ${safeName}`}
                        />
                      ) : (
                        <span
                          aria-hidden="true"
                          className="inline-flex h-11 w-11 shrink-0 items-center justify-center text-[var(--accent-steel-strong)]"
                        >
                          <Skull className="h-4 w-4" />
                        </span>
                      )}
                      <div className="min-w-0 flex-1 space-y-2">
                        <p className="text-[var(--text-primary)]">
                          <SpoilerRevealTitle
                            safeText={entry.spoilerSafeName}
                            realText={entry.name}
                            itemLabel={safeName}
                            className="font-codex text-sm font-bold"
                          />
                        </p>
                        <BestiaryDossierBody entry={entry} />
                      </div>
                    </div>
                  );
                })
              }
            </InlineDossierDisclosure>
          )}

          {/* 10. Trophies & Achievements (Filtered by active platform) */}
          {visibleAchievements.length > 0 && (
            <InlineDossierDisclosure
              title="Trophies & Achievements"
              icon={<Award className="h-4 w-4 text-[var(--accent-brass-strong)]" />}
              doneCount={countDone(visibleAchievements)}
              totalCount={visibleAchievements.length}
              accent="brass"
            >
              {() =>
                visibleAchievements.map((ach) => {
                  const done = Boolean(checkedMap[ach.id]);
                  const cleanName = cleanSpoilerText(ach.name, spoilerSafe);
                  return (
                    <div
                      key={ach.id}
                      className="t0-inset flex items-start gap-2.5 p-3"
                    >
                      <T0Checkbox
                        checked={done}
                        onChange={() => onToggleChecked(ach.id)}
                        ariaLabel={`Mark trophy or achievement earned: ${cleanName}`}
                      />
                      <div className="min-w-0 flex-1 space-y-2">
                        <p className="font-codex text-sm font-bold text-[var(--text-primary)]">
                          <SpoilerText text={ach.name} />
                        </p>
                        <AchievementDossierBody ach={ach} />
                      </div>
                    </div>
                  );
                })
              }
            </InlineDossierDisclosure>
          )}
        </div>
      )}
    </article>
  );
});

export function CampaignWalkthroughView({
  pendingNav,
  onConsumeNav,
}: CampaignWalkthroughViewProps) {
  const {
    state,
    playstyle,
    focusMode,
    toggleChecked,
    setPlaystyle,
    setFocusMode,
    setActiveChapter,
    setRouteBookmark,
    setHideCompleted,
    toggleScope,
    updatePreferences,
  } = useGuideProgress();

  const wakeLock = useWakeLock();
  const [focusedStepId, setFocusedStepId] = useState<string | null>(null);
  const [revealLaterRuns, setRevealLaterRuns] = useState(false);

  const {
    activeChapter,
    activeScopes,
    hideCompleted,
    routeBookmark,
    spoilerSafe,
    platform,
  } = state.preferences;

  const showLaterRuns = useMemo(
    () => revealLaterRuns || canShowLaterRuns(state.checked, spoilerSafe),
    [revealLaterRuns, state.checked, spoilerSafe],
  );

  const handleRevealLaterRuns = useCallback(() => {
    setRevealLaterRuns(true);
  }, []);

  const playstyleSummary = useMemo(
    () => getPlaystyleSummary(state.checked, playstyle, platform),
    [state.checked, playstyle, platform],
  );

  const allPlaystyleSteps = useMemo(
    () =>
      CAMPAIGN_WALKTHROUGH.filter(
        (step) =>
          isStepVisibleForPlaystyle(step.id, playstyle) &&
          (showLaterRuns || step.kind !== 'code-crimson'),
      ),
    [playstyle, showLaterRuns],
  );

  const nextUncheckedPlaystyleStep = useMemo(
    () =>
      allPlaystyleSteps.find((step) => !state.checked[step.id]) ??
      allPlaystyleSteps[allPlaystyleSteps.length - 1] ??
      CAMPAIGN_WALKTHROUGH[0]!,
    [allPlaystyleSteps, state.checked],
  );

  const currentFocusStep = useMemo(() => {
    if (focusedStepId) {
      const explicit = allPlaystyleSteps.find((s) => s.id === focusedStepId);
      if (explicit) return explicit;
    }
    return nextUncheckedPlaystyleStep;
  }, [focusedStepId, allPlaystyleSteps, nextUncheckedPlaystyleStep]);

  const currentFocusIndex = useMemo(
    () => Math.max(0, allPlaystyleSteps.findIndex((s) => s.id === currentFocusStep.id)),
    [allPlaystyleSteps, currentFocusStep],
  );

  const nextCutoff = useMemo(
    () => getNextMissableCutoff(state.checked, playstyle),
    [state.checked, playstyle],
  );

  // Handle cross-view navigation requests (chapter switch + step anchor),
  // automatically revealing playstyle-hidden, hideCompleted, or scope-folded steps before focusing.
  useEffect(() => {
    if (!pendingNav || pendingNav.view !== 'walkthrough') return;

    const targetStep = pendingNav.anchorId ? STEP_BY_ID.get(pendingNav.anchorId) : undefined;
    const requestedChapter =
      targetStep?.chapter ??
      (pendingNav.chapter !== undefined && pendingNav.chapter >= 1 && pendingNav.chapter <= 8
        ? pendingNav.chapter
        : undefined);

    if (targetStep && targetStep.kind === 'code-crimson' && !showLaterRuns) {
      setRevealLaterRuns(true);
      return;
    }

    if (targetStep && !isStepVisibleForPlaystyle(targetStep.id, playstyle)) {
      setPlaystyle('100%');
      return;
    }

    if (targetStep && focusMode) {
      setFocusedStepId(targetStep.id);
    }

    const needsChapterSwitch =
      requestedChapter !== undefined && requestedChapter !== activeChapter;
    const needsUnhide =
      targetStep !== undefined && hideCompleted && Boolean(state.checked[targetStep.id]);
    const needsScopeExpand =
      targetStep !== undefined && !matchesScope(targetStep.scopes, activeScopes);

    if (needsChapterSwitch || needsUnhide || needsScopeExpand) {
      const patch: Partial<GuidePreferences> = {};
      if (needsChapterSwitch && requestedChapter !== undefined) {
        patch.activeChapter = requestedChapter;
      }
      if (needsUnhide) {
        patch.hideCompleted = false;
      }
      if (needsScopeExpand) {
        patch.activeScopes = [...ALL_SCOPES];
      }
      updatePreferences(patch);
      return;
    }

    const anchorTarget = pendingNav.anchorId ?? 'walkthrough-chapter-banner';
    return scheduleAnchorFocus(anchorTarget, onConsumeNav, {
      fallbackId: 'walkthrough-chapter-banner',
    });
  }, [
    pendingNav,
    activeChapter,
    hideCompleted,
    activeScopes,
    playstyle,
    showLaterRuns,
    focusMode,
    state.checked,
    setPlaystyle,
    updatePreferences,
    onConsumeNav,
  ]);

  const chapterMeta = CHAPTER_META[activeChapter - 1] ?? CHAPTER_META[0];
  const allChapterSteps = STEPS_BY_CHAPTER.get(activeChapter) ?? EMPTY_STEPS;
  const availableChapterSteps = useMemo(
    () => allChapterSteps.filter((step) => showLaterRuns || step.kind !== 'code-crimson'),
    [allChapterSteps, showLaterRuns],
  );
  const chapterSteps = useMemo(
    () => availableChapterSteps.filter((step) => isStepVisibleForPlaystyle(step.id, playstyle)),
    [availableChapterSteps, playstyle],
  );

  const chapterStatsByNumber = useMemo(() => {
    const stats = new Map<number, { done: number; total: number }>();
    for (const ch of CHAPTER_META) {
      const steps = (STEPS_BY_CHAPTER.get(ch.chapter) ?? EMPTY_STEPS).filter(
        (s) => isStepVisibleForPlaystyle(s.id, playstyle) && (showLaterRuns || s.kind !== 'code-crimson'),
      );
      let done = 0;
      for (const s of steps) {
        if (state.checked[s.id]) done += 1;
      }
      stats.set(ch.chapter, { done, total: steps.length });
    }
    return stats;
  }, [state.checked, playstyle, showLaterRuns]);

  const currentChapterStats = chapterStatsByNumber.get(activeChapter) ?? {
    done: 0,
    total: chapterSteps.length,
  };

  const availableScopes: readonly GuideScopeTag[] = showLaterRuns
    ? ALL_SCOPES
    : activeChapter <= 2
      ? EARLY_CHAPTER_SCOPES
      : FIRST_RUN_SCOPES;

  const effectiveActiveScopes = useMemo<readonly GuideScopeTag[]>(() => {
    const visible = activeScopes.filter((s) => availableScopes.includes(s));
    return visible.length > 0 ? visible : availableScopes;
  }, [activeScopes, availableScopes]);

  const scopeMatchedSteps = useMemo(
    () => chapterSteps.filter((step) => matchesScope(step.scopes, effectiveActiveScopes)),
    [chapterSteps, effectiveActiveScopes],
  );

  const visibleSteps = useMemo(() => {
    if (!hideCompleted) return scopeMatchedSteps;
    return scopeMatchedSteps.filter((step) => !state.checked[step.id]);
  }, [scopeMatchedSteps, hideCompleted, state.checked]);

  const hiddenClearedCount = scopeMatchedSteps.length - visibleSteps.length;
  const hiddenScopeCount = chapterSteps.length - scopeMatchedSteps.length;
  const hiddenPlaystyleCount = availableChapterSteps.length - chapterSteps.length;

  const handleToggleScope = useCallback(
    (scope: GuideScopeTag) => {
      if (availableScopes.length >= ALL_SCOPES.length) {
        toggleScope(scope);
        return;
      }
      const visibleSelected = activeScopes.filter((s) => availableScopes.includes(s));
      const effectiveSelected =
        visibleSelected.length > 0 ? visibleSelected : [...availableScopes];
      const isSelected = effectiveSelected.includes(scope);
      if (isSelected && effectiveSelected.length <= 1) return;
      const nextVisible = isSelected
        ? effectiveSelected.filter((s) => s !== scope)
        : [...effectiveSelected, scope];
      const hiddenPreserved = activeScopes.filter((s) => !availableScopes.includes(s));
      updatePreferences({ activeScopes: [...nextVisible, ...hiddenPreserved] });
    },
    [availableScopes, activeScopes, toggleScope, updatePreferences],
  );

  const handleResetScopes = useCallback(() => {
    updatePreferences({ activeScopes: [...ALL_SCOPES] });
  }, [updatePreferences]);

  const handleToggleBookmark = useCallback(
    (chapter: number, stepId: string, currentlyBookmarked: boolean) => {
      setRouteBookmark(currentlyBookmarked ? '' : `ch-${chapter}:${stepId}`);
    },
    [setRouteBookmark],
  );

  const navigateFocusStep = useCallback(
    (targetStep: WalkthroughStep) => {
      setFocusedStepId(targetStep.id);
      if (targetStep.chapter !== activeChapter) {
        setActiveChapter(targetStep.chapter);
      }
      window.requestAnimationFrame(() => {
        scrollAndFocusElement('focus-companion-shell');
      });
    },
    [activeChapter, setActiveChapter],
  );

  const handleFocusPrev = useCallback(() => {
    const prev = allPlaystyleSteps[currentFocusIndex - 1];
    if (prev) navigateFocusStep(prev);
  }, [allPlaystyleSteps, currentFocusIndex, navigateFocusStep]);

  const handleFocusNext = useCallback(() => {
    const next = allPlaystyleSteps[currentFocusIndex + 1];
    if (next) navigateFocusStep(next);
  }, [allPlaystyleSteps, currentFocusIndex, navigateFocusStep]);

  const handleCompleteAndAdvance = useCallback(() => {
    if (!state.checked[currentFocusStep.id]) {
      toggleChecked(currentFocusStep.id);
    }
    const next = allPlaystyleSteps[currentFocusIndex + 1];
    if (next) {
      navigateFocusStep(next);
    }
  }, [state.checked, currentFocusStep, toggleChecked, allPlaystyleSteps, currentFocusIndex, navigateFocusStep]);

  const handleToggleFocusMode = useCallback(() => {
    const next = !focusMode;
    setFocusMode(next);
    if (next) {
      setFocusedStepId(nextUncheckedPlaystyleStep.id);
      if (nextUncheckedPlaystyleStep.chapter !== activeChapter) {
        setActiveChapter(nextUncheckedPlaystyleStep.chapter);
      }
    }
  }, [focusMode, setFocusMode, nextUncheckedPlaystyleStep, activeChapter, setActiveChapter]);

  const chapterNoteKey = CHAPTER_NOTE_KEYS[activeChapter - 1] ?? 'ch-1';

  return (
    <div className="space-y-5">
      {/* Top Chapter 1–8 Selector & Companion Toolbar */}
      <section className="t0-dossier t0-brass-rule p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-crimson-strong)]">
              01 // Orience Operations · {playstyleSummary.shortLabel} ({playstyleSummary.percent}%)
            </p>
            <h1 className="mt-1 flex items-center gap-2.5 font-codex text-3xl font-bold text-[var(--text-primary)]">
              <ClassZeroBladeCardIcon
                className="h-6 w-6 shrink-0 text-[var(--accent-crimson-strong)]"
                aria-hidden="true"
              />
              <span>Campaign Walkthrough</span>
            </h1>
          </div>
          <span className="font-mono text-xs font-semibold tabular-nums text-[var(--text-muted)]">
            {playstyleSummary.stepsDone}/{playstyleSummary.stepsTotal} Mode Steps · {playstyleSummary.done}/{playstyleSummary.total} Tracked
          </span>
        </div>

        {/* Playstyle Mode Selector + Couch / Phone Companion Controls */}
        <div className="relative z-10 mb-3.5 grid gap-3 border-y border-dashed border-[var(--border-dashed)] py-3.5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <PlaystyleSelector value={playstyle} onChange={setPlaystyle} />

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              aria-pressed={focusMode}
              onClick={handleToggleFocusMode}
              className={`t0-touch inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold ${
                focusMode ? 't0-btn-primary' : 't0-btn-ghost'
              }`}
            >
              <Focus className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{focusMode ? 'Focus Step: ON' : 'Focus / Current Step'}</span>
            </button>

            <button
              type="button"
              aria-pressed={wakeLock.enabled}
              disabled={!wakeLock.supported}
              onClick={wakeLock.toggle}
              title={
                wakeLock.supported
                  ? 'Keep your phone or tablet screen awake while following the walkthrough'
                  : 'Screen Wake Lock is not supported by this browser'
              }
              className={`t0-touch inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold disabled:cursor-not-allowed disabled:opacity-55 ${
                wakeLock.enabled && wakeLock.active
                  ? 't0-btn-active'
                  : 't0-btn-ghost'
              }`}
            >
              <Sun className="h-4 w-4 shrink-0 text-[var(--accent-brass-strong)]" aria-hidden="true" />
              <span>
                {!wakeLock.supported
                  ? 'Wake Lock Unavailable'
                  : wakeLock.enabled
                    ? wakeLock.active
                      ? 'Screen Awake ON'
                      : 'Wake Lock Armed'
                    : 'Keep Screen Awake'}
              </span>
            </button>
          </div>
        </div>

        <div
          role="group"
          aria-label="Campaign chapter selector"
          className="relative z-10 grid grid-cols-2 gap-1.5 sm:grid-cols-4 lg:grid-cols-8"
        >
          {CHAPTER_META.map((ch) => {
            const isActive = ch.chapter === activeChapter;
            const stat = chapterStatsByNumber.get(ch.chapter) ?? { done: 0, total: 0 };
            const isChDone = stat.total > 0 && stat.done >= stat.total;

            return (
              <button
                key={ch.chapter}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  setActiveChapter(ch.chapter);
                  if (focusMode) {
                    const firstInChapter = allPlaystyleSteps.find((s) => s.chapter === ch.chapter);
                    if (firstInChapter) setFocusedStepId(firstInChapter.id);
                  }
                }}
                className="t0-tab-bevel t0-touch flex flex-col items-start justify-center px-3 py-2 text-left text-xs"
              >
                <div className="flex w-full items-center justify-between gap-1">
                  <span className="font-mono font-bold">{ch.shortLabel}</span>
                  <span
                    className={`font-mono text-[10px] tabular-nums ${
                      isActive
                        ? 'font-bold text-white'
                        : isChDone
                          ? 'font-bold text-[var(--accent-crystal-strong)]'
                          : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {stat.done}/{stat.total}
                  </span>
                </div>
                <span
                  className={`mt-0.5 font-mono text-[10px] ${
                    isActive ? 'text-white/90' : 'text-[var(--text-muted)]'
                  }`}
                >
                  {ch.freeTimeTotalHours > 0 ? `${ch.freeTimeTotalHours}h FT` : '0h FT'}
                </span>
              </button>
            );
          })}
        </div>

        {/* Scope Filter Bar + Hide Cleared Steps Toggle (when not in Focus Mode) */}
        {!focusMode && (
          <div className="mt-4 flex flex-col gap-3 border-t border-dashed border-[var(--border-dashed)] pt-3.5 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0 flex-1">
              <ScopeFilterBar
                activeScopes={effectiveActiveScopes}
                availableScopes={availableScopes}
                onToggleScope={handleToggleScope}
                onResetScopes={handleResetScopes}
                compact
              />
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                aria-pressed={hideCompleted}
                aria-label="Hide cleared walkthrough steps"
                onClick={() => setHideCompleted(!hideCompleted)}
                className={`t0-touch inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold ${
                  hideCompleted ? 't0-btn-active' : 't0-btn-ghost'
                }`}
              >
                {hideCompleted ? (
                  <EyeOff className="h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span aria-hidden="true">Hide Cleared Steps</span>
                {hiddenClearedCount > 0 && (
                  <span className="font-mono text-[11px] tabular-nums" aria-hidden="true">
                    ({hiddenClearedCount})
                  </span>
                )}
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Couch / Phone Focus Companion Mode — Isolated Single Step + Live Next Cutoff */}
      {focusMode && currentFocusStep && (
        <section
          id="focus-companion-shell"
          tabIndex={-1}
          aria-label="Focus step companion view"
          className="space-y-4 scroll-mt-36 focus:outline-none"
        >
          {/* Live Next Missable Cutoff Callout */}
          <div
            className={`flex flex-col justify-between gap-3 p-3.5 sm:flex-row sm:items-center sm:p-4 ${
              nextCutoff
                ? nextCutoff.recoveryStatus === 'permanent'
                  ? 't0-callout-crimson t0-cutoff-ornament'
                  : 't0-callout-brass t0-cutoff-ornament'
                : 't0-callout-crystal'
            }`}
          >
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[var(--text-primary)]">
                  Next Missable Cutoff
                </span>
                {nextCutoff ? (
                  <RecoveryBadge status={nextCutoff.recoveryStatus} compact />
                ) : (
                  <span className="t0-stamp-crystal px-2 py-0.5 text-[11px]">
                    All Cutoffs Cleared
                  </span>
                )}
              </div>
              <p className="text-xs font-semibold text-[var(--text-primary)] sm:text-sm">
                <SpoilerText
                  text={
                    nextCutoff
                      ? nextCutoff.label
                      : 'Every major campaign cutoff and permanent missable is checked off!'
                  }
                />
              </p>
            </div>

            {nextCutoff && nextCutoff.stepId !== currentFocusStep.id && (
              <button
                type="button"
                onClick={() => {
                  const target = STEP_BY_ID.get(nextCutoff.stepId);
                  if (target) navigateFocusStep(target);
                }}
                className="t0-btn-ghost t0-touch shrink-0 px-3 py-2 text-xs font-bold"
              >
                Jump to Cutoff (Ch. {nextCutoff.chapter})
              </button>
            )}
          </div>

          {/* Top Thumb-Friendly Companion Controls */}
          <div className="t0-dossier flex flex-wrap items-center justify-between gap-2 p-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="t0-stamp-crimson px-2 py-0.5 text-xs">
                Focus Companion
              </span>
              <span className="font-mono text-xs font-bold tabular-nums text-[var(--text-primary)]">
                Step {currentFocusIndex + 1} of {allPlaystyleSteps.length} ({playstyleSummary.shortLabel})
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {currentFocusStep.id !== nextUncheckedPlaystyleStep.id && (
                <button
                  type="button"
                  onClick={() => navigateFocusStep(nextUncheckedPlaystyleStep)}
                  className="t0-btn-ghost t0-touch px-3 py-2 text-xs font-bold"
                >
                  Jump to Next Unchecked
                </button>
              )}
              <button
                type="button"
                onClick={() => setFocusMode(false)}
                className="t0-btn-ghost t0-touch px-3 py-2 text-xs font-bold"
              >
                Show Full Chapter
              </button>
            </div>
          </div>

          {/* Isolated Current Step Card */}
          <WalkthroughStepCard
            step={currentFocusStep}
            checkedMap={state.checked}
            isStepChecked={Boolean(state.checked[currentFocusStep.id])}
            isBookmarked={routeBookmark === `ch-${currentFocusStep.chapter}:${currentFocusStep.id}`}
            spoilerSafe={spoilerSafe}
            showLaterRuns={showLaterRuns}
            platform={platform}
            playstyle={playstyle}
            onToggleChecked={toggleChecked}
            onToggleBookmark={handleToggleBookmark}
            onRevealLaterRuns={handleRevealLaterRuns}
          />

          {/* Bottom Thumb-Friendly Prev / Complete & Advance Bar */}
          <div className="t0-dossier grid gap-2 p-3 sm:grid-cols-3">
            <button
              type="button"
              disabled={currentFocusIndex <= 0}
              onClick={handleFocusPrev}
              className="t0-btn-ghost t0-touch inline-flex min-h-[48px] items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Prev Step</span>
            </button>

            <button
              type="button"
              onClick={handleCompleteAndAdvance}
              className="t0-btn-primary t0-touch inline-flex min-h-[48px] items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {currentFocusIndex < allPlaystyleSteps.length - 1
                  ? 'Complete Step & Advance'
                  : 'Complete Final Step'}
              </span>
              {currentFocusIndex < allPlaystyleSteps.length - 1 && (
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              disabled={currentFocusIndex >= allPlaystyleSteps.length - 1}
              onClick={handleFocusNext}
              className="t0-btn-ghost t0-touch inline-flex min-h-[48px] items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold disabled:cursor-not-allowed disabled:opacity-45"
            >
              <span>Skip / Next Step</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </section>
      )}

      {/* Standard Chapter Walkthrough View (hidden when Focus Mode isolates a single step) */}
      {!focusMode && (
      <>
      {hiddenPlaystyleCount > 0 && (
        <div className="t0-callout-steel flex flex-wrap items-center justify-between gap-2 p-3 text-xs">
          <p className="text-[var(--text-primary)]">
            <strong>{playstyleSummary.shortLabel}</strong> hides {hiddenPlaystyleCount} optional{' '}
            {hiddenPlaystyleCount === 1 ? 'step' : 'steps'} in Chapter {activeChapter} (
            {showLaterRuns ? 'New Game+ Code Crimson / optional Free Time' : 'optional Free Time'}).
            All permanent missables &amp; Points of No Return stay visible.
          </p>
          <button
            type="button"
            onClick={() => setPlaystyle('100%')}
            className="t0-btn-ghost t0-touch px-3 py-1.5 text-xs font-bold"
          >
            Switch to True 100%
          </button>
        </div>
      )}

      {/* Active Chapter Summary Banner */}
      {chapterMeta && (
        <section
          id="walkthrough-chapter-banner"
          tabIndex={-1}
          className="t0-dossier scroll-mt-36 p-4 focus:outline-none sm:p-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0 flex-1 space-y-1">
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[var(--accent-crimson-strong)]">
                Chapter {chapterMeta.chapter} of 8 · Operations Briefing
              </p>
              <h2 className="text-[var(--text-primary)]">
                <SpoilerRevealTitle
                  safeText={chapterMeta.spoilerSafeTitle}
                  realText={chapterMeta.title}
                  itemLabel={`Chapter ${chapterMeta.chapter}`}
                  className="font-codex text-xl font-bold sm:text-2xl"
                />
              </h2>
            </div>

            <div className="flex flex-col items-end gap-1.5">
              <span className="font-mono text-xs font-bold tabular-nums text-[var(--text-secondary)]">
                {currentChapterStats.done}/{currentChapterStats.total} Steps Cleared
              </span>
              <TacticalSortieMeter
                value={currentChapterStats.done}
                max={currentChapterStats.total}
                segments={currentChapterStats.total}
                className="w-40"
                ariaLabel={`Chapter ${chapterMeta.chapter} steps cleared: ${currentChapterStats.done} of ${currentChapterStats.total}`}
              />
            </div>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            <SpoilerText text={chapterMeta.summary} />
          </p>

          <div
            className={`mt-3.5 grid gap-2.5 ${
              chapterMeta.chapter > 1 && showLaterRuns && chapterMeta.codeCrimsonMission
                ? 'md:grid-cols-3'
                : chapterMeta.chapter > 1 || (showLaterRuns && chapterMeta.codeCrimsonMission)
                  ? 'md:grid-cols-2'
                  : 'md:grid-cols-1'
            }`}
          >
            {chapterMeta.chapter > 1 && (
              <div className="t0-inset p-3 text-xs">
                <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent-brass-strong)]">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Free Time Budget ({chapterMeta.freeTimeTotalHours}h)</span>
                </p>
                <p className="mt-1 font-mono leading-relaxed text-[var(--text-primary)]">
                  {chapterMeta.freeTimeBreaks}
                </p>
              </div>
            )}

            <div className="t0-inset p-3 text-xs">
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent-steel-strong)]">
                <Swords className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Primary Operations</span>
              </p>
              <p className="mt-1 leading-relaxed text-[var(--text-primary)]">
                <SpoilerText text={chapterMeta.primaryMissions} />
              </p>
            </div>

            {showLaterRuns && chapterMeta.codeCrimsonMission && (
              <div className="t0-inset p-3 text-xs">
                <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent-crimson-strong)]">
                  <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>New Game+ · Code Crimson</span>
                </p>
                <p className="mt-1 leading-relaxed text-[var(--text-primary)]">
                  <SpoilerText text={chapterMeta.codeCrimsonMission} />
                </p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Desktop Sticky Step Index Sidebar + Main Step Cards */}
      <div className="xl:grid xl:grid-cols-[248px_minmax(0,1fr)] xl:items-start xl:gap-5">
        {/* Desktop Sticky Step Index Sidebar */}
        <aside
          aria-label={`Chapter ${activeChapter} step index`}
          className="hidden xl:sticky xl:top-20 xl:block"
        >
          <div className="t0-dossier max-h-[calc(100vh-6rem)] overflow-y-auto p-3">
            <div className="mb-2.5 flex items-center justify-between border-b border-[var(--border-subtle)] pb-2">
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[var(--accent-brass-strong)]">
                Ch. {activeChapter} Step Index
              </span>
              <span className="font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
                {visibleSteps.length}/{chapterSteps.length}
              </span>
            </div>

            {visibleSteps.length > 0 ? (
              <nav aria-label={`Jump to Chapter ${activeChapter} steps`} className="space-y-1.5">
                {visibleSteps.map((step) => {
                  const done = Boolean(state.checked[step.id]);
                  const bookmarked = routeBookmark === `ch-${step.chapter}:${step.id}`;
                  const kindMeta = STEP_KIND_META[step.kind];

                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => scrollAndFocusElement(step.id)}
                      className="t0-btn-ghost t0-touch flex w-full flex-col items-start gap-1 px-2.5 py-2 text-left text-xs"
                    >
                      <div className="flex w-full items-center justify-between gap-1.5">
                        <span className="font-mono text-[11px] font-bold text-[var(--accent-crimson-strong)]">
                          Step {String(step.order).padStart(2, '0')}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          {bookmarked && (
                            <>
                              <Bookmark
                                className="h-3.5 w-3.5 text-[var(--accent-brass-strong)]"
                                aria-hidden="true"
                              />
                              <span className="sr-only">Bookmarked</span>
                            </>
                          )}
                          {done && (
                            <>
                              <CheckCircle2
                                className="h-3.5 w-3.5 text-[var(--accent-crystal-strong)]"
                                aria-hidden="true"
                              />
                              <span className="sr-only">Cleared</span>
                            </>
                          )}
                        </span>
                      </div>
                      <span className="line-clamp-2 font-semibold leading-snug text-[var(--text-primary)]">
                        <SpoilerText safeText={step.spoilerSafeTitle} realText={step.title} />
                      </span>
                      <span className="font-mono text-[10px] text-[var(--text-muted)]">
                        {kindMeta.label}
                      </span>
                    </button>
                  );
                })}
              </nav>
            ) : (
              <p className="py-2 text-xs text-[var(--text-muted)]">
                No visible steps under current filters.
              </p>
            )}
          </div>
        </aside>

        {/* Main Step Cards + Chapter Scratchpad */}
        <div className="min-w-0 space-y-4">
          {visibleSteps.length > 0 ? (
            visibleSteps.map((step) => (
              <WalkthroughStepCard
                key={step.id}
                step={step}
                checkedMap={state.checked}
                isStepChecked={Boolean(state.checked[step.id])}
                isBookmarked={routeBookmark === `ch-${step.chapter}:${step.id}`}
                spoilerSafe={spoilerSafe}
                showLaterRuns={showLaterRuns}
                platform={platform}
                playstyle={playstyle}
                onToggleChecked={toggleChecked}
                onToggleBookmark={handleToggleBookmark}
                onRevealLaterRuns={handleRevealLaterRuns}
              />
            ))
          ) : (
            <div className="t0-dossier space-y-3 p-6 text-center">
              <p className="font-codex text-base font-bold text-[var(--text-primary)]">
                No Steps Visible in Chapter {activeChapter}
              </p>
              <p className="mx-auto max-w-md text-xs leading-relaxed text-[var(--text-muted)]">
                {hiddenClearedCount > 0 && hiddenScopeCount === 0
                  ? `Every step in Chapter ${activeChapter} is marked cleared and currently hidden by Hide Cleared Steps.`
                  : `Your active scope filter or Hide Cleared Steps toggle is hiding all ${chapterSteps.length} steps in Chapter ${activeChapter}.`}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                {hideCompleted && (
                  <button
                    type="button"
                    onClick={() => setHideCompleted(false)}
                    className="t0-btn-primary t0-touch px-4 py-2 text-xs font-bold"
                  >
                    Show Cleared Steps
                  </button>
                )}
                {activeScopes.length < ALL_SCOPES.length && (
                  <button
                    type="button"
                    onClick={handleResetScopes}
                    className="t0-btn-ghost t0-touch px-4 py-2 text-xs font-bold"
                  >
                    Reset Scope Filters
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Per-Chapter Scratchpad */}
          <ScratchpadBox
            noteKey={chapterNoteKey}
            label={`Chapter ${activeChapter} Field Notes`}
            placeholder={
              activeChapter === 1
                ? 'Jot Chapter 1 combat notes, Phantoma pacing, or boss reminders…'
                : activeChapter === 2
                  ? 'Jot Chapter 2 Free Time plans, event times, or Chocobo breeding reminders…'
                  : `Jot Chapter ${activeChapter} Free Time plans, trial loadouts, task reminders, or crystal pickups…`
            }
          />
        </div>
      </div>
      </>
      )}
    </div>
  );
}
