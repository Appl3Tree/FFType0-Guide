import { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, ArrowRight, Search } from 'lucide-react';
import { CH7_CUTOFF_ACHIEVEMENT_IDS, getProgressSummary } from '../../data/progressIds';
import {
  PLATFORM_SUMMARY,
  PLATINUM_VS_TRUE_100,
  PSP_VS_HD_DIFFERENCES,
  TYPE0_ACHIEVEMENTS,
} from '../../data/trophiesAndEditions';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { cleanSpoilerText, safeTitle } from '../../lib/spoiler';
import type { ActiveView, GuidePlatform } from '../../types/guide';
import { AgitoMedalIcon, OrienceCogWatermark } from '../ui/GameIcons';
import { RecoveryBadge } from '../ui/RecoveryBadge';
import { SpoilerRevealTitle, SpoilerText } from '../ui/SpoilerText';
import { T0Checkbox } from '../ui/T0Checkbox';
import { TacticalSortieMeter } from '../ui/TacticalSortieMeter';
import { scheduleAnchorFocus, type NavigationRequest } from '../ui/tabListNav';
import { AchievementDossierBody } from './entryBodies';

const PLATFORM_LABELS: Record<GuidePlatform, string> = {
  ps4: 'PS4 · 50 Trophies',
  xbox: 'Xbox One · 49 / 1,000G',
  steam: 'Steam PC · 49',
};
const FILTERS = ['All', 'Ch. 7 Cutoff', 'Story', 'Replay', 'Cumulative'] as const;

function foldSearch(text: string): string {
  return text
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[‘’]/g, "'")
    .toLowerCase();
}

interface TrophiesViewProps {
  pendingNav: NavigationRequest | null;
  onConsumeNav: () => void;
  onNavigateView: (view: ActiveView, chapter?: number, anchorId?: string) => void;
}

