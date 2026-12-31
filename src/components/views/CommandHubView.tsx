import { lazy, Suspense, useId, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  ChevronDown,
  ChevronRight,
  GitBranch,
  RotateCcw,
  ShieldAlert,
  Target,
} from 'lucide-react';
import { CHAPTER_META, CRITICAL_WATCHPOINTS } from '../../data/chapterMeta';
import {
  ALL_STEP_IDS,
  canShowLaterRuns,
  getPlaystyleSummary,
  getProgressSummary,
} from '../../data/progressIds';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { cleanSpoilerText } from '../../lib/spoiler';
import type { ActiveView, GuidePlatform, PlaystyleMode } from '../../types/guide';
import { GameEmblem } from '../ui/GameEmblem';
import {
  AgitoMedalIcon,
  AkademeiaClockIcon,
  ClassZeroBladeCardIcon,
  VermilionBirdIcon,
} from '../ui/GameIcons';
import { PlaystyleSelector } from '../ui/PlaystyleSelector';
import { RecoveryBadge } from '../ui/RecoveryBadge';
import { ScratchpadBox } from '../ui/ScratchpadBox';
import { SpoilerText } from '../ui/SpoilerText';
import { T0Checkbox } from '../ui/T0Checkbox';
import { TacticalSortieMeter, type SortieMeterTone } from '../ui/TacticalSortieMeter';

const MultiPlaythroughBranchSvg = lazy(() =>
  import('../svg/MultiPlaythroughBranchSvg').then((m) => ({
    default: m.MultiPlaythroughBranchSvg,
  })),
);

interface CommandHubViewProps {
  onNavigateView: (view: ActiveView, chapter?: number, anchorId?: string) => void;
}

interface ParsedBookmark {
  chapter: number;
  stepId: string;
  stepNumber: number;
}

interface LedgerRow {
  id: string;
  label: string;
  sublabel: string;
  done: number;
  total: number;
  trackLabel: string;
  progressTone: SortieMeterTone;
  modes: readonly PlaystyleMode[];
  targetView: ActiveView;
  targetChapter?: number;
  targetAnchorId?: string;
}

const VALID_STEP_ID_SET: ReadonlySet<string> = new Set(ALL_STEP_IDS);
const BOOKMARK_PARSE_PATTERN = /^ch-([1-8]):(step-(\d{2}))$/;

const PLATFORM_LABELS: Record<
  GuidePlatform,
  { badge: string; shortSummary: string; trophyRowSublabel: string }
> = {
  ps4: {
    badge: 'PS4 · 50 Trophies',
    shortSummary: 'PS4 50 (49 Core + Auto Platinum) · Xbox 49 = 1,000G · Steam 49',
    trophyRowSublabel: '49 core trophies + automatic Platinum on PS4',
  },
  xbox: {
    badge: 'Xbox · 49 = 1,000G',
    shortSummary: 'Xbox 49 = 1,000G · PS4 50 (incl. Platinum) · Steam 49',
    trophyRowSublabel: '49 achievements totaling 1,000G on Xbox',
  },
  steam: {
    badge: 'Steam · 49 Achievements',
    shortSummary: 'Steam 49 · PS4 50 (incl. Platinum) · Xbox 49 = 1,000G',
    trophyRowSublabel: '49 Steam achievements across a single routed run',
  },
};

function parseRouteBookmark(raw: string): ParsedBookmark | null {
  const match = BOOKMARK_PARSE_PATTERN.exec(raw);
  if (!match) return null;
  const rawChapter = match[1];
  const stepId = match[2];
  const rawStepNum = match[3];
  if (!rawChapter || !stepId || !rawStepNum || !VALID_STEP_ID_SET.has(stepId)) {
    return null;
  }
  const chapter = Number(rawChapter);
  const stepNumber = Number(rawStepNum);
  if (!Number.isInteger(chapter) || chapter < 1 || chapter > 8 || !Number.isInteger(stepNumber)) {
    return null;
  }
  return { chapter, stepId, stepNumber };
}

