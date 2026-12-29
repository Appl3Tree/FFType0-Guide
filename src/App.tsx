import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType,
} from 'react';
import {
  Archive,
  Cloud,
  Eye,
  EyeOff,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { CHAPTER_META } from './data/chapterMeta';
import { getPlaystyleSummary, getProgressSummary } from './data/progressIds';
import { useGuideProgress } from './hooks/useGuideProgress';
import { Type0EmblemMark } from './components/ui/GameEmblem';
import { PlaystyleSelector } from './components/ui/PlaystyleSelector';
import {
  AgitoMedalIcon,
  AkademeiaClockIcon,
  ClassZeroBladeCardIcon,
  LcieCrystalBrandIcon,
  OrienceCogWatermark,
  PhantomaShardIcon,
  RubicusCodexIcon,
  Type0TargetCursor,
  VermilionBirdIcon,
} from './components/ui/GameIcons';
import { lockBodyScroll, ModalShell } from './components/ui/ModalShell';
import { TacticalSortieMeter } from './components/ui/TacticalSortieMeter';
import { ModalErrorBoundary, ViewBoundary } from './components/ui/ViewBoundary';
import type { NavigationRequest } from './components/ui/tabListNav';
import { CommandHubView } from './components/views/CommandHubView';
import type { ActiveView, SearchResultItem } from './types/guide';

const CampaignWalkthroughView = lazy(() =>
  import('./components/views/CampaignWalkthroughView').then((m) => ({
    default: m.CampaignWalkthroughView,
  })),
);
const FreeTimePlannerView = lazy(() =>
  import('./components/views/FreeTimePlannerView').then((m) => ({
    default: m.FreeTimePlannerView,
  })),
);
const CrystalsEidolonsView = lazy(() =>
  import('./components/views/CrystalsEidolonsView').then((m) => ({
    default: m.CrystalsEidolonsView,
  })),
);
const RubicusBestiaryView = lazy(() =>
  import('./components/views/RubicusBestiaryView').then((m) => ({
    default: m.RubicusBestiaryView,
  })),
);
const ArsenalAndShopsView = lazy(() =>
  import('./components/views/ArsenalAndShopsView').then((m) => ({
    default: m.ArsenalAndShopsView,
  })),
);
const TrophiesView = lazy(() =>
  import('./components/views/TrophiesView').then((m) => ({
    default: m.TrophiesView,
  })),
);

const CommandPalette = lazy(() =>
  import('./components/ui/CommandPalette').then((m) => ({ default: m.CommandPalette })),
);
const AuthSyncModal = lazy(() =>
  import('./components/ui/AuthSyncModal').then((m) => ({ default: m.AuthSyncModal })),
);
const BackupModal = lazy(() =>
  import('./components/ui/BackupModal').then((m) => ({ default: m.BackupModal })),
);
const SyncConflictModal = lazy(() =>
  import('./components/ui/SyncConflictModal').then((m) => ({ default: m.SyncConflictModal })),
);

type OverlayKind = 'none' | 'drawer' | 'search' | 'auth' | 'backup';

const NAV_SECTIONS: readonly {
  id: ActiveView;
  label: string;
  shortLabel: string;
  code: string;
  icon: ComponentType<{ className?: string }>;
}[] = [
  {
    id: 'hub',
    label: 'Command Hub',
    shortLabel: 'Command Hub',
    code: '00',
    icon: VermilionBirdIcon,
  },
  {
    id: 'walkthrough',
    label: 'Campaign Walkthrough',
    shortLabel: 'Walkthrough',
    code: '01',
    icon: ClassZeroBladeCardIcon,
  },
  {
    id: 'freetime',
    label: 'Free Time, Trials & Tasks',
    shortLabel: 'Free Time & Trials',
    code: '02',
    icon: AkademeiaClockIcon,
  },
  {
    id: 'collectibles',
    label: "l'Cie Crystals & Eidolons",
    shortLabel: 'Crystals & Eidolons',
    code: '03',
    icon: LcieCrystalBrandIcon,
  },
  {
    id: 'bestiary',
    label: 'Rubicus Bestiary',
    shortLabel: 'Rubicus Bestiary',
    code: '04',
    icon: RubicusCodexIcon,
  },
  {
    id: 'arsenal',
    label: 'Arsenal, Magic & Shops',
    shortLabel: 'Arsenal & Shops',
    code: '05',
    icon: PhantomaShardIcon,
  },
  {
    id: 'trophies',
    label: 'Trophies & Editions',
    shortLabel: 'Trophies',
    code: '06',
    icon: AgitoMedalIcon,
  },
];

const DRAWER_FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

function ViewLoadingFallback({ label }: { label: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="t0-dossier flex min-h-[240px] flex-col items-center justify-center gap-2 p-8 text-center"
    >
      <Type0EmblemMark size={42} />
      <p className="font-codex text-base font-bold tracking-wide text-[var(--text-primary)]">
        Opening {label}…
      </p>
      <p className="font-mono text-xs text-[var(--text-muted)]">
        Retrieving Dominion Rubrum dossier
      </p>
    </div>
  );
}

function ModalLoadingFallback({
  title,
  onClose,
  closeDisabled = false,
}: {
  title: string;
  onClose: () => void;
  closeDisabled?: boolean;
}) {
  return (
    <ModalShell
      open={true}
      onClose={onClose}
      closeDisabled={closeDisabled}
      shouldRestoreFocus={() => false}
      title={title}
      maxWidthClass="max-w-md"
    >
      <p role="status" className="py-6 text-center text-sm text-[var(--text-secondary)]">
        Loading…
      </p>
    </ModalShell>
  );
}

function getSyncPillLabel(status: string, signedIn: boolean): string {
  if (!signedIn) return 'Save & Sync';
  switch (status) {
    case 'saving':
      return 'Saving…';
    case 'loading-cloud':
      return 'Checking…';
    case 'error':
      return 'Sync Paused';
    case 'conflict':
      return 'Resolve Sync';
    case 'saved':
      return 'Synced';
    default:
      return 'Save & Sync';
  }
}

export function App() {
  const {
    state,
    playstyle,
    user,
    syncStatus,
    conflict,
    setSpoilerSafe,
    setTheme,
    setPlaystyle,
    setActiveChapter,
    signOut,
  } = useGuideProgress();

  const [activeView, setActiveView] = useState<ActiveView>('hub');
  const [activeOverlay, setActiveOverlay] = useState<OverlayKind>('none');
  const [pendingNav, setPendingNav] = useState<NavigationRequest | null>(null);

  const navNonceRef = useRef(0);
  const mainRef = useRef<HTMLElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const drawerTriggerRef = useRef<HTMLButtonElement | null>(null);
  const overlayReturnFocusRef = useRef<HTMLElement | null>(null);
  const skipOverlayFocusRestoreRef = useRef(false);
  const activeOverlayRef = useRef<OverlayKind>('none');
  const prevEffectiveOverlayRef = useRef<OverlayKind | 'conflict'>('none');

  const summary = useMemo(
    () => getProgressSummary(state.checked, state.preferences.platform),
    [state.checked, state.preferences.platform],
  );

  const playstyleSummary = useMemo(
    () => getPlaystyleSummary(state.checked, playstyle, state.preferences.platform),
    [state.checked, playstyle, state.preferences.platform],
  );

  const effectiveOverlay: OverlayKind | 'conflict' = conflict ? 'conflict' : activeOverlay;

  useEffect(() => {
    activeOverlayRef.current = activeOverlay;
  }, [activeOverlay]);

  // Clear any underlying modal/drawer when a cloud conflict preempts overlays so it never reopens on close.
  useEffect(() => {
    if (conflict) {
      if (
        activeOverlayRef.current === 'none' &&
        !overlayReturnFocusRef.current &&
        document.activeElement instanceof HTMLElement &&
        document.activeElement !== document.body
      ) {
        overlayReturnFocusRef.current = document.activeElement;
      }
      setActiveOverlay('none');
    }
  }, [conflict]);

  const openOverlay = useCallback((kind: Exclude<OverlayKind, 'none'>) => {
    if (
      activeOverlayRef.current === 'none' &&
      document.activeElement instanceof HTMLElement &&
      document.activeElement !== document.body
    ) {
      overlayReturnFocusRef.current = document.activeElement;
    } else if (kind === 'drawer' && !overlayReturnFocusRef.current) {
      overlayReturnFocusRef.current = drawerTriggerRef.current;
    }
    skipOverlayFocusRestoreRef.current = false;
    setActiveOverlay(kind);
  }, []);

  const closeOverlay = useCallback((options?: { skipFocusRestore?: boolean }) => {
    if (options?.skipFocusRestore) {
      skipOverlayFocusRestoreRef.current = true;
    }
    setActiveOverlay('none');
  }, []);

  // Restore focus after <aside>/<header>/<main> are no longer inert.
  useEffect(() => {
    const prev = prevEffectiveOverlayRef.current;
    prevEffectiveOverlayRef.current = effectiveOverlay;
    if (prev !== 'none' && effectiveOverlay === 'none') {
      const skip = skipOverlayFocusRestoreRef.current;
      skipOverlayFocusRestoreRef.current = false;
      const target = overlayReturnFocusRef.current;
      overlayReturnFocusRef.current = null;
      if (skip) return;

      if (
        target &&
        target.isConnected &&
        target.getClientRects().length > 0 &&
        !target.closest('[inert]')
      ) {
        target.focus();
      } else {
        const activeRailBtn = document.querySelector<HTMLElement>(
          '.t0-rail-item[aria-current="page"]',
        );
        if (activeRailBtn && activeRailBtn.getClientRects().length > 0) {
          activeRailBtn.focus();
        } else {
          mainRef.current?.focus({ preventScroll: true });
        }
      }
    }
  }, [effectiveOverlay]);

  // Global Ctrl+K / Cmd+K search shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.isComposing || conflict) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (activeOverlayRef.current === 'search') {
          closeOverlay();
        } else {
          openOverlay('search');
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [conflict, openOverlay, closeOverlay]);

  // Auto-close mobile Tactical Drawer if viewport widens to lg+
  useEffect(() => {
    if (effectiveOverlay !== 'drawer' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(min-width: 1024px)');
    if (mq.matches) {
      closeOverlay();
      return;
    }
    const handleChange = (e: MediaQueryListEvent) => {
      if (e.matches) closeOverlay();
    };
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, [effectiveOverlay, closeOverlay]);

  // Focus trap + ref-counted body scroll lock for mobile Tactical Drawer
  useEffect(() => {
    if (effectiveOverlay !== 'drawer') return;

    const releaseLock = lockBodyScroll();
    const drawerEl = drawerRef.current;
    if (drawerEl) {
      const first = drawerEl.querySelector<HTMLElement>(DRAWER_FOCUSABLE_SELECTOR);
      if (first) first.focus();
      else drawerEl.focus();
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.isComposing) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeOverlay();
        return;
      }
      if (e.key !== 'Tab') return;
      const el = drawerRef.current;
      if (!el) return;
      const items = Array.from(el.querySelectorAll<HTMLElement>(DRAWER_FOCUSABLE_SELECTOR)).filter(
        (node) => node.getClientRects().length > 0,
      );
      if (items.length === 0) {
        e.preventDefault();
        el.focus();
        return;
      }
      const first = items[0]!;
      const last = items[items.length - 1]!;
      const active = document.activeElement;
      if (!(active instanceof HTMLElement) || !el.contains(active)) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      releaseLock();
    };
  }, [effectiveOverlay, closeOverlay]);

  const focusMainContent = useCallback(() => {
    window.requestAnimationFrame(() => {
      mainRef.current?.focus({ preventScroll: true });
    });
  }, []);

  const navigateTo = useCallback(
    (view: ActiveView, chapter?: number, anchorId?: string) => {
      if (view === 'walkthrough' && chapter !== undefined) {
        setActiveChapter(chapter);
      }

      setActiveView(view);

      if (anchorId || chapter !== undefined) {
        navNonceRef.current += 1;
        setPendingNav({
          view,
          anchorId,
          chapter,
          nonce: navNonceRef.current,
        });
      } else {
        setPendingNav(null);
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    },
    [setActiveChapter],
  );

  const handleNavigateTarget = useCallback(
    (view: ActiveView, anchorId?: string) => {
      navigateTo(view, undefined, anchorId);
    },
    [navigateTo],
  );

  const handleSearchSelect = useCallback(
    (item: SearchResultItem) => {
      navigateTo(item.targetView, item.targetChapter, item.targetAnchorId);
    },
    [navigateTo],
  );

  const consumeNav = useCallback(() => {
    setPendingNav(null);
  }, []);

  const isDark = state.preferences.theme === 'dark';
  const spoilerSafe = state.preferences.spoilerSafe;

  return (
    <div className="t0-field-ground min-h-screen text-[var(--text-primary)] lg:flex">
      <a
        href="#t0-main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:inline-flex focus:min-h-[44px] focus:items-center focus:bg-[var(--vermilion)] focus:px-4 focus:py-2 focus:font-codex focus:text-sm focus:font-bold focus:text-[var(--accent-crimson-ink)]"
      >
        Skip to main content
      </a>

      {/* Persistent Left-Docked Vertical Akademeia Command Rail (lg+) */}
      <aside
        aria-label="Akademeia Command Rail"
        inert={effectiveOverlay !== 'none'}
        className="hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[274px] lg:shrink-0 lg:flex-col lg:border-r lg:border-t-[3px] lg:border-r-[var(--border-subtle)] lg:border-t-[var(--vermilion)] lg:bg-[var(--bg-rail)]"
      >
        {/* Hub Back-Link Bar */}
        <div className="border-b border-dashed border-[var(--border-dashed)] bg-[var(--bg-elevated)] px-3 py-2">
          <a
            href="https://appl3tree.github.io/FF-Guides/"
            className="t0-hub-link flex min-h-11 w-full items-center justify-between gap-2 px-3 py-2 text-sm"
          >
            <span>← All Guides</span>
            <span className="font-mono text-[10px] font-semibold text-[var(--text-muted)]">
              FF HUB
            </span>
          </a>
        </div>

        <div className="border-b-2 border-[var(--vermilion)] bg-[var(--emblem-paper)] px-3.5 py-3">
          <button
            type="button"
            onClick={() => navigateTo('hub')}
            className="t0-touch flex w-full items-center gap-2.5 text-left"
          >
            <Type0EmblemMark size={40} className="shrink-0" />
            <div className="min-w-0">
              <span className="flex items-center gap-1.5 font-codex text-lg font-bold leading-none text-[var(--text-primary)]">
                <span>FF TYPE-0 HD</span>
                <span
                  aria-hidden="true"
                  className="bg-[var(--vermilion)] px-1 py-0.5 text-[10px] font-bold leading-none text-white"
                >
                  零式
                </span>
              </span>
              <span className="mt-1 block font-mono text-[10px] font-bold uppercase tracking-widest text-[var(--accent-crimson-strong)]">
                Class Zero // Rubicus
              </span>
            </div>
          </button>
        </div>

        {/* Active Playstyle Switcher + Segmented Sortie Telemetry */}
        <div className="space-y-2.5 border-b border-dashed border-[var(--border-dashed)] px-3.5 py-3">
          <PlaystyleSelector value={playstyle} onChange={setPlaystyle} compact />

          <div className="space-y-1.5 pt-0.5">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-mono font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                {playstyleSummary.shortLabel}
              </span>
              <span className="font-mono font-bold tabular-nums text-[var(--accent-crimson-strong)]">
                {playstyleSummary.percent}% ({playstyleSummary.done}/{playstyleSummary.total})
              </span>
            </div>
            <TacticalSortieMeter
              value={playstyleSummary.percent}
              max={100}
              tone="crimson"
              segments={16}
              ariaLabel={`${playstyleSummary.label} progress: ${playstyleSummary.percent}%`}
            />
            <div className="flex items-center justify-between pt-0.5 text-[11px]">
              <span className="font-mono font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                Platform 100%
              </span>
              <span className="font-mono font-bold tabular-nums text-[var(--accent-brass-strong)]">
                {summary.achievementsDone}/{summary.achievementsTotal} ({summary.platformPercent}%)
              </span>
            </div>
            <TacticalSortieMeter
              value={summary.platformPercent}
              max={100}
              tone="brass"
              segments={16}
              ariaLabel={`Platform achievement progress: ${summary.platformPercent}%`}
            />
          </div>
        </div>

        {/* Primary Dossier Navigation — Slanted Crimson-Wipe Orience Command Strips */}
        <nav
          aria-label="Crimson Codex sections"
          className="flex-1 space-y-1 overflow-y-auto px-2 py-3"
        >
          {NAV_SECTIONS.map((sec) => {
            const Icon = sec.icon;
            const current = activeView === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                aria-current={current ? 'page' : undefined}
                onClick={() => navigateTo(sec.id)}
                className="t0-rail-item t0-touch flex w-full items-center gap-1.5 py-2 pl-2 pr-3.5 text-left text-[14.5px]"
              >
                <span className="t0-rail-code shrink-0">{sec.code}</span>
                <Icon className="h-[17px] w-[17px] shrink-0" aria-hidden="true" />
                <span className="min-w-0 flex-1 truncate">{sec.shortLabel}</span>
                <span className="t0-cursor-slot shrink-0">
                  <Type0TargetCursor active={current} className="h-3 w-4" />
                </span>
              </button>
            );
          })}

          <div className="mt-4 border-t border-dashed border-[var(--border-dashed)] pt-3">
            <p className="px-2 pb-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-[var(--accent-brass-strong)]">
              Quick Chapter Jump
            </p>
            <div className="grid grid-cols-2 gap-1.5 px-1">
              {CHAPTER_META.map((ch) => {
                const isCurrentCh =
                  activeView === 'walkthrough' && state.preferences.activeChapter === ch.chapter;
                return (
                <button
                  key={ch.chapter}
                  type="button"
                  aria-pressed={isCurrentCh}
                  aria-current={isCurrentCh ? 'true' : undefined}
                  onClick={() => navigateTo('walkthrough', ch.chapter)}
                  className="t0-tab-bevel t0-touch flex flex-col items-start justify-center px-3 py-1 text-left"
                >
                  <span className="font-mono text-[11px] font-bold">CH. {ch.chapter}</span>
                  <span
                    className={`font-mono text-[10px] ${
                      isCurrentCh ? 'text-white/90' : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {ch.freeTimeTotalHours > 0 ? `${ch.freeTimeTotalHours}h FT` : 'NO FT'}
                  </span>
                </button>
                );
              })}
            </div>
          </div>
        </nav>

        <div className="relative overflow-hidden border-t border-dashed border-[var(--border-dashed)] bg-[var(--bg-dossier)] px-4 py-2.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-8 -right-8 text-[var(--emblem-cog)] opacity-65"
          >
            <OrienceCogWatermark className="h-24 w-24" />
          </div>
          <div className="relative z-10 flex items-center justify-between">
            <span>l&apos;Cie Crystals</span>
            <span className="font-bold tabular-nums text-[var(--accent-crystal-strong)]">
              {summary.crystalsDone}/{summary.crystalsTotal}
            </span>
          </div>
          <div className="relative z-10 mt-0.5 flex items-center justify-between">
            <span>Eidolons · Rubicus</span>
            <span className="font-bold tabular-nums text-[var(--text-secondary)]">
              {summary.eidolonsDone}/{summary.eidolonsTotal} · {summary.bestiaryDone}/
              {summary.bestiaryTotal}
            </span>
          </div>
        </div>
      </aside>

      {/* Main Column: Slim Top Tactical Utility Bar + Dossier Viewport */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header
          inert={effectiveOverlay !== 'none'}
          className="sticky top-0 z-40 border-b border-[var(--border-subtle)] border-t-[3px] border-t-[var(--vermilion)] bg-[var(--bg-dossier)]"
        >
          <div className="mx-auto flex h-[58px] max-w-6xl items-center justify-between gap-2 px-3 sm:px-5">
            <div className="flex min-w-0 items-center gap-2.5">
              <a
                href="https://appl3tree.github.io/FF-Guides/"
                className="t0-hub-link hidden min-h-11 shrink-0 items-center px-3 py-2 text-xs md:inline-flex lg:hidden"
              >
                ← All Guides
              </a>
              <div className="min-w-0 font-codex text-base font-bold text-[var(--text-primary)] sm:text-lg">
                <button
                  type="button"
                  onClick={() => navigateTo('hub')}
                  className="t0-touch inline-flex max-w-full items-center gap-2 text-left"
                >
                  <Type0EmblemMark size={32} className="shrink-0 lg:hidden" />
                  <span className="truncate lg:hidden">Type-0 HD</span>
                  <span className="hidden truncate lg:inline">
                    Final Fantasy Type-0 HD // Orience Tactical Dossier
                  </span>
                </button>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={() => openOverlay('search')}
                aria-label="Search Crimson Codex (Ctrl+K)"
                className="t0-btn-ghost t0-touch inline-flex items-center gap-1.5 px-2.5 py-2 text-xs font-bold sm:px-3"
              >
                <Search className="h-4 w-4 text-[var(--accent-crimson-strong)]" aria-hidden="true" />
                <span className="hidden font-codex text-sm lg:inline">Search</span>
                <kbd className="hidden border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)] xl:inline">
                  Ctrl+K
                </kbd>
              </button>

              <button
                type="button"
                aria-label="Spoiler-Safe mode"
                aria-pressed={spoilerSafe}
                onClick={() => setSpoilerSafe(!spoilerSafe)}
                className={`t0-touch hidden items-center gap-1.5 px-2.5 py-2 text-xs font-bold md:inline-flex ${
                  spoilerSafe ? 't0-btn-active' : 't0-btn-ghost'
                }`}
              >
                {spoilerSafe ? (
                  <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span aria-hidden="true" className="font-mono text-[11px] uppercase lg:hidden">
                  Safe {spoilerSafe ? 'ON' : 'OFF'}
                </span>
                <span aria-hidden="true" className="hidden font-mono text-[11px] uppercase lg:inline">
                  Spoiler-Safe {spoilerSafe ? 'ON' : 'OFF'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => openOverlay('auth')}
                aria-label={getSyncPillLabel(syncStatus, Boolean(user))}
                className="t0-btn-ghost t0-touch inline-flex items-center gap-1.5 px-2.5 py-2 text-xs font-bold sm:px-3"
              >
                <Cloud
                  className={`h-4 w-4 ${
                    user
                      ? 'text-[var(--accent-crystal-strong)]'
                      : 'text-[var(--accent-steel-strong)]'
                  }`}
                  aria-hidden="true"
                />
                <span className="hidden font-codex text-sm lg:inline">
                  {getSyncPillLabel(syncStatus, Boolean(user))}
                </span>
              </button>

              <button
                type="button"
                onClick={() => openOverlay('backup')}
                aria-label="Backup & Restore Progress"
                className="t0-btn-ghost t0-touch hidden items-center gap-1.5 px-2.5 py-2 text-xs font-bold md:inline-flex"
              >
                <Archive className="h-4 w-4 text-[var(--accent-brass-strong)]" aria-hidden="true" />
                <span className="hidden font-codex text-sm xl:inline">Backup</span>
              </button>

              <button
                type="button"
                onClick={() => setTheme(isDark ? 'light' : 'dark')}
                aria-label={
                  isDark
                    ? 'Switch to Akademeia Manila Field Dossier light theme'
                    : 'Switch to Crimson Codex Night Ops dark theme'
                }
                title={
                  isDark
                    ? 'Akademeia Manila Field Dossier (Light)'
                    : 'Crimson Codex Night Ops (Dark)'
                }
                className="t0-btn-ghost t0-touch inline-flex h-11 w-11 items-center justify-center"
              >
                {isDark ? (
                  <Sun className="h-4 w-4 text-[var(--accent-brass-strong)]" aria-hidden="true" />
                ) : (
                  <Moon className="h-4 w-4 text-[var(--accent-crimson-strong)]" aria-hidden="true" />
                )}
              </button>

              <button
                ref={drawerTriggerRef}
                type="button"
                onClick={() => openOverlay('drawer')}
                aria-expanded={effectiveOverlay === 'drawer'}
                aria-controls="t0-command-drawer"
                className="t0-btn-primary t0-touch inline-flex items-center gap-1.5 px-3 py-2 text-sm lg:hidden"
              >
                <Menu className="h-4 w-4" aria-hidden="true" />
                <span>Dossier</span>
              </button>
            </div>
          </div>

          {/* Mobile Compact Utility Strip (<md) with persistent ← All Guides back-link */}
          <div className="border-t border-dashed border-[var(--border-dashed)] bg-[var(--bg-elevated)] md:hidden">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-1.5 px-3 py-1.5">
              <div className="flex flex-wrap items-center gap-1.5">
                <a
                  href="https://appl3tree.github.io/FF-Guides/"
                  className="t0-hub-link inline-flex min-h-11 items-center px-2.5 py-1.5 text-xs"
                >
                  ← All Guides
                </a>
                <button
                  type="button"
                  aria-label="Spoiler-Safe mode"
                  aria-pressed={spoilerSafe}
                  onClick={() => setSpoilerSafe(!spoilerSafe)}
                  className={`t0-touch inline-flex items-center gap-1 px-2.5 py-1.5 font-mono text-[11px] font-bold uppercase ${
                    spoilerSafe ? 't0-btn-active' : 't0-btn-ghost'
                  }`}
                >
                  {spoilerSafe ? (
                    <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span aria-hidden="true">Safe {spoilerSafe ? 'ON' : 'OFF'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => openOverlay('backup')}
                  className="t0-btn-ghost t0-touch inline-flex items-center gap-1 px-2.5 py-1.5 font-codex text-xs font-bold"
                >
                  <Archive className="h-3.5 w-3.5 text-[var(--accent-brass-strong)]" aria-hidden="true" />
                  <span>Backup</span>
                </button>
              </div>
              <span className="font-mono text-[11px] font-bold tabular-nums text-[var(--text-secondary)]">
                {playstyleSummary.shortLabel} · {playstyleSummary.percent}%
              </span>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main
          ref={mainRef}
          id="t0-main-content"
          tabIndex={-1}
          inert={effectiveOverlay !== 'none'}
          className="mx-auto w-full max-w-6xl flex-1 px-3 py-5 focus:outline-none sm:px-5 sm:py-6"
        >
          {activeView === 'hub' && (
            <ViewBoundary sectionName="Command Hub">
              <CommandHubView onNavigateView={navigateTo} />
            </ViewBoundary>
          )}

          {activeView === 'walkthrough' && (
            <ViewBoundary sectionName="Campaign Walkthrough">
              <Suspense fallback={<ViewLoadingFallback label="Campaign Walkthrough" />}>
                <CampaignWalkthroughView pendingNav={pendingNav} onConsumeNav={consumeNav} />
              </Suspense>
            </ViewBoundary>
          )}

          {activeView === 'freetime' && (
            <ViewBoundary sectionName="Free Time, Trials & Tasks">
              <Suspense fallback={<ViewLoadingFallback label="Free Time Planner" />}>
                <FreeTimePlannerView pendingNav={pendingNav} onConsumeNav={consumeNav} />
              </Suspense>
            </ViewBoundary>
          )}

          {activeView === 'collectibles' && (
            <ViewBoundary sectionName="l'Cie Crystals & Eidolons">
              <Suspense fallback={<ViewLoadingFallback label="Crystals & Eidolons" />}>
                <CrystalsEidolonsView pendingNav={pendingNav} onConsumeNav={consumeNav} />
              </Suspense>
            </ViewBoundary>
          )}

          {activeView === 'bestiary' && (
            <ViewBoundary sectionName="Rubicus Bestiary">
              <Suspense fallback={<ViewLoadingFallback label="Rubicus Bestiary" />}>
                <RubicusBestiaryView pendingNav={pendingNav} onConsumeNav={consumeNav} />
              </Suspense>
            </ViewBoundary>
          )}

          {activeView === 'arsenal' && (
            <ViewBoundary sectionName="Arsenal, Magic & Shops">
              <Suspense fallback={<ViewLoadingFallback label="Arsenal & Shops" />}>
                <ArsenalAndShopsView
                  pendingNav={pendingNav}
                  onConsumeNav={consumeNav}
                  onNavigateToTarget={handleNavigateTarget}
                />
              </Suspense>
            </ViewBoundary>
          )}

          {activeView === 'trophies' && (
            <ViewBoundary sectionName="Trophies & Editions">
              <Suspense fallback={<ViewLoadingFallback label="Trophies & Editions" />}>
                <TrophiesView
                  pendingNav={pendingNav}
                  onConsumeNav={consumeNav}
                  onNavigateView={navigateTo}
                />
              </Suspense>
            </ViewBoundary>
          )}
        </main>

        <footer
          inert={effectiveOverlay !== 'none'}
          className="mt-8 border-t border-dashed border-[var(--border-dashed)] bg-[var(--bg-dossier)] py-4 text-xs text-[var(--text-muted)]"
        >
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 sm:flex-row">
            <p className="font-mono text-[11px] uppercase tracking-wider">
              AKADEMEIA CENTRAL COMMAND // CLASS ZERO CRIMSON CODEX (PC · PS4 · XBOX ONE)
            </p>
            <p className="inline-flex items-center gap-1.5 font-mono font-semibold tabular-nums text-[var(--text-secondary)]">
              <VermilionBirdIcon
                className="h-4 w-4 text-[var(--accent-crimson-strong)]"
                aria-hidden="true"
              />
              <span>
                {playstyleSummary.done}/{playstyleSummary.total} {playstyleSummary.shortLabel.toUpperCase()} ({playstyleSummary.percent}%)
              </span>
            </p>
          </div>
        </footer>
      </div>

      {/* <lg Focus-Trapped Tactical Command Drawer */}
      {effectiveOverlay === 'drawer' && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[var(--scrim)] lg:hidden"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeOverlay();
          }}
        >
          <div
            ref={drawerRef}
            id="t0-command-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Class Zero Tactical Dossier Navigation"
            tabIndex={-1}
            className="flex h-full w-full max-w-xs flex-col border-l-2 border-t-[3px] border-l-[var(--vermilion)] border-t-[var(--vermilion)] bg-[var(--bg-dossier)] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b-2 border-[var(--vermilion)] bg-[var(--emblem-paper)] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <Type0EmblemMark size={30} />
                <span className="font-codex text-base font-bold text-[var(--text-primary)]">
                  Crimson Codex
                </span>
              </div>
              <button
                type="button"
                onClick={() => closeOverlay()}
                aria-label="Close tactical drawer"
                className="t0-btn-ghost t0-touch inline-flex h-11 w-11 items-center justify-center"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="border-b border-dashed border-[var(--border-dashed)] bg-[var(--bg-rail)] px-4 py-2.5">
              <a
                href="https://appl3tree.github.io/FF-Guides/"
                className="t0-hub-link flex min-h-11 w-full items-center justify-between gap-2 px-3 py-2 text-sm"
              >
                <span>← All Guides</span>
                <span className="font-mono text-[10px] font-semibold text-[var(--text-muted)]">
                  FF HUB
                </span>
              </a>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto p-4">
              <PlaystyleSelector value={playstyle} onChange={setPlaystyle} compact />

              <nav aria-label="Primary dossier sections" className="space-y-1.5">
                {NAV_SECTIONS.map((sec) => {
                  const Icon = sec.icon;
                  const current = activeView === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      aria-current={current ? 'page' : undefined}
                      onClick={() => {
                        closeOverlay({ skipFocusRestore: true });
                        navigateTo(sec.id);
                        focusMainContent();
                      }}
                      className="t0-rail-item t0-touch flex w-full items-center gap-2 py-2.5 pl-2.5 pr-4 text-left text-sm"
                    >
                      <span className="t0-rail-code shrink-0">{sec.code}</span>
                      <Icon className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                      <span className="min-w-0 flex-1 truncate">{sec.label}</span>
                      <span className="t0-cursor-slot shrink-0">
                        <Type0TargetCursor active={current} className="h-3 w-4" />
                      </span>
                    </button>
                  );
                })}
              </nav>

              <div className="border-t border-dashed border-[var(--border-dashed)] pt-4">
                <p className="mb-2 font-mono text-[11px] font-bold uppercase tracking-widest text-[var(--accent-brass-strong)]">
                  Jump to Chapter
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  {CHAPTER_META.map((ch) => {
                    const isCurrentCh =
                      activeView === 'walkthrough' && state.preferences.activeChapter === ch.chapter;
                    return (
                    <button
                      key={ch.chapter}
                      type="button"
                      aria-pressed={isCurrentCh}
                      aria-current={isCurrentCh ? 'true' : undefined}
                      onClick={() => {
                        closeOverlay({ skipFocusRestore: true });
                        navigateTo('walkthrough', ch.chapter);
                        focusMainContent();
                      }}
                      className="t0-tab-bevel t0-touch flex flex-col items-start justify-center px-3 py-2 text-left text-xs"
                    >
                      <span className="font-mono font-bold">
                        {ch.shortLabel}
                      </span>
                      <span
                        className={`font-mono text-[10px] ${
                          isCurrentCh ? 'text-white/90' : 'text-[var(--text-muted)]'
                        }`}
                      >
                        {ch.freeTimeTotalHours > 0 ? `${ch.freeTimeTotalHours}h Free Time` : 'No Free Time'}
                      </span>
                    </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Lazy Modals — Strict Single Active Overlay */}
      {effectiveOverlay === 'search' && (
        <ModalErrorBoundary title="Search Crimson Codex" onClose={() => closeOverlay()}>
          <Suspense
            fallback={
              <ModalLoadingFallback title="Search Crimson Codex" onClose={() => closeOverlay()} />
            }
          >
            <CommandPalette
              open={true}
              onClose={closeOverlay}
              onSelect={handleSearchSelect}
            />
          </Suspense>
        </ModalErrorBoundary>
      )}

      {effectiveOverlay === 'auth' && (
        <ModalErrorBoundary title="Save & Cloud Sync" onClose={() => closeOverlay()}>
          <Suspense
            fallback={
              <ModalLoadingFallback title="Save & Cloud Sync" onClose={() => closeOverlay()} />
            }
          >
            <AuthSyncModal open={true} onClose={() => closeOverlay()} />
          </Suspense>
        </ModalErrorBoundary>
      )}

      {effectiveOverlay === 'backup' && (
        <ModalErrorBoundary title="Backup & Restore Progress" onClose={() => closeOverlay()}>
          <Suspense
            fallback={
              <ModalLoadingFallback
                title="Backup & Restore Progress"
                onClose={() => closeOverlay()}
              />
            }
          >
            <BackupModal open={true} onClose={() => closeOverlay()} />
          </Suspense>
        </ModalErrorBoundary>
      )}

      {effectiveOverlay === 'conflict' && (
        <ModalErrorBoundary
          title="Choose How to Combine Your Progress"
          onClose={() => {}}
          closeDisabled={true}
          onEmergencySignOut={() => void signOut()}
        >
          <Suspense
            fallback={
              <ModalLoadingFallback
                title="Choose How to Combine Your Progress"
                onClose={() => {}}
                closeDisabled={true}
              />
            }
          >
            <SyncConflictModal />
          </Suspense>
        </ModalErrorBoundary>
      )}
    </div>
  );
}

export default App;