export function TrophiesView({ pendingNav, onConsumeNav, onNavigateView }: TrophiesViewProps) {
  const { state, setPlatform, toggleChecked } = useGuideProgress();
  const { checked, preferences: { platform, spoilerSafe } } = state;
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All');
  const [hideEarned, setHideEarned] = useState(false);
  const [showAllPlatforms, setShowAllPlatforms] = useState(false);
  const summary = useMemo(() => getProgressSummary(checked, platform), [checked, platform]);

  useEffect(() => {
    if (pendingNav?.view !== 'trophies') return;
    const { anchorId } = pendingNav;
    if (!anchorId) {
      onConsumeNav();
      return;
    }
    if (anchorId.startsWith('ach-')) {
      setQuery('');
      setFilter('All');
      setHideEarned(false);
      if (anchorId === 'ach-01' && platform !== 'ps4') setShowAllPlatforms(true);
    }
    return scheduleAnchorFocus(anchorId, onConsumeNav, { fallbackId: 'trophies-heading' });
  }, [pendingNav, onConsumeNav, platform]);

  const foldedAchievements = useMemo(
    () =>
      TYPE0_ACHIEVEMENTS.map((ach) => ({
        ach,
        haystack: foldSearch(
          cleanSpoilerText(`${ach.name} ${ach.description} ${ach.guideTip}`, spoilerSafe),
        ),
      })),
    [spoilerSafe],
  );

  const results = useMemo(() => {
    const searchTerm = foldSearch(query.trim());
    return foldedAchievements
      .filter(
        ({ ach, haystack }) =>
          (showAllPlatforms || ach.platforms.includes(platform)) &&
          (filter === 'All' || ach.tag === filter) &&
          (!hideEarned || !checked[ach.id]) &&
          (!searchTerm || haystack.includes(searchTerm)),
      )
      .map(({ ach }) => ach);
  }, [foldedAchievements, showAllPlatforms, platform, filter, hideEarned, checked, query]);

  return (
    <div className="space-y-5">
      <header className="t0-dossier t0-brass-rule relative space-y-3 overflow-hidden p-4 sm:p-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 text-[var(--emblem-cog)] opacity-45"
        >
          <OrienceCogWatermark className="h-36 w-36" />
        </div>
        <div className="relative z-10 flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 flex-[1_1_20rem]">
            <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[var(--accent-brass-strong)]">
              Dossier 06 // Platform Awards &amp; Remaster Specs
            </p>
            <h1 id="trophies-heading" tabIndex={-1} className="mt-1 flex scroll-mt-36 items-center gap-2.5 font-codex text-3xl font-bold">
              <AgitoMedalIcon className="h-6 w-6 shrink-0 text-[var(--accent-brass-strong)]" aria-hidden="true" />
              <span>Trophies &amp; Editions</span>
            </h1>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">Track your platform awards, then see what a perfect save needs beyond them.</p>
          </div>
          <label className="space-y-1">
            <span className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">Platform</span>
            <select
              value={platform}
              onChange={(event) => {
                setShowAllPlatforms(false);
                setPlatform(event.currentTarget.value as GuidePlatform);
              }}
              className="t0-control t0-touch w-full px-3 py-2 text-sm"
            >
              {PLATFORM_SUMMARY.map(({ platform: option }) => (
                <option key={option} value={option}>{PLATFORM_LABELS[option]}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="space-y-2 border-t border-dashed border-[var(--border-dashed)] pt-3">
          <p className="flex flex-wrap items-center justify-between gap-2 text-sm font-semibold">
            <span>Core awards <span className="text-xs font-normal text-[var(--text-muted)]">(without the automatic PS4 Platinum)</span></span>
            <span className="font-mono text-xs tabular-nums text-[var(--accent-crimson-strong)]" aria-live="polite">
              {summary.achievementsDone} / {summary.achievementsTotal} earned
            </span>
          </p>
          <TacticalSortieMeter
            value={summary.achievementsDone}
            max={summary.achievementsTotal}
            tone="crimson"
            size="md"
            segments={20}
            ariaLabel="Core trophy and achievement progress"
          />
        </div>
      </header>

      <section className="t0-callout-crimson flex items-start gap-3 p-3.5 sm:p-4">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-crimson-strong)]" aria-hidden="true" />
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="t0-stamp-crimson px-2 py-0.5 text-xs">Missable · Ch. 7 Cutoff</span>
            <RecoveryBadge status="next-playthrough" />
            <h2 className="font-codex text-lg font-bold text-[var(--accent-crimson-strong)]">Chapter 7 Point of No Return</h2>
          </div>
          <p className="text-sm text-[var(--text-primary)]">
            Earn all {summary.ch7CutoffAchTotal} cutoff awards before starting <strong>Capturing the Imperial Capital</strong>.
            Mission Replay won’t restore Free Time or the world map, so missed objectives can require another story run.
          </p>
          <p className="text-xs font-semibold text-[var(--accent-crimson-strong)]">
            {summary.ch7CutoffAchDone} / {summary.ch7CutoffAchTotal} cutoff awards earned
          </p>
        </div>
      </section>

      <div className="t0-dossier space-y-3 p-3.5 sm:p-4">
        <div className="flex flex-wrap items-end gap-2">
          <label className="min-w-0 flex-[1_1_15rem] space-y-1">
            <span className="block text-xs font-semibold text-[var(--text-secondary)]">Search trophies and achievements</span>
            <span className="relative block">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.currentTarget.value)}
                placeholder="Award name or objective…"
                className="t0-control t0-touch w-full py-2 pl-9 pr-3 text-sm"
              />
            </span>
          </label>
          <button
            type="button"
            aria-pressed={hideEarned}
            onClick={() => setHideEarned(!hideEarned)}
            className={`t0-touch px-3 text-sm font-semibold ${hideEarned ? 't0-btn-active' : 't0-btn-ghost'}`}
          >
            Hide Earned
          </button>
        </div>
        <div role="group" aria-label="Trophy and achievement categories" className="flex flex-wrap gap-1.5">
          {FILTERS.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={filter === option}
              onClick={() => setFilter(option)}
              className={`t0-touch px-3 text-xs font-semibold ${filter === option ? 't0-btn-active' : 't0-btn-ghost'}`}
            >
              {option === 'Ch. 7 Cutoff' ? `${option} (${CH7_CUTOFF_ACHIEVEMENT_IDS.length})` : option}
            </button>
          ))}
        </div>
        {showAllPlatforms && platform !== 'ps4' && (
          <div className="t0-callout-steel flex flex-wrap items-center justify-between gap-2 p-2.5 text-xs text-[var(--text-primary)]">
            <p>Showing the PS4-only Platinum for this visit. Your platform has not changed.</p>
            <button type="button" onClick={() => setShowAllPlatforms(false)} className="t0-btn-ghost t0-touch px-3 font-semibold">
              Hide PS4 Platinum
            </button>
          </div>
        )}
      </div>

      <p role="status" className="text-xs font-medium text-[var(--text-muted)]">
        {results.length === 0 ? 'No awards match these filters.' : `${results.length} ${results.length === 1 ? 'award' : 'awards'} shown`}
      </p>
      <div className="grid gap-3 lg:grid-cols-2">
        {results.map((ach) => {
          const title = safeTitle(ach.name, undefined, spoilerSafe);
          const { targetView, targetChapter, targetAnchorId } = ach;
          return (
            <article key={ach.id} id={ach.id} tabIndex={-1} className="t0-dossier scroll-mt-36 space-y-2 p-3.5 sm:p-4">
              <div className="flex items-center gap-2">
                <T0Checkbox checked={Boolean(checked[ach.id])} onChange={() => toggleChecked(ach.id)} ariaLabel={`Mark ${title} as earned`} />
                <h2 className="font-codex text-lg font-bold leading-snug"><SpoilerRevealTitle realText={ach.name} /></h2>
              </div>
              <AchievementDossierBody ach={ach} />
              {targetView && !(targetView === 'trophies' && targetAnchorId === ach.id) && (
                <button
                  type="button"
                  onClick={() => onNavigateView(targetView, targetChapter, targetAnchorId)}
                  aria-label={`Jump to guide for ${title}`}
                  className="t0-btn-ghost t0-touch inline-flex items-center gap-2 px-3 text-xs font-semibold"
                >
                  Jump to Guide <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </article>
          );
        })}
      </div>

      <CompletionReference onNavigateView={onNavigateView} spoilerSafe={spoilerSafe} />
      <section className="t0-dossier space-y-3 border-l-[4px] border-l-[var(--accent-steel)] p-3.5 sm:p-4">
        <h2 className="font-codex text-xl font-bold">Platform &amp; PC Specs</h2>
        <div className="grid gap-3 lg:grid-cols-3">
          {PLATFORM_SUMMARY.map((entry) => (
            <article key={entry.platform} className="t0-inset space-y-2 p-3 text-sm text-[var(--text-secondary)]">
              <h3 className="font-codex font-bold text-[var(--text-primary)]">{entry.label}</h3>
              <p className="font-semibold text-[var(--accent-steel-strong)]">{entry.breakdown}</p>
              <p>{entry.completionCurrency} · {entry.coreObjectives} core objectives</p>
              <p><SpoilerText text={entry.exclusivityNote} /></p>
              <ul className="list-disc space-y-1 pl-4">
                {entry.platformNotes.map((note) => <li key={note}><SpoilerText text={note} /></li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>
      <section className="t0-dossier space-y-3 border-l-[4px] border-l-[var(--accent-brass)] p-3.5 sm:p-4">
        <h2 className="font-codex text-xl font-bold">PSP Original vs. HD Remaster Differences</h2>
        {PSP_VS_HD_DIFFERENCES.map((entry) => (
          <article key={entry.id} className="t0-inset space-y-2 p-3 text-sm text-[var(--text-secondary)]">
            <h3 className="font-codex font-bold text-[var(--text-primary)]"><SpoilerText text={entry.area} /></h3>
            <dl className="grid gap-3 sm:grid-cols-2">
              <div>
                <dt className="font-semibold text-[var(--text-primary)]">PSP Original</dt>
                <dd><SpoilerText text={entry.pspOriginal} /></dd>
              </div>
              <div>
                <dt className="font-semibold text-[var(--text-primary)]">HD Remaster</dt>
                <dd><SpoilerText text={entry.hdRemaster} /></dd>
              </div>
            </dl>
            <p className="border-t border-dashed border-[var(--border-dashed)] pt-2">
              <strong className="text-[var(--accent-brass-strong)]">What this means for your run: </strong>
              <SpoilerText text={entry.guideImpact} />
            </p>
          </article>
        ))}
      </section>
    </div>
  );
}

function CompletionReference({
  onNavigateView,
  spoilerSafe,
}: {
  onNavigateView: (view: ActiveView, chapter?: number, anchorId?: string) => void;
  spoilerSafe: boolean;
}) {
  const guide = PLATINUM_VS_TRUE_100;
  return (
    <section className="t0-dossier space-y-3 border-l-[4px] border-l-[var(--accent-brass)] p-3.5 sm:p-4">
      <h2 className="font-codex text-xl font-bold">Platform Platinum/1,000G vs. True 100% Perfect Game</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="t0-callout-brass p-3 text-sm">
          <h3 className="mb-1 font-bold text-[var(--accent-brass-strong)]">Platform Awards</h3>
          <p><SpoilerText text={guide.platformTrackSummary} /></p>
        </div>
        <div className="t0-callout-steel p-3 text-sm">
          <h3 className="mb-1 font-bold text-[var(--accent-steel-strong)]">True 100% Perfect Game</h3>
          <p><SpoilerText text={guide.true100TrackSummary} /></p>
        </div>
      </div>
      <ul className="grid gap-2 lg:grid-cols-2">
        {guide.items.map((item) => {
          const itemLabel = safeTitle(item.target, undefined, spoilerSafe);
          return (
            <li key={item.id} className="t0-inset space-y-2 p-3 text-sm text-[var(--text-secondary)]">
              <h3 className="font-bold text-[var(--text-primary)]">
                <SpoilerRevealTitle realText={item.target} />
              </h3>
              <p className="text-xs font-semibold text-[var(--accent-brass-strong)]">
                <SpoilerText text={item.playthroughMinimum} />
              </p>
              <p><SpoilerText text={item.notes} /></p>
              <button
                type="button"
                onClick={() => onNavigateView(item.targetView, undefined, item.targetAnchorId)}
                aria-label={`Open guide section for ${itemLabel}`}
                className="t0-btn-ghost t0-touch inline-flex items-center gap-1.5 px-3 text-xs font-semibold"
              >
                Open Section <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ul>
      <div className="space-y-2 text-sm text-[var(--text-secondary)]">
        <p><strong className="text-[var(--text-primary)]">Mission Replay vs. Story Mode: </strong><SpoilerText text={guide.missionReplayVsStoryNote} /></p>
        <p>
          <strong className="text-[var(--text-primary)]">Ending and epilogue: </strong>
          <SpoilerText
            safeText="You don’t need another playthrough for the epilogue. Finish the normal story, then check History in the Rubicus."
            realText={guide.secretEndingClarification}
          />
        </p>
      </div>
    </section>
  );
}
