import { useEffect, useId, useMemo, useState } from 'react';
import {
  Award,
  Bird,
  ChevronDown,
  ChevronUp,
  Crown,
  Flame,
  Gem,
  RotateCcw,
  Search,
  ShieldAlert,
  Sparkles,
  Swords,
  Tag,
  Trophy,
  X,
} from 'lucide-react';
import {
  BAHAMUT_ZERO_NOTE,
  CHOCOBO_BREEDING_ROUTES,
  CHOCOBO_GREENS,
  EIDOLONS,
  ENDGAME_MILESTONES,
  KNOWING_TAG_GUIDE,
  LCIE_CRYSTALS,
  LCIE_CRYSTAL_NOTE,
  SPP_RANK_LADDER,
  TOWER_OF_AGITO_FLOORS,
} from '../../data/collectiblesAndEndgame';
import { getProgressSummary } from '../../data/progressIds';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { cleanSpoilerText, safeTitle, scrollAndFocusElement } from '../../lib/spoiler';
import type { EidolonEntry, EndgameMilestoneEntry, LcieCrystalEntry } from '../../types/guide';
import { ChocoboAndEndgameSvg } from '../svg/ChocoboAndEndgameSvg';
import { ScratchpadBox } from '../ui/ScratchpadBox';
import { SpoilerRevealTitle, SpoilerText } from '../ui/SpoilerText';
import { T0Checkbox } from '../ui/T0Checkbox';
import {
  handleTabListKeyDown,
  scheduleAnchorFocus,
  type NavigationRequest,
} from '../ui/tabListNav';
import {
  CrystalDossierBody,
  EidolonDossierBody,
  EndgameDossierBody,
} from './entryBodies';

type CollectiblesTab = 'crystals' | 'eidolons' | 'endgame' | 'systems';
type CrystalFilter = 'all' | 'setzer';
type EidolonClassFilter = 'all' | EidolonEntry['eidolonClass'];

interface CrystalsEidolonsViewProps {
  pendingNav: NavigationRequest | null;
  onConsumeNav: () => void;
}

const COLLECTIBLES_TAB_IDS: readonly CollectiblesTab[] = [
  'crystals',
  'eidolons',
  'endgame',
  'systems',
];

const COLLECTIBLES_TABS: readonly { id: CollectiblesTab; label: string; shortMeta: string }[] = [
  { id: 'crystals', label: "l'Cie Crystals", shortMeta: '43 Crystals' },
  { id: 'eidolons', label: 'Eidolons', shortMeta: '22 Covenants' },
  { id: 'endgame', label: 'Endgame & Tower', shortMeta: '8 Milestones' },
  { id: 'systems', label: 'Chocobo, Tags & SPP', shortMeta: '3 Systems' },
];

const EIDOLON_CLASSES: readonly EidolonEntry['eidolonClass'][] = [
  'Ifrit',
  'Shiva',
  'Golem',
  'Diabolos',
  'Odin',
  'Bahamut',
];

const EMPTY_FOLDED_CRYSTALS: readonly {
  item: LcieCrystalEntry;
  realTitle: string;
  foldedHaystack: string;
}[] = [];
const EMPTY_FOLDED_EIDOLONS: readonly {
  item: EidolonEntry;
  foldedHaystack: string;
}[] = [];
const EMPTY_VISIBLE_CRYSTALS: readonly {
  item: LcieCrystalEntry;
  realTitle: string;
}[] = [];
const EMPTY_VISIBLE_EIDOLONS: readonly EidolonEntry[] = [];
const EMPTY_VISIBLE_ENDGAME: readonly EndgameMilestoneEntry[] = [];

