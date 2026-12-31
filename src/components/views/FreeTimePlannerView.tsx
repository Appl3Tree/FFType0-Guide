import { memo, useCallback, useEffect, useId, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Calculator,
  ChevronDown,
  ChevronUp,
  Clock,
  Gift,
  GraduationCap,
  Minus,
  Plus,
  RotateCcw,
  Search,
  ShieldAlert,
  Sparkles,
  Swords,
  Users,
  X,
} from 'lucide-react';
import {
  CH8_MISSABLE_SCENES,
  CLASS_ZERO_RECRUITS,
  EMINA_GUIDE,
  EXPERT_TRIALS,
  FREE_TIME_BREAKS,
  KAZUSA_GUIDE,
  MOGLIN_LECTURES,
  TASKS,
} from '../../data/freeTimeAndTasks';
import { getProgressSummary } from '../../data/progressIds';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { cleanSpoilerText, scrollAndFocusElement } from '../../lib/spoiler';
import type {
  ExpertTrialEntry,
  FreeTimeBreakPlan,
  MoglinLectureEntry,
  TaskEntry,
} from '../../types/guide';
import { FreeTimeClockBudgetSvg } from '../svg/FreeTimeClockBudgetSvg';
import { AkademeiaClockIcon, OrienceCogWatermark, Type0TargetCursor } from '../ui/GameIcons';
import { RecoveryBadge } from '../ui/RecoveryBadge';
import { ScratchpadBox } from '../ui/ScratchpadBox';
import { SpoilerRevealTitle, SpoilerText } from '../ui/SpoilerText';
import { T0Checkbox } from '../ui/T0Checkbox';
import { FreeTimeBlockMeter, TacticalSortieMeter } from '../ui/TacticalSortieMeter';
import {
  handleTabListKeyDown,
  scheduleAnchorFocus,
  type NavigationRequest,
} from '../ui/tabListNav';
import { TaskDossierBody, TrialDossierBody } from './entryBodies';

type FreeTimeTab = 'breaks' | 'trials' | 'tasks' | 'lectures' | 'kazusa-emina';
type TrialChapterFilter = 'all' | 3 | 5 | 7;
type TrialCombatFilter = 'all' | 'Combat' | 'RTS';
type TaskChapterFilter = 'all' | 2 | 3 | 4 | 5 | 7;
type TaskCategoryFilter = 'all' | 'Akademeia' | 'Ingram' | 'Town';
type LecturePlaythroughFilter = 'PT1' | 'NG+' | 'all';

interface FreeTimePlannerViewProps {
  pendingNav: NavigationRequest | null;
  onConsumeNav: () => void;
}

interface SlotPlan {
  trials: number;
  worldExits: number;
  npcEvents: number;
  lectures: number;
}

const EMPTY_SLOT_PLAN: SlotPlan = {
  trials: 0,
  worldExits: 0,
  npcEvents: 0,
  lectures: 0,
};

const FREETIME_TAB_IDS: readonly FreeTimeTab[] = [
  'breaks',
  'trials',
  'tasks',
  'lectures',
  'kazusa-emina',
];

const FREETIME_TABS: readonly { id: FreeTimeTab; label: string; shortMeta: string }[] = [
  { id: 'breaks', label: 'Free Time Breaks', shortMeta: '12 Breaks' },
  { id: 'trials', label: 'Expert Trials', shortMeta: '20 Trials' },
  { id: 'tasks', label: 'Tasks', shortMeta: '77 Tasks' },
  { id: 'lectures', label: 'Lectures, Recruits & Ch. 8', shortMeta: '69 Tracked' },
  { id: 'kazusa-emina', label: 'Kazusa & Emina', shortMeta: '2 Chains' },
];

const TRIAL_CHAPTERS: readonly { value: TrialChapterFilter; label: string }[] = [
  { value: 'all', label: 'All Chapters' },
  { value: 3, label: 'Ch. 3 (4)' },
  { value: 5, label: 'Ch. 5 (4)' },
  { value: 7, label: 'Ch. 7 (12)' },
];

const TASK_CHAPTERS: readonly { value: TaskChapterFilter; label: string }[] = [
  { value: 'all', label: 'All Chapters' },
  { value: 2, label: 'Ch. 2' },
  { value: 3, label: 'Ch. 3' },
  { value: 4, label: 'Ch. 4' },
  { value: 5, label: 'Ch. 5' },
  { value: 7, label: 'Ch. 7' },
];

const TASK_CATEGORIES: readonly { value: TaskCategoryFilter; label: string }[] = [
  { value: 'all', label: 'All Locations' },
  { value: 'Akademeia', label: 'Akademeia' },
  { value: 'Ingram', label: 'Ingram' },
  { value: 'Town', label: 'Town' },
];

const PRIORITY_BADGE_CLASS: Record<
  FreeTimeBreakPlan['keyEvents'][number]['priority'],
  string
> = {
  'PT1 Mandatory': 't0-stamp-crimson',
  'NG+ Exclusive': 't0-stamp-steel',
  PT1: 't0-badge-brass',
  PT2: 't0-badge-muted',
};