export function CommandHubView({ onNavigateView }: CommandHubViewProps) {
  const { state, playstyle, setPlaystyle, toggleReviewedWatchpoint, setRouteBookmark } =
    useGuideProgress();
  const { platform, spoilerSafe, activeChapter, routeBookmark, reviewedWatchpoints } =
    state.preferences;

  const schematicPanelId = useId();
  const [schematicOpen, setSchematicOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return true;
    }
    return window.matchMedia('(min-width: 1024px)').matches;
  });

  const showLaterRuns = useMemo(
    () => canShowLaterRuns(state.checked, spoilerSafe),
    [state.checked, spoilerSafe],
  );

  const summary = useMemo(
    () => getProgressSummary(state.checked, platform),
    [state.checked, platform],
  );

  const playstyleSummary = useMemo(
    () => getPlaystyleSummary(state.checked, playstyle, platform),
    [state.checked, playstyle, platform],
  );

  const reviewedSet = useMemo(() => new Set(reviewedWatchpoints), [reviewedWatchpoints]);
  const reviewedCount = useMemo(() => {
    let count = 0;
    for (const wp of CRITICAL_WATCHPOINTS) {
      if (reviewedSet.has(wp.id)) count += 1;
    }
    return count;
  }, [reviewedSet]);

  const parsedBookmark = useMemo(() => parseRouteBookmark(routeBookmark), [routeBookmark]);
  const bookmarkedChapterMeta = parsedBookmark
    ? CHAPTER_META[parsedBookmark.chapter - 1]
    : undefined;

  const platformInfo = PLATFORM_LABELS[platform];

  const ledgerRows = useMemo<readonly LedgerRow[]>(() => {
    const totalLecturesDone = summary.lecturesPt1Done + summary.lecturesNgDone;
    const allRows: LedgerRow[] = [
      {
        id: 'ledger-steps',
        label: 'Campaign Steps',
        sublabel:
          playstyle === 'story'
            ? 'Primary story missions & Points of No Return'
            : playstyle === 'platinum'
              ? 'All 26 Playthrough 1 story & Free Time steps (single-run Platinum)'
              : 'Story missions, Free Time breaks, RTS sorties, NG+ Code Crimson & finale',
        done: playstyleSummary.stepsDone,
        total: playstyleSummary.stepsTotal,
        trackLabel: playstyleSummary.shortLabel,
        progressTone: 'crimson',
        modes: ['story', 'platinum', '100%'],
        targetView: 'walkthrough',
        targetChapter: activeChapter,
      },
      {
        id: 'ledger-ch8-scenes',
        label: 'Ch. 8 PT1 Scenes',
        sublabel: 'Four HD Playthrough 1 permanent missable Rubicus farewell scenes (NEVER hidden)',
        done: summary.ch8ScenesDone,
        total: summary.ch8ScenesTotal,
        trackLabel: 'Missable',
        progressTone: 'crimson',
        modes: ['story', 'platinum', '100%'],
        targetView: 'freetime',
        targetAnchorId: 'freetime-tab-lectures',
      },
      {
        id: 'ledger-trophies',
        label: 'Trophies',
        sublabel: platformInfo.trophyRowSublabel,
        done: summary.achievementsDone,
        total: summary.achievementsTotal,
        trackLabel: 'Platform 100%',
        progressTone: 'brass',
        modes: ['platinum', '100%'],
        targetView: 'trophies',
      },
      {
        id: 'ledger-trials',
        label: 'Expert Trials',
        sublabel: '20 Main Gate operations across Ch. 3, Ch. 5 & Ch. 7 (Operation Homecoming unlocks Setzer)',
        done: summary.trialsDone,
        total: summary.trialsTotal,
        trackLabel: 'True 100%',
        progressTone: 'crimson',
        modes: ['platinum', '100%'],
        targetView: 'freetime',
        targetAnchorId: 'freetime-tab-trials',
      },
      {
        id: 'ledger-endgame',
        label: 'Endgame Milestones',
        sublabel: 'Airship Setzer, Chocobo Ranch, Tower of Agito, secret superboss, Kazusa, Emina & SPP',
        done: summary.endgameDone,
        total: summary.endgameTotal,
        trackLabel: 'Finis',
        progressTone: 'brass',
        modes: ['platinum', '100%'],
        targetView: 'collectibles',
        targetAnchorId: 'collectibles-tab-endgame',
      },
      {
        id: 'ledger-tasks',
        label: 'Tasks',
        sublabel: '58 Akademeia, 2 Ingram & 17 Town assignments (0h clock cost)',
        done: summary.tasksDone,
        total: summary.tasksTotal,
        trackLabel: 'True 100%',
        progressTone: 'brass',
        modes: ['100%'],
        targetView: 'freetime',
        targetAnchorId: 'freetime-tab-tasks',
      },
      {
        id: 'ledger-lectures',
        label: 'Moglin Lectures',
        sublabel: `Playthrough 1: ${summary.lecturesPt1Done}/30 · New Game+: ${summary.lecturesNgDone}/30`,
        done: totalLecturesDone,
        total: summary.lecturesTotal,
        trackLabel: 'NG+ Codex',
        progressTone: 'brass',
        modes: ['100%'],
        targetView: 'freetime',
        targetAnchorId: 'freetime-tab-lectures',
      },
      {
        id: 'ledger-recruits',
        label: 'Class Zero Recruits',
        sublabel: 'Naghi, Quon, Carla, Mutsuki & Ryid full recruitment chains',
        done: summary.recruitsDone,
        total: summary.recruitsTotal,
        trackLabel: 'True 100%',
        progressTone: 'crystal',
        modes: ['100%'],
        targetView: 'freetime',
        targetAnchorId: 'freetime-tab-lectures',
      },
      {
        id: 'ledger-crystals',
        label: "l'Cie Crystals",
        sublabel: '41 overworld, town & dungeon crystals + 2 Ch. 8 finale crystals',
        done: summary.crystalsDone,
        total: summary.crystalsTotal,
        trackLabel: 'True 100%',
        progressTone: 'crystal',
        modes: ['100%'],
        targetView: 'collectibles',
        targetAnchorId: 'collectibles-tab-crystals',
      },
      {
        id: 'ledger-eidolons',
        label: 'Eidolons',
        sublabel: '22 permanently unlockable covenants across 6 classes',
        done: summary.eidolonsDone,
        total: summary.eidolonsTotal,
        trackLabel: 'NG+ Codex',
        progressTone: 'crimson',
        modes: ['platinum', '100%'],
        targetView: 'collectibles',
        targetAnchorId: 'collectibles-tab-eidolons',
      },
      {
        id: 'ledger-ultimates',
        label: 'True Gilgamesh Ultimates',
        sublabel: '14 Playthrough 3 solo duel ultimate weapons (1 per Class Zero cadet)',
        done: summary.ultWeaponsDone,
        total: summary.ultWeaponsTotal,
        trackLabel: 'NG+ Codex',
        progressTone: 'brass',
        modes: ['100%'],
        targetView: 'arsenal',
        targetAnchorId: 'arsenal-tab-cadets',
      },
      {
        id: 'ledger-bestiary',
        label: 'Rubicus Bestiary',
        sublabel: '81 tracked Rubicus enemy entries + 3 reference-only Historical Personae',
        done: summary.bestiaryDone,
        total: summary.bestiaryTotal,
        trackLabel: 'True 100%',
        progressTone: 'crystal',
        modes: ['100%'],
        targetView: 'bestiary',
      },
    ];
    return allRows.filter((row) => row.modes.includes(playstyle));
  }, [summary, playstyle, playstyleSummary, activeChapter, platformInfo.trophyRowSublabel]);

  return (
    <div className="space-y-6">
      {/* Asymmetric Split-Diagonal Type-0 HD Title-Screen Lockup & Progress Summary */}
      <section aria-label="Final Fantasy Type-0 HD Command Briefing" className="space-y-0">
        <GameEmblem
          platformBadge={platformInfo.badge}
          platformPercent={summary.platformPercent}
          achievementsDone={summary.achievementsDone}
          achievementsTotal={summary.achievementsTotal}
          overallPercent={summary.overallPercent}
          overallDone={summary.overallDone}
          overallTotal={summary.overallTotal}
          activeModeLabel={`${playstyleSummary.shortLabel} Readiness`}
          activeModeTagline={playstyleSummary.tagline.toUpperCase()}
          activeModePercent={playstyleSummary.percent}
          activeModeDone={playstyleSummary.done}
          activeModeTotal={playstyleSummary.total}
        />

        {/* Playstyle Mode Selector Strip */}
        <div className="border-x border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
          <PlaystyleSelector
            value={playstyle}
            onChange={setPlaystyle}
            showDescription
          />
        </div>

        {/* Integrated Dual-Track Orience Progress Summary Strip */}
        <div className="grid border-x border-b border-[var(--border-subtle)] bg-[var(--bg-dossier)] md:grid-cols-2 md:divide-x md:divide-[var(--border-subtle)]">
          {/* Track 1: Platform 100% */}
          <div className="flex flex-col justify-between gap-3 border-b border-[var(--border-subtle)] border-l-[4px] border-l-[var(--accent-brass)] p-4 md:border-b-0">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2">
                  <AgitoMedalIcon
                    className="h-[18px] w-[18px] shrink-0 text-[var(--accent-brass-strong)]"
                    aria-hidden="true"
                  />
                  <h2 className="font-codex text-lg font-bold text-[var(--text-primary)]">
                    Platform 100%
                  </h2>
                </div>
                <span className="font-mono text-sm font-bold tabular-nums text-[var(--accent-brass-strong)]">
                  {summary.achievementsDone}/{summary.achievementsTotal} ({summary.platformPercent}%)
                </span>
              </div>

              <p className="font-mono text-[11px] text-[var(--text-muted)]">
                {platformInfo.shortSummary}
              </p>
              {platform === 'ps4' && (
                <p className="font-mono text-[11px] font-semibold text-[var(--accent-brass-strong)]">
                  + Auto Platinum on PS4 at 49/49
                </p>
              )}

              <TacticalSortieMeter
                value={summary.achievementsDone}
                max={summary.achievementsTotal}
                tone="brass"
                size="md"
                segments={20}
                ariaLabel={`Platform 100% progress: ${summary.achievementsDone} of ${summary.achievementsTotal} core objectives`}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-[var(--border-dashed)] pt-3">
              <div className="inline-flex items-center gap-1.5 text-xs">
                <ShieldAlert
                  className="h-3.5 w-3.5 shrink-0 text-[var(--accent-crimson-strong)]"
                  aria-hidden="true"
                />
                <span className="font-semibold text-[var(--text-primary)]">Ch. 7 Cutoff:</span>
                <span
                  className={`px-2 py-0.5 text-xs tabular-nums ${
                    summary.ch7CutoffAchDone >= summary.ch7CutoffAchTotal
                      ? 't0-stamp-crystal'
                      : 't0-stamp-crimson'
                  }`}
                >
                  {summary.ch7CutoffAchDone}/{summary.ch7CutoffAchTotal}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onNavigateView('trophies')}
                className="t0-btn-ghost t0-touch inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold"
              >
                <span>Open Trophies</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Track 2: Active Playstyle Progress */}
          <div className="flex flex-col justify-between gap-3 border-l-[4px] border-l-[var(--vermilion)] p-4 md:border-l-0">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2">
                  <VermilionBirdIcon
                    className="h-[18px] w-[18px] shrink-0 text-[var(--accent-crimson-strong)]"
                    aria-hidden="true"
                  />
                  <h2 className="font-codex text-lg font-bold text-[var(--text-primary)]">
                    {playstyleSummary.label}
                  </h2>
                </div>
                <span className="font-mono text-sm font-bold tabular-nums text-[var(--accent-crimson-strong)]">
                  {playstyleSummary.done}/{playstyleSummary.total} ({playstyleSummary.percent}%)
                </span>
              </div>

              <p className="text-xs text-[var(--text-muted)]">
                {playstyle === 'story'
                  ? 'Story missions, Points of No Return & all 4 permanent Ch. 8 Playthrough 1 Rubicus scenes.'
                  : playstyle === 'platinum'
                    ? 'Single-run Platinum route: all 26 PT1 steps, 49 core awards, Setzer, Chocobos & 4 permanent Ch. 8 scenes.'
                    : 'Every campaign step, Trial, Task, Lecture, Recruit, Ch. 8 scene, Crystal, Eidolon, Ultimate Weapon, Endgame milestone, Rubicus entry & Trophy.'}
              </p>

              <TacticalSortieMeter
                value={playstyleSummary.done}
                max={playstyleSummary.total}
                tone="crimson"
                size="md"
                segments={20}
                ariaLabel={`${playstyleSummary.label} progress: ${playstyleSummary.done} of ${playstyleSummary.total} objectives`}
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5 border-t border-dashed border-[var(--border-dashed)] pt-3 font-mono text-[11px]">
              <span className="t0-badge-crimson px-2 py-0.5 font-semibold tabular-nums">
                Steps {playstyleSummary.stepsDone}/{playstyleSummary.stepsTotal}
              </span>
              <span className="t0-badge-crimson px-2 py-0.5 font-semibold tabular-nums">
                PT1 Scenes {playstyleSummary.permanentMissablesDone}/{playstyleSummary.permanentMissablesTotal}
              </span>
              {playstyle === '100%' ? (
                <>
                  <span className="t0-badge-crystal px-2 py-0.5 font-semibold tabular-nums">
                    Crystals {summary.crystalsDone}/{summary.crystalsTotal}
                  </span>
                  <span className="t0-badge-brass px-2 py-0.5 font-semibold tabular-nums">
                    Ultimates {summary.ultWeaponsDone}/{summary.ultWeaponsTotal}
                  </span>
                </>
              ) : (
                <span className="t0-badge-brass px-2 py-0.5 font-semibold tabular-nums">
                  True 100%: {summary.overallDone}/{summary.overallTotal} ({summary.overallPercent}%)
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Quick Resume Bookmark Banner */}
      <section
        aria-label="Quick resume route bookmark"
        className="t0-dossier flex flex-col justify-between gap-3 border-l-[4px] border-l-[var(--vermilion)] p-4 sm:flex-row sm:items-center"
      >
        <div className="flex min-w-0 items-start gap-3">
          <span
            aria-hidden="true"
            className="t0-badge-crimson mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center"
          >
            <Bookmark className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[var(--accent-crimson-strong)]">
              Quick Resume Bookmark
            </p>
            {parsedBookmark ? (
              <>
                <p className="mt-0.5 text-sm font-bold text-[var(--text-primary)]">
                  Chapter {parsedBookmark.chapter} · Step{' '}
                  {String(parsedBookmark.stepNumber).padStart(2, '0')} of 32
                  {bookmarkedChapterMeta && (
                    <span className="font-normal text-[var(--text-secondary)]">
                      {' '}
                      —{' '}
                      <SpoilerText
                        safeText={bookmarkedChapterMeta.spoilerSafeTitle}
                        realText={bookmarkedChapterMeta.title}
                      />
                    </span>
                  )}
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  Jump directly back to your bookmarked walkthrough step or update your bookmark on
                  any step card.
                </p>
              </>
            ) : (
              <>
                <p className="mt-0.5 text-sm font-bold text-[var(--text-primary)]">
                  Chapter 1 · Step 01 — Begin The Akademeia Liberation
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  No route bookmark saved yet. Start at Chapter 1 Step 1 or bookmark any step inside
                  the Campaign Walkthrough.
                </p>
              </>
            )}
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {parsedBookmark && (
            <button
              type="button"
              onClick={() => setRouteBookmark('')}
              className="t0-btn-ghost t0-touch inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear</span>
            </button>
          )}
          <button
            type="button"
            onClick={() =>
              parsedBookmark
                ? onNavigateView('walkthrough', parsedBookmark.chapter, parsedBookmark.stepId)
                : onNavigateView('walkthrough', 1, 'step-01')
            }
            className="t0-btn-primary t0-touch inline-flex items-center gap-2 px-4 py-2 text-xs font-bold"
          >
            <ClassZeroBladeCardIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {parsedBookmark
                ? `Resume Ch. ${parsedBookmark.chapter} · Step ${String(parsedBookmark.stepNumber).padStart(2, '0')}`
                : 'Start Ch. 1 · Step 01'}
            </span>
          </button>
        </div>
      </section>

      {/* 8 Critical Cutoffs & Watchpoints */}
      <section className="t0-dossier p-4 sm:p-5">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-dashed border-[var(--border-dashed)] pb-3.5">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[var(--accent-crimson-strong)]">
              Missable Prevention Protocol
            </p>
            <h2 className="mt-0.5 font-codex text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
              8 Critical Cutoffs &amp; Watchpoints
            </h2>
            <p className="mt-0.5 text-xs text-[var(--text-muted)]">
              Check off each briefing once reviewed so permanent HD cutoffs and region-lockout traps
              never catch your run off guard.
            </p>
          </div>
          <div className="flex flex-col items-end gap-1.5">
            <span className="font-mono text-xs font-bold tabular-nums text-[var(--text-secondary)]">
              {reviewedCount}/{CRITICAL_WATCHPOINTS.length} Reviewed
            </span>
            <TacticalSortieMeter
              value={reviewedCount}
              max={CRITICAL_WATCHPOINTS.length}
              tone="crimson"
              segments={8}
              className="w-36"
              ariaLabel={`Critical watchpoints reviewed: ${reviewedCount} of ${CRITICAL_WATCHPOINTS.length}`}
            />
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {CRITICAL_WATCHPOINTS.map((wp) => {
            const reviewed = reviewedSet.has(wp.id);
            const isCritical = wp.severity === 'critical';
            const cleanWpTitle = cleanSpoilerText(wp.title, spoilerSafe);

            return (
              <article
                key={wp.id}
                className={`border p-3.5 transition-colors ${
                  reviewed
                    ? 'border-[var(--border-subtle)] border-l-[4px] border-l-[var(--accent-crystal)] bg-[var(--bg-inset)]'
                    : isCritical
                      ? 't0-callout-crimson'
                      : 't0-callout-brass'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <T0Checkbox
                    checked={reviewed}
                    onChange={() => toggleReviewedWatchpoint(wp.id)}
                    ariaLabel={`Mark watchpoint reviewed: ${cleanWpTitle}`}
                  />

                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 text-xs ${
                            isCritical ? 't0-stamp-crimson' : 't0-stamp-brass'
                          }`}
                        >
                          <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                          <span>{isCritical ? 'Missable · Critical Cutoff' : 'Watchpoint'}</span>
                        </span>
                        <span className="t0-badge-muted px-2 py-0.5 text-[11px] font-bold">
                          Ch. {wp.chapter}
                        </span>
                        <RecoveryBadge status={wp.recoveryStatus} />
                        {reviewed && (
                          <span className="t0-stamp-crystal px-2 py-0.5 text-xs">
                            Reviewed
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        aria-label={`Open guide section for ${cleanWpTitle}`}
                        onClick={() =>
                          onNavigateView(wp.targetView, wp.targetChapter, wp.targetAnchorId)
                        }
                        className="t0-btn-ghost t0-touch inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold"
                      >
                        <span>Jump to Guide</span>
                        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <h3 className="font-codex text-base font-bold text-[var(--text-primary)] sm:text-lg">
                      <SpoilerText text={wp.title} />
                    </h3>

                    <p className="font-mono text-xs font-semibold text-[var(--accent-crimson-strong)]">
                      Cutoff: <SpoilerText text={wp.cutoff} />
                    </p>

                    <p className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                      <SpoilerText text={wp.summary} />
                    </p>

                    <p className="border-t border-dashed border-[var(--border-dashed)] pt-2 text-xs leading-relaxed text-[var(--text-primary)]">
                      <span className="font-bold text-[var(--accent-brass-strong)]">
                        Action Plan:{' '}
                      </span>
                      <SpoilerText text={wp.action} />
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Complete Dual-Track Completion Ledger (12 Clickable Rows) */}
      <section className="t0-dossier p-4 sm:p-5">
        <div className="flex flex-wrap items-end justify-between gap-2 border-b border-dashed border-[var(--border-dashed)] pb-3.5">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[var(--accent-brass-strong)]">
              Completion Overview
            </p>
            <h2 className="mt-0.5 font-codex text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
              Completion Checklist
            </h2>
            <p className="mt-0.5 text-xs text-[var(--text-muted)]">
              Select any category row to jump straight to its dedicated checklist tab.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold tabular-nums text-[var(--text-secondary)]">
              <Target className="h-3.5 w-3.5 text-[var(--accent-crimson-strong)]" aria-hidden="true" />
              <span>
                {playstyleSummary.done}/{playstyleSummary.total} {playstyleSummary.shortLabel}
              </span>
            </span>
            {playstyle !== '100%' && (
              <button
                type="button"
                onClick={() => setPlaystyle('100%')}
                className="t0-btn-ghost t0-touch px-2.5 py-1 text-xs font-bold"
              >
                Show All 12 Categories (100%)
              </button>
            )}
          </div>
        </div>

        <div className="mt-4 grid gap-2.5 md:grid-cols-2">
          {ledgerRows.map((row) => {
            const pct = row.total > 0 ? Math.round((row.done / row.total) * 100) : 0;
            const isComplete = row.total > 0 && row.done >= row.total;

            return (
              <button
                key={row.id}
                type="button"
                onClick={() =>
                  onNavigateView(row.targetView, row.targetChapter, row.targetAnchorId)
                }
                className="t0-inset t0-touch group flex w-full flex-col justify-between gap-2 p-3 text-left transition-colors hover:border-[var(--vermilion)]"
              >
                <div className="flex w-full items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-codex text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-crimson-strong)]">
                        {row.label}
                      </span>
                      <span
                        className={`px-1.5 py-0.5 text-[11px] ${
                          isComplete
                            ? 't0-stamp-crystal'
                            : row.trackLabel === 'Missable'
                              ? 't0-stamp-crimson'
                              : row.trackLabel === 'NG+ Codex'
                                ? 't0-stamp-steel'
                                : row.trackLabel === 'Finis' || row.trackLabel === 'Platform 100%'
                                  ? 't0-stamp-brass'
                                  : 't0-badge-muted text-[11px]'
                        }`}
                      >
                        {isComplete ? 'Cleared' : row.trackLabel}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[var(--text-muted)]">{row.sublabel}</p>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <span className="font-mono text-xs font-bold tabular-nums text-[var(--text-primary)]">
                      {row.done}/{row.total}
                    </span>
                    <span className="font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
                      ({pct}%)
                    </span>
                    <ChevronRight
                      className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--accent-crimson-strong)]"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <TacticalSortieMeter
                  value={row.done}
                  max={row.total}
                  tone={isComplete ? 'crystal' : row.progressTone}
                  segments={16}
                  ariaHidden
                />
              </button>
            );
          })}
        </div>
      </section>

      {/* 8-Chapter Campaign Briefing Grid */}
      <section className="t0-dossier p-4 sm:p-5">
        <div className="flex flex-wrap items-end justify-between gap-2 border-b border-dashed border-[var(--border-dashed)] pb-3.5">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[var(--accent-crimson-strong)]">
              Orience Operations
            </p>
            <h2 className="mt-0.5 font-codex text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
              8-Chapter Campaign Overview
            </h2>
            <p className="mt-0.5 text-xs text-[var(--text-muted)]">
              One Free Time day equals 12 usable hours. Select any chapter to open its step-by-step
              walkthrough and checklists.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--accent-brass-strong)]">
            <AkademeiaClockIcon className="h-4 w-4" aria-hidden="true" />
            <span>446h Total Free Time</span>
          </span>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {CHAPTER_META.map((ch) => {
            const isActiveChapter = activeChapter === ch.chapter;
            return (
              <button
                key={ch.chapter}
                type="button"
                onClick={() => onNavigateView('walkthrough', ch.chapter)}
                className={`t0-touch group flex h-full flex-col justify-between gap-3 border border-t-[3px] p-3.5 text-left transition-colors ${
                  isActiveChapter
                    ? 'border-[var(--vermilion)] bg-[var(--accent-crimson-soft)]'
                    : 'border-[var(--border-subtle)] border-t-[var(--vermilion)] bg-[var(--bg-inset)] hover:border-[var(--vermilion)]'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent-crimson-strong)]">
                      {ch.shortLabel}
                      {isActiveChapter ? ' // ACTIVE' : ''}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-bold tabular-nums ${
                        ch.freeTimeTotalHours > 0 ? 't0-badge-brass' : 't0-badge-muted'
                      }`}
                    >
                      <AkademeiaClockIcon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{ch.freeTimeTotalHours}h</span>
                    </span>
                  </div>

                  <h3 className="font-codex text-base font-bold leading-snug text-[var(--text-primary)] group-hover:text-[var(--accent-crimson-strong)]">
                    <SpoilerText safeText={ch.spoilerSafeTitle} realText={ch.title} />
                  </h3>

                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    <SpoilerText text={ch.summary} />
                  </p>
                </div>

                <div className="space-y-1.5 border-t border-dashed border-[var(--border-dashed)] pt-2.5 text-[11px]">
                  <p className="text-[var(--text-muted)]">
                    <span className="font-semibold text-[var(--text-primary)]">Breaks: </span>
                    {ch.freeTimeBreaks}
                  </p>
                  {showLaterRuns && ch.codeCrimsonMission && (
                    <p className="text-[var(--accent-crimson-strong)]">
                      <span className="font-mono font-bold uppercase">New Game+: </span>
                      <SpoilerText text={ch.codeCrimsonMission} />
                    </p>
                  )}
                  <span className="inline-flex items-center gap-1 pt-0.5 font-mono text-[11px] font-bold uppercase text-[var(--text-primary)] group-hover:text-[var(--accent-crimson-strong)]">
                    <span>Open {ch.shortLabel} Walkthrough</span>
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Full-Width Collapsible MultiPlaythroughBranchSvg */}
      <section className="t0-dossier overflow-hidden">
        <button
          type="button"
          aria-expanded={schematicOpen}
          aria-controls={schematicPanelId}
          onClick={() => setSchematicOpen((prev) => !prev)}
          className="t0-touch flex w-full items-center justify-between gap-3 bg-[var(--bg-elevated)] px-4 py-3.5 text-left transition-colors hover:bg-[var(--bg-inset)] sm:px-5"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <GitBranch
              className="h-4 w-4 shrink-0 text-[var(--accent-brass-strong)]"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[var(--accent-brass-strong)]">
                Playthrough Overview
              </p>
              <h2 className="font-codex text-base font-bold text-[var(--text-primary)] sm:text-lg">
                Multi-Playthrough Route &amp; New Game+ Carryover Schematic
              </h2>
            </div>
          </div>

          <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs font-bold text-[var(--text-secondary)]">
            <span>{schematicOpen ? 'Hide Schematic' : 'Show Schematic'}</span>
            {schematicOpen ? (
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            )}
          </span>
        </button>

        <div
          id={schematicPanelId}
          hidden={!schematicOpen}
          className="border-t border-dashed border-[var(--border-dashed)] p-4 sm:p-5"
        >
          {schematicOpen && (
            <div className="space-y-2.5">
              <Suspense
                fallback={
                  <p
                    role="status"
                    className="py-6 text-center font-mono text-xs text-[var(--text-muted)]"
                  >
                    Loading campaign schematic…
                  </p>
                }
              >
                <MultiPlaythroughBranchSvg />
              </Suspense>
              <p className="text-xs text-[var(--text-muted)]">
                Scroll horizontally on smaller screens to inspect all three playthrough milestones
                and New Game+ carryover rules.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Command Hub Notes */}
      <ScratchpadBox
        noteKey="hub-notes"
        label="Command Hub Field Notes"
        placeholder="Track playthrough goals, remaining Chapter 7 cutoff checks, Chocobo breeding pairs, or SPP farming milestones…"
      />
    </div>
  );
}