function foldText(raw: string): string {
  return raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/æ/gi, 'ae')
    .replace(/[’‘`]/g, "'")
    .replace(/[–—]/g, '-')
    .toLowerCase();
}

function isCollectiblesTab(value: string): value is CollectiblesTab {
  return (COLLECTIBLES_TAB_IDS as readonly string[]).includes(value);
}

export function CrystalsEidolonsView({ pendingNav, onConsumeNav }: CrystalsEidolonsViewProps) {
  const { state, isChecked, toggleChecked } = useGuideProgress();
  const spoilerSafe = state.preferences.spoilerSafe;

  const [activeTab, setActiveTab] = useState<CollectiblesTab>('crystals');
  const [showEndgameDiagram, setShowEndgameDiagram] = useState(false);

  // Crystal filters
  const [crystalFilter, setCrystalFilter] = useState<CrystalFilter>('all');
  const [crystalQuery, setCrystalQuery] = useState('');
  const [crystalHideCollected, setCrystalHideCollected] = useState(false);

  // Eidolon filters
  const [eidolonClass, setEidolonClass] = useState<EidolonClassFilter>('all');
  const [eidolonNgOnly, setEidolonNgOnly] = useState(false);
  const [eidolonQuery, setEidolonQuery] = useState('');
  const [eidolonHideForged, setEidolonHideForged] = useState(false);

  // Endgame filter
  const [endgameHideCompleted, setEndgameHideCompleted] = useState(false);

  const diagramPanelId = useId();
  const crystalSearchId = useId();
  const eidolonSearchId = useId();

  const summary = useMemo(
    () => getProgressSummary(state.checked, state.preferences.platform),
    [state.checked, state.preferences.platform],
  );

  const setzerCrystalCount = useMemo(
    () => LCIE_CRYSTALS.filter((c) => Boolean(c.requiresSetzer)).length,
    [],
  );

  const ngPlusEidolonCount = useMemo(
    () => EIDOLONS.filter((e) => Boolean(e.requiresNgPlus)).length,
    [],
  );

  const eidolonClassCounts = useMemo(() => {
    const counts: Record<EidolonEntry['eidolonClass'], number> = {
      Ifrit: 0,
      Shiva: 0,
      Golem: 0,
      Diabolos: 0,
      Odin: 0,
      Bahamut: 0,
    };
    for (const eid of EIDOLONS) {
      counts[eid.eidolonClass] += 1;
    }
    return counts;
  }, []);

  // Precomputed foldedHaystack memos (spoiler-aware, gated on activeTab)
  const foldedCrystals = useMemo(() => {
    if (activeTab !== 'crystals') return EMPTY_FOLDED_CRYSTALS;
    return LCIE_CRYSTALS.map((crystal) => {
      const realTitle = crystal.name.endsWith("'s")
        ? `l'Cie ${crystal.name} Crystal`
        : `l'Cie ${crystal.name}'s Crystal`;
      const displayName = safeTitle(realTitle, crystal.spoilerSafeName, spoilerSafe);
      return {
        item: crystal,
        realTitle,
        foldedHaystack: foldText(
          cleanSpoilerText(
            [
              `crystal ${crystal.number}`,
              displayName,
              crystal.area,
              crystal.chapterGate,
              crystal.acquisition,
              crystal.requiresSetzer ? 'setzer airship required' : '',
              crystal.notes ?? '',
            ].join(' '),
            spoilerSafe,
          ),
        ),
      };
    });
  }, [activeTab, spoilerSafe]);

  const foldedEidolons = useMemo(() => {
    if (activeTab !== 'eidolons') return EMPTY_FOLDED_EIDOLONS;
    return EIDOLONS.map((eidolon) => ({
      item: eidolon,
      foldedHaystack: foldText(
        cleanSpoilerText(
          [
            `eidolon ${eidolon.number}`,
            eidolon.eidolonClass,
            eidolon.name,
            eidolon.difficulty,
            eidolon.requiresNgPlus ? 'ng+ new game plus code crimson' : '',
            eidolon.unlockMethod,
            eidolon.notes ?? '',
          ].join(' '),
          spoilerSafe,
        ),
      ),
    }));
  }, [activeTab, spoilerSafe]);

  // Handle cross-view & Command Palette pendingNav anchors cleanly
  useEffect(() => {
    if (!pendingNav || pendingNav.view !== 'collectibles') return;

    const rawAnchor = pendingNav.anchorId;
    if (!rawAnchor) {
      onConsumeNav();
      return;
    }

    let targetTab: CollectiblesTab = 'crystals';

    if (rawAnchor.startsWith('collectibles-tab-')) {
      const candidate = rawAnchor.slice('collectibles-tab-'.length);
      if (isCollectiblesTab(candidate)) {
        targetTab = candidate;
      }
    } else if (rawAnchor.startsWith('crys-')) {
      targetTab = 'crystals';
      setCrystalFilter('all');
      setCrystalQuery('');
      setCrystalHideCollected(false);
    } else if (rawAnchor.startsWith('eid-')) {
      targetTab = 'eidolons';
      setEidolonClass('all');
      setEidolonNgOnly(false);
      setEidolonQuery('');
      setEidolonHideForged(false);
    } else if (rawAnchor.startsWith('end-') || rawAnchor === 'tower-of-agito') {
      targetTab = 'endgame';
      setEndgameHideCompleted(false);
    } else if (
      rawAnchor === 'chocobo-breeding' ||
      rawAnchor === 'knowing-tags' ||
      rawAnchor === 'spp-ladder'
    ) {
      targetTab = 'systems';
    }

    setActiveTab(targetTab);
    return scheduleAnchorFocus(rawAnchor, onConsumeNav, {
      fallbackId: `collectibles-tab-${targetTab}`,
    });
  }, [pendingNav, onConsumeNav]);

  // Filtered lists (gated on activeTab)
  const visibleCrystals: readonly { item: LcieCrystalEntry; realTitle: string }[] = useMemo(() => {
    if (activeTab !== 'crystals') return EMPTY_VISIBLE_CRYSTALS;
    const foldedQuery = foldText(crystalQuery).trim();
    const tokens = foldedQuery ? foldedQuery.split(/\s+/) : [];
    return foldedCrystals
      .filter(({ item, foldedHaystack }) => {
        if (crystalFilter === 'setzer' && !item.requiresSetzer) return false;
        if (crystalHideCollected && state.checked[item.id]) return false;
        if (tokens.length > 0 && !tokens.every((token) => foldedHaystack.includes(token))) {
          return false;
        }
        return true;
      })
      .map(({ item, realTitle }) => ({ item, realTitle }));
  }, [activeTab, foldedCrystals, crystalFilter, crystalHideCollected, crystalQuery, state.checked]);

  const visibleEidolons: readonly EidolonEntry[] = useMemo(() => {
    if (activeTab !== 'eidolons') return EMPTY_VISIBLE_EIDOLONS;
    const foldedQuery = foldText(eidolonQuery).trim();
    const tokens = foldedQuery ? foldedQuery.split(/\s+/) : [];
    return foldedEidolons
      .filter(({ item, foldedHaystack }) => {
        if (eidolonClass !== 'all' && item.eidolonClass !== eidolonClass) return false;
        if (eidolonNgOnly && !item.requiresNgPlus) return false;
        if (eidolonHideForged && state.checked[item.id]) return false;
        if (tokens.length > 0 && !tokens.every((token) => foldedHaystack.includes(token))) {
          return false;
        }
        return true;
      })
      .map((entry) => entry.item);
  }, [
    activeTab,
    foldedEidolons,
    eidolonClass,
    eidolonNgOnly,
    eidolonHideForged,
    eidolonQuery,
    state.checked,
  ]);

  const visibleEndgame: readonly EndgameMilestoneEntry[] = useMemo(() => {
    if (activeTab !== 'endgame') return EMPTY_VISIBLE_ENDGAME;
    return endgameHideCompleted
      ? ENDGAME_MILESTONES.filter((m) => !state.checked[m.id])
      : ENDGAME_MILESTONES;
  }, [activeTab, endgameHideCompleted, state.checked]);

  const sectionDone = summary.crystalsDone + summary.eidolonsDone + summary.endgameDone;
  const sectionTotal = summary.crystalsTotal + summary.eidolonsTotal + summary.endgameTotal;
  const sectionPercent = sectionTotal > 0 ? Math.round((sectionDone / sectionTotal) * 100) : 0;

  return (
    <div className="space-y-5">
      {/* Dossier Header & Progress Overview */}
      <header className="t0-dossier t0-brass-rule space-y-4 p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[var(--accent-crystal-strong)]">
              Dossier 03 · Relics, Covenants &amp; Endgame Mastery
            </p>
            <h1 className="mt-1 font-codex text-2xl font-bold tracking-wide text-[var(--text-primary)]">
              l&apos;Cie Crystals, Eidolons &amp; Endgame Systems
            </h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Track all 43 l&apos;Cie Crystals, 22 permanent Eidolon covenants, 8 endgame milestones
              including the Level 128 Tower of Agito, Master Chocobo breeding, Knowing Tags, and
              solo HD Support Personnel milestones.
            </p>
          </div>
          <div className="t0-inset shrink-0 px-3.5 py-2.5 sm:text-right">
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Section Completion
            </p>
            <p className="font-mono text-lg font-bold tabular-nums text-[var(--accent-crystal-strong)]">
              {sectionDone} / {sectionTotal} ({sectionPercent}%)
            </p>
          </div>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-3">
          <div className="t0-inset space-y-1.5 p-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[var(--text-primary)]">l&apos;Cie Crystals</span>
              <span className="font-mono font-bold tabular-nums text-[var(--text-secondary)]">
                {summary.crystalsDone}/{summary.crystalsTotal}
              </span>
            </div>
            <progress
              value={summary.crystalsDone}
              max={summary.crystalsTotal}
              aria-label={`l'Cie Crystals collected: ${summary.crystalsDone} of ${summary.crystalsTotal}`}
              className="t0-progress t0-progress-crystal block h-1.5 w-full"
            />
          </div>

          <div className="t0-inset space-y-1.5 p-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[var(--text-primary)]">Permanent Eidolons</span>
              <span className="font-mono font-bold tabular-nums text-[var(--text-secondary)]">
                {summary.eidolonsDone}/{summary.eidolonsTotal}
              </span>
            </div>
            <progress
              value={summary.eidolonsDone}
              max={summary.eidolonsTotal}
              aria-label={`Eidolons forged: ${summary.eidolonsDone} of ${summary.eidolonsTotal}`}
              className="t0-progress t0-progress-crimson block h-1.5 w-full"
            />
          </div>

          <div className="t0-inset space-y-1.5 p-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[var(--text-primary)]">Endgame Milestones</span>
              <span className="font-mono font-bold tabular-nums text-[var(--text-secondary)]">
                {summary.endgameDone}/{summary.endgameTotal}
              </span>
            </div>
            <progress
              value={summary.endgameDone}
              max={summary.endgameTotal}
              aria-label={`Endgame milestones completed: ${summary.endgameDone} of ${summary.endgameTotal}`}
              className="t0-progress t0-progress-brass block h-1.5 w-full"
            />
          </div>
        </div>
      </header>

      {/* Full-Width Collapsible ChocoboAndEndgameSvg Disclosure */}
      <section className="t0-dossier overflow-hidden">
        <button
          type="button"
          aria-expanded={showEndgameDiagram}
          aria-controls={diagramPanelId}
          onClick={() => setShowEndgameDiagram((prev) => !prev)}
          className="t0-touch flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-[var(--bg-elevated)]"
        >
          <div className="min-w-0">
            <p className="font-codex text-sm font-bold tracking-wide text-[var(--text-primary)]">
              Master Chocobo Breeding Chain &amp; Endgame Unlock Schematic
            </p>
            <p className="mt-0.5 text-xs text-[var(--text-muted)]">
              Visual roadmap from Evasive → Stealth → Ninja → Master Chocobo, plus Airship Setzer,
              Tower of Agito (Lv. 128), and HD Solo SPP (40k → 120k → 150k Ultima).
            </p>
          </div>
          <span className="t0-badge-crystal inline-flex shrink-0 items-center gap-1 rounded-[2px] px-2.5 py-1 font-mono text-[11px] font-bold">
            <span>{showEndgameDiagram ? 'Hide Schematic' : 'Show Schematic'}</span>
            {showEndgameDiagram ? (
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </span>
        </button>
        {showEndgameDiagram && (
          <div
            id={diagramPanelId}
            className="border-t border-[var(--border-subtle)] bg-[var(--bg-inset)] p-3 sm:p-4"
          >
            <ChocoboAndEndgameSvg />
          </div>
        )}
      </section>

      {/* Accessible 4-Tab ARIA Tablist */}
      <div className="space-y-4">
        <div
          role="tablist"
          aria-label="l'Cie Crystals, Eidolons, Endgame, and Systems sections"
          onKeyDown={(e) =>
            handleTabListKeyDown(
              e,
              COLLECTIBLES_TAB_IDS,
              activeTab,
              setActiveTab,
              'collectibles',
            )
          }
          className="t0-dossier flex flex-wrap gap-1.5 p-2"
        >
          {COLLECTIBLES_TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`collectibles-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`collectibles-panel-${tab.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                className={`t0-touch scroll-mt-36 flex flex-1 flex-col items-center justify-center px-3 py-2 text-center text-xs transition-colors sm:flex-initial sm:flex-row sm:gap-2 ${
                  isSelected ? 't0-btn-active' : 't0-btn-ghost'
                }`}
              >
                <span className="font-bold">{tab.label}</span>
                <span className="font-mono text-[10px] opacity-80">{tab.shortMeta}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: 43 L'CIE CRYSTALS */}
        <div
          role="tabpanel"
          id="collectibles-panel-crystals"
          aria-labelledby="collectibles-tab-crystals"
          hidden={activeTab !== 'crystals'}
          className="space-y-4"
        >
          {activeTab === 'crystals' && (
            <>
              <div className="t0-callout-crystal space-y-1.5 p-3.5 text-xs leading-relaxed text-[var(--text-primary)]">
                <p className="inline-flex items-center gap-1.5 font-bold text-[var(--accent-crystal-strong)]">
                  <Gem className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Verified Total: 43 l&apos;Cie Crystals (Not 44) &amp; Atra&apos;s After-Dark Market</span>
                </p>
                <p>{LCIE_CRYSTAL_NOTE}</p>
                <p className="text-[var(--text-secondary)]">
                  Older checklists sometimes miscount 44 crystals by double-listing a dungeon pickup;
                  43 is the verified complete archive across all regions and Chapter 8. Remember to
                  complete Mayor Aoba&apos;s Chapter 3 Task (<em>The People&apos;s Hero</em>) so
                  Iscah rebuilds into Atra&apos;s Chapter 7 After-Dark Market.
                </p>
              </div>

              <section className="t0-dossier space-y-3 p-4">
                <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center">
                  <div className="relative flex-1">
                    <Search
                      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                      aria-hidden="true"
                    />
                    <label htmlFor={crystalSearchId} className="sr-only">
                      Search l&apos;Cie Crystals
                    </label>
                    <input
                      id={crystalSearchId}
                      type="search"
                      value={crystalQuery}
                      onChange={(e) => setCrystalQuery(e.target.value)}
                      placeholder="Search crystal name, town, region, dungeon, or chapter gate…"
                      className="t0-control w-full py-2.5 pl-9 pr-3 text-sm"
                    />
                  </div>
                  {crystalQuery && (
                    <button
                      type="button"
                      onClick={() => setCrystalQuery('')}
                      className="t0-btn-ghost t0-touch inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Clear</span>
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter crystals by access requirement">
                    <button
                      type="button"
                      aria-pressed={crystalFilter === 'all'}
                      onClick={() => setCrystalFilter('all')}
                      className={`t0-touch px-3 py-2 text-xs font-semibold ${
                        crystalFilter === 'all' ? 't0-btn-active' : 't0-btn-ghost'
                      }`}
                    >
                      All ({LCIE_CRYSTALS.length})
                    </button>
                    <button
                      type="button"
                      aria-pressed={crystalFilter === 'setzer'}
                      onClick={() => setCrystalFilter('setzer')}
                      className={`t0-touch px-3 py-2 text-xs font-semibold ${
                        crystalFilter === 'setzer' ? 't0-btn-active' : 't0-btn-ghost'
                      }`}
                    >
                      Setzer Required ({setzerCrystalCount})
                    </button>
                  </div>

                  <button
                    type="button"
                    aria-pressed={crystalHideCollected}
                    onClick={() => setCrystalHideCollected((prev) => !prev)}
                    className={`t0-touch px-3 py-2 text-xs font-semibold ${
                      crystalHideCollected ? 't0-btn-active' : 't0-btn-ghost'
                    }`}
                  >
                    Hide Collected
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                  <span>
                    Showing{' '}
                    <strong className="text-[var(--text-primary)]">{visibleCrystals.length}</strong>{' '}
                    of {LCIE_CRYSTALS.length} l&apos;Cie Crystals ·{' '}
                    <span className="font-mono font-semibold text-[var(--accent-crystal-strong)]">
                      {summary.crystalsDone}/{summary.crystalsTotal} collected
                    </span>
                  </span>
                  {(crystalFilter !== 'all' ||
                    crystalHideCollected ||
                    crystalQuery.length > 0) && (
                    <button
                      type="button"
                      onClick={() => {
                        setCrystalFilter('all');
                        setCrystalHideCollected(false);
                        setCrystalQuery('');
                      }}
                      className="t0-btn-ghost t0-touch inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Reset Filters</span>
                    </button>
                  )}
                </div>
              </section>

              {visibleCrystals.length === 0 ? (
                <div className="t0-dossier p-6 text-center text-sm text-[var(--text-secondary)]">
                  No l&apos;Cie Crystals match your current filters.
                </div>
              ) : (
                <div className="space-y-3">
                  {visibleCrystals.map(({ item: crystal, realTitle }) => {
                    const checked = isChecked(crystal.id);
                    const safeAriaTitle = safeTitle(
                      realTitle,
                      crystal.spoilerSafeName,
                      spoilerSafe,
                    );
                    return (
                      <article
                        key={crystal.id}
                        id={crystal.id}
                        tabIndex={-1}
                        className={`t0-dossier scroll-mt-36 flex items-start gap-3 p-3.5 focus:outline-none sm:p-4 ${
                          checked ? 'border-l-[3px] border-l-[var(--accent-crystal)]' : ''
                        }`}
                      >
                        <T0Checkbox
                          checked={checked}
                          onChange={() => toggleChecked(crystal.id)}
                          ariaLabel={`Mark Crystal #${crystal.number} ${safeAriaTitle} collected`}
                        />
                        <div className="min-w-0 flex-1 space-y-2">
                          <h3
                            className={`font-codex text-base font-bold text-[var(--text-primary)] ${
                              checked ? 'line-through decoration-[var(--accent-crimson)]' : ''
                            }`}
                          >
                            <SpoilerRevealTitle
                              safeText={crystal.spoilerSafeName ?? realTitle}
                              realText={realTitle}
                              itemLabel={`l'Cie Crystal #${crystal.number}`}
                            />
                          </h3>
                          <CrystalDossierBody crystal={crystal} />
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>

        {/* TAB 2: 22 PERMANENT EIDOLONS */}
        <div
          role="tabpanel"
          id="collectibles-panel-eidolons"
          aria-labelledby="collectibles-tab-eidolons"
          hidden={activeTab !== 'eidolons'}
          className="space-y-4"
        >
          {activeTab === 'eidolons' && (
            <>
              <div className="t0-callout-crimson space-y-1.5 p-3.5 text-xs leading-relaxed text-[var(--text-primary)]">
                <p className="inline-flex items-center gap-1.5 font-bold text-[var(--accent-crimson-strong)]">
                  <Flame className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>22 Permanent Eidolons · Scripted Bahamut ZERO &amp; No Siren Class</span>
                </p>
                <p>{BAHAMUT_ZERO_NOTE}</p>
              </div>

              <section className="t0-dossier space-y-3 p-4">
                <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center">
                  <div className="relative flex-1">
                    <Search
                      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                      aria-hidden="true"
                    />
                    <label htmlFor={eidolonSearchId} className="sr-only">
                      Search Eidolons
                    </label>
                    <input
                      id={eidolonSearchId}
                      type="search"
                      value={eidolonQuery}
                      onChange={(e) => setEidolonQuery(e.target.value)}
                      placeholder="Search Eidolon name, class, mission, trial, Special Order, or difficulty…"
                      className="t0-control w-full py-2.5 pl-9 pr-3 text-sm"
                    />
                  </div>
                  {eidolonQuery && (
                    <button
                      type="button"
                      onClick={() => setEidolonQuery('')}
                      className="t0-btn-ghost t0-touch inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Clear</span>
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter Eidolons by class">
                    <button
                      type="button"
                      aria-pressed={eidolonClass === 'all'}
                      onClick={() => setEidolonClass('all')}
                      className={`t0-touch px-3 py-2 text-xs font-semibold ${
                        eidolonClass === 'all' ? 't0-btn-active' : 't0-btn-ghost'
                      }`}
                    >
                      All ({EIDOLONS.length})
                    </button>
                    {EIDOLON_CLASSES.map((cls) => (
                      <button
                        key={cls}
                        type="button"
                        aria-pressed={eidolonClass === cls}
                        onClick={() => setEidolonClass(cls)}
                        className={`t0-touch px-3 py-2 text-xs font-semibold ${
                          eidolonClass === cls ? 't0-btn-active' : 't0-btn-ghost'
                        }`}
                      >
                        {cls} ({eidolonClassCounts[cls]})
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    aria-pressed={eidolonNgOnly}
                    onClick={() => setEidolonNgOnly((prev) => !prev)}
                    className={`t0-touch px-3 py-2 text-xs font-semibold ${
                      eidolonNgOnly ? 't0-btn-active' : 't0-btn-ghost'
                    }`}
                  >
                    NG+ Only ({ngPlusEidolonCount})
                  </button>

                  <button
                    type="button"
                    aria-pressed={eidolonHideForged}
                    onClick={() => setEidolonHideForged((prev) => !prev)}
                    className={`t0-touch px-3 py-2 text-xs font-semibold ${
                      eidolonHideForged ? 't0-btn-active' : 't0-btn-ghost'
                    }`}
                  >
                    Hide Forged
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                  <span>
                    Showing{' '}
                    <strong className="text-[var(--text-primary)]">{visibleEidolons.length}</strong>{' '}
                    of {EIDOLONS.length} Eidolons ·{' '}
                    <span className="font-mono font-semibold text-[var(--accent-crimson-strong)]">
                      {summary.eidolonsDone}/{summary.eidolonsTotal} forged
                    </span>
                  </span>
                  {(eidolonClass !== 'all' ||
                    eidolonNgOnly ||
                    eidolonHideForged ||
                    eidolonQuery.length > 0) && (
                    <button
                      type="button"
                      onClick={() => {
                        setEidolonClass('all');
                        setEidolonNgOnly(false);
                        setEidolonHideForged(false);
                        setEidolonQuery('');
                      }}
                      className="t0-btn-ghost t0-touch inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Reset Filters</span>
                    </button>
                  )}
                </div>
              </section>

              {visibleEidolons.length === 0 ? (
                <div className="t0-dossier p-6 text-center text-sm text-[var(--text-secondary)]">
                  No Eidolons match your current filters.
                </div>
              ) : (
                <div className="grid gap-3 md:grid-cols-2">
                  {visibleEidolons.map((eidolon) => {
                    const checked = isChecked(eidolon.id);
                    const safeName = cleanSpoilerText(eidolon.name, spoilerSafe);
                    return (
                      <article
                        key={eidolon.id}
                        id={eidolon.id}
                        tabIndex={-1}
                        className={`t0-dossier scroll-mt-36 flex items-start gap-3 p-3.5 focus:outline-none sm:p-4 ${
                          checked ? 'border-l-[3px] border-l-[var(--accent-crystal)]' : ''
                        }`}
                      >
                        <T0Checkbox
                          checked={checked}
                          onChange={() => toggleChecked(eidolon.id)}
                          ariaLabel={`Mark Eidolon #${eidolon.number} ${safeName} forged`}
                        />
                        <div className="min-w-0 flex-1 space-y-2">
                          <h3
                            className={`font-codex text-base font-bold text-[var(--text-primary)] ${
                              checked ? 'line-through decoration-[var(--accent-crimson)]' : ''
                            }`}
                          >
                            <span className="mr-1.5 font-mono text-xs text-[var(--text-muted)]">
                              #{String(eidolon.number).padStart(2, '0')}
                            </span>
                            <SpoilerText text={eidolon.name} />
                          </h3>
                          <EidolonDossierBody eidolon={eidolon} />
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>

        {/* TAB 3: 8 ENDGAME MILESTONES + TOWER OF AGITO (LV. 128) */}
        <div
          role="tabpanel"
          id="collectibles-panel-endgame"
          aria-labelledby="collectibles-tab-endgame"
          hidden={activeTab !== 'endgame'}
          className="space-y-5"
        >
          {activeTab === 'endgame' && (
            <>
              <div className="t0-dossier flex flex-wrap items-center justify-between gap-2.5 p-3.5">
                <div className="space-y-0.5">
                  <p className="font-codex text-sm font-bold text-[var(--text-primary)]">
                    8 Major Endgame &amp; Side-System Milestones
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">
                    {summary.endgameDone} of {summary.endgameTotal} milestones cleared
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => scrollAndFocusElement('tower-of-agito')}
                    className="t0-btn-ghost t0-touch inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold"
                  >
                    <Swords className="h-3.5 w-3.5 text-[var(--accent-crimson-strong)]" aria-hidden="true" />
                    <span>Jump to Tower of Agito (Lv. 128)</span>
                  </button>
                  <button
                    type="button"
                    aria-pressed={endgameHideCompleted}
                    onClick={() => setEndgameHideCompleted((prev) => !prev)}
                    className={`t0-touch px-3 py-2 text-xs font-semibold ${
                      endgameHideCompleted ? 't0-btn-active' : 't0-btn-ghost'
                    }`}
                  >
                    Hide Completed
                  </button>
                </div>
              </div>

              {visibleEndgame.length === 0 ? (
                <div className="t0-dossier p-6 text-center text-sm text-[var(--text-secondary)]">
                  All 8 Endgame Milestones are checked off.
                </div>
              ) : (
                <div className="space-y-3">
                  {visibleEndgame.map((milestone) => {
                    const checked = isChecked(milestone.id);
                    const safeAriaTitle = safeTitle(
                      milestone.title,
                      milestone.spoilerSafeTitle,
                      spoilerSafe,
                    );
                    return (
                      <article
                        key={milestone.id}
                        id={milestone.id}
                        tabIndex={-1}
                        className={`t0-dossier scroll-mt-36 flex items-start gap-3 p-4 focus:outline-none sm:p-5 ${
                          checked ? 'border-l-[3px] border-l-[var(--accent-crystal)]' : ''
                        }`}
                      >
                        <T0Checkbox
                          checked={checked}
                          onChange={() => toggleChecked(milestone.id)}
                          ariaLabel={`Mark endgame milestone ${safeAriaTitle} completed`}
                        />
                        <div className="min-w-0 flex-1 space-y-2.5">
                          <h3
                            className={`font-codex text-base font-bold text-[var(--text-primary)] ${
                              checked ? 'line-through decoration-[var(--accent-crimson)]' : ''
                            }`}
                          >
                            <SpoilerRevealTitle
                              safeText={milestone.spoilerSafeTitle}
                              realText={milestone.title}
                              itemLabel={safeAriaTitle}
                            />
                          </h3>
                          <EndgameDossierBody milestone={milestone} />
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}

              {/* Dedicated #tower-of-agito Tactical Section */}
              <section
                id="tower-of-agito"
                tabIndex={-1}
                aria-labelledby="tower-of-agito-heading"
                className="t0-dossier scroll-mt-36 space-y-4 border-l-[3px] border-l-[var(--accent-crimson)] p-4 focus:outline-none sm:p-5"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="t0-badge-crimson rounded-[2px] px-2 py-0.5 font-mono text-[11px] font-bold">
                      Fixed Lv. 128 · Agito Difficulty
                    </span>
                    <span className="t0-badge-brass rounded-[2px] px-2 py-0.5 text-[11px] font-bold">
                      Eibon Region · Airship Setzer Required
                    </span>
                    <span className="t0-badge-crystal rounded-[2px] px-2 py-0.5 text-[11px] font-semibold">
                      5×100 Endurance + Cosmic Malboro
                    </span>
                  </div>
                  <h3
                    id="tower-of-agito-heading"
                    className="inline-flex items-center gap-2 font-codex text-lg font-bold text-[var(--text-primary)]"
                  >
                    <Crown className="h-5 w-5 text-[var(--accent-crimson-strong)]" aria-hidden="true" />
                    <span>Tower of Agito — 6-Chamber Tactical Breakdown</span>
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    Bring Lv. 99 cadets stocked with Anima Lanterns or Phoenix Pinions (Reraise)
                    and upgraded Firaga BOM-II. You can save at the staircase Relic Terminals
                    between chambers.
                  </p>
                </div>

                {/* Critical Tower Pickups & Reward Pool Callouts */}
                <div className="grid gap-2.5 md:grid-cols-3">
                  <div className="t0-callout-crystal p-3 text-xs leading-relaxed text-[var(--text-primary)]">
                    <p className="font-bold text-[var(--accent-crystal-strong)]">
                      l&apos;Cie Tagisu&apos;s Crystal (#27)
                    </p>
                    <p className="mt-0.5 text-[var(--text-secondary)]">
                      Collected at the staircase save point immediately between the Third Chamber
                      (Glasya Labolas) and Fourth Chamber (Mushussu).
                    </p>
                  </div>

                  <div className="t0-callout-brass p-3 text-xs leading-relaxed text-[var(--text-primary)]">
                    <p className="font-bold text-[var(--accent-brass-strong)]">
                      Darksoul Swarm (Task Spoil)
                    </p>
                    <p className="mt-0.5 text-[var(--text-secondary)]">
                      Obtained inside the Tower (Chamber of Decision) — deliver 1× Darksoul Swarm to
                      the Armory Guildmaster in Ch. 7 FT2 for <em>Slayer&apos;s Spoils VII</em> →{' '}
                      <strong>Soul of Thamasa</strong> (All Magic +100).
                    </p>
                  </div>

                  <div className="t0-callout-crimson p-3 text-xs leading-relaxed text-[var(--text-primary)]">
                    <p className="font-bold text-[var(--accent-crimson-strong)]">
                      First Clear vs. Repeat Reward Pool
                    </p>
                    <p className="mt-0.5 text-[var(--text-secondary)]">
                      <strong>1st clear per playthrough:</strong> fixed{' '}
                      <strong>Agito Insignia</strong>. <strong>Repeat clears</strong> roll Grand
                      Bangle, Mog&apos;s Lucky Charm, Soul of Thamasa, Juggernaut Badge, Ribbon,
                      Adamant Armlet, Regal Crown, or Super Ribbon.
                    </p>
                  </div>
                </div>

                {/* 6-Chamber Table */}
                <div
                  tabIndex={0}
                  aria-label="Tower of Agito 6-chamber tactical table"
                  className="overflow-x-auto rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-inset)]"
                >
                  <table className="w-full min-w-[720px] border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                        <th scope="col" className="px-3 py-2">
                          Chamber
                        </th>
                        <th scope="col" className="px-3 py-2">
                          Enemies (Lv. 128)
                        </th>
                        <th scope="col" className="px-3 py-2">
                          Spawn Ramp
                        </th>
                        <th scope="col" className="px-3 py-2">
                          Safe Strategy
                        </th>
                        <th scope="col" className="px-3 py-2">
                          Stairwell Chest &amp; Key Pickups
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-subtle)]">
                      {TOWER_OF_AGITO_FLOORS.map((floor) => (
                        <tr
                          key={floor.chamber}
                          className={
                            floor.keyPickup ? 'bg-[var(--accent-brass-soft)]' : undefined
                          }
                        >
                          <td className="whitespace-nowrap px-3 py-2.5 font-mono font-bold text-[var(--text-primary)]">
                            <div>Chamber {floor.chamber}</div>
                            <div className="font-sans text-[11px] font-medium text-[var(--text-muted)]">
                              {floor.name}
                            </div>
                          </td>
                          <td className="px-3 py-2.5 font-semibold text-[var(--accent-crimson-strong)]">
                            {floor.mandatoryEnemies}
                            <div className="font-mono text-[10px] text-[var(--text-muted)]">
                              Lv. {floor.enemyLevel}
                            </div>
                          </td>
                          <td className="px-3 py-2.5 text-[var(--text-secondary)]">
                            {floor.spawnNotes}
                          </td>
                          <td className="px-3 py-2.5 leading-relaxed text-[var(--text-primary)]">
                            {floor.safeStrategy}
                          </td>
                          <td className="space-y-1.5 px-3 py-2.5 text-[var(--text-secondary)]">
                            <div>{floor.stairwellChest}</div>
                            {floor.keyPickup && (
                              <span className="t0-badge-crystal inline-block rounded-[2px] px-2 py-0.5 font-semibold">
                                Key Pickup: {floor.keyPickup}
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </>
          )}
        </div>

        {/* TAB 4: CHOCOBO BREEDING, KNOWING TAGS & HD SOLO SPP LADDER */}
        <div
          role="tabpanel"
          id="collectibles-panel-systems"
          aria-labelledby="collectibles-tab-systems"
          hidden={activeTab !== 'systems'}
          className="space-y-5"
        >
          {activeTab === 'systems' && (
            <>
              {/* Quick Sub-Dossier Jump Bar */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollAndFocusElement('chocobo-breeding')}
                  className="t0-btn-ghost t0-touch inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold"
                >
                  <Bird className="h-3.5 w-3.5 text-[var(--accent-brass-strong)]" aria-hidden="true" />
                  <span>Chocobo Breeding (17 Routes)</span>
                </button>
                <button
                  type="button"
                  onClick={() => scrollAndFocusElement('knowing-tags')}
                  className="t0-btn-ghost t0-touch inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold"
                >
                  <Tag className="h-3.5 w-3.5 text-[var(--accent-steel-strong)]" aria-hidden="true" />
                  <span>Knowing Tags (7 Tiers)</span>
                </button>
                <button
                  type="button"
                  onClick={() => scrollAndFocusElement('spp-ladder')}
                  className="t0-btn-ghost t0-touch inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold"
                >
                  <Award className="h-3.5 w-3.5 text-[var(--accent-crimson-strong)]" aria-hidden="true" />
                  <span>HD Solo SPP Ladder (9 Ranks)</span>
                </button>
              </div>

              {/* SUB-DOSSIER 1: #chocobo-breeding */}
              <section
                id="chocobo-breeding"
                tabIndex={-1}
                aria-labelledby="chocobo-breeding-heading"
                className="t0-dossier scroll-mt-36 space-y-4 border-l-[3px] border-l-[var(--accent-brass)] p-4 focus:outline-none sm:p-5"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="t0-badge-brass rounded-[2px] px-2 py-0.5 font-mono text-[11px] font-bold">
                      Opens Ch. 2 FT3
                    </span>
                    <span className="t0-badge-crimson rounded-[2px] px-2 py-0.5 font-mono text-[11px] font-bold">
                      6h Free Time Per Cycle
                    </span>
                    <span className="t0-badge-crystal rounded-[2px] px-2 py-0.5 text-[11px] font-semibold">
                      Master Chocobo Chain
                    </span>
                  </div>
                  <h3
                    id="chocobo-breeding-heading"
                    className="inline-flex items-center gap-2 font-codex text-lg font-bold text-[var(--text-primary)]"
                  >
                    <Bird className="h-5 w-5 text-[var(--accent-brass-strong)]" aria-hidden="true" />
                    <span>Akademeia Chocobo Ranch &amp; Master Chocobo Breeding</span>
                  </h3>
                </div>

                <div className="grid gap-2.5 md:grid-cols-2">
                  <div className="t0-callout-crimson p-3 text-xs leading-relaxed text-[var(--text-primary)]">
                    <p className="font-bold text-[var(--accent-crimson-strong)]">
                      Strict 6-Hour Free Time Clock Rule
                    </p>
                    <p className="mt-0.5 text-[var(--text-secondary)]">
                      Every breeding clutch requires <strong>6 hours of Akademeia Free Time</strong>{' '}
                      to elapse (4h to view hatchlings + 2h to collect usable adults). Advancing
                      story missions, idle real time, and skipping to Mission Day count as{' '}
                      <strong>0h</strong>. Parents and greens are consumed immediately, and
                      offspring are locked at confirmation.
                    </p>
                  </div>

                  <div className="t0-callout-crystal p-3 text-xs leading-relaxed text-[var(--text-primary)]">
                    <p className="font-bold text-[var(--accent-crystal-strong)]">
                      Cleanest Master Chocobo Chain
                    </p>
                    <ol className="mt-1 list-decimal space-y-0.5 pl-4 text-[var(--text-secondary)]">
                      <li>
                        Capture male &amp; female <strong>Evasive</strong> Chocobos on the world map.
                      </li>
                      <li>
                        <strong>Evasive + Evasive + Reagan Greens</strong> →{' '}
                        <strong className="text-[var(--text-primary)]">Stealth</strong> pair.
                      </li>
                      <li>
                        <strong>Stealth + Stealth + Sylkis Greens</strong> →{' '}
                        <strong className="text-[var(--text-primary)]">Ninja</strong> pair.
                      </li>
                      <li>
                        <strong>Ninja + Ninja (or Knight + Ninja) + Sylkis Greens</strong> →{' '}
                        <strong className="text-[var(--accent-crystal-strong)]">
                          Master Chocobo
                        </strong>
                        .
                      </li>
                    </ol>
                  </div>
                </div>

                {/* All 17 Breeding Routes */}
                <div className="space-y-2">
                  <h4 className="font-codex text-sm font-bold text-[var(--accent-brass-strong)]">
                    All {CHOCOBO_BREEDING_ROUTES.length} Chocobo Breeding Routes
                  </h4>
                  <div
                    tabIndex={0}
                    aria-label="Chocobo breeding routes table"
                    className="overflow-x-auto rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-inset)]"
                  >
                    <table className="w-full min-w-[580px] border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                          <th scope="col" className="px-3 py-2">
                            Offspring Type
                          </th>
                          <th scope="col" className="px-3 py-2">
                            Parent Pair
                          </th>
                          <th scope="col" className="px-3 py-2">
                            Required Green
                          </th>
                          <th scope="col" className="px-3 py-2">
                            Notes
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--border-subtle)]">
                        {CHOCOBO_BREEDING_ROUTES.map((route) => (
                          <tr
                            key={`${route.result}-${route.parents}`}
                            className={
                              route.recommendedForMaster
                                ? 'bg-[var(--accent-crystal-soft)]'
                                : undefined
                            }
                          >
                            <td className="whitespace-nowrap px-3 py-2 font-semibold text-[var(--text-primary)]">
                              <span>{route.result}</span>
                              {route.recommendedForMaster && (
                                <span className="t0-badge-crystal ml-2 rounded-[2px] px-1.5 py-0.5 font-mono text-[10px] font-bold">
                                  Master Chain
                                </span>
                              )}
                            </td>
                            <td className="px-3 py-2 text-[var(--text-secondary)]">
                              {route.parents}
                            </td>
                            <td className="whitespace-nowrap px-3 py-2 font-semibold text-[var(--accent-brass-strong)]">
                              {route.requiredGreen} Greens
                            </td>
                            <td className="px-3 py-2 text-[var(--text-secondary)]">
                              {route.notes ?? '—'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* All 9 Chocobo Greens */}
                <div className="space-y-2 border-t border-[var(--border-subtle)] pt-3">
                  <h4 className="font-codex text-sm font-bold text-[var(--accent-brass-strong)]">
                    All {CHOCOBO_GREENS.length} Breeding Greens &amp; Sources
                  </h4>
                  <div
                    tabIndex={0}
                    aria-label="Chocobo greens reference table"
                    className="overflow-x-auto rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-inset)]"
                  >
                    <table className="w-full min-w-[560px] border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                          <th scope="col" className="px-3 py-2">
                            Green
                          </th>
                          <th scope="col" className="px-3 py-2">
                            Breeding Effect
                          </th>
                          <th scope="col" className="px-3 py-2">
                            Notable Source
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--border-subtle)]">
                        {CHOCOBO_GREENS.map((green) => (
                          <tr key={green.name}>
                            <td className="whitespace-nowrap px-3 py-2 font-semibold text-[var(--text-primary)]">
                              {green.name}
                            </td>
                            <td className="px-3 py-2 text-[var(--text-secondary)]">
                              {green.effect}
                            </td>
                            <td className="px-3 py-2 text-[var(--accent-crystal-strong)]">
                              {green.notableSource ?? 'Overworld pickups, tasks & mission drops'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>

              {/* SUB-DOSSIER 2: #knowing-tags */}
              <section
                id="knowing-tags"
                tabIndex={-1}
                aria-labelledby="knowing-tags-heading"
                className="t0-dossier scroll-mt-36 space-y-4 border-l-[3px] border-l-[var(--accent-steel)] p-4 focus:outline-none sm:p-5"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="t0-badge-steel rounded-[2px] px-2 py-0.5 font-mono text-[11px] font-bold">
                      Repeatable Pickups
                    </span>
                    <span className="t0-badge-brass rounded-[2px] px-2 py-0.5 text-[11px] font-semibold">
                      Class Eight Moogle · Entrance
                    </span>
                    <span className="t0-badge-muted rounded-[2px] px-2 py-0.5 text-[11px]">
                      {KNOWING_TAG_GUIDE.turnInWindow}
                    </span>
                  </div>
                  <h3
                    id="knowing-tags-heading"
                    className="inline-flex items-center gap-2 font-codex text-lg font-bold text-[var(--text-primary)]"
                  >
                    <Tag className="h-5 w-5 text-[var(--accent-steel-strong)]" aria-hidden="true" />
                    <span>Knowing Tags — Repeatable Model &amp; Single-Transaction Tiers</span>
                  </h3>
                </div>

                <div className="t0-callout-steel space-y-1 p-3.5 text-xs leading-relaxed text-[var(--text-primary)]">
                  <p className="font-bold text-[var(--accent-steel-strong)]">
                    {KNOWING_TAG_GUIDE.headline}
                  </p>
                  <p>{KNOWING_TAG_GUIDE.summary}</p>
                </div>

                <div className="grid gap-2.5 md:grid-cols-2">
                  <div className="t0-inset p-3 text-xs">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                      Turn-In Contact
                    </p>
                    <p className="mt-0.5 font-bold text-[var(--text-primary)]">
                      {KNOWING_TAG_GUIDE.turnInNpc}
                    </p>
                    <p className="mt-1 text-[var(--text-secondary)]">
                      {KNOWING_TAG_GUIDE.turnInWindow}
                    </p>
                  </div>

                  <div className="t0-callout-brass p-3 text-xs leading-relaxed text-[var(--text-primary)]">
                    <p className="font-bold text-[var(--accent-brass-strong)]">
                      Single-Transaction Reward Rule
                    </p>
                    <p className="mt-0.5 text-[var(--text-secondary)]">
                      {KNOWING_TAG_GUIDE.tradeRule}
                    </p>
                  </div>
                </div>

                {/* Trophy Thresholds & Fast Farm Routes */}
                <div className="grid gap-3 md:grid-cols-2">
                  <div className="t0-inset space-y-2 p-3">
                    <h4 className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent-brass-strong)]">
                      <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>5 &amp; 25 Tag Achievement Tips</span>
                    </h4>
                    <ul className="space-y-2 text-xs text-[var(--text-secondary)]">
                      {KNOWING_TAG_GUIDE.trophyThresholds.map((th) => (
                        <li key={th.count}>
                          <span className="t0-badge-brass mr-1.5 rounded-[2px] px-1.5 py-0.5 font-mono text-[10px] font-bold">
                            {th.count} Tags
                          </span>
                          <strong className="text-[var(--text-primary)]">{th.name}: </strong>
                          {th.notes}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="t0-inset space-y-2 p-3">
                    <h4 className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent-crystal-strong)]">
                      Fast Repeatable Farm Routes
                    </h4>
                    <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {KNOWING_TAG_GUIDE.repeatableFarmRoutes.map((route, idx) => (
                        <li key={idx}>{route}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* 7 Single-Transaction Reward Tiers Table */}
                <div className="space-y-2">
                  <h4 className="font-codex text-sm font-bold text-[var(--accent-steel-strong)]">
                    All {KNOWING_TAG_GUIDE.rewardTiers.length} Single-Transaction Turn-In Tiers
                  </h4>
                  <div
                    tabIndex={0}
                    aria-label="Knowing Tag single-transaction reward tiers table"
                    className="overflow-x-auto rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-inset)]"
                  >
                    <table className="w-full min-w-[360px] border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                          <th scope="col" className="px-3 py-2">
                            Tags Turned In (Single Trade)
                          </th>
                          <th scope="col" className="px-3 py-2">
                            Reward Granted
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--border-subtle)]">
                        {KNOWING_TAG_GUIDE.rewardTiers.map((tier) => (
                          <tr key={tier.quantity}>
                            <td className="px-3 py-2 font-mono font-bold text-[var(--text-primary)]">
                              {tier.quantity}
                            </td>
                            <td className="px-3 py-2 font-semibold text-[var(--accent-crystal-strong)]">
                              {tier.reward}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>

              {/* SUB-DOSSIER 3: #spp-ladder */}
              <section
                id="spp-ladder"
                tabIndex={-1}
                aria-labelledby="spp-ladder-heading"
                className="t0-dossier scroll-mt-36 space-y-4 border-l-[3px] border-l-[var(--accent-crimson)] p-4 focus:outline-none sm:p-5"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="t0-badge-crimson rounded-[2px] px-2 py-0.5 font-mono text-[11px] font-bold">
                      HD Solo AI Support
                    </span>
                    <span className="t0-badge-brass rounded-[2px] px-2 py-0.5 font-mono text-[11px] font-bold">
                      120k God SP Crystal
                    </span>
                    <span className="t0-badge-crystal rounded-[2px] px-2 py-0.5 font-mono text-[11px] font-bold">
                      150k Ultima Spell
                    </span>
                  </div>
                  <h3
                    id="spp-ladder-heading"
                    className="inline-flex items-center gap-2 font-codex text-lg font-bold text-[var(--text-primary)]"
                  >
                    <Sparkles className="h-5 w-5 text-[var(--accent-crimson-strong)]" aria-hidden="true" />
                    <span>HD Solo SPP Farming &amp; 9-Tier Rank Ladder</span>
                  </h3>
                </div>

                <div className="grid gap-2.5 md:grid-cols-2">
                  <div className="t0-callout-crimson p-3 text-xs leading-relaxed text-[var(--text-primary)]">
                    <p className="inline-flex items-center gap-1.5 font-bold text-[var(--accent-crimson-strong)]">
                      <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Solo Cadet Farming &amp; Safe SPP Banking</span>
                    </p>
                    <p className="mt-1 text-[var(--text-secondary)]">
                      Enable <strong>Backup from Akademeia / SP Support</strong> in Options and farm
                      on <strong>Cadet difficulty</strong> (SPP rates do not scale with difficulty).
                      Support Personnel bank their SPP only when departing alive or at a safe point
                      — if a Support ally dies, their unbanked SPP is lost. Lifetime SPP counts{' '}
                      <strong>both current and previously spent SPP</strong>.
                    </p>
                  </div>

                  <div className="t0-callout-brass p-3 text-xs leading-relaxed text-[var(--text-primary)]">
                    <p className="font-bold text-[var(--accent-brass-strong)]">
                      Fastest Solo Farming Missions
                    </p>
                    <ul className="mt-1 list-disc space-y-1 pl-4 text-[var(--text-secondary)]">
                      <li>
                        <strong>Early:</strong> Replay <em>Operation Reconquista</em> (Aqvi second
                        area) and leave the 5 dropped Phantoma unharvested so troops respawn
                        continuously.
                      </li>
                      <li>
                        <strong>Best Mature / AFK:</strong> Replay <em>The Reclamation of Eibon</em>{' '}
                        (Toguagh Main Street endless 3-soldier spawn); once{' '}
                        <strong>40,000 SPP (Marshal — SP Cape)</strong> unlocks Auto-Protect +
                        Auto-Regen, hold a safe corner while AI Support clears waves.
                      </li>
                    </ul>
                  </div>
                </div>

                {/* All 9 SPP Rank Milestones */}
                <div className="space-y-2">
                  <h4 className="font-codex text-sm font-bold text-[var(--accent-crimson-strong)]">
                    All {SPP_RANK_LADDER.length} HD Lifetime SPP Milestones (10k Knight → 150k Ultima)
                  </h4>
                  <div
                    tabIndex={0}
                    aria-label="HD Solo SPP rank milestones table"
                    className="overflow-x-auto rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-inset)]"
                  >
                    <table className="w-full min-w-[680px] border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                          <th scope="col" className="px-3 py-2">
                            HD Lifetime SPP
                          </th>
                          <th scope="col" className="px-3 py-2">
                            Rank / Milestone
                          </th>
                          <th scope="col" className="px-3 py-2">
                            Reward
                          </th>
                          <th scope="col" className="px-3 py-2">
                            Effects &amp; Notes
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--border-subtle)]">
                        {SPP_RANK_LADDER.map((tier) => {
                          const isTopTier = tier.lifetimeSpp >= 120000;
                          return (
                            <tr
                              key={tier.lifetimeSpp}
                              className={
                                isTopTier ? 'bg-[var(--accent-crimson-soft)]' : undefined
                              }
                            >
                              <td className="whitespace-nowrap px-3 py-2.5 font-mono font-bold tabular-nums text-[var(--accent-brass-strong)]">
                                <div>{tier.lifetimeSpp.toLocaleString()} SPP</div>
                                {tier.pspComparisonSpp !== undefined && (
                                  <div className="text-[10px] font-normal text-[var(--text-muted)]">
                                    PSP: {tier.pspComparisonSpp.toLocaleString()}
                                  </div>
                                )}
                              </td>
                              <td className="whitespace-nowrap px-3 py-2.5 font-bold text-[var(--text-primary)]">
                                {tier.rank}
                              </td>
                              <td className="px-3 py-2.5">
                                <div className="font-semibold text-[var(--accent-crystal-strong)]">
                                  {tier.reward}
                                </div>
                                <div className="text-[10px] text-[var(--text-muted)]">
                                  {tier.replacesPreviousAccessory
                                    ? 'Upgrades previous SP accessory'
                                    : 'Permanent Altocrystarium unlock'}
                                </div>
                              </td>
                              <td className="px-3 py-2.5 leading-relaxed text-[var(--text-secondary)]">
                                {tier.effects}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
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
        noteKey="collectibles-notes"
        label="Crystals, Eidolons & Endgame Field Notes"
        placeholder="Track remaining l'Cie Crystals, Setzer stops, Chocobo hatch counts, Tower of Agito prep, or lifetime SPP milestones…"
      />
    </div>
  );
}
