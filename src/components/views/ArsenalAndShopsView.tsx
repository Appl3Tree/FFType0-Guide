import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Gem,
  Package,
  Search,
  Sparkles,
  Store,
  Swords,
} from 'lucide-react';
import {
  ACCESSORIES,
  ALTOCRYSTARIUM_SPELLS,
  CADET_WEAPON_PROFILES,
  CONSUMABLES_AND_SPOILS,
  ORIENCE_SHOPS,
  PHANTOMA_CATALOG,
  PHANTOMA_DROP_RULES,
  PHANTOMA_ENHANCER_TRADES,
  TRUE_GILGAMESH_GUIDE,
} from '../../data/arsenalAndShops';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { cleanSpoilerText, safeTitle } from '../../lib/spoiler';
import type {
  AccessoryEntry,
  ActiveView,
  PhantomaEntry,
  SpellEntry,
} from '../../types/guide';
import { ScratchpadBox } from '../ui/ScratchpadBox';
import { SpoilerText } from '../ui/SpoilerText';
import { T0Checkbox } from '../ui/T0Checkbox';
import {
  handleTabListKeyDown,
  scheduleAnchorFocus,
  type NavigationRequest,
} from '../ui/tabListNav';
import { resolveBestiaryTargets, type BestiaryDropTarget } from './bestiaryDropLookup';

const ARSENAL_TABS = ['cadets', 'accessories', 'magic', 'shops'] as const;
type ArsenalTab = (typeof ARSENAL_TABS)[number];

const TAB_META: Record<ArsenalTab, { label: string; count: string }> = {
  cadets: { label: 'Cadets & Weapons', count: String(CADET_WEAPON_PROFILES.length) },
  accessories: { label: 'Accessories', count: String(ACCESSORIES.length) },
  magic: { label: 'Magic & Phantoma', count: String(ALTOCRYSTARIUM_SPELLS.length) },
  shops: { label: 'Items & Shops', count: String(ORIENCE_SHOPS.length) },
};

const ACCESSORY_CATEGORIES = [
  'All',
  'Endgame & Unique',
  'SP Rank Ladder',
  'Character-Unique',
  'Atra Breakable',
] as const;
type AccessoryFilter = (typeof ACCESSORY_CATEGORIES)[number];

const SPELL_CATEGORIES = [
  'All',
  'Fire',
  'Ice',
  'Lightning',
  'Defense & Support',
  'Unique',
  'SP Class (Temporary)',
] as const;
type SpellFilter = (typeof SPELL_CATEGORIES)[number];

type ShopSubFilter = 'all' | 'items' | 'shops';

const PHANTOMA_BADGE_CLASS: Record<PhantomaEntry['color'], string> = {
  Red: 't0-badge-crimson',
  Blue: 't0-badge-steel',
  Yellow: 't0-badge-brass',
  Green: 't0-badge-crystal',
  Purple: 't0-badge-crimson',
  'White & Special': 't0-badge-muted',
};

const SPOIL_COUNT = CONSUMABLES_AND_SPOILS.filter(
  (item) => item.category === 'Monster Spoil',
).length;
const PERMANENT_SPELL_COUNT = ALTOCRYSTARIUM_SPELLS.filter(
  (spell) => spell.category !== 'SP Class (Temporary)',
).length;
const SP_CLASS_SPELL_COUNT = ALTOCRYSTARIUM_SPELLS.length - PERMANENT_SPELL_COUNT;

const EMPTY_STRINGS: readonly string[] = [];
const EMPTY_ACCESSORIES: readonly AccessoryEntry[] = [];
const EMPTY_SPELLS: readonly SpellEntry[] = [];
const EMPTY_ITEMS: readonly (typeof CONSUMABLES_AND_SPOILS)[number][] = [];
const EMPTY_SHOPS: readonly (typeof ORIENCE_SHOPS)[number][] = [];

function foldSearch(text: string): string {
  return text
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replaceAll('æ', 'ae')
    .replaceAll('’', "'");
}

function resolveTabForAnchor(anchorId: string): ArsenalTab | null {
  if (anchorId === 'arsenal-tab-cadets' || anchorId.startsWith('ult-')) return 'cadets';
  if (anchorId === 'arsenal-tab-accessories' || anchorId.startsWith('acc-')) return 'accessories';
  if (
    anchorId === 'arsenal-tab-magic' ||
    anchorId === 'phantoma-guide' ||
    anchorId.startsWith('spell-') ||
    anchorId.startsWith('phan-') ||
    anchorId.startsWith('prule-') ||
    anchorId.startsWith('trade-')
  ) {
    return 'magic';
  }
  if (
    anchorId === 'arsenal-tab-shops' ||
    anchorId.startsWith('item-') ||
    anchorId.startsWith('spoil-') ||
    anchorId.startsWith('cons-') ||
    anchorId.startsWith('shop-')
  ) {
    return 'shops';
  }
  return null;
}