function foldText(raw: string): string {
  return raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/æ/gi, 'ae')
    .replace(/[’‘`]/g, "'")
    .replace(/[–—]/g, '-')
    .toLowerCase();
}

function tokenizeQuery(query: string): string[] {
  const folded = foldText(query).trim();
  return folded ? folded.split(/\s+/) : [];
}

function matchesAllTokens(foldedHaystack: string, tokens: readonly string[]): boolean {
  for (const token of tokens) {
    if (!foldedHaystack.includes(token)) return false;
  }
  return true;
}

function isFreeTimeTab(value: string): value is FreeTimeTab {
  return (FREETIME_TAB_IDS as readonly string[]).includes(value);
}

function resolveBreakAnchorId(rawAnchor: string): string | null {
  if (FREE_TIME_BREAKS.some((b) => b.id === rawAnchor)) {
    return rawAnchor;
  }
  if (rawAnchor.startsWith('break-')) {
    const rest = rawAnchor.slice('break-'.length);
    if (FREE_TIME_BREAKS.some((b) => b.id === rest)) {
      return rest;
    }
    const prefixed = `ft-${rest}`;
    if (FREE_TIME_BREAKS.some((b) => b.id === prefixed)) {
      return prefixed;
    }
    const numeric = Number(rest);
    if (Number.isInteger(numeric) && numeric >= 1 && numeric <= FREE_TIME_BREAKS.length) {
      const target = FREE_TIME_BREAKS[numeric - 1];
      if (target) return target.id;
    }
  }
  return null;
}

interface SlotCounterRowProps {
  label: string;
  hoursEach: number;
  count: number;
  hint: string;
  onAdjust: (delta: number) => void;
}

const SlotCounterRow = memo(function SlotCounterRow({
  label,
  hoursEach,
  count,
  hint,
  onAdjust,
}: SlotCounterRowProps) {
  const subtotal = count * hoursEach;
  return (
    <div className="t0-inset flex items-center justify-between gap-3 p-3">
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-bold text-[var(--text-primary)]">{label}</span>
          <span className="t0-badge-brass px-1.5 py-0.5 font-mono text-[10px] font-bold">
            {hoursEach}h each
          </span>
        </div>
        <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">{hint}</p>
        <p className="mt-1 font-mono text-[11px] font-semibold tabular-nums text-[var(--text-secondary)]">
          Subtotal: {subtotal}h
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-1.5">
        <button
          type="button"
          onClick={() => onAdjust(-1)}
          disabled={count <= 0}
          aria-label={`Decrease ${label}`}
          className="t0-btn-ghost t0-touch inline-flex h-11 w-11 items-center justify-center disabled:cursor-not-allowed disabled:opacity-45"
        >
          <Minus className="h-4 w-4" aria-hidden="true" />
        </button>
        <span
          aria-live="polite"
          aria-label={`${label} planned count`}
          className="inline-flex min-w-[2.25rem] justify-center font-mono text-sm font-bold tabular-nums text-[var(--text-primary)]"
        >
          {count}
        </span>
        <button
          type="button"
          onClick={() => onAdjust(1)}
          aria-label={`Increase ${label}`}
          className="t0-btn-ghost t0-touch inline-flex h-11 w-11 items-center justify-center"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
});

interface FreeTimeSlotCalculatorProps {
  selectedBreakId: string;
  onSelectBreakId: (breakId: string) => void;
}

const FreeTimeSlotCalculator = memo(function FreeTimeSlotCalculator({
  selectedBreakId,
  onSelectBreakId,
}: FreeTimeSlotCalculatorProps) {
  const selectId = useId();
  const [plansByBreak, setPlansByBreak] = useState<Record<string, SlotPlan>>({});

  const selectedBreak =
    FREE_TIME_BREAKS.find((b) => b.id === selectedBreakId) ?? FREE_TIME_BREAKS[0]!;
  const plan = plansByBreak[selectedBreak.id] ?? EMPTY_SLOT_PLAN;

  const adjustSlot = useCallback(
    (key: keyof SlotPlan, delta: number) => {
      setPlansByBreak((prev) => {
        const current = prev[selectedBreak.id] ?? EMPTY_SLOT_PLAN;
        const nextVal = Math.max(0, Math.min(99, current[key] + delta));
        if (nextVal === current[key]) return prev;
        return {
          ...prev,
          [selectedBreak.id]: { ...current, [key]: nextVal },
        };
      });
    },
    [selectedBreak.id],
  );

  const applyAllBreakTrials = useCallback(() => {
    setPlansByBreak((prev) => {
      const current = prev[selectedBreak.id] ?? EMPTY_SLOT_PLAN;
      return {
        ...prev,
        [selectedBreak.id]: { ...current, trials: selectedBreak.trialsAvailable },
      };
    });
  }, [selectedBreak.id, selectedBreak.trialsAvailable]);

  const resetCurrentBreak = useCallback(() => {
    setPlansByBreak((prev) => {
      if (!prev[selectedBreak.id]) return prev;
      const next = { ...prev };
      delete next[selectedBreak.id];
      return next;
    });
  }, [selectedBreak.id]);

  const trialsHours = plan.trials * 12;
  const worldExitsHours = plan.worldExits * 6;
  const npcEventsHours = plan.npcEvents * 2;
  const lecturesHours = plan.lectures * 2;
  const plannedHours = trialsHours + worldExitsHours + npcEventsHours + lecturesHours;
  const remainingHours = selectedBreak.usableHours - plannedHours;
  const overBudget = plannedHours > selectedBreak.usableHours;
  const overByHours = overBudget ? plannedHours - selectedBreak.usableHours : 0;

  const progressPercent =
    selectedBreak.usableHours > 0
      ? Math.round((plannedHours / selectedBreak.usableHours) * 100)
      : plannedHours > 0
        ? 100
        : 0;

  return (
    <section
      id="freetime-slot-calculator"
      tabIndex={-1}
      aria-labelledby="freetime-calc-heading"
      className="t0-dossier t0-brass-rule t0-cutoff-ornament scroll-mt-36 space-y-4 p-4 focus:outline-none sm:p-5"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-widest text-[var(--accent-brass-strong)]">
            <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Interactive Akademeia Free Time Slot Calculator</span>
          </p>
          <h2
            id="freetime-calc-heading"
            className="mt-1 font-codex text-lg font-bold tracking-wide text-[var(--text-primary)]"
          >
            Budget Your Break Hours (1 In-Game Day = 12 Usable Hours)
          </h2>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Select any of the 12 campaign breaks to verify your Expert Trials, World Map exits,
            NPC events, and Moglin lectures before committing actions.
          </p>
        </div>

        <div className="w-full lg:max-w-sm">
          <label
            htmlFor={selectId}
            className="mb-1 block font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]"
          >
            Active Free Time Break
          </label>
          <select
            id={selectId}
            value={selectedBreak.id}
            onChange={(e) => onSelectBreakId(e.target.value)}
            className="t0-control w-full px-3 py-2 text-sm font-semibold"
          >
            {FREE_TIME_BREAKS.map((brk) => (
              <option key={brk.id} value={brk.id}>
                Ch. {brk.chapter}.{brk.breakNumber} — {brk.inGameTimer} ({brk.usableHours}h usable)
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Selected Break Telemetry Strip */}
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="t0-inset p-3">
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
            Displayed Clock
          </p>
          <p className="mt-0.5 font-mono text-base font-bold text-[var(--accent-brass-strong)]">
            {selectedBreak.inGameTimer}
          </p>
          <p className="text-[11px] text-[var(--text-secondary)]">
            = {selectedBreak.usableHours}h usable (1d = 12h)
          </p>
        </div>

        <div className="t0-inset p-3">
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
            Planned Allocation
          </p>
          <p
            className={`mt-0.5 font-mono text-base font-bold tabular-nums ${
              overBudget ? 'text-[var(--accent-crimson-strong)]' : 'text-[var(--text-primary)]'
            }`}
          >
            {plannedHours}h / {selectedBreak.usableHours}h
          </p>
          <p className="text-[11px] text-[var(--text-secondary)]">
            {progressPercent}% of break budget
          </p>
        </div>

        <div className="t0-inset p-3">
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
            Remaining Hours
          </p>
          <p
            aria-live="polite"
            className={`mt-0.5 font-mono text-base font-bold tabular-nums ${
              overBudget
                ? 'text-[var(--accent-crimson-strong)]'
                : 'text-[var(--accent-crystal-strong)]'
            }`}
          >
            {overBudget ? `-${overByHours}h (Over)` : `${remainingHours}h left`}
          </p>
          <p className="text-[11px] text-[var(--text-secondary)]">
            {selectedBreak.worldMapOpen ? 'World Map Open' : 'Akademeia / Local Only'}
          </p>
        </div>

        <div className="t0-inset p-3">
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
            Break Context
          </p>
          <p className="mt-0.5 text-xs font-bold text-[var(--text-primary)]">
            {selectedBreak.location}
          </p>
          <p className="mt-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
            {selectedBreak.trialsAvailable > 0
              ? `${selectedBreak.trialsAvailable} Expert ${
                  selectedBreak.trialsAvailable === 1 ? 'Trial' : 'Trials'
                } (${selectedBreak.trialsAvailable * 12}h)`
              : 'No Expert Trials in this break'}
          </p>
        </div>
      </div>

      {/* CSP-Safe Budget Progress Meter */}
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-[var(--text-primary)]">
            {selectedBreak.label} — Clock Usage
          </span>
          <span className="font-mono tabular-nums text-[var(--text-secondary)]">
            Tasks, Arena &amp; Ch. 8 Scenes = 0h
          </span>
        </div>
        <FreeTimeBlockMeter
          usableHours={selectedBreak.usableHours}
          trialsHours={trialsHours}
          worldExitsHours={worldExitsHours}
          npcEventsHours={npcEventsHours}
          lecturesHours={lecturesHours}
          ariaLabel={`Planned hours for ${selectedBreak.label}: ${plannedHours} of ${selectedBreak.usableHours} usable hours`}
        />
      </div>

      {/* Crimson Over-Budget Warning */}
      {overBudget && (
        <div
          role="alert"
          className="t0-callout-crimson flex items-start gap-2.5 p-3 text-xs text-[var(--text-primary)]"
        >
          <AlertTriangle
            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-crimson-strong)]"
            aria-hidden="true"
          />
          <div>
            <p className="font-bold text-[var(--accent-crimson-strong)]">
              Planned hours exceed this break&apos;s budget by {overByHours}h!
            </p>
            <p className="mt-0.5 leading-relaxed text-[var(--text-secondary)]">
              {selectedBreak.label} provides {selectedBreak.usableHours}h ({selectedBreak.inGameTimer}
              ). Reduce planned slots by {overByHours}h, spend an Auric Hourglass on New Game+, or
              defer non-missable events to Playthrough 2.
            </p>
          </div>
        </div>
      )}

      {selectedBreak.usableHours === 0 && !overBudget && (
        <div className="t0-callout-brass flex items-start gap-2.5 p-3 text-xs text-[var(--text-primary)]">
          <Clock
            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-brass-strong)]"
            aria-hidden="true"
          />
          <p className="leading-relaxed">
            Chapter 8 has no Free Time countdown timer — all 6 Akademeia farewell events (including
            the 4 Playthrough 1 mandatory Rubicus scenes) cost <strong>0h</strong>.
          </p>
        </div>
      )}

      {/* 4 Interactive Slot Counters */}
      <div className="grid gap-2.5 md:grid-cols-2">
        <SlotCounterRow
          label="Expert Trials"
          hoursEach={12}
          count={plan.trials}
          hint={
            selectedBreak.trialsAvailable > 0
              ? `${selectedBreak.trialsAvailable} available this break · no extra 6h exit fee`
              : 'No Expert Trials unlock during this break'
          }
          onAdjust={(delta) => adjustSlot('trials', delta)}
        />
        <SlotCounterRow
          label="World Map Exits"
          hoursEach={6}
          count={plan.worldExits}
          hint={
            selectedBreak.worldMapOpen
              ? 'Return to Akademeia is 0h · ticks 6h Chocobo cycle'
              : 'Overworld is closed during this break'
          }
          onAdjust={(delta) => adjustSlot('worldExits', delta)}
        />
        <SlotCounterRow
          label="NPC Events (!)"
          hoursEach={2}
          count={plan.npcEvents}
          hint="NG+ already-seen events (green check) cost 0h · Kazusa & Emina always cost 2h"
          onAdjust={(delta) => adjustSlot('npcEvents', delta)}
        />
        <SlotCounterRow
          label="Moglin Lectures"
          hoursEach={2}
          count={plan.lectures}
          hint="Classroom Zero lectures · 2h each (PT1 & NG+)"
          onAdjust={(delta) => adjustSlot('lectures', delta)}
        />
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3">
        <div className="flex flex-wrap items-center gap-2">
          {selectedBreak.trialsAvailable > 0 && (
            <button
              type="button"
              onClick={applyAllBreakTrials}
              className="t0-btn-ghost t0-touch inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold"
            >
              <Swords className="h-3.5 w-3.5 text-[var(--accent-crimson-strong)]" aria-hidden="true" />
              <span>
                Plan All {selectedBreak.trialsAvailable}{' '}
                {selectedBreak.trialsAvailable === 1 ? 'Trial' : 'Trials'} (
                {selectedBreak.trialsAvailable * 12}h)
              </span>
            </button>
          )}
        </div>
        <button
          type="button"
          onClick={resetCurrentBreak}
          disabled={plannedHours === 0}
          className="t0-btn-ghost t0-touch inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-45"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset Break Plan</span>
        </button>
      </div>
    </section>
  );
});

const EMPTY_TRIALS: ExpertTrialEntry[] = [];
const EMPTY_TASKS: TaskEntry[] = [];
const EMPTY_LECTURES: MoglinLectureEntry[] = [];
const EMPTY_FOLDED_TRIALS: Array<{ item: ExpertTrialEntry; foldedHaystack: string }> = [];
const EMPTY_FOLDED_TASKS: Array<{ item: TaskEntry; foldedHaystack: string }> = [];
const EMPTY_FOLDED_LECTURES: Array<{ item: MoglinLectureEntry; foldedHaystack: string }> = [];

export function FreeTimePlannerView({ pendingNav, onConsumeNav }: FreeTimePlannerViewProps) {
  const { state, isChecked, toggleChecked } = useGuideProgress();
  const spoilerSafe = state.preferences.spoilerSafe;

  const [activeTab, setActiveTab] = useState<FreeTimeTab>('breaks');
  const [selectedBreakId, setSelectedBreakId] = useState<string>('ft-ch3-1');
  const [showClockDiagram, setShowClockDiagram] = useState(false);

  // Trials filters
  const [trialChapter, setTrialChapter] = useState<TrialChapterFilter>('all');
  const [trialCombat, setTrialCombat] = useState<TrialCombatFilter>('all');
  const [trialFt1Only, setTrialFt1Only] = useState(false);
  const [trialQuery, setTrialQuery] = useState('');
  const [trialHideCleared, setTrialHideCleared] = useState(false);

  // Tasks filters
  const [taskChapter, setTaskChapter] = useState<TaskChapterFilter>('all');
  const [taskCategory, setTaskCategory] = useState<TaskCategoryFilter>('all');
  const [taskMissableOnly, setTaskMissableOnly] = useState(false);
  const [taskQuery, setTaskQuery] = useState('');
  const [taskHideCleared, setTaskHideCleared] = useState(false);

  // Lectures filters
  const [lecturePlaythrough, setLecturePlaythrough] = useState<LecturePlaythroughFilter>('all');
  const [lectureSpellOnly, setLectureSpellOnly] = useState(false);
  const [lectureQuery, setLectureQuery] = useState('');
  const [lectureHideCleared, setLectureHideCleared] = useState(false);

  const clockDiagramPanelId = useId();
  const trialSearchId = useId();
  const taskSearchId = useId();
  const lectureSearchId = useId();

  const summary = useMemo(
    () => getProgressSummary(state.checked, state.preferences.platform),
    [state.checked, state.preferences.platform],
  );

  // Precomputed foldedHaystack memos (gated on activeTab and spoiler-aware so hidden terms never leak via search)
  const foldedTrials = useMemo(() => {
    if (activeTab !== 'trials') return EMPTY_FOLDED_TRIALS;
    return EXPERT_TRIALS.map((trial) => ({
      item: trial,
      foldedHaystack: foldText(
        cleanSpoilerText(
          [
            `trial ${trial.number}`,
            `chapter ${trial.chapter}`,
            `ch ${trial.chapter}`,
            trial.name,
            trial.combatType,
            trial.ft1Only ? 'ft1 only free time 1' : '',
            trial.regionUnlock,
            trial.officerReward,
            trial.agitoReward,
            trial.finisReward,
            trial.notes ?? '',
          ].join(' '),
          spoilerSafe,
        ),
      ),
    }));
  }, [activeTab, spoilerSafe]);

  const foldedTasks = useMemo(() => {
    if (activeTab !== 'tasks') return EMPTY_FOLDED_TASKS;
    return TASKS.map((task) => ({
      item: task,
      foldedHaystack: foldText(
        cleanSpoilerText(
          [
            `task ${task.number}`,
            `chapter ${task.chapter}`,
            task.breakLabel,
            task.category,
            task.name,
            task.location,
            task.client,
            task.objective,
            task.reward,
            task.missableWarning ?? '',
            task.notes ?? '',
          ].join(' '),
          spoilerSafe,
        ),
      ),
    }));
  }, [activeTab, spoilerSafe]);

  const foldedLectures = useMemo(() => {
    if (activeTab !== 'lectures') return EMPTY_FOLDED_LECTURES;
    return MOGLIN_LECTURES.map((lec) => ({
      item: lec,
      foldedHaystack: foldText(
        [
          lec.playthrough,
          `chapter ${lec.chapter}`,
          lec.breakLabel,
          lec.code,
          lec.reward,
          lec.isSpellUnlock ? 'spell unlock' : '',
        ].join(' '),
      ),
    }));
  }, [activeTab]);

  // Handle cross-view & Command Palette pendingNav anchors cleanly
  useEffect(() => {
    if (!pendingNav || pendingNav.view !== 'freetime') return;

    const rawAnchor = pendingNav.anchorId;
    if (!rawAnchor) {
      if (pendingNav.chapter !== undefined) {
        const matchBreak = FREE_TIME_BREAKS.find((b) => b.chapter === pendingNav.chapter);
        if (matchBreak) {
          setActiveTab('breaks');
          setSelectedBreakId(matchBreak.id);
          return scheduleAnchorFocus(matchBreak.id, onConsumeNav, {
            fallbackId: 'freetime-tab-breaks',
          });
        }
      }
      onConsumeNav();
      return;
    }

    let targetTab: FreeTimeTab = 'breaks';
    let targetAnchor = rawAnchor;

    if (rawAnchor.startsWith('freetime-tab-')) {
      const candidate = rawAnchor.slice('freetime-tab-'.length);
      if (isFreeTimeTab(candidate)) {
        targetTab = candidate;
      }
    } else if (rawAnchor.startsWith('trial-')) {
      targetTab = 'trials';
      setTrialChapter('all');
      setTrialCombat('all');
      setTrialFt1Only(false);
      setTrialQuery('');
      setTrialHideCleared(false);
    } else if (rawAnchor.startsWith('task-')) {
      targetTab = 'tasks';
      setTaskChapter('all');
      setTaskCategory('all');
      setTaskMissableOnly(false);
      setTaskQuery('');
      setTaskHideCleared(false);
    } else if (
      rawAnchor.startsWith('lec-') ||
      rawAnchor.startsWith('rec-') ||
      rawAnchor.startsWith('ch8-')
    ) {
      targetTab = 'lectures';
      setLecturePlaythrough('all');
      setLectureSpellOnly(false);
      setLectureQuery('');
      setLectureHideCleared(false);
    } else if (
      rawAnchor === 'kazusa-guide' ||
      rawAnchor === 'emina-guide' ||
      rawAnchor.startsWith('kazusa') ||
      rawAnchor.startsWith('emina')
    ) {
      targetTab = 'kazusa-emina';
    } else if (rawAnchor.startsWith('break-') || rawAnchor.startsWith('ft-')) {
      targetTab = 'breaks';
      const resolved = resolveBreakAnchorId(rawAnchor);
      if (resolved) {
        targetAnchor = resolved;
        setSelectedBreakId(resolved);
      }
    }

    setActiveTab(targetTab);
    return scheduleAnchorFocus(targetAnchor, onConsumeNav, {
      fallbackId: `freetime-tab-${targetTab}`,
    });
  }, [pendingNav, onConsumeNav]);

  // Filtered lists (gated on activeTab)
  const visibleTrials: ExpertTrialEntry[] = useMemo(() => {
    if (activeTab !== 'trials') return EMPTY_TRIALS;
    const tokens = tokenizeQuery(trialQuery);
    return foldedTrials
      .filter(({ item, foldedHaystack }) => {
        if (trialChapter !== 'all' && item.chapter !== trialChapter) return false;
        if (trialCombat !== 'all' && item.combatType !== trialCombat) return false;
        if (trialFt1Only && !item.ft1Only) return false;
        if (trialHideCleared && state.checked[item.id]) return false;
        if (tokens.length > 0 && !matchesAllTokens(foldedHaystack, tokens)) return false;
        return true;
      })
      .map((entry) => entry.item);
  }, [
    activeTab,
    foldedTrials,
    trialChapter,
    trialCombat,
    trialFt1Only,
    trialHideCleared,
    trialQuery,
    state.checked,
  ]);

  const visibleTasks: TaskEntry[] = useMemo(() => {
    if (activeTab !== 'tasks') return EMPTY_TASKS;
    const tokens = tokenizeQuery(taskQuery);
    return foldedTasks
      .filter(({ item, foldedHaystack }) => {
        if (taskChapter !== 'all' && item.chapter !== taskChapter) return false;
        if (taskCategory !== 'all' && item.category !== taskCategory) return false;
        if (taskMissableOnly && !item.missableWarning) return false;
        if (taskHideCleared && state.checked[item.id]) return false;
        if (tokens.length > 0 && !matchesAllTokens(foldedHaystack, tokens)) return false;
        return true;
      })
      .map((entry) => entry.item);
  }, [
    activeTab,
    foldedTasks,
    taskChapter,
    taskCategory,
    taskMissableOnly,
    taskHideCleared,
    taskQuery,
    state.checked,
  ]);

  const visibleLectures: MoglinLectureEntry[] = useMemo(() => {
    if (activeTab !== 'lectures') return EMPTY_LECTURES;
    const tokens = tokenizeQuery(lectureQuery);
    return foldedLectures
      .filter(({ item, foldedHaystack }) => {
        if (lecturePlaythrough !== 'all' && item.playthrough !== lecturePlaythrough) return false;
        if (lectureSpellOnly && !item.isSpellUnlock) return false;
        if (lectureHideCleared && state.checked[item.id]) return false;
        if (tokens.length > 0 && !matchesAllTokens(foldedHaystack, tokens)) return false;
        return true;
      })
      .map((entry) => entry.item);
  }, [
    activeTab,
    foldedLectures,
    lecturePlaythrough,
    lectureSpellOnly,
    lectureHideCleared,
    lectureQuery,
    state.checked,
  ]);

  const totalSectionDone =
    summary.trialsDone +
    summary.tasksDone +
    summary.lecturesPt1Done +
    summary.lecturesNgDone +
    summary.recruitsDone +
    summary.ch8ScenesDone;
  const totalSectionCount =
    summary.trialsTotal +
    summary.tasksTotal +
    summary.lecturesTotal +
    summary.recruitsTotal +
    summary.ch8ScenesTotal;
  const sectionPercent =
    totalSectionCount > 0 ? Math.round((totalSectionDone / totalSectionCount) * 100) : 0;

  const missableTaskCount = useMemo(
    () => TASKS.filter((t) => Boolean(t.missableWarning)).length,
    [],
  );

  const handleLoadBreakInCalculator = useCallback((breakId: string) => {
    setSelectedBreakId(breakId);
    scrollAndFocusElement('freetime-slot-calculator');
  }, []);

  return (
    <div className="space-y-5">
      {/* Dossier Header & Progress Overview */}
      <header className="t0-dossier t0-brass-rule relative space-y-4 overflow-hidden p-4 sm:p-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 text-[var(--emblem-cog)] opacity-45"
        >
          <OrienceCogWatermark className="h-36 w-36" />
        </div>
        <div className="relative z-10 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[var(--accent-crimson-strong)]">
              02 // Akademeia Scheduling &amp; Field Orders
            </p>
            <h1 className="mt-1 flex items-center gap-2.5 font-codex text-3xl font-bold text-[var(--text-primary)]">
              <AkademeiaClockIcon
                className="h-6 w-6 shrink-0 text-[var(--accent-crimson-strong)]"
                aria-hidden="true"
              />
              <span>Free Time, Expert Trials &amp; Tasks</span>
            </h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Plan all 12 Akademeia breaks, clear all 20 Expert Trials and 77 Tasks, track 60
              Moglin Lectures, secure the 4 Playthrough 1 Chapter 8 scenes, and route Kazusa &amp;
              Emina cleanly.
            </p>
          </div>
          <div className="t0-inset shrink-0 px-3.5 py-2.5 sm:text-right">
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Section Completion
            </p>
            <p className="font-mono text-lg font-bold tabular-nums text-[var(--accent-crimson-strong)]">
              {totalSectionDone} / {totalSectionCount} ({sectionPercent}%)
            </p>
          </div>
        </div>

        <div className="grid gap-2.5 border-t border-dashed border-[var(--border-dashed)] pt-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="t0-inset space-y-1.5 p-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[var(--text-primary)]">Expert Trials</span>
              <span className="font-mono font-bold tabular-nums text-[var(--text-secondary)]">
                {summary.trialsDone}/{summary.trialsTotal}
              </span>
            </div>
            <TacticalSortieMeter
              value={summary.trialsDone}
              max={summary.trialsTotal}
              segments={20}
              ariaLabel={`Expert Trials progress: ${summary.trialsDone} of ${summary.trialsTotal}`}
            />
          </div>

          <div className="t0-inset space-y-1.5 p-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[var(--text-primary)]">Akademeia &amp; Town Tasks</span>
              <span className="font-mono font-bold tabular-nums text-[var(--text-secondary)]">
                {summary.tasksDone}/{summary.tasksTotal}
              </span>
            </div>
            <TacticalSortieMeter
              value={summary.tasksDone}
              max={summary.tasksTotal}
              tone="brass"
              segments={16}
              ariaLabel={`Tasks progress: ${summary.tasksDone} of ${summary.tasksTotal}`}
            />
          </div>

          <div className="t0-inset space-y-1.5 p-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[var(--text-primary)]">Moglin Lectures</span>
              <span className="font-mono font-bold tabular-nums text-[var(--text-secondary)]">
                {summary.lecturesPt1Done + summary.lecturesNgDone}/{summary.lecturesTotal}
              </span>
            </div>
            <TacticalSortieMeter
              value={summary.lecturesPt1Done + summary.lecturesNgDone}
              max={summary.lecturesTotal}
              tone="crystal"
              segments={16}
              ariaLabel={`Moglin Lectures progress: ${
                summary.lecturesPt1Done + summary.lecturesNgDone
              } of ${summary.lecturesTotal}`}
            />
          </div>

          <div className="t0-inset space-y-1.5 p-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[var(--text-primary)]">Recruits &amp; Ch. 8 PT1</span>
              <span className="font-mono font-bold tabular-nums text-[var(--text-secondary)]">
                {summary.recruitsDone}/{summary.recruitsTotal} · {summary.ch8ScenesDone}/
                {summary.ch8ScenesTotal}
              </span>
            </div>
            <TacticalSortieMeter
              value={summary.recruitsDone + summary.ch8ScenesDone}
              max={summary.recruitsTotal + summary.ch8ScenesTotal}
              segments={summary.recruitsTotal + summary.ch8ScenesTotal}
              ariaLabel={`Recruits and Chapter 8 scenes progress: ${
                summary.recruitsDone + summary.ch8ScenesDone
              } of ${summary.recruitsTotal + summary.ch8ScenesTotal}`}
            />
          </div>
        </div>
      </header>

      {/* Interactive Free Time Slot Calculator */}
      <FreeTimeSlotCalculator
        selectedBreakId={selectedBreakId}
        onSelectBreakId={setSelectedBreakId}
      />

      {/* Full-Width Collapsible FreeTimeClockBudgetSvg Disclosure */}
      <section className="t0-dossier overflow-hidden">
        <button
          type="button"
          aria-expanded={showClockDiagram}
          aria-controls={clockDiagramPanelId}
          onClick={() => setShowClockDiagram((prev) => !prev)}
          className="t0-touch flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-[var(--bg-elevated)]"
        >
          <div className="min-w-0">
            <p className="font-codex text-sm font-bold tracking-wide text-[var(--text-primary)]">
              Akademeia Clock Rules &amp; 446-Hour Chapter Budget Schematic
            </p>
            <p className="mt-0.5 text-xs text-[var(--text-muted)]">
              Visual breakdown of 1d = 12h action costs, all 8 chapter budgets, and the Chapter 7
              168h vs. 144h Expert Trials crunch.
            </p>
          </div>
          <span className="t0-badge-brass inline-flex shrink-0 items-center gap-1 px-2.5 py-1 font-mono text-[11px] font-bold">
            <span>{showClockDiagram ? 'Hide Schematic' : 'Show Schematic'}</span>
            {showClockDiagram ? (
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </span>
        </button>
        {showClockDiagram && (
          <div
            id={clockDiagramPanelId}
            className="border-t border-dashed border-[var(--border-dashed)] bg-[var(--bg-inset)] p-3 sm:p-4"
          >
            <FreeTimeClockBudgetSvg />
          </div>
        )}
      </section>

      {/* Accessible 5-Tab ARIA Tablist */}
      <div className="space-y-4">
        <div
          role="tablist"
          aria-label="Free Time, Trials, and Tasks sections"
          onKeyDown={(e) =>
            handleTabListKeyDown(e, FREETIME_TAB_IDS, activeTab, setActiveTab, 'freetime')
          }
          className="t0-dossier flex flex-wrap gap-1.5 p-2"
        >
          {FREETIME_TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`freetime-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`freetime-panel-${tab.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                className="t0-tab-bevel t0-touch flex flex-1 scroll-mt-36 flex-col items-center justify-center px-4 py-2 text-center text-xs sm:flex-initial sm:flex-row sm:gap-2"
              >
                {isSelected && <Type0TargetCursor active className="hidden h-3 w-4 shrink-0 sm:block" />}
                <span className="text-sm font-bold">{tab.label}</span>
                <span
                  className={`font-mono text-[10px] ${
                    isSelected ? 'text-white/90' : 'text-[var(--text-muted)]'
                  }`}
                >
                  {tab.shortMeta}
                </span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: 12 FREE TIME BREAKS */}
        <div
          role="tabpanel"
          id="freetime-panel-breaks"
          aria-labelledby="freetime-tab-breaks"
          hidden={activeTab !== 'breaks'}
          className="space-y-4"
        >
          {activeTab === 'breaks' && (
            <>
              <div className="t0-callout-brass p-3 text-xs text-[var(--text-primary)]">
                <p className="leading-relaxed">
                  <strong>Campaign Clock Rule:</strong> Every displayed day equals{' '}
                  <strong>12 usable hours</strong>, ticking only when you take actions. Already-seen
                  events carry a green checkmark and cost <strong>0h</strong> in New Game+ (except
                  Kazusa, Emina, and Carla&apos;s chain steps, which always cost 2h).
                </p>
              </div>

              {FREE_TIME_BREAKS.map((plan) => (
                <article
                  key={plan.id}
                  id={plan.id}
                  tabIndex={-1}
                  className={`t0-dossier scroll-mt-36 space-y-3.5 p-4 focus:outline-none sm:p-5 ${
                    plan.chapter === 7 || plan.chapter === 8
                      ? 'border-l-[3px] border-l-[var(--accent-crimson)]'
                      : 'border-l-[3px] border-l-[var(--accent-brass)]'
                  }`}
                >
                  <div className="flex flex-col gap-2.5 sm:flex-row sm:items-start sm:justify-between">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="t0-badge-crimson px-2 py-0.5 font-mono text-[11px] font-bold">
                          Ch. {plan.chapter}.{plan.breakNumber}
                        </span>
                        <span className="t0-badge-brass px-2 py-0.5 font-mono text-[11px] font-bold">
                          {plan.inGameTimer} · {plan.usableHours}h usable
                        </span>
                        <span className="t0-badge-steel px-2 py-0.5 text-[11px] font-semibold">
                          {plan.location}
                        </span>
                        <span
                          className={`px-2 py-0.5 text-[11px] font-semibold ${
                            plan.worldMapOpen ? 't0-badge-crystal' : 't0-badge-muted'
                          }`}
                        >
                          {plan.worldMapOpen ? 'World Map Open' : 'Local Only'}
                        </span>
                        {plan.trialsAvailable > 0 && (
                          <span className="t0-badge-crimson px-2 py-0.5 font-mono text-[11px] font-bold">
                            {plan.trialsAvailable} Expert{' '}
                            {plan.trialsAvailable === 1 ? 'Trial' : 'Trials'} (
                            {plan.trialsAvailable * 12}h)
                          </span>
                        )}
                      </div>
                      <h3 className="font-codex text-base font-bold tracking-wide text-[var(--text-primary)]">
                        {plan.label}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleLoadBreakInCalculator(plan.id)}
                      className="t0-btn-ghost t0-touch inline-flex shrink-0 items-center gap-1.5 px-3 py-2 text-xs font-semibold"
                    >
                      <Calculator className="h-3.5 w-3.5 text-[var(--accent-brass-strong)]" aria-hidden="true" />
                      <span>Plan in Calculator</span>
                    </button>
                  </div>

                  {plan.warningBanner && (
                    <div className="t0-callout-crimson flex items-start gap-2 p-2.5 text-xs leading-relaxed text-[var(--text-primary)]">
                      <AlertTriangle
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-crimson-strong)]"
                        aria-hidden="true"
                      />
                      <div className="space-y-1">
                        <RecoveryBadge status="next-playthrough" compact />
                        <p className="font-medium">
                          <SpoilerText text={plan.warningBanner} />
                        </p>
                      </div>
                    </div>
                  )}

                  {/* PT1 vs PT2 Routing Bullets */}
                  <div className="grid gap-3 md:grid-cols-2">
                    <div className="t0-inset space-y-1.5 p-3">
                      <h4 className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent-crimson-strong)]">
                        Playthrough 1 Routing
                      </h4>
                      <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {plan.pt1Recommendations.map((rec, idx) => (
                          <li key={idx}>
                            <SpoilerText text={rec} />
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="t0-inset space-y-1.5 p-3">
                      <h4 className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent-steel-strong)]">
                        Playthrough 2 / New Game+ Routing
                      </h4>
                      <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {plan.pt2Recommendations.map((rec, idx) => (
                          <li key={idx}>
                            <SpoilerText text={rec} />
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Priority Exclamation Events Table */}
                  {plan.keyEvents.length > 0 && (
                    <div className="space-y-1.5">
                      <h4 className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent-brass-strong)]">
                        Priority Exclamation (!) Events
                      </h4>
                      <div
                        tabIndex={0}
                        aria-label={`${plan.label} priority events table`}
                        className="overflow-x-auto border border-[var(--border-subtle)] bg-[var(--bg-inset)]"
                      >
                        <table className="w-full min-w-[600px] border-collapse text-left text-xs">
                          <thead>
                            <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                              <th scope="col" className="px-3 py-2">
                                Priority
                              </th>
                              <th scope="col" className="px-3 py-2">
                                NPC
                              </th>
                              <th scope="col" className="px-3 py-2">
                                Location
                              </th>
                              <th scope="col" className="px-3 py-2">
                                Window / Requirement
                              </th>
                              <th scope="col" className="px-3 py-2">
                                Reward / Effect
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[var(--border-subtle)]">
                            {plan.keyEvents.map((ev, idx) => (
                              <tr key={`${plan.id}-ev-${idx}`}>
                                <td className="whitespace-nowrap px-3 py-2">
                                  <span
                                    className={`inline-block px-2 py-0.5 font-mono text-[10px] font-bold ${PRIORITY_BADGE_CLASS[ev.priority]}`}
                                  >
                                    {ev.priority}
                                  </span>
                                </td>
                                <td className="px-3 py-2 font-semibold text-[var(--text-primary)]">
                                  <SpoilerText text={ev.npc} />
                                </td>
                                <td className="px-3 py-2 text-[var(--text-secondary)]">
                                  <SpoilerText text={ev.location} />
                                </td>
                                <td className="px-3 py-2 text-[var(--text-secondary)]">
                                  <SpoilerText text={ev.window} />
                                </td>
                                <td className="px-3 py-2 text-[var(--text-primary)]">
                                  <SpoilerText text={ev.reward} />
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </article>
              ))}
            </>
          )}
        </div>

        {/* TAB 2: 20 EXPERT TRIALS */}
        <div
          role="tabpanel"
          id="freetime-panel-trials"
          aria-labelledby="freetime-tab-trials"
          hidden={activeTab !== 'trials'}
          className="space-y-4"
        >
          {activeTab === 'trials' && (
            <>
              <section className="t0-dossier space-y-3 p-4">
                <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center">
                  <div className="relative flex-1">
                    <Search
                      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                      aria-hidden="true"
                    />
                    <label htmlFor={trialSearchId} className="sr-only">
                      Search Expert Trials
                    </label>
                    <input
                      id={trialSearchId}
                      type="search"
                      value={trialQuery}
                      onChange={(e) => setTrialQuery(e.target.value)}
                      placeholder="Search trial name, region unlock, Eidolon, spell, or Armory reward…"
                      className="t0-control w-full py-2.5 pl-9 pr-3 text-sm"
                    />
                  </div>
                  {trialQuery && (
                    <button
                      type="button"
                      onClick={() => setTrialQuery('')}
                      className="t0-btn-ghost t0-touch inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Clear</span>
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {/* Chapter Filter */}
                  <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter trials by chapter">
                    {TRIAL_CHAPTERS.map((opt) => (
                      <button
                        key={String(opt.value)}
                        type="button"
                        aria-pressed={trialChapter === opt.value}
                        onClick={() => setTrialChapter(opt.value)}
                        className={`t0-touch px-3 py-2 text-xs font-semibold ${
                          trialChapter === opt.value ? 't0-btn-active' : 't0-btn-ghost'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>

                  {/* Combat / RTS Filter */}
                  <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter trials by sortie type">
                    {(['all', 'Combat', 'RTS'] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        aria-pressed={trialCombat === mode}
                        onClick={() => setTrialCombat(mode)}
                        className={`t0-touch px-3 py-2 text-xs font-semibold ${
                          trialCombat === mode ? 't0-btn-active' : 't0-btn-ghost'
                        }`}
                      >
                        {mode === 'all' ? 'All Modes' : mode === 'RTS' ? 'RTS Sortie' : 'Combat'}
                      </button>
                    ))}
                  </div>

                  {/* Ch. 7 FT1 Only Toggle */}
                  <button
                    type="button"
                    aria-pressed={trialFt1Only}
                    onClick={() => setTrialFt1Only((prev) => !prev)}
                    className={`t0-touch px-3 py-2 text-xs font-semibold ${
                      trialFt1Only ? 't0-btn-active' : 't0-btn-ghost'
                    }`}
                  >
                    Ch. 7 FT1 Only (6)
                  </button>

                  {/* Hide Cleared Toggle */}
                  <button
                    type="button"
                    aria-pressed={trialHideCleared}
                    onClick={() => setTrialHideCleared((prev) => !prev)}
                    className={`t0-touch px-3 py-2 text-xs font-semibold ${
                      trialHideCleared ? 't0-btn-active' : 't0-btn-ghost'
                    }`}
                  >
                    Hide Cleared
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                  <span>
                    Showing <strong className="text-[var(--text-primary)]">{visibleTrials.length}</strong>{' '}
                    of {EXPERT_TRIALS.length} Expert Trials ·{' '}
                    <span className="font-mono font-semibold text-[var(--accent-crystal-strong)]">
                      {summary.trialsDone}/{summary.trialsTotal} cleared
                    </span>
                  </span>
                  {(trialChapter !== 'all' ||
                    trialCombat !== 'all' ||
                    trialFt1Only ||
                    trialHideCleared ||
                    trialQuery.length > 0) && (
                    <button
                      type="button"
                      onClick={() => {
                        setTrialChapter('all');
                        setTrialCombat('all');
                        setTrialFt1Only(false);
                        setTrialHideCleared(false);
                        setTrialQuery('');
                      }}
                      className="t0-btn-ghost t0-touch inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Reset Filters</span>
                    </button>
                  )}
                </div>
              </section>

              {visibleTrials.length === 0 ? (
                <div className="t0-dossier p-6 text-center text-sm text-[var(--text-secondary)]">
                  No Expert Trials match your current filters.
                </div>
              ) : (
                <div className="space-y-3">
                  {visibleTrials.map((trial) => {
                    const checked = isChecked(trial.id);
                    const safeName = cleanSpoilerText(trial.name, spoilerSafe);
                    return (
                      <article
                        key={trial.id}
                        id={trial.id}
                        tabIndex={-1}
                        className={`t0-dossier scroll-mt-36 flex items-start gap-3 p-3.5 focus:outline-none sm:p-4 ${
                          checked ? 'border-l-[3px] border-l-[var(--accent-crystal)]' : ''
                        }`}
                      >
                        <T0Checkbox
                          checked={checked}
                          onChange={() => toggleChecked(trial.id)}
                          ariaLabel={`Mark Expert Trial #${trial.number} ${safeName} cleared`}
                        />
                        <div className="min-w-0 flex-1 space-y-2">
                          <h3
                            className={`font-codex text-base font-bold text-[var(--text-primary)] ${
                              checked ? 'line-through decoration-[var(--accent-crimson)]' : ''
                            }`}
                          >
                            <SpoilerText text={trial.name} />
                          </h3>
                          <TrialDossierBody trial={trial} />
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>

        {/* TAB 3: 77 TASKS */}
        <div
          role="tabpanel"
          id="freetime-panel-tasks"
          aria-labelledby="freetime-tab-tasks"
          hidden={activeTab !== 'tasks'}
          className="space-y-4"
        >
          {activeTab === 'tasks' && (
            <>
              <section className="t0-dossier space-y-3 p-4">
                <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center">
                  <div className="relative flex-1">
                    <Search
                      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                      aria-hidden="true"
                    />
                    <label htmlFor={taskSearchId} className="sr-only">
                      Search Akademeia, Ingram, and Town Tasks
                    </label>
                    <input
                      id={taskSearchId}
                      type="search"
                      value={taskQuery}
                      onChange={(e) => setTaskQuery(e.target.value)}
                      placeholder="Search task name, client, town, objective, or reward…"
                      className="t0-control w-full py-2.5 pl-9 pr-3 text-sm"
                    />
                  </div>
                  {taskQuery && (
                    <button
                      type="button"
                      onClick={() => setTaskQuery('')}
                      className="t0-btn-ghost t0-touch inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Clear</span>
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {/* Chapter Filter */}
                  <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter tasks by chapter">
                    {TASK_CHAPTERS.map((opt) => (
                      <button
                        key={String(opt.value)}
                        type="button"
                        aria-pressed={taskChapter === opt.value}
                        onClick={() => setTaskChapter(opt.value)}
                        className={`t0-touch px-3 py-2 text-xs font-semibold ${
                          taskChapter === opt.value ? 't0-btn-active' : 't0-btn-ghost'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>

                  {/* Category Filter */}
                  <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter tasks by category">
                    {TASK_CATEGORIES.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        aria-pressed={taskCategory === opt.value}
                        onClick={() => setTaskCategory(opt.value)}
                        className={`t0-touch px-3 py-2 text-xs font-semibold ${
                          taskCategory === opt.value ? 't0-btn-active' : 't0-btn-ghost'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>

                  {/* Missable Warnings Only */}
                  <button
                    type="button"
                    aria-pressed={taskMissableOnly}
                    onClick={() => setTaskMissableOnly((prev) => !prev)}
                    className={`t0-touch inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold ${
                      taskMissableOnly ? 't0-btn-active' : 't0-btn-ghost'
                    }`}
                  >
                    <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Missable Warnings Only ({missableTaskCount})</span>
                  </button>

                  {/* Hide Cleared */}
                  <button
                    type="button"
                    aria-pressed={taskHideCleared}
                    onClick={() => setTaskHideCleared((prev) => !prev)}
                    className={`t0-touch px-3 py-2 text-xs font-semibold ${
                      taskHideCleared ? 't0-btn-active' : 't0-btn-ghost'
                    }`}
                  >
                    Hide Cleared
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                  <span>
                    Showing <strong className="text-[var(--text-primary)]">{visibleTasks.length}</strong>{' '}
                    of {TASKS.length} Tasks ·{' '}
                    <span className="font-mono font-semibold text-[var(--accent-crystal-strong)]">
                      {summary.tasksDone}/{summary.tasksTotal} cleared
                    </span>
                  </span>
                  {(taskChapter !== 'all' ||
                    taskCategory !== 'all' ||
                    taskMissableOnly ||
                    taskHideCleared ||
                    taskQuery.length > 0) && (
                    <button
                      type="button"
                      onClick={() => {
                        setTaskChapter('all');
                        setTaskCategory('all');
                        setTaskMissableOnly(false);
                        setTaskHideCleared(false);
                        setTaskQuery('');
                      }}
                      className="t0-btn-ghost t0-touch inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Reset Filters</span>
                    </button>
                  )}
                </div>
              </section>

              {visibleTasks.length === 0 ? (
                <div className="t0-dossier p-6 text-center text-sm text-[var(--text-secondary)]">
                  No Tasks match your current filters.
                </div>
              ) : (
                <div className="space-y-3">
                  {visibleTasks.map((task) => {
                    const checked = isChecked(task.id);
                    const safeName = cleanSpoilerText(task.name, spoilerSafe);
                    return (
                      <article
                        key={task.id}
                        id={task.id}
                        tabIndex={-1}
                        className={`t0-dossier scroll-mt-36 flex items-start gap-3 p-3.5 focus:outline-none sm:p-4 ${
                          checked ? 'border-l-[3px] border-l-[var(--accent-crystal)]' : ''
                        }`}
                      >
                        <T0Checkbox
                          checked={checked}
                          onChange={() => toggleChecked(task.id)}
                          ariaLabel={`Mark Task #${task.number} ${safeName} cleared`}
                        />
                        <div className="min-w-0 flex-1 space-y-2">
                          <h3
                            className={`font-codex text-base font-bold text-[var(--text-primary)] ${
                              checked ? 'line-through decoration-[var(--accent-crimson)]' : ''
                            }`}
                          >
                            <SpoilerText text={task.name} />
                          </h3>
                          <TaskDossierBody task={task} />
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>

        {/* TAB 4: CH. 8 PT1 MANDATORY SCENES + 5 RECRUITS + 60 MOGLIN LECTURES */}
        <div
          role="tabpanel"
          id="freetime-panel-lectures"
          aria-labelledby="freetime-tab-lectures"
          hidden={activeTab !== 'lectures'}
          className="space-y-5"
        >
          {activeTab === 'lectures' && (
            <>
              {/* Prominent Crimson-Bordered 4 PT1-Mandatory Chapter 8 Rubicus Scenes */}
              <section
                aria-labelledby="ch8-pt1-heading"
                className="t0-dossier t0-brass-rule space-y-3.5 border-2 border-[var(--vermilion)] p-4 sm:p-5"
              >
                <div className="t0-callout-crimson flex items-start gap-3 p-3.5">
                  <ShieldAlert
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-crimson-strong)]"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="t0-stamp-crimson px-2 py-0.5 text-xs">
                        Missable · PT1 Only
                      </span>
                      <h3
                        id="ch8-pt1-heading"
                        className="font-codex text-lg font-bold text-[var(--accent-crimson-strong)]"
                      >
                        4 Playthrough 1 Mandatory Chapter 8 Rubicus Scenes (0h Each)
                      </h3>
                      <span className="t0-badge-crimson px-2 py-0.5 text-[11px]">
                        {summary.ch8ScenesDone} / {summary.ch8ScenesTotal} Viewed
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[var(--text-primary)]">
                      In the HD Remaster, all four farewell scenes remain viewable during{' '}
                      <strong>Playthrough 1</strong> even after recruiting Quon, Carla, Ryid, and
                      Mutsuki — but they <strong>permanently disappear on New Game+</strong> once
                      recruitment carries over. Watch all four after speaking with Celestia at the
                      Entrance before leaving Akademeia!
                    </p>
                  </div>
                </div>

                <div className="grid gap-3 md:grid-cols-2">
                  {CH8_MISSABLE_SCENES.map((scene) => {
                    const checked = isChecked(scene.id);
                    const safeTitleText = cleanSpoilerText(scene.annalsTitle, spoilerSafe);
                    return (
                      <article
                        key={scene.id}
                        id={scene.id}
                        tabIndex={-1}
                        className={`t0-inset scroll-mt-36 flex items-start gap-3 border-l-[3px] p-3.5 focus:outline-none ${
                          checked
                            ? 'border-l-[var(--accent-crystal)]'
                            : 'border-l-[var(--accent-crimson)]'
                        }`}
                      >
                        <T0Checkbox
                          checked={checked}
                          onChange={() => toggleChecked(scene.id)}
                          ariaLabel={`Mark Chapter 8 scene ${safeTitleText} (${scene.npc}) viewed`}
                        />
                        <div className="min-w-0 flex-1 space-y-1.5 text-xs">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="t0-badge-crimson px-2 py-0.5 font-bold">
                              {scene.npc}
                            </span>
                            <span className="t0-badge-steel px-2 py-0.5 font-semibold">
                              {scene.location}
                            </span>
                            <RecoveryBadge status="permanent" compact />
                          </div>
                          <h4
                            className={`font-codex text-sm font-bold text-[var(--text-primary)] ${
                              checked ? 'line-through decoration-[var(--accent-crimson)]' : ''
                            }`}
                          >
                            <SpoilerRevealTitle
                              realText={scene.annalsTitle}
                              itemLabel={`Chapter 8 scene for ${scene.npc}`}
                            />
                          </h4>
                          <p className="font-semibold text-[var(--accent-crystal-strong)]">
                            <SpoilerText text={scene.reward} />
                          </p>
                          <p className="leading-relaxed text-[var(--text-secondary)]">
                            <SpoilerText text={scene.hdWarning} />
                          </p>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>

              {/* 5 Class Zero Recruits Checklist */}
              <section
                aria-labelledby="class-zero-recruits-heading"
                className="t0-dossier space-y-3.5 p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3
                      id="class-zero-recruits-heading"
                      className="inline-flex items-center gap-2 font-codex text-base font-bold text-[var(--text-primary)]"
                    >
                      <Users className="h-4 w-4 text-[var(--accent-brass-strong)]" aria-hidden="true" />
                      <span>5 Class Zero Recruits</span>
                    </h3>
                    <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                      Recruiting all five in Playthrough 1 unlocks Lady Celestia&apos;s Chapter 4
                      New Game+ Task (<em>The Power of Friendship</em> → Akatoki Amethyst).
                    </p>
                  </div>
                  <span className="t0-badge-brass px-2.5 py-1 font-mono text-xs font-bold">
                    {summary.recruitsDone} / {summary.recruitsTotal} Recruited
                  </span>
                </div>

                <div className="space-y-2.5">
                  {CLASS_ZERO_RECRUITS.map((recruit) => {
                    const checked = isChecked(recruit.id);
                    return (
                      <article
                        key={recruit.id}
                        id={recruit.id}
                        tabIndex={-1}
                        className={`t0-inset scroll-mt-36 flex items-start gap-3 p-3.5 focus:outline-none ${
                          checked ? 'border-l-[3px] border-l-[var(--accent-crystal)]' : ''
                        }`}
                      >
                        <T0Checkbox
                          checked={checked}
                          onChange={() => toggleChecked(recruit.id)}
                          ariaLabel={`Mark Class Zero recruit ${recruit.name} recruited`}
                        />
                        <div className="min-w-0 flex-1 space-y-1.5 text-xs">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h4
                              className={`font-codex text-sm font-bold text-[var(--text-primary)] ${
                                checked ? 'line-through decoration-[var(--accent-crimson)]' : ''
                              }`}
                            >
                              {recruit.name}
                            </h4>
                            {recruit.ch8SceneId && recruit.ch8SceneTitle && (
                              <button
                                type="button"
                                onClick={() => scrollAndFocusElement(recruit.ch8SceneId!)}
                                className="t0-btn-ghost t0-touch inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold text-[var(--accent-crimson-strong)]"
                              >
                                <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>
                                  Ch. 8 PT1 Scene: <SpoilerText text={recruit.ch8SceneTitle} />
                                </span>
                              </button>
                            )}
                          </div>
                          <p className="leading-relaxed text-[var(--text-secondary)]">
                            <strong className="text-[var(--text-primary)]">Route: </strong>
                            <SpoilerText text={recruit.stepsSummary} />
                          </p>
                          <p className="font-semibold text-[var(--accent-crystal-strong)]">
                            Reward: <SpoilerText text={recruit.finalReward} />
                          </p>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>

              {/* 60 Moglin Lectures */}
              <section
                aria-labelledby="moglin-lectures-heading"
                className="t0-dossier space-y-3.5 p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3
                      id="moglin-lectures-heading"
                      className="inline-flex items-center gap-2 font-codex text-base font-bold text-[var(--text-primary)]"
                    >
                      <GraduationCap
                        className="h-4 w-4 text-[var(--accent-crystal-strong)]"
                        aria-hidden="true"
                      />
                      <span>60 Moglin Lectures (Classroom Zero · 2h Each)</span>
                    </h3>
                    <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                      30 Playthrough 1 lectures (including 4 mandatory Chapter 3 Free Time 2 spell
                      unlocks) plus 30 upgraded New Game+ permanent stat lectures.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs font-bold">
                    <span className="t0-badge-crimson px-2 py-0.5">
                      PT1 {summary.lecturesPt1Done}/30
                    </span>
                    <span className="t0-badge-steel px-2 py-0.5">
                      NG+ {summary.lecturesNgDone}/30
                    </span>
                  </div>
                </div>

                {/* Lecture Controls */}
                <div className="space-y-2.5">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                    <div className="relative flex-1">
                      <Search
                        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                        aria-hidden="true"
                      />
                      <label htmlFor={lectureSearchId} className="sr-only">
                        Search Moglin Lectures
                      </label>
                      <input
                        id={lectureSearchId}
                        type="search"
                        value={lectureQuery}
                        onChange={(e) => setLectureQuery(e.target.value)}
                        placeholder="Search lecture code (e.g. DFMG-102), chapter, spell, or stat reward…"
                        className="t0-control w-full py-2.5 pl-9 pr-3 text-sm"
                      />
                    </div>
                    {lectureQuery && (
                      <button
                        type="button"
                        onClick={() => setLectureQuery('')}
                        className="t0-btn-ghost t0-touch inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Clear</span>
                      </button>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter lectures by playthrough">
                      {(
                        [
                          { id: 'PT1', label: 'PT1 (30)' },
                          { id: 'NG+', label: 'NG+ (30)' },
                          { id: 'all', label: 'All (60)' },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          aria-pressed={lecturePlaythrough === opt.id}
                          onClick={() => setLecturePlaythrough(opt.id)}
                          className={`t0-touch px-3 py-2 text-xs font-semibold ${
                            lecturePlaythrough === opt.id ? 't0-btn-active' : 't0-btn-ghost'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      aria-pressed={lectureSpellOnly}
                      onClick={() => setLectureSpellOnly((prev) => !prev)}
                      className={`t0-touch inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold ${
                        lectureSpellOnly ? 't0-btn-active' : 't0-btn-ghost'
                      }`}
                    >
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Spell Unlocks Only (4)</span>
                    </button>

                    <button
                      type="button"
                      aria-pressed={lectureHideCleared}
                      onClick={() => setLectureHideCleared((prev) => !prev)}
                      className={`t0-touch px-3 py-2 text-xs font-semibold ${
                        lectureHideCleared ? 't0-btn-active' : 't0-btn-ghost'
                      }`}
                    >
                      Hide Cleared
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                    <span>
                      Showing{' '}
                      <strong className="text-[var(--text-primary)]">{visibleLectures.length}</strong>{' '}
                      of {MOGLIN_LECTURES.length} Moglin Lectures
                    </span>
                    {(lecturePlaythrough !== 'all' ||
                      lectureSpellOnly ||
                      lectureHideCleared ||
                      lectureQuery.length > 0) && (
                      <button
                        type="button"
                        onClick={() => {
                          setLecturePlaythrough('all');
                          setLectureSpellOnly(false);
                          setLectureHideCleared(false);
                          setLectureQuery('');
                        }}
                        className="t0-btn-ghost t0-touch inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Reset Filters</span>
                      </button>
                    )}
                  </div>
                </div>

                {visibleLectures.length === 0 ? (
                  <div className="t0-inset p-6 text-center text-sm text-[var(--text-secondary)]">
                    No Moglin Lectures match your current filters.
                  </div>
                ) : (
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {visibleLectures.map((lec) => {
                      const checked = isChecked(lec.id);
                      return (
                        <article
                          key={lec.id}
                          id={lec.id}
                          tabIndex={-1}
                          className={`t0-inset scroll-mt-36 flex items-start gap-2.5 p-3 focus:outline-none ${
                            checked ? 'border-l-[3px] border-l-[var(--accent-crystal)]' : ''
                          }`}
                        >
                          <T0Checkbox
                            checked={checked}
                            onChange={() => toggleChecked(lec.id)}
                            ariaLabel={`Mark ${lec.playthrough} Moglin Lecture ${lec.code} (${lec.breakLabel}) completed`}
                          />
                          <div className="min-w-0 flex-1 space-y-1 text-xs">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span
                                className={`px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                                  lec.playthrough === 'PT1' ? 't0-badge-crimson' : 't0-badge-steel'
                                }`}
                              >
                                {lec.playthrough}
                              </span>
                              <span className="t0-badge-muted px-1.5 py-0.5 font-mono text-[10px] font-semibold">
                                {lec.breakLabel}
                              </span>
                              {lec.isSpellUnlock && (
                                <span className="t0-badge-brass px-1.5 py-0.5 text-[10px] font-bold">
                                  Spell Unlock
                                </span>
                              )}
                            </div>
                            <h4
                              className={`font-mono text-sm font-bold text-[var(--text-primary)] ${
                                checked ? 'line-through decoration-[var(--accent-crimson)]' : ''
                              }`}
                            >
                              {lec.code}
                            </h4>
                            <p className="font-medium text-[var(--accent-crystal-strong)]">
                              {lec.reward}
                            </p>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </section>
            </>
          )}
        </div>

        {/* TAB 5: KAZUSA & EMINA LONG CHAINS */}
        <div
          role="tabpanel"
          id="freetime-panel-kazusa-emina"
          aria-labelledby="freetime-tab-kazusa-emina"
          hidden={activeTab !== 'kazusa-emina'}
          className="space-y-5"
        >
          {activeTab === 'kazusa-emina' && (
            <>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollAndFocusElement('kazusa-guide')}
                  className="t0-btn-ghost t0-touch inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold"
                >
                  <BookOpen className="h-3.5 w-3.5 text-[var(--accent-crimson-strong)]" aria-hidden="true" />
                  <span>Jump to Kazusa&apos;s Research</span>
                </button>
                <button
                  type="button"
                  onClick={() => scrollAndFocusElement('emina-guide')}
                  className="t0-btn-ghost t0-touch inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold"
                >
                  <Gift className="h-3.5 w-3.5 text-[var(--accent-brass-strong)]" aria-hidden="true" />
                  <span>Jump to Emina&apos;s Investigation</span>
                </button>
              </div>

              {/* KAZUSA GUIDE */}
              <section
                id="kazusa-guide"
                tabIndex={-1}
                aria-labelledby="kazusa-guide-heading"
                className="t0-dossier scroll-mt-36 space-y-4 border-l-[3px] border-l-[var(--accent-crimson)] p-4 focus:outline-none sm:p-5"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="t0-badge-crimson px-2 py-0.5 font-mono text-[11px] font-bold">
                      2h–6h Remaining Window
                    </span>
                    <span className="t0-badge-steel px-2 py-0.5 text-[11px] font-semibold">
                      Armory → Crystarium Hidden Lab
                    </span>
                    <span className="t0-badge-brass px-2 py-0.5 text-[11px] font-semibold">
                      Required for Emina Sheerga
                    </span>
                  </div>
                  <h3
                    id="kazusa-guide-heading"
                    className="font-codex text-lg font-bold text-[var(--text-primary)]"
                  >
                    {KAZUSA_GUIDE.title}
                  </h3>
                </div>

                <div className="grid gap-2.5 md:grid-cols-2">
                  <div className="t0-callout-crimson p-3 text-xs leading-relaxed text-[var(--text-primary)]">
                    <p>
                      <strong>Appearance Window: </strong>
                      {KAZUSA_GUIDE.windowRule}
                    </p>
                  </div>
                  <div className="t0-callout-steel p-3 text-xs leading-relaxed text-[var(--text-primary)]">
                    <p>
                      <strong>New Game+ Carryover: </strong>
                      {KAZUSA_GUIDE.ngPlusRule}
                    </p>
                  </div>
                </div>

                <div className="t0-callout-brass p-3 text-xs leading-relaxed text-[var(--text-primary)]">
                  <p>{KAZUSA_GUIDE.secretEndingMythNote}</p>
                </div>

                {/* Kazusa Part 1 */}
                <div className="space-y-2.5 border-t border-dashed border-[var(--border-dashed)] pt-3">
                  <div>
                    <h4 className="font-codex text-sm font-bold text-[var(--accent-crimson-strong)]">
                      Part 1 — Chapters 2–5 Cadet Pairs (7 Scenes)
                    </h4>
                    <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                      {KAZUSA_GUIDE.part1Window}
                    </p>
                  </div>

                  <ol className="list-decimal space-y-1 pl-5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {KAZUSA_GUIDE.part1IntroSteps.map((step, idx) => (
                      <li key={idx}>
                        <SpoilerText text={step} />
                      </li>
                    ))}
                  </ol>

                  <div
                    tabIndex={0}
                    aria-label="Kazusa Part 1 cadet pair table"
                    className="overflow-x-auto border border-[var(--border-subtle)] bg-[var(--bg-inset)]"
                  >
                    <table className="w-full min-w-[480px] border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                          <th scope="col" className="px-3 py-2">
                            Scene / Annals Entry
                          </th>
                          <th scope="col" className="px-3 py-2">
                            Qualifying Active Leader (Pick 1)
                          </th>
                          <th scope="col" className="px-3 py-2">
                            Rubicus Log
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--border-subtle)]">
                        {KAZUSA_GUIDE.part1Pairs.map((row) => (
                          <tr key={row.entry}>
                            <td className="px-3 py-2 font-semibold text-[var(--text-primary)]">
                              {row.entry}
                            </td>
                            <td className="px-3 py-2 font-medium text-[var(--accent-brass-strong)]">
                              {row.leaders}
                            </td>
                            <td className="px-3 py-2">
                              <span className="t0-badge-crystal px-2 py-0.5 font-mono text-[10px] font-bold">
                                Logged in Rubicus
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Kazusa Part 2 */}
                <div className="space-y-2.5 border-t border-dashed border-[var(--border-dashed)] pt-3">
                  <div>
                    <h4 className="font-codex text-sm font-bold text-[var(--accent-crimson-strong)]">
                      Part 2 — Chapter 7 Cadet Pairs (8 Scenes Including Empty Hammering Scene)
                    </h4>
                    <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                      {KAZUSA_GUIDE.part2Window}
                    </p>
                  </div>

                  <ol className="list-decimal space-y-1 pl-5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {KAZUSA_GUIDE.part2SetupSteps.map((step, idx) => (
                      <li key={idx}>
                        <SpoilerText text={step} />
                      </li>
                    ))}
                  </ol>

                  <div
                    tabIndex={0}
                    aria-label="Kazusa Part 2 cadet pair table"
                    className="overflow-x-auto border border-[var(--border-subtle)] bg-[var(--bg-inset)]"
                  >
                    <table className="w-full min-w-[500px] border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                          <th scope="col" className="px-3 py-2">
                            Scene / Annals Entry
                          </th>
                          <th scope="col" className="px-3 py-2">
                            Qualifying Active Leader (Pick 1)
                          </th>
                          <th scope="col" className="px-3 py-2">
                            Rubicus Log
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--border-subtle)]">
                        {KAZUSA_GUIDE.part2Pairs.map((row) => (
                          <tr
                            key={row.entry}
                            className={!row.inRubicus ? 'bg-[var(--accent-brass-soft)]' : undefined}
                          >
                            <td className="px-3 py-2 font-semibold text-[var(--text-primary)]">
                              {row.entry}
                            </td>
                            <td className="px-3 py-2 font-medium text-[var(--accent-brass-strong)]">
                              {row.leaders}
                            </td>
                            <td className="px-3 py-2">
                              {row.inRubicus ? (
                                <span className="t0-badge-crystal px-2 py-0.5 font-mono text-[10px] font-bold">
                                  Logged in Rubicus
                                </span>
                              ) : (
                                <span className="t0-badge-crimson px-2 py-0.5 font-mono text-[10px] font-bold">
                                  Required · Unlisted
                                </span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Kazusa Finale */}
                <div className="t0-inset space-y-1.5 p-3">
                  <h4 className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent-crystal-strong)]">
                    Part 2 Finale &amp; Rewards
                  </h4>
                  <ul className="list-disc space-y-1 pl-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {KAZUSA_GUIDE.finaleSteps.map((step, idx) => (
                      <li key={idx}>
                        <SpoilerText text={step} />
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* EMINA GUIDE */}
              <section
                id="emina-guide"
                tabIndex={-1}
                aria-labelledby="emina-guide-heading"
                className="t0-dossier scroll-mt-36 space-y-4 border-l-[3px] border-l-[var(--accent-brass)] p-4 focus:outline-none sm:p-5"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="t0-badge-brass px-2 py-0.5 font-mono text-[11px] font-bold">
                      {EMINA_GUIDE.location} · 2h–6h Left
                    </span>
                    <span className="t0-badge-crimson px-2 py-0.5 font-mono text-[11px] font-bold">
                      ID Answer: {EMINA_GUIDE.idCode}
                    </span>
                    <span className="t0-badge-crystal px-2 py-0.5 font-mono text-[11px] font-bold">
                      Cheapest Route: {EMINA_GUIDE.cheapestRouteTotalGil.toLocaleString()} Gil
                    </span>
                  </div>
                  <h3
                    id="emina-guide-heading"
                    className="font-codex text-lg font-bold text-[var(--text-primary)]"
                  >
                    {EMINA_GUIDE.title}
                  </h3>
                </div>

                {/* Key Telemetry Tiles */}
                <div className="grid gap-2.5 sm:grid-cols-3">
                  <div className="t0-inset p-3">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                      Terrace Window
                    </p>
                    <p className="mt-0.5 font-mono text-base font-bold text-[var(--accent-brass-strong)]">
                      2h–6h Left in Day
                    </p>
                    <p className="text-[11px] text-[var(--text-secondary)]">
                      Never spawns at 12h or 1d 12h
                    </p>
                  </div>
                  <div className="t0-inset p-3">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                      Sheerga ID Number
                    </p>
                    <p className="mt-0.5 font-mono text-base font-bold text-[var(--accent-crimson-strong)]">
                      {EMINA_GUIDE.idCode}
                    </p>
                    <p className="text-[11px] text-[var(--text-secondary)]">
                      Zoom in on neck during Scene 8
                    </p>
                  </div>
                  <div className="t0-inset p-3">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                      Cheapest 8-Gift Budget
                    </p>
                    <p className="mt-0.5 font-mono text-base font-bold text-[var(--accent-crystal-strong)]">
                      {EMINA_GUIDE.cheapestRouteTotalGil.toLocaleString()} Gil
                    </p>
                    <p className="text-[11px] text-[var(--text-secondary)]">
                      Corsi · Mi-Go · Rokol · Toguagh
                    </p>
                  </div>
                </div>

                <div className="grid gap-2.5 md:grid-cols-2">
                  <div className="t0-callout-crimson p-3 text-xs leading-relaxed text-[var(--text-primary)]">
                    <p>
                      <strong>Appearance Window: </strong>
                      {EMINA_GUIDE.windowRule}
                    </p>
                  </div>
                  <div className="t0-callout-steel p-3 text-xs leading-relaxed text-[var(--text-primary)]">
                    <p>
                      <strong>New Game+ &amp; Split Strategy: </strong>
                      {EMINA_GUIDE.ngPlusRule}
                    </p>
                  </div>
                </div>

                <div className="t0-callout-brass space-y-1 p-3 text-xs leading-relaxed text-[var(--text-primary)]">
                  <p>{EMINA_GUIDE.secretEndingMythNote}</p>
                  <p className="text-[var(--text-secondary)]">{EMINA_GUIDE.hdVersionNote}</p>
                  <p className="text-[var(--text-secondary)]">{EMINA_GUIDE.rubicusVariantsNote}</p>
                </div>

                {/* Sheer / Sheera / Sheerga Step-by-Step Flow */}
                <div className="space-y-2 border-t border-[var(--border-subtle)] pt-3">
                  <h4 className="font-codex text-sm font-bold text-[var(--accent-brass-strong)]">
                    Sheer → Sheera → Sheerga Complete Flow
                  </h4>
                  <ol className="list-decimal space-y-1.5 pl-5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {EMINA_GUIDE.steps.map((step, idx) => (
                      <li key={idx}>
                        <SpoilerText text={step.replace(/^\d+\.\s*/, '')} />
                      </li>
                    ))}
                  </ol>
                </div>

                {/* 8-Gift 42,000 Gil Cheapest Table */}
                <div className="space-y-2 border-t border-[var(--border-subtle)] pt-3">
                  <div>
                    <h4 className="font-codex text-sm font-bold text-[var(--accent-brass-strong)]">
                      8-Gift Cheapest Shopping Route ({EMINA_GUIDE.cheapestRouteTotalGil.toLocaleString()} Gil Total)
                    </h4>
                    <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                      {EMINA_GUIDE.cheapestRouteSummary}
                    </p>
                  </div>

                  <div
                    tabIndex={0}
                    aria-label="Emina 8-gift cheapest shopping table"
                    className="overflow-x-auto border border-[var(--border-subtle)] bg-[var(--bg-inset)]"
                  >
                    <table className="w-full min-w-[600px] border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                          <th scope="col" className="px-3 py-2">
                            Scene
                          </th>
                          <th scope="col" className="px-3 py-2">
                            Cheapest Gift
                          </th>
                          <th scope="col" className="px-3 py-2">
                            Town Shop
                          </th>
                          <th scope="col" className="px-3 py-2 text-right">
                            Cost
                          </th>
                          <th scope="col" className="px-3 py-2">
                            Alternative Qualifying Gifts
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--border-subtle)]">
                        {EMINA_GUIDE.gifts.map((gift) => (
                          <tr
                            key={gift.sceneNumber}
                            className={
                              gift.sceneNumber === 8 ? 'bg-[var(--accent-crimson-soft)]' : undefined
                            }
                          >
                            <td className="whitespace-nowrap px-3 py-2 font-mono font-bold text-[var(--text-primary)]">
                              Scene {gift.sceneNumber}
                              {gift.sceneNumber === 8 ? ' (Sheerga)' : ''}
                            </td>
                            <td className="px-3 py-2 font-semibold text-[var(--text-primary)]">
                              {gift.cheapestGift}
                            </td>
                            <td className="px-3 py-2 text-[var(--accent-steel-strong)] font-medium">
                              {gift.cheapestShop}
                            </td>
                            <td className="whitespace-nowrap px-3 py-2 text-right font-mono font-bold tabular-nums text-[var(--accent-brass-strong)]">
                              {gift.cheapestCostGil.toLocaleString()} Gil
                            </td>
                            <td className="px-3 py-2 text-[var(--text-secondary)]">
                              {gift.alternatives}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot>
                        <tr className="border-t-2 border-[var(--border-brass)] bg-[var(--bg-elevated)] font-mono font-bold text-[var(--text-primary)]">
                          <td colSpan={3} className="px-3 py-2.5 text-right uppercase tracking-wider">
                            Cheapest Complete 8-Gift Total
                          </td>
                          <td className="whitespace-nowrap px-3 py-2.5 text-right tabular-nums text-[var(--accent-crystal-strong)]">
                            {EMINA_GUIDE.cheapestRouteTotalGil.toLocaleString()} Gil
                          </td>
                          <td className="px-3 py-2.5 font-sans text-xs font-normal text-[var(--text-secondary)]">
                            Scene 8 Music Box or Luconia Doll triggers ID {EMINA_GUIDE.idCode} reveal
                          </td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </div>
              </section>
            </>
          )}
        </div>
      </div>

      {/* Persistent View Scratchpad */}
      <ScratchpadBox
        noteKey="freetime-notes"
        label="Free Time, Trials & Tasks Field Notes"
        placeholder="Jot your current Free Time hour budget, pending Expert Trials, Kazusa/Emina cadet pairs, or missable Task reminders…"
      />
    </div>
  );
}
