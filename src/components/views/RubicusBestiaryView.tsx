import { useEffect, useMemo, useState } from 'react';
import { Compass, Search } from 'lucide-react';
import { getProgressSummary } from '../../data/progressIds';
import {
  BESTIARY_CATEGORY_ORDER,
  NON_RUBICUS_ENCOUNTERS,
  OPTIONAL_DUNGEONS_SUMMARY,
  RUBICUS_BESTIARY,
} from '../../data/rubicusBestiary';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { cleanSpoilerText, safeTitle } from '../../lib/spoiler';
import { OrienceCogWatermark, RubicusCodexIcon } from '../ui/GameIcons';
import { ScratchpadBox } from '../ui/ScratchpadBox';
import { SpoilerRevealTitle, SpoilerText } from '../ui/SpoilerText';
import { T0Checkbox } from '../ui/T0Checkbox';
import { TacticalSortieMeter } from '../ui/TacticalSortieMeter';
import { scheduleAnchorFocus, type NavigationRequest } from '../ui/tabListNav';
import { BestiaryDossierBody } from './entryBodies';

const PAGE_SIZE = 60;
const CATEGORIES = ['All', ...BESTIARY_CATEGORY_ORDER] as const;
type Category = (typeof CATEGORIES)[number];

function foldSearch(text: string): string {
  return text
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replaceAll('æ', 'ae')
    .replaceAll('’', "'");
}

interface RubicusBestiaryViewProps {
  pendingNav: NavigationRequest | null;
  onConsumeNav: () => void;
}