interface ArsenalAndShopsViewProps {
  pendingNav: NavigationRequest | null;
  onConsumeNav: () => void;
  onNavigateToTarget: (view: ActiveView, anchorId?: string) => void;
}

export function ArsenalAndShopsView({
  pendingNav,
  onConsumeNav,
  onNavigateToTarget,
}: ArsenalAndShopsViewProps) {
  const { state, toggleChecked } = useGuideProgress();
  const {
    checked,
    preferences: { spoilerSafe },
  } = state;

  const [activeTab, setActiveTab] = useState<ArsenalTab>('cadets');
  const [accessoryQuery, setAccessoryQuery] = useState('');
  const [accessoryCategory, setAccessoryCategory] = useState<AccessoryFilter>('All');
  const [spellQuery, setSpellQuery] = useState('');
  const [spellCategory, setSpellCategory] = useState<SpellFilter>('All');
  const [shopQuery, setShopQuery] = useState('');
  const [shopSubFilter, setShopSubFilter] = useState<ShopSubFilter>('all');

  const ultWeaponsDone = useMemo(
    () =>
      CADET_WEAPON_PROFILES.reduce(
        (count, profile) => count + (checked[profile.id] ? 1 : 0),
        0,
      ),
    [checked],
  );

  // Precompute all Monster Spoil → Bestiary jump targets once via the isolated lookup helper.
  const dropTargetsByItemId = useMemo(() => {
    const map = new Map<string, BestiaryDropTarget[]>();
    for (const item of CONSUMABLES_AND_SPOILS) {
      if (item.droppedBy?.length) {
        map.set(item.id, resolveBestiaryTargets(item.droppedBy));
      }
    }
    return map;
  }, []);

  const accessoryHaystack = useMemo(() => {
    if (activeTab !== 'accessories') return EMPTY_STRINGS;
    return ACCESSORIES.map((entry) =>
      foldSearch(
        cleanSpoilerText(
          `${entry.name} ${entry.category} ${entry.statsAndEffects} ${entry.acquisition} ${entry.notes ?? ''}`,
          spoilerSafe,
        ),
      ),
    );
  }, [activeTab, spoilerSafe]);

  const spellHaystack = useMemo(() => {
    if (activeTab !== 'magic') return EMPTY_STRINGS;
    return ALTOCRYSTARIUM_SPELLS.map((spell) =>
      foldSearch(
        cleanSpoilerText(
          `${spell.name} ${spell.category} ${spell.archetype} ${spell.unlockMethod} ${spell.notes ?? ''}`,
          spoilerSafe,
        ),
      ),
    );
  }, [activeTab, spoilerSafe]);

  const itemHaystack = useMemo(() => {
    if (activeTab !== 'shops') return EMPTY_STRINGS;
    return CONSUMABLES_AND_SPOILS.map((item) => {
      const targetNames = (dropTargetsByItemId.get(item.id) ?? [])
        .map((target) => safeTitle(target.name, target.spoilerSafeName, spoilerSafe))
        .join(' ');
      return foldSearch(
        cleanSpoilerText(
          `${item.name} ${item.category} ${item.effect} ${item.sources} ${targetNames}`,
          spoilerSafe,
        ),
      );
    });
  }, [activeTab, dropTargetsByItemId, spoilerSafe]);

  const shopHaystack = useMemo(() => {
    if (activeTab !== 'shops') return EMPTY_STRINGS;
    return ORIENCE_SHOPS.map((shop) =>
      foldSearch(
        cleanSpoilerText(
          `${shop.name} ${shop.region} ${shop.unlockWindow} ${shop.stock
            .map((row) => `${row.item} ${row.price} ${row.notes ?? ''}`)
            .join(' ')}`,
          spoilerSafe,
        ),
      ),
    );
  }, [activeTab, spoilerSafe]);

  useEffect(() => {
    if (pendingNav?.view !== 'arsenal') return;
    const { anchorId } = pendingNav;
    if (!anchorId) {
      onConsumeNav();
      return;
    }

    const targetTab = resolveTabForAnchor(anchorId);
    if (targetTab) {
      setActiveTab(targetTab);
      if (targetTab === 'accessories') {
        setAccessoryQuery('');
        setAccessoryCategory('All');
      } else if (targetTab === 'magic') {
        setSpellQuery('');
        setSpellCategory('All');
      } else if (targetTab === 'shops') {
        setShopQuery('');
        setShopSubFilter('all');
      }
    }

    return scheduleAnchorFocus(anchorId, onConsumeNav, { fallbackId: 'arsenal-heading' });
  }, [pendingNav, onConsumeNav]);

  const filteredAccessories = useMemo(() => {
    if (activeTab !== 'accessories') return EMPTY_ACCESSORIES;
    const foldedAccessoryQuery = foldSearch(accessoryQuery.trim());
    if (accessoryCategory === 'All' && !foldedAccessoryQuery) return ACCESSORIES;
    return ACCESSORIES.filter(
      (entry, index) =>
        (accessoryCategory === 'All' || entry.category === accessoryCategory) &&
        (!foldedAccessoryQuery || accessoryHaystack[index]?.includes(foldedAccessoryQuery)),
    );
  }, [activeTab, accessoryCategory, accessoryQuery, accessoryHaystack]);

  const filteredSpells = useMemo(() => {
    if (activeTab !== 'magic') return EMPTY_SPELLS;
    const foldedSpellQuery = foldSearch(spellQuery.trim());
    if (spellCategory === 'All' && !foldedSpellQuery) return ALTOCRYSTARIUM_SPELLS;
    return ALTOCRYSTARIUM_SPELLS.filter(
      (spell, index) =>
        (spellCategory === 'All' || spell.category === spellCategory) &&
        (!foldedSpellQuery || spellHaystack[index]?.includes(foldedSpellQuery)),
    );
  }, [activeTab, spellCategory, spellQuery, spellHaystack]);

  const filteredItems = useMemo(() => {
    if (activeTab !== 'shops' || shopSubFilter === 'shops') return EMPTY_ITEMS;
    const foldedShopQuery = foldSearch(shopQuery.trim());
    if (!foldedShopQuery) return CONSUMABLES_AND_SPOILS;
    return CONSUMABLES_AND_SPOILS.filter((_, index) =>
      itemHaystack[index]?.includes(foldedShopQuery),
    );
  }, [activeTab, shopSubFilter, shopQuery, itemHaystack]);

  const filteredShops = useMemo(() => {
    if (activeTab !== 'shops' || shopSubFilter === 'items') return EMPTY_SHOPS;
    const foldedShopQuery = foldSearch(shopQuery.trim());
    if (!foldedShopQuery) return ORIENCE_SHOPS;
    return ORIENCE_SHOPS.filter((_, index) => shopHaystack[index]?.includes(foldedShopQuery));
  }, [activeTab, shopSubFilter, shopQuery, shopHaystack]);

  return (
    <div className="space-y-5">
      <header className="t0-dossier t0-brass-rule p-4 sm:p-5">
        <h1
          id="arsenal-heading"
          tabIndex={-1}
          className="flex scroll-mt-36 items-center gap-2 font-codex text-2xl font-bold"
        >
          <Swords className="h-6 w-6 shrink-0 text-[var(--accent-crimson-strong)]" aria-hidden="true" />
          Arsenal, Magic &amp; Shops
        </h1>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Track all 14 Class Zero Ultimate Weapons, browse endgame accessories, compare Altocrystarium
          spells and Phantoma farming routes, and check every Orience shop and Monster Spoil drop.
        </p>

        <div className="mt-4 space-y-2">
          <p className="flex flex-wrap items-center justify-between gap-2 text-sm font-semibold">
            <span>Playthrough 3 True Gilgamesh Ultimate Weapons</span>
            <span
              className="font-mono text-xs tabular-nums text-[var(--accent-crimson-strong)]"
              aria-live="polite"
            >
              {ultWeaponsDone} / {CADET_WEAPON_PROFILES.length} claimed
            </span>
          </p>
          <progress
            value={(ultWeaponsDone / CADET_WEAPON_PROFILES.length) * 100}
            max={100}
            aria-label="Class Zero Ultimate Weapons progress"
            className="t0-progress t0-progress-crimson block h-1.5 w-full"
          />
        </div>
      </header>

      <div
        role="tablist"
        aria-label="Arsenal, Magic, and Shops sections"
        onKeyDown={(e) => handleTabListKeyDown(e, ARSENAL_TABS, activeTab, setActiveTab, 'arsenal')}
        className="t0-dossier flex flex-wrap gap-1.5 p-2"
      >
        {ARSENAL_TABS.map((tab) => {
          const selected = activeTab === tab;
          return (
            <button
              key={tab}
              id={`arsenal-tab-${tab}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`arsenal-panel-${tab}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveTab(tab)}
              className={`t0-touch scroll-mt-36 inline-flex flex-1 items-center justify-center gap-2 px-3 py-2 text-xs sm:text-sm ${
                selected ? 't0-btn-active' : 't0-btn-ghost font-semibold'
              }`}
            >
              <span>{TAB_META[tab].label}</span>
              <span className="font-mono text-xs opacity-80">{TAB_META[tab].count}</span>
            </button>
          );
        })}
      </div>

      {activeTab === 'cadets' && (
        <section
          id="arsenal-panel-cadets"
          role="tabpanel"
          aria-labelledby="arsenal-tab-cadets"
          className="space-y-4"
        >
          <article className="t0-callout-crimson space-y-3 p-4 sm:p-5">
            <div className="flex items-start gap-2.5">
              <AlertTriangle
                className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-crimson-strong)]"
                aria-hidden="true"
              />
              <div className="space-y-1">
                <h2 className="font-codex text-lg font-bold text-[var(--accent-crimson-strong)]">
                  <SpoilerText text={TRUE_GILGAMESH_GUIDE.title} />
                </h2>
                <p className="text-xs font-bold uppercase tracking-wide text-[var(--accent-brass-strong)]">
                  {TRUE_GILGAMESH_GUIDE.minimumPlaythrough}
                </p>
                <p className="text-sm text-[var(--text-primary)]">
                  <SpoilerText text={TRUE_GILGAMESH_GUIDE.whyPlaythrough3} />
                </p>
              </div>
            </div>

            <div className="grid gap-3 lg:grid-cols-2">
              <div className="t0-inset space-y-2 p-3 text-xs text-[var(--text-secondary)]">
                <h3 className="font-codex text-sm font-bold text-[var(--text-primary)]">
                  Required Prerequisites
                </h3>
                <ul className="list-disc space-y-1 pl-4 leading-relaxed">
                  {TRUE_GILGAMESH_GUIDE.prerequisites.map((step) => (
                    <li key={step}>
                      <SpoilerText text={step} />
                    </li>
                  ))}
                </ul>
              </div>

              <div className="t0-inset space-y-2 p-3 text-xs text-[var(--text-secondary)]">
                <h3 className="font-codex text-sm font-bold text-[var(--text-primary)]">
                  4-Portal World Map Rotation
                </h3>
                <ol className="list-decimal space-y-1 pl-4 leading-relaxed">
                  {TRUE_GILGAMESH_GUIDE.portalRotation.map((portal) => (
                    <li key={portal.order}>
                      <strong className="text-[var(--text-primary)]">{portal.region}</strong> —{' '}
                      {portal.location}{' '}
                      <span className="font-mono text-[11px] text-[var(--accent-brass-strong)]">
                        ({portal.earliestAccess})
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="grid gap-3 lg:grid-cols-2">
              <div className="t0-inset space-y-2 p-3 text-xs text-[var(--text-secondary)]">
                <h3 className="font-codex text-sm font-bold text-[var(--accent-crimson-strong)]">
                  Weapon-Steal Warning &amp; Duel Rules
                </h3>
                <ul className="list-disc space-y-1 pl-4 leading-relaxed">
                  {TRUE_GILGAMESH_GUIDE.duelRules.map((rule) => (
                    <li key={rule}>
                      <SpoilerText text={rule} />
                    </li>
                  ))}
                </ul>
              </div>

              <div className="t0-inset space-y-2 p-3 text-xs text-[var(--text-secondary)]">
                <h3 className="font-codex text-sm font-bold text-[var(--text-primary)]">
                  Duel Special Order Rewards
                </h3>
                <div
                  tabIndex={0}
                  role="region"
                  aria-label="Duel Special Order rewards table"
                  className="overflow-x-auto"
                >
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-[var(--border-subtle)] text-[var(--text-primary)]">
                        <th scope="col" className="pb-1.5 pr-3 font-semibold">
                          Special Order Condition
                        </th>
                        <th scope="col" className="pb-1.5 font-semibold">
                          Reward
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-subtle)]">
                      {TRUE_GILGAMESH_GUIDE.specialOrders.map((order) => (
                        <tr key={order.condition}>
                          <td className="py-1.5 pr-3">{order.condition}</td>
                          <td className="py-1.5 font-semibold text-[var(--accent-crystal-strong)]">
                            {order.reward}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </article>

          <div className="grid gap-3 lg:grid-cols-2">
            {CADET_WEAPON_PROFILES.map((profile) => {
              const label = cleanSpoilerText(
                `${profile.cadet}'s Ultimate Weapon ${profile.ultimateWeapon}`,
                spoilerSafe,
              );
              return (
                <article
                  key={profile.id}
                  id={profile.id}
                  tabIndex={-1}
                  className="t0-dossier scroll-mt-36 space-y-2.5 p-3.5 sm:p-4"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <T0Checkbox
                      checked={Boolean(checked[profile.id])}
                      onChange={() => toggleChecked(profile.id)}
                      ariaLabel={`Mark ${label} as claimed`}
                    />
                    <div className="min-w-0 flex-1">
                      <h2 className="font-codex text-lg font-bold leading-snug">
                        {profile.cadet}
                      </h2>
                      <p className="text-xs font-semibold text-[var(--accent-brass-strong)]">
                        {profile.weaponType} · {profile.ultimateWeapon} ({profile.ultimateStats})
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-[var(--text-secondary)]">
                    <strong className="text-[var(--text-primary)]">Combat Role: </strong>
                    <SpoilerText text={profile.role} />
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    <strong className="text-[var(--text-primary)]">Signature Abilities: </strong>
                    <SpoilerText text={profile.signatureAbilities} />
                  </p>

                  <dl className="grid gap-2 border-t border-[var(--border-subtle)] pt-2 text-xs text-[var(--text-secondary)] sm:grid-cols-2">
                    <div>
                      <dt className="font-semibold text-[var(--text-primary)]">200-KS Armory</dt>
                      <dd>
                        <SpoilerText text={profile.armory200Ks} />
                      </dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[var(--text-primary)]">
                        300-KS 2× EXP SPP
                      </dt>
                      <dd>
                        <SpoilerText text={profile.spp300KsDoubleExp} />
                      </dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[var(--text-primary)]">Finis Armory</dt>
                      <dd>
                        <SpoilerText text={profile.finisArmory} />
                      </dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[var(--accent-crystal-strong)]">
                        800-Phantoma Unique Accessory
                      </dt>
                      <dd>
                        <SpoilerText text={profile.uniqueAccessory800Phantoma} />
                      </dd>
                    </div>
                  </dl>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {activeTab === 'accessories' && (
        <section
          id="arsenal-panel-accessories"
          role="tabpanel"
          aria-labelledby="arsenal-tab-accessories"
          className="space-y-4"
        >
          <div className="t0-dossier space-y-3 p-3.5 sm:p-4">
            <label className="block space-y-1">
              <span className="block text-xs font-semibold text-[var(--text-secondary)]">
                Search accessories
              </span>
              <span className="relative block">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={accessoryQuery}
                  onChange={(e) => setAccessoryQuery(e.currentTarget.value)}
                  placeholder="Name, stat effect, or unlock source…"
                  className="t0-control t0-touch w-full py-2 pl-9 pr-3 text-sm"
                />
              </span>
            </label>
            <div role="group" aria-label="Accessory categories" className="flex flex-wrap gap-1.5">
              {ACCESSORY_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={accessoryCategory === category}
                  onClick={() => setAccessoryCategory(category)}
                  className={`t0-touch px-3 text-xs font-semibold ${
                    accessoryCategory === category ? 't0-btn-active' : 't0-btn-ghost'
                  }`}
                >
                  {category === 'All' ? `All (${ACCESSORIES.length})` : category}
                </button>
              ))}
            </div>
          </div>

          <p role="status" className="text-xs font-medium text-[var(--text-muted)]">
            {filteredAccessories.length === 0
              ? 'No accessories match these filters.'
              : `Showing ${filteredAccessories.length} of ${ACCESSORIES.length} accessories`}
          </p>

          <div className="grid gap-3 lg:grid-cols-2">
            {filteredAccessories.map((entry: AccessoryEntry) => (
              <article
                key={entry.id}
                id={entry.id}
                tabIndex={-1}
                className="t0-dossier scroll-mt-36 space-y-2 p-3.5 sm:p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-codex text-base font-bold">
                    <Gem
                      className="mr-1.5 inline h-4 w-4 text-[var(--accent-brass-strong)]"
                      aria-hidden="true"
                    />
                    <SpoilerText text={entry.name} />
                  </h2>
                  <span className="t0-badge-brass rounded-[2px] px-2 py-0.5 text-xs font-bold">
                    {entry.category}
                  </span>
                </div>
                <p className="text-xs font-semibold text-[var(--accent-crystal-strong)]">
                  <SpoilerText text={entry.statsAndEffects} />
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  <strong className="text-[var(--text-primary)]">How to obtain: </strong>
                  <SpoilerText text={entry.acquisition} />
                </p>
                {entry.notes && (
                  <p className="border-t border-[var(--border-subtle)] pt-1.5 text-xs text-[var(--text-muted)]">
                    <SpoilerText text={entry.notes} />
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      {activeTab === 'magic' && (
        <section
          id="arsenal-panel-magic"
          role="tabpanel"
          aria-labelledby="arsenal-tab-magic"
          className="space-y-5"
        >
          <div className="t0-callout-steel space-y-1 p-3.5 text-xs text-[var(--text-primary)] sm:p-4">
            <h2 className="flex items-center gap-1.5 font-codex text-sm font-bold text-[var(--accent-steel-strong)]">
              <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
              Altocrystarium Spell Roster ({PERMANENT_SPELL_COUNT} Permanent + {SP_CLASS_SPELL_COUNT}{' '}
              Temporary SP Class = {ALTOCRYSTARIUM_SPELLS.length} Total)
            </h2>
            <p className="text-[var(--text-secondary)]">
              There is <strong className="text-[var(--text-primary)]">no Thunder RF-II</strong> in
              Final Fantasy Type-0 HD—Lightning has 9 permanent spells while Fire and Ice each have
              10. The 16 SP Class spells apply only while holding that matching Support Personnel
              class.
            </p>
          </div>

          <div className="t0-dossier space-y-3 p-3.5 sm:p-4">
            <label className="block space-y-1">
              <span className="block text-xs font-semibold text-[var(--text-secondary)]">
                Search spells
              </span>
              <span className="relative block">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={spellQuery}
                  onChange={(e) => setSpellQuery(e.currentTarget.value)}
                  placeholder="Spell name, archetype, or unlock requirement…"
                  className="t0-control t0-touch w-full py-2 pl-9 pr-3 text-sm"
                />
              </span>
            </label>
            <div role="group" aria-label="Spell categories" className="flex flex-wrap gap-1.5">
              {SPELL_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={spellCategory === category}
                  onClick={() => setSpellCategory(category)}
                  className={`t0-touch px-3 text-xs font-semibold ${
                    spellCategory === category ? 't0-btn-active' : 't0-btn-ghost'
                  }`}
                >
                  {category === 'All' ? `All (${ALTOCRYSTARIUM_SPELLS.length})` : category}
                </button>
              ))}
            </div>
          </div>

          <p role="status" className="text-xs font-medium text-[var(--text-muted)]">
            {filteredSpells.length === 0
              ? 'No spells match these filters.'
              : `Showing ${filteredSpells.length} of ${ALTOCRYSTARIUM_SPELLS.length} spells`}
          </p>

          <div className="grid gap-3 lg:grid-cols-2">
            {filteredSpells.map((spell: SpellEntry) => (
              <article
                key={spell.id}
                id={spell.id}
                tabIndex={-1}
                className="t0-dossier scroll-mt-36 space-y-1.5 p-3.5 sm:p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-codex text-base font-bold">
                    <SpoilerText text={spell.name} />
                  </h3>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="t0-badge-steel rounded-[2px] px-2 py-0.5 text-xs font-bold">
                      {spell.category}
                    </span>
                    <span className="t0-badge-muted rounded-[2px] px-2 py-0.5 font-mono text-[11px]">
                      {spell.archetype}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">
                  <strong className="text-[var(--text-primary)]">Unlock: </strong>
                  <SpoilerText text={spell.unlockMethod} />
                </p>
                {spell.notes && (
                  <p className="text-xs text-[var(--text-muted)]">
                    <SpoilerText text={spell.notes} />
                  </p>
                )}
              </article>
            ))}
          </div>

          <section
            id="phantoma-guide"
            tabIndex={-1}
            className="t0-dossier scroll-mt-36 space-y-4 border-l-[3px] border-l-[var(--accent-brass)] p-3.5 sm:p-4"
          >
            <div>
              <h2 className="font-codex text-lg font-bold">
                Phantoma Catalog (29 Types Across 6 Color Families)
              </h2>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Match your finishing blow to the Phantoma color you need in the Altocrystarium, then
                spend surplus Phantoma on permanent stat enhancers.
              </p>
            </div>

            <div className="grid gap-3 lg:grid-cols-2">
              {PHANTOMA_CATALOG.map((entry) => (
                <article
                  key={entry.id}
                  id={entry.id}
                  tabIndex={-1}
                  className="t0-inset scroll-mt-36 space-y-2 p-3 text-xs text-[var(--text-secondary)]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-codex text-sm font-bold text-[var(--text-primary)]">
                      {entry.color} Phantoma
                    </h3>
                    <span
                      className={`${PHANTOMA_BADGE_CLASS[entry.color]} rounded-[2px] px-2 py-0.5 font-mono text-[11px] font-bold`}
                    >
                      {entry.mpRecovery}
                    </span>
                  </div>
                  <p className="font-medium text-[var(--text-primary)]">
                    <SpoilerText text={entry.tiers} />
                  </p>
                  <p>
                    <strong className="text-[var(--text-primary)]">Primary uses: </strong>
                    <SpoilerText text={entry.primaryUse} />
                  </p>
                  <p>
                    <strong className="text-[var(--text-primary)]">Best farming spots: </strong>
                    <SpoilerText text={entry.bestFarm} />
                  </p>
                </article>
              ))}
            </div>

            <div className="space-y-2">
              <h3 className="font-codex text-base font-bold">
                Finishing Blow Drop Rules (Elemental vs. Killsight)
              </h3>
              <div className="grid gap-3 lg:grid-cols-3">
                {PHANTOMA_DROP_RULES.map((rule) => (
                  <article
                    key={rule.id}
                    id={rule.id}
                    tabIndex={-1}
                    className="t0-callout-brass scroll-mt-36 space-y-1.5 p-3 text-xs text-[var(--text-secondary)]"
                  >
                    <h4 className="font-bold text-[var(--accent-brass-strong)]">
                      {rule.finishingBlow}
                    </h4>
                    <p className="text-[var(--text-primary)]">
                      <SpoilerText text={rule.dropBehavior} />
                    </p>
                    <p>
                      <SpoilerText text={rule.tacticalNote} />
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="font-codex text-base font-bold">
                40× Phantoma Permanent Stat Enhancer Trades (All {PHANTOMA_ENHANCER_TRADES.length})
              </h3>
              <div
                tabIndex={0}
                role="region"
                aria-label="Phantoma permanent stat enhancer trades table"
                className="overflow-x-auto"
              >
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[var(--border-subtle)] text-[var(--text-primary)]">
                      <th scope="col" className="pb-2 pr-3 font-semibold">
                        Enhancer
                      </th>
                      <th scope="col" className="pb-2 pr-3 font-semibold">
                        Stat Gain
                      </th>
                      <th scope="col" className="pb-2 pr-3 font-semibold">
                        Trade Cost
                      </th>
                      <th scope="col" className="pb-2 font-semibold">
                        Trader Location &amp; Notes
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-subtle)] text-[var(--text-secondary)]">
                    {PHANTOMA_ENHANCER_TRADES.map((trade) => (
                      <tr key={trade.id} id={trade.id} tabIndex={-1} className="scroll-mt-36">
                        <td className="py-2 pr-3 font-semibold text-[var(--text-primary)]">
                          {trade.enhancer}
                        </td>
                        <td className="whitespace-nowrap py-2 pr-3 font-mono font-bold text-[var(--accent-crystal-strong)]">
                          {trade.statGain}
                        </td>
                        <td className="whitespace-nowrap py-2 pr-3 font-medium text-[var(--accent-brass-strong)]">
                          {trade.cost}
                        </td>
                        <td className="py-2">
                          <span className="text-[var(--text-primary)]">{trade.location}</span>
                          {trade.notes && (
                            <span className="block text-[11px] text-[var(--text-muted)]">
                              <SpoilerText text={trade.notes} />
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </section>
      )}

      {activeTab === 'shops' && (
        <section
          id="arsenal-panel-shops"
          role="tabpanel"
          aria-labelledby="arsenal-tab-shops"
          className="space-y-5"
        >
          <div className="t0-dossier space-y-3 p-3.5 sm:p-4">
            <label className="block space-y-1">
              <span className="block text-xs font-semibold text-[var(--text-secondary)]">
                Search consumables, monster spoils, and Orience shops
              </span>
              <span className="relative block">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={shopQuery}
                  onChange={(e) => setShopQuery(e.currentTarget.value)}
                  placeholder="Item, enemy dropper, town, or shop stock…"
                  className="t0-control t0-touch w-full py-2 pl-9 pr-3 text-sm"
                />
              </span>
            </label>
            <div role="group" aria-label="Items and shops filter" className="flex flex-wrap gap-1.5">
              <button
                type="button"
                aria-pressed={shopSubFilter === 'all'}
                onClick={() => setShopSubFilter('all')}
                className={`t0-touch px-3 text-xs font-semibold ${
                  shopSubFilter === 'all' ? 't0-btn-active' : 't0-btn-ghost'
                }`}
              >
                All ({CONSUMABLES_AND_SPOILS.length} Items &amp; {ORIENCE_SHOPS.length} Shops)
              </button>
              <button
                type="button"
                aria-pressed={shopSubFilter === 'items'}
                onClick={() => setShopSubFilter('items')}
                className={`t0-touch px-3 text-xs font-semibold ${
                  shopSubFilter === 'items' ? 't0-btn-active' : 't0-btn-ghost'
                }`}
              >
                Consumables &amp; {SPOIL_COUNT} Monster Spoils ({CONSUMABLES_AND_SPOILS.length})
              </button>
              <button
                type="button"
                aria-pressed={shopSubFilter === 'shops'}
                onClick={() => setShopSubFilter('shops')}
                className={`t0-touch px-3 text-xs font-semibold ${
                  shopSubFilter === 'shops' ? 't0-btn-active' : 't0-btn-ghost'
                }`}
              >
                {ORIENCE_SHOPS.length} Orience Shops
              </button>
            </div>
          </div>

          <p role="status" className="text-xs font-medium text-[var(--text-muted)]">
            {filteredItems.length === 0 && filteredShops.length === 0
              ? 'No items or shops match these filters.'
              : `Showing ${filteredItems.length} items and ${filteredShops.length} shops`}
          </p>

          {shopSubFilter !== 'shops' && (
            <section className="space-y-3">
              <h2 className="flex items-center gap-2 font-codex text-lg font-bold">
                <Package
                  className="h-5 w-5 shrink-0 text-[var(--accent-brass-strong)]"
                  aria-hidden="true"
                />
                Battle Consumables &amp; {SPOIL_COUNT} Monster Spoils
              </h2>

              {filteredItems.length === 0 ? (
                <p className="t0-inset p-3 text-xs text-[var(--text-muted)]">
                  No consumables or monster spoils match your search.
                </p>
              ) : (
                <div className="grid gap-3 lg:grid-cols-2">
                  {filteredItems.map((item) => {
                    const dropTargets = dropTargetsByItemId.get(item.id) ?? [];
                    return (
                      <article
                        key={item.id}
                        id={item.id}
                        tabIndex={-1}
                        className="t0-dossier scroll-mt-36 space-y-2 p-3.5 sm:p-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-codex text-base font-bold">
                            <SpoilerText text={item.name} />
                          </h3>
                          <span
                            className={`rounded-[2px] px-2 py-0.5 text-xs font-bold ${
                              item.category === 'Monster Spoil'
                                ? 't0-badge-crimson'
                                : 't0-badge-muted'
                            }`}
                          >
                            {item.category}
                          </span>
                        </div>
                        <p className="text-xs font-semibold text-[var(--accent-crystal-strong)]">
                          <SpoilerText text={item.effect} />
                        </p>
                        <p className="text-xs text-[var(--text-secondary)]">
                          <strong className="text-[var(--text-primary)]">Sources: </strong>
                          <SpoilerText text={item.sources} />
                        </p>

                        {dropTargets.length > 0 && (
                          <div className="space-y-1.5 border-t border-[var(--border-subtle)] pt-2">
                            <p className="text-[11px] font-bold uppercase tracking-wide text-[var(--text-muted)]">
                              Dropped By (Jump to Rubicus Bestiary)
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {dropTargets.map((target) => {
                                const targetLabel = safeTitle(
                                  target.name,
                                  target.spoilerSafeName,
                                  spoilerSafe,
                                );
                                return (
                                  <button
                                    key={target.id}
                                    type="button"
                                    onClick={() => onNavigateToTarget('bestiary', target.id)}
                                    aria-label={`View ${targetLabel} in Rubicus Bestiary`}
                                    className="t0-btn-ghost t0-touch inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[var(--accent-steel-strong)]"
                                  >
                                    <span>{targetLabel}</span>
                                    <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          {shopSubFilter !== 'items' && (
            <section className="space-y-3">
              <h2 className="flex items-center gap-2 font-codex text-lg font-bold">
                <Store
                  className="h-5 w-5 shrink-0 text-[var(--accent-steel-strong)]"
                  aria-hidden="true"
                />
                Orience Shops ({ORIENCE_SHOPS.length} Total)
              </h2>

              {filteredShops.length === 0 ? (
                <p className="t0-inset p-3 text-xs text-[var(--text-muted)]">
                  No Orience shops match your search.
                </p>
              ) : (
                <div className="grid gap-3 lg:grid-cols-2">
                  {filteredShops.map((shop) => (
                    <article
                      key={shop.id}
                      id={shop.id}
                      tabIndex={-1}
                      className="t0-dossier scroll-mt-36 space-y-2.5 p-3.5 sm:p-4"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-codex text-base font-bold">
                            <SpoilerText text={shop.name} />
                          </h3>
                          <span className="t0-badge-steel rounded-[2px] px-2 py-0.5 text-xs font-bold">
                            <SpoilerText text={shop.region} />
                          </span>
                        </div>
                        <p className="text-xs text-[var(--text-muted)]">
                          <SpoilerText text={shop.unlockWindow} />
                        </p>
                      </div>

                      <div
                        tabIndex={0}
                        role="region"
                        aria-label={`${cleanSpoilerText(shop.name, spoilerSafe)} stock table`}
                        className="overflow-x-auto"
                      >
                        <table className="w-full text-left text-xs">
                          <thead>
                            <tr className="border-b border-[var(--border-subtle)] text-[var(--text-primary)]">
                              <th scope="col" className="pb-1.5 pr-3 font-semibold">
                                Item
                              </th>
                              <th scope="col" className="whitespace-nowrap pb-1.5 pr-3 font-semibold">
                                Price
                              </th>
                              <th scope="col" className="pb-1.5 font-semibold">
                                Unlock Notes
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[var(--border-subtle)] text-[var(--text-secondary)]">
                            {shop.stock.map((row) => (
                              <tr key={`${shop.id}-${row.item}-${row.price}`}>
                                <td className="py-1.5 pr-3 font-medium text-[var(--text-primary)]">
                                  <SpoilerText text={row.item} />
                                </td>
                                <td className="whitespace-nowrap py-1.5 pr-3 font-mono font-semibold text-[var(--accent-brass-strong)]">
                                  {row.price}
                                </td>
                                <td className="py-1.5 text-[11px] text-[var(--text-muted)]">
                                  {row.notes ? <SpoilerText text={row.notes} /> : '—'}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          )}
        </section>
      )}

      <ScratchpadBox
        noteKey="arsenal-notes"
        label="Arsenal & Shopping Notes"
        placeholder="Track remaining Gilgamesh portals, Phantoma counts for stat enhancers, or gear to buy next…"
      />
    </div>
  );
}