export function RubicusBestiaryView({ pendingNav, onConsumeNav }: RubicusBestiaryViewProps) {
  const { state, toggleChecked, setHideCompleted } = useGuideProgress();
  const { checked, preferences: { spoilerSafe, hideCompleted, platform } } = state;
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Category>('All');
  const [bossesOnly, setBossesOnly] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const summary = useMemo(() => getProgressSummary(checked, platform), [checked, platform]);
  const foldedHaystack = useMemo(
    () => RUBICUS_BESTIARY.map((entry) => foldSearch(cleanSpoilerText([
      safeTitle(entry.name, entry.spoilerSafeName, spoilerSafe),
      entry.category,
      entry.variants,
      entry.locations,
      entry.baseHp,
      entry.affinities,
      entry.statusImmunities,
      entry.sightWindow,
      entry.dropsAndPhantoma,
      entry.tactics,
    ].join(' '), spoilerSafe))),
    [spoilerSafe],
  );

  const nonRubicusHaystack = useMemo(
    () => NON_RUBICUS_ENCOUNTERS.map((unit) => foldSearch(cleanSpoilerText([
      safeTitle(unit.name, unit.spoilerSafeName, spoilerSafe),
      unit.locations,
      unit.role,
      unit.tactics,
    ].join(' '), spoilerSafe))),
    [spoilerSafe],
  );

  const searchTerm = foldSearch(query.trim());
  const results = useMemo(() => {
    if (category === 'All' && !bossesOnly && !hideCompleted && !searchTerm) return RUBICUS_BESTIARY;
    return RUBICUS_BESTIARY.filter((entry, index) =>
      (category === 'All' || entry.category === category) &&
      (!bossesOnly || entry.isBoss) &&
      (!hideCompleted || entry.lookupOnly || !checked[entry.id]) &&
      (!searchTerm || foldedHaystack[index]?.includes(searchTerm)),
    );
  }, [category, bossesOnly, hideCompleted, checked, searchTerm, foldedHaystack]);

  const nonRubicusResults = useMemo(() => {
    if (category !== 'All' || bossesOnly) return [];
    if (!searchTerm) return NON_RUBICUS_ENCOUNTERS;
    return NON_RUBICUS_ENCOUNTERS.filter((_, index) => nonRubicusHaystack[index]?.includes(searchTerm));
  }, [category, bossesOnly, searchTerm, nonRubicusHaystack]);

  useEffect(() => {
    if (pendingNav?.view !== 'bestiary') return;
    const { anchorId } = pendingNav;
    if (!anchorId) {
      onConsumeNav();
      return;
    }

    const index = RUBICUS_BESTIARY.findIndex((entry) => entry.id === anchorId);
    if (index >= 0) {
      setQuery('');
      setCategory('All');
      setBossesOnly(false);
      if (hideCompleted && checked[anchorId]) setHideCompleted(false);
      const requiredCount = Math.min(
        RUBICUS_BESTIARY.length,
        Math.ceil((index + 1) / PAGE_SIZE) * PAGE_SIZE,
      );
      setVisibleCount((count) => Math.max(count, requiredCount));
    } else if (NON_RUBICUS_ENCOUNTERS.some((unit) => unit.id === anchorId)) {
      setQuery('');
      setCategory('All');
      setBossesOnly(false);
    }
    return scheduleAnchorFocus(anchorId, onConsumeNav, { fallbackId: 'bestiary-heading' });
  }, [pendingNav, onConsumeNav, checked, hideCompleted, setHideCompleted]);

  return (
    <div className="space-y-5">
      <header className="t0-dossier t0-brass-rule relative overflow-hidden p-4 sm:p-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 text-[var(--emblem-cog)] opacity-45"
        >
          <OrienceCogWatermark className="h-36 w-36" />
        </div>
        <p className="relative z-10 font-mono text-[11px] font-bold uppercase tracking-widest text-[var(--accent-steel-strong)]">
          04 // Rubicus Bestiary
        </p>
        <h1 id="bestiary-heading" tabIndex={-1} className="relative z-10 mt-1 flex scroll-mt-36 items-center gap-2.5 font-codex text-3xl font-bold">
          <RubicusCodexIcon className="h-6 w-6 shrink-0 text-[var(--accent-steel-strong)]" aria-hidden="true" />
          <span>Rubicus Bestiary</span>
        </h1>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Find enemies by name, location, or drop. Check a foe off once it appears in your Rubicus enemy list.
          Historical Personae are included for reference and do not count toward the 81-entry total.
        </p>
        <div className="mt-4 space-y-2 border-t border-dashed border-[var(--border-dashed)] pt-3">
          <p className="flex flex-wrap items-center justify-between gap-2 text-sm font-semibold">
            <span>Rubicus Enemy List</span>
            <span className="font-mono text-xs tabular-nums text-[var(--accent-crimson-strong)]" aria-live="polite">
              {summary.bestiaryDone} / {summary.bestiaryTotal} logged
            </span>
          </p>
          <TacticalSortieMeter
            value={summary.bestiaryDone}
            max={summary.bestiaryTotal}
            tone="crimson"
            size="md"
            segments={20}
            ariaLabel="Rubicus enemy list progress"
          />
        </div>
      </header>

      <div className="t0-dossier space-y-3 p-3.5 sm:p-4">
        <div className="flex flex-wrap items-end gap-2">
          <label className="min-w-0 flex-[1_1_15rem] space-y-1">
            <span className="block text-xs font-semibold text-[var(--text-secondary)]">Search the bestiary</span>
            <span className="relative block">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(event) => {
                  setQuery(event.currentTarget.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                placeholder="Name, location, or drop…"
                className="t0-control t0-touch w-full py-2 pl-9 pr-3 text-sm"
              />
            </span>
          </label>
          <button
            type="button"
            aria-pressed={bossesOnly}
            onClick={() => {
              setBossesOnly(!bossesOnly);
              setVisibleCount(PAGE_SIZE);
            }}
            className={`t0-touch px-3 text-sm font-semibold ${bossesOnly ? 't0-btn-active' : 't0-btn-ghost'}`}
          >
            Bosses Only
          </button>
          <button
            type="button"
            aria-pressed={hideCompleted}
            onClick={() => {
              setHideCompleted(!hideCompleted);
              setVisibleCount(PAGE_SIZE);
            }}
            className={`t0-touch px-3 text-sm font-semibold ${hideCompleted ? 't0-btn-active' : 't0-btn-ghost'}`}
          >
            Hide Logged
          </button>
        </div>
        <div role="group" aria-label="Bestiary categories" className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={category === option}
              onClick={() => {
                setCategory(option);
                setVisibleCount(PAGE_SIZE);
              }}
              className={`t0-touch px-3 text-xs font-semibold ${category === option ? 't0-btn-active' : 't0-btn-ghost'}`}
            >
              {option === 'All' ? `All (${RUBICUS_BESTIARY.length})` : option}
            </button>
          ))}
        </div>
      </div>

      <p role="status" className="text-xs font-medium text-[var(--text-muted)]">
        {results.length === 0 && nonRubicusResults.length === 0
          ? 'No enemies match these filters.'
          : results.length === 0
            ? `No Rubicus entries match; showing ${nonRubicusResults.length} non-Rubicus battlefield ${nonRubicusResults.length === 1 ? 'encounter' : 'encounters'} below`
            : `Showing ${Math.min(visibleCount, results.length)} of ${results.length} entries`}
      </p>
      <div className="grid gap-3 lg:grid-cols-2">
        {results.slice(0, visibleCount).map((entry) => (
          <article key={entry.id} id={entry.id} tabIndex={-1} className="t0-dossier scroll-mt-36 space-y-2 p-3.5 sm:p-4">
            <div className="flex flex-wrap items-center gap-2">
              {!entry.lookupOnly && (
                <T0Checkbox
                  checked={Boolean(checked[entry.id])}
                  onChange={() => toggleChecked(entry.id)}
                  ariaLabel={`Log ${safeTitle(entry.name, entry.spoilerSafeName, spoilerSafe)} in the Rubicus`}
                />
              )}
              <h2 className="font-codex text-lg font-bold leading-snug">
                <SpoilerRevealTitle safeText={entry.spoilerSafeName} realText={entry.name} />
              </h2>
              {entry.lookupOnly && (
                <span className="t0-badge-steel px-2 py-0.5 text-xs font-bold">
                  Lookup Only · Historical Personae
                </span>
              )}
            </div>
            <BestiaryDossierBody entry={entry} />
          </article>
        ))}
      </div>
      {visibleCount < results.length && (
        <div className="flex flex-wrap justify-center gap-2">
          <button type="button" onClick={() => setVisibleCount((count) => count + PAGE_SIZE)} className="t0-btn-primary t0-touch px-4 text-sm">
            Show More
          </button>
          <button type="button" onClick={() => setVisibleCount(results.length)} className="t0-btn-ghost t0-touch px-4 text-sm font-semibold">
            Show All
          </button>
        </div>
      )}

      {nonRubicusResults.length > 0 && (
        <section aria-labelledby="non-rubicus-heading" className="t0-dossier space-y-3 p-3.5 sm:p-4">
          <h2 id="non-rubicus-heading" className="font-codex text-lg font-bold">
            Non-Rubicus Battlefield Encounters (Lookup Only)
          </h2>
          <p className="text-xs text-[var(--text-secondary)]">
            These battlefield targets appear during missions or superboss fights but do not occupy a slot in the 81-entry Rubicus enemy list.
          </p>
          <div className="grid gap-3 lg:grid-cols-2">
            {nonRubicusResults.map((unit) => (
              <article key={unit.id} id={unit.id} tabIndex={-1} className="t0-inset scroll-mt-36 space-y-1.5 p-3 text-xs text-[var(--text-secondary)]">
                <h3 className="font-codex text-sm font-bold text-[var(--text-primary)]">
                  <SpoilerRevealTitle safeText={unit.spoilerSafeName} realText={unit.name} />
                </h3>
                <p className="font-semibold text-[var(--accent-steel-strong)]">
                  <SpoilerText text={unit.locations} />
                </p>
                <p><SpoilerText text={unit.role} /></p>
                <p className="text-[var(--text-primary)]"><SpoilerText text={unit.tactics} /></p>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="t0-dossier space-y-3 border-l-[4px] border-l-[var(--accent-steel)] p-3.5 sm:p-4">
        <h2 className="flex items-center gap-2 font-codex text-lg font-bold">
          <Compass className="h-5 w-5 shrink-0 text-[var(--accent-steel-strong)]" aria-hidden="true" />
          Optional Dungeons Tactical Reference
        </h2>
        <div className="grid gap-3 lg:grid-cols-2">
          {OPTIONAL_DUNGEONS_SUMMARY.map((dungeon) => (
            <article key={dungeon.id} id={dungeon.id} tabIndex={-1} className="t0-inset scroll-mt-36 space-y-2 p-3 text-sm text-[var(--text-secondary)]">
              <h3 className="font-codex font-bold text-[var(--text-primary)]"><SpoilerText text={dungeon.name} /></h3>
              <p className="font-semibold text-[var(--accent-steel-strong)]"><SpoilerText text={dungeon.region} /> · {dungeon.recommendedLevel}</p>
              <dl className="space-y-2">
                <div>
                  <dt className="font-semibold text-[var(--text-primary)]">How to enter</dt>
                  <dd><SpoilerText text={dungeon.accessRequirement} /></dd>
                </div>
                <div>
                  <dt className="font-semibold text-[var(--text-primary)]">Notable enemies</dt>
                  <dd><SpoilerText text={dungeon.notableEnemies} /></dd>
                </div>
                <div>
                  <dt className="font-semibold text-[var(--text-primary)]">Key rewards</dt>
                  <dd><SpoilerText text={dungeon.keyRewards} /></dd>
                </div>
                <div>
                  <dt className="font-semibold text-[var(--text-primary)]">Field tactics</dt>
                  <dd><SpoilerText text={dungeon.tactics} /></dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </section>
      <ScratchpadBox noteKey="bestiary-notes" label="Bestiary Field Notes" placeholder="Note missing Rubicus entries, boss tactics, or good spots to farm drops…" />
    </div>
  );
}
