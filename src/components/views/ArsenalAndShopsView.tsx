import { memo, useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Gem,
  Info,
  Package,
  RotateCcw,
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
  UNOBTAINABLE_ACCESSORIES,
  WEAPONS,
} from '../../data/arsenalAndShops';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { cleanSpoilerText, safeTitle } from '../../lib/spoiler';
import { foldSearch, tokenizeQuery } from '../../lib/textSearch';
import type {
  AccessoryCategory,
  AccessoryEntry,
  ActiveView,
  CadetWeaponProfile,
  ConsumableOrSpoilEntry,
  ItemCatalogCategory,
  PhantomaEntry,
  ShopEntry,
  SpellEntry,
  WeaponEntry,
} from '../../types/guide';
import { OrienceCogWatermark, PhantomaShardIcon, Type0TargetCursor } from '../ui/GameIcons';
import { ScratchpadBox } from '../ui/ScratchpadBox';
import { SpoilerText } from '../ui/SpoilerText';
import { T0Checkbox } from '../ui/T0Checkbox';
import { TacticalSortieMeter } from '../ui/TacticalSortieMeter';
import {
  handleTabListKeyDown,
  scheduleAnchorFocus,
  type NavigationRequest,
} from '../ui/tabListNav';
import { resolveBestiaryTargets, type BestiaryDropTarget } from './bestiaryDropLookup';

const PAGE_SIZE = 60;
const SHOP_PREVIEW_ROWS = 32;

const ARSENAL_TABS = ['cadets', 'accessories', 'magic', 'shops'] as const;
type ArsenalTab = (typeof ARSENAL_TABS)[number];

const TAB_META: Record<ArsenalTab, { label: string; count: string }> = {
  cadets: { label: 'Cadets & Weapons', count: String(WEAPONS.length) },
  accessories: { label: 'Accessories', count: String(ACCESSORIES.length) },
  magic: { label: 'Magic & Phantoma', count: String(ALTOCRYSTARIUM_SPELLS.length) },
  shops: {
    label: 'Items & Shops',
    count: `${CONSUMABLES_AND_SPOILS.length} · ${ORIENCE_SHOPS.length}`,
  },
};

const CADET_FILTERS = ['All', ...CADET_WEAPON_PROFILES.map((profile) => profile.cadet)] as const;
type CadetFilter = (typeof CADET_FILTERS)[number];

const ACCESSORY_CATEGORIES: readonly ('All' | AccessoryCategory)[] = [
  'All',
  'Bangles & Bracelets',
  'Rings',
  'Gloves & Gauntlets',
  'Shields & Targes',
  'Magic Tomes',
  'Elemental & Wyrm Armlets',
  'Headgear, Armor & Footwear',
  'Status & Weather Gear',
  'Breakable & After-Dark',
  'SP Rank Ladder',
  'Character-Unique',
  'Endgame & Unique',
];
type AccessoryFilter = (typeof ACCESSORY_CATEGORIES)[number];

const ACCESSORY_COUNTS_BY_CATEGORY: Record<AccessoryCategory, number> = ACCESSORIES.reduce(
  (acc, entry) => {
    acc[entry.category] = (acc[entry.category] ?? 0) + 1;
    return acc;
  },
  {} as Record<AccessoryCategory, number>,
);

const ITEM_CATEGORIES: readonly ('All' | ItemCatalogCategory)[] = [
  'All',
  'Recovery',
  'Militesi & Concordian',
  'Monster Spoil',
  'Resale & Collector',
  'Stat Enhancer',
  'Present & Green',
  'Key Item',
  'Costume',
];
type ItemCategoryFilter = (typeof ITEM_CATEGORIES)[number];

const ITEM_COUNTS_BY_CATEGORY: Record<ItemCatalogCategory, number> = CONSUMABLES_AND_SPOILS.reduce(
  (acc, item) => {
    acc[item.category] = (acc[item.category] ?? 0) + 1;
    return acc;
  },
  {} as Record<ItemCatalogCategory, number>,
);

const ITEM_BADGE_CLASS: Record<ItemCatalogCategory, string> = {
  Recovery: 't0-badge-muted',
  'Militesi & Concordian': 't0-badge-steel',
  'Monster Spoil': 't0-badge-crimson',
  'Resale & Collector': 't0-badge-brass',
  'Stat Enhancer': 't0-badge-crystal',
  'Present & Green': 't0-badge-brass',
  'Key Item': 't0-badge-steel',
  Costume: 't0-badge-crystal',
};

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

const NON_ALIAS_PARENTHETICALS: Record<string, true> = {
  default: true,
  'visual toggle': true,
};

const SPOIL_COUNT = ITEM_COUNTS_BY_CATEGORY['Monster Spoil'];
const PERMANENT_SPELL_COUNT = ALTOCRYSTARIUM_SPELLS.filter(
  (spell) => spell.category !== 'SP Class (Temporary)',
).length;
const SP_CLASS_SPELL_COUNT = ALTOCRYSTARIUM_SPELLS.length - PERMANENT_SPELL_COUNT;

interface FoldedShopSearchData {
  safeShopName: string;
  shopHaystack: string;
  rowHaystacks: readonly string[];
  safeRowItems: readonly string[];
}

const EMPTY_STRINGS: readonly string[] = [];
const EMPTY_NUMBERS: readonly number[] = [];
const EMPTY_DROP_TARGETS: readonly BestiaryDropTarget[] = [];
const EMPTY_FOLDED_SHOPS: readonly FoldedShopSearchData[] = [];
const EMPTY_WEAPONS: readonly WeaponEntry[] = [];
const EMPTY_ACCESSORIES: readonly AccessoryEntry[] = [];
const EMPTY_SPELLS: readonly SpellEntry[] = [];
const EMPTY_ITEMS: readonly ConsumableOrSpoilEntry[] = [];
const ALL_SHOP_INDEXES: readonly number[] = ORIENCE_SHOPS.map((_, index) => index);

function buildShopItemTargetMap(): Map<string, string> {
  const map = new Map<string, string>();
  const register = (rawName: string, id: string, allowAlias: boolean) => {
    const full = foldSearch(rawName.trim());
    if (full && !map.has(full)) map.set(full, id);

    const parenMatch = rawName.trim().match(/^(.*?)\s*\(([^()]+)\)$/);
    if (parenMatch && parenMatch[1] !== undefined && parenMatch[2] !== undefined) {
      const base = foldSearch(parenMatch[1].trim());
      if (base && !map.has(base)) map.set(base, id);
      if (allowAlias) {
        const inner = foldSearch(parenMatch[2].trim());
        if (inner && !NON_ALIAS_PARENTHETICALS[inner] && !map.has(inner)) {
          map.set(inner, id);
        }
      }
    }
  };

  // 1. Exact "<Weapon> (<Cadet>)" entries first (disambiguates Mythril Gloves (Eight) vs accessory).
  for (const weapon of WEAPONS) {
    const fullKey = foldSearch(`${weapon.name} (${weapon.cadet})`);
    if (!map.has(fullKey)) map.set(fullKey, weapon.id);
  }
  // 2. Accessories (takes precedence for bare names like "Mythril Gloves" in Akademeia Armory).
  for (const accessory of ACCESSORIES) {
    register(accessory.name, accessory.id, true);
  }
  // 3. Consumables, Spoils, Stat Enhancers, Greens, Key Items & Costumes.
  for (const item of CONSUMABLES_AND_SPOILS) {
    register(item.name, item.id, true);
  }
  // 4. Phantoma families and all 29 Phantoma tier names (e.g. "Magenta Phantoma" -> phan-red).
  for (const phan of PHANTOMA_CATALOG) {
    const familyKey = foldSearch(`${phan.color} Phantoma`);
    if (!map.has(familyKey)) map.set(familyKey, phan.id);
    for (const segment of phan.tiers.split(/[→·]/)) {
      const tierName = segment
        .replace(/^\s*T\d+\s+/i, '')
        .replace(/\s*\([^)]*\)\s*$/, '')
        .trim();
      if (tierName) {
        const tierKey = foldSearch(`${tierName} Phantoma`);
        if (!map.has(tierKey)) map.set(tierKey, phan.id);
      }
    }
  }
  // 5. Fallback bare weapon names when unambiguous.
  for (const weapon of WEAPONS) {
    const bareKey = foldSearch(weapon.name);
    if (!map.has(bareKey)) map.set(bareKey, weapon.id);
  }

  return map;
}

const SHOP_ITEM_TARGET_MAP = buildShopItemTargetMap();
const SHOP_ROW_TARGETS: readonly (readonly (string | undefined)[])[] = ORIENCE_SHOPS.map((shop) =>
  shop.stock.map((row) => SHOP_ITEM_TARGET_MAP.get(foldSearch(row.item.trim()))),
);

function resolveTabForAnchor(anchorId: string): ArsenalTab | null {
  if (
    anchorId === 'arsenal-tab-cadets' ||
    anchorId === 'weapons-directory' ||
    anchorId.startsWith('ult-') ||
    anchorId.startsWith('wpn-')
  ) {
    return 'cadets';
  }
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

function requiredVisibleCount(index: number, total: number): number {
  if (index < 0) return PAGE_SIZE;
  return Math.min(total, Math.ceil((index + 1) / PAGE_SIZE) * PAGE_SIZE);
}

interface ResetFiltersButtonProps {
  onClick: () => void;
}

const ResetFiltersButton = memo(function ResetFiltersButton({ onClick }: ResetFiltersButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="t0-btn-ghost t0-touch inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold"
    >
      <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>Reset Filters</span>
    </button>
  );
});

interface CadetProfileCardProps {
  profile: CadetWeaponProfile;
  isChecked: boolean;
  spoilerSafe: boolean;
  onToggle: (id: string) => void;
}

const CadetProfileCard = memo(function CadetProfileCard({
  profile,
  isChecked,
  spoilerSafe,
  onToggle,
}: CadetProfileCardProps) {
  const label = useMemo(
    () =>
      cleanSpoilerText(
        `${profile.cadet}'s Ultimate Weapon ${profile.ultimateWeapon}`,
        spoilerSafe,
      ),
    [profile.cadet, profile.ultimateWeapon, spoilerSafe],
  );
  const handleToggle = useCallback(() => onToggle(profile.id), [onToggle, profile.id]);

  return (
    <article id={profile.id} tabIndex={-1} className="t0-dossier scroll-mt-36 space-y-2.5 p-3.5 sm:p-4">
      <div className="flex flex-wrap items-center gap-2">
        <T0Checkbox
          checked={isChecked}
          onChange={handleToggle}
          ariaLabel={`Mark ${label} as claimed`}
        />
        <div className="min-w-0 flex-1">
          <h2 className="font-codex text-lg font-bold leading-snug">{profile.cadet}</h2>
          <p className="text-xs font-semibold text-[var(--accent-brass-strong)]">
            {profile.weaponType} · {profile.ultimateWeapon} ({profile.ultimateStats})
          </p>
        </div>
      </div>

      <p className="text-xs text-[var(--text-secondary)]">
        <strong className="text-[var(--text-primary)]">Combat Role: </strong>
        <SpoilerText text={profile.role} spoilerSafe={spoilerSafe} allowReveal />
      </p>
      <p className="text-xs text-[var(--text-secondary)]">
        <strong className="text-[var(--text-primary)]">Signature Abilities: </strong>
        <SpoilerText text={profile.signatureAbilities} spoilerSafe={spoilerSafe} allowReveal />
      </p>

      <dl className="grid gap-2 border-t border-dashed border-[var(--border-dashed)] pt-2 text-xs text-[var(--text-secondary)] sm:grid-cols-2">
        <div>
          <dt className="font-semibold text-[var(--text-primary)]">200-KS Armory</dt>
          <dd>
            <SpoilerText text={profile.armory200Ks} spoilerSafe={spoilerSafe} allowReveal />
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-[var(--text-primary)]">300-KS 2× EXP SPP</dt>
          <dd>
            <SpoilerText text={profile.spp300KsDoubleExp} spoilerSafe={spoilerSafe} allowReveal />
          </dd>
        </div>
        <div>
          <dt className="mb-1 font-semibold text-[var(--text-primary)]">
            <span className="t0-stamp-crimson mr-1 px-1.5 py-0.5">Finis</span> Armory
          </dt>
          <dd>
            <SpoilerText text={profile.finisArmory} spoilerSafe={spoilerSafe} allowReveal />
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-[var(--accent-crystal-strong)]">
            800-Phantoma Unique Accessory
          </dt>
          <dd>
            <SpoilerText
              text={profile.uniqueAccessory800Phantoma}
              spoilerSafe={spoilerSafe}
              allowReveal
            />
          </dd>
        </div>
      </dl>
    </article>
  );
});

interface WeaponCardProps {
  weapon: WeaponEntry;
  spoilerSafe: boolean;
}

const WeaponCard = memo(function WeaponCard({ weapon, spoilerSafe }: WeaponCardProps) {
  return (
    <article id={weapon.id} tabIndex={-1} className="t0-dossier scroll-mt-36 space-y-2 p-3.5 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-codex text-base font-bold">
          <SpoilerText text={weapon.name} spoilerSafe={spoilerSafe} />
        </h3>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="t0-badge-crimson px-2 py-0.5 font-mono text-[11px] font-bold">
            ATK {weapon.attack}
          </span>
          <span className="t0-badge-brass px-2 py-0.5 text-xs font-bold">
            {weapon.cadet} · T{weapon.tier}
          </span>
        </div>
      </div>
      <p className="text-xs text-[var(--text-muted)]">
        {weapon.weaponType}
        {weapon.bonusEffect !== '—' && (
          <>
            {' · '}
            <span className="font-semibold text-[var(--accent-crystal-strong)]">
              <SpoilerText text={weapon.bonusEffect} spoilerSafe={spoilerSafe} allowReveal />
            </span>
          </>
        )}
      </p>
      <p className="text-xs text-[var(--text-secondary)]">
        <strong className="text-[var(--text-primary)]">How to obtain: </strong>
        <SpoilerText text={weapon.acquisition} spoilerSafe={spoilerSafe} allowReveal />
      </p>
    </article>
  );
});

interface AccessoryCardProps {
  entry: AccessoryEntry;
  spoilerSafe: boolean;
}

const AccessoryCard = memo(function AccessoryCard({ entry, spoilerSafe }: AccessoryCardProps) {
  return (
    <article id={entry.id} tabIndex={-1} className="t0-dossier scroll-mt-36 space-y-2 p-3.5 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-codex text-base font-bold">
          <Gem
            className="mr-1.5 inline h-4 w-4 text-[var(--accent-brass-strong)]"
            aria-hidden="true"
          />
          <SpoilerText text={entry.name} spoilerSafe={spoilerSafe} />
        </h2>
        <span className="t0-badge-brass px-2 py-0.5 text-xs font-bold">
          {entry.category}
        </span>
      </div>
      <p className="text-xs font-semibold text-[var(--accent-crystal-strong)]">
        <SpoilerText text={entry.statsAndEffects} spoilerSafe={spoilerSafe} allowReveal />
      </p>
      <p className="text-xs text-[var(--text-secondary)]">
        <strong className="text-[var(--text-primary)]">How to obtain: </strong>
        <SpoilerText text={entry.acquisition} spoilerSafe={spoilerSafe} allowReveal />
      </p>
      {entry.notes && (
        <p className="border-t border-[var(--border-subtle)] pt-1.5 text-xs text-[var(--text-muted)]">
          <SpoilerText text={entry.notes} spoilerSafe={spoilerSafe} allowReveal />
        </p>
      )}
    </article>
  );
});

interface SpellCardProps {
  spell: SpellEntry;
  spoilerSafe: boolean;
}

const SpellCard = memo(function SpellCard({ spell, spoilerSafe }: SpellCardProps) {
  return (
    <article id={spell.id} tabIndex={-1} className="t0-dossier scroll-mt-36 space-y-1.5 p-3.5 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-codex text-base font-bold">
          <SpoilerText text={spell.name} spoilerSafe={spoilerSafe} />
        </h3>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="t0-badge-steel px-2 py-0.5 text-xs font-bold">
            {spell.category}
          </span>
          <span className="t0-badge-muted px-2 py-0.5 font-mono text-[11px]">
            {spell.archetype}
          </span>
        </div>
      </div>
      <p className="text-xs text-[var(--text-secondary)]">
        <strong className="text-[var(--text-primary)]">Unlock: </strong>
        <SpoilerText text={spell.unlockMethod} spoilerSafe={spoilerSafe} allowReveal />
      </p>
      {spell.notes && (
        <p className="text-xs text-[var(--text-muted)]">
          <SpoilerText text={spell.notes} spoilerSafe={spoilerSafe} allowReveal />
        </p>
      )}
    </article>
  );
});

interface ItemCardProps {
  item: ConsumableOrSpoilEntry;
  dropTargets: readonly BestiaryDropTarget[];
  spoilerSafe: boolean;
  onNavigateToTarget: (view: ActiveView, anchorId?: string) => void;
}

const ItemCard = memo(function ItemCard({
  item,
  dropTargets,
  spoilerSafe,
  onNavigateToTarget,
}: ItemCardProps) {
  return (
    <article id={item.id} tabIndex={-1} className="t0-dossier scroll-mt-36 space-y-2 p-3.5 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-codex text-base font-bold">
          <SpoilerText text={item.name} spoilerSafe={spoilerSafe} />
        </h3>
        <span
          className={`px-2 py-0.5 text-xs font-bold ${ITEM_BADGE_CLASS[item.category]}`}
        >
          {item.category}
        </span>
      </div>
      <p className="text-xs font-semibold text-[var(--accent-crystal-strong)]">
        <SpoilerText text={item.effect} spoilerSafe={spoilerSafe} allowReveal />
      </p>
      <p className="text-xs text-[var(--text-secondary)]">
        <strong className="text-[var(--text-primary)]">Sources: </strong>
        <SpoilerText text={item.sources} spoilerSafe={spoilerSafe} allowReveal />
      </p>

      {dropTargets.length > 0 && (
        <div className="space-y-1.5 border-t border-[var(--border-subtle)] pt-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-[var(--text-muted)]">
            Bestiary Sources — Drop / Surrender / SO Target
          </p>
          <div className="flex flex-wrap gap-1.5">
            {dropTargets.map((target) => {
              const targetLabel = safeTitle(target.name, target.spoilerSafeName, spoilerSafe);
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
});

interface ShopCardProps {
  shop: ShopEntry;
  rowTargets: readonly (string | undefined)[];
  searchData: FoldedShopSearchData;
  queryTokens: readonly string[];
  isExpanded: boolean;
  spoilerSafe: boolean;
  onToggleExpanded: (shopId: string) => void;
  onNavigateToTarget: (view: ActiveView, anchorId?: string) => void;
}

const ShopCard = memo(function ShopCard({
  shop,
  rowTargets,
  searchData,
  queryTokens,
  isExpanded,
  spoilerSafe,
  onToggleExpanded,
  onNavigateToTarget,
}: ShopCardProps) {
  const hasQuery = queryTokens.length > 0;
  const visibleRowIndexes = useMemo(() => {
    if (hasQuery) {
      const matched: number[] = [];
      for (let i = 0; i < shop.stock.length; i += 1) {
        if (queryTokens.every((token) => searchData.rowHaystacks[i]?.includes(token))) {
          matched.push(i);
        }
      }
      if (matched.length > 0) return matched;
      return shop.stock.map((_, idx) => idx);
    }
    const count =
      !isExpanded && shop.stock.length > SHOP_PREVIEW_ROWS ? SHOP_PREVIEW_ROWS : shop.stock.length;
    const indexes: number[] = [];
    for (let i = 0; i < count; i += 1) indexes.push(i);
    return indexes;
  }, [hasQuery, isExpanded, queryTokens, searchData.rowHaystacks, shop.stock]);

  const canToggle = !hasQuery && shop.stock.length > SHOP_PREVIEW_ROWS;
  const handleToggle = useCallback(() => onToggleExpanded(shop.id), [onToggleExpanded, shop.id]);

  return (
    <article id={shop.id} tabIndex={-1} className="t0-dossier scroll-mt-36 space-y-2.5 p-3.5 sm:p-4">
      <div className="space-y-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-codex text-base font-bold">
            <SpoilerText text={shop.name} spoilerSafe={spoilerSafe} />
          </h3>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="t0-badge-muted px-2 py-0.5 font-mono text-[11px] font-bold">
              {shop.stock.length} items
            </span>
            <span className="t0-badge-steel px-2 py-0.5 text-xs font-bold">
              <SpoilerText text={shop.region} spoilerSafe={spoilerSafe} />
            </span>
          </div>
        </div>
        <p className="text-xs text-[var(--text-muted)]">
          <SpoilerText text={shop.unlockWindow} spoilerSafe={spoilerSafe} allowReveal />
        </p>
      </div>

      <div
        tabIndex={0}
        role="region"
        aria-label={`${searchData.safeShopName} stock table`}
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
                Unlock / Effect Notes
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)] text-[var(--text-secondary)]">
            {visibleRowIndexes.map((rowIdx) => {
              const row = shop.stock[rowIdx];
              if (!row) return null;
              const targetId = rowTargets[rowIdx];
              const safeRowItem = searchData.safeRowItems[rowIdx] ?? row.item;
              return (
                <tr key={`${shop.id}-${rowIdx}-${row.item}`}>
                  <td className="py-1.5 pr-3 font-medium text-[var(--text-primary)]">
                    {targetId ? (
                      <button
                        type="button"
                        onClick={() => onNavigateToTarget('arsenal', targetId)}
                        aria-label={`View ${safeRowItem} in encyclopedia`}
                        className="t0-btn-ghost t0-touch inline-flex items-center gap-1.5 px-2.5 py-1 text-left text-xs font-semibold text-[var(--accent-steel-strong)]"
                      >
                        <span>
                          <SpoilerText text={row.item} spoilerSafe={spoilerSafe} />
                        </span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </button>
                    ) : (
                      <SpoilerText text={row.item} spoilerSafe={spoilerSafe} />
                    )}
                  </td>
                  <td className="whitespace-nowrap py-1.5 pr-3 font-mono font-semibold text-[var(--accent-brass-strong)]">
                    {row.price}
                  </td>
                  <td className="py-1.5 text-[11px] text-[var(--text-muted)]">
                    {row.notes ? (
                      <SpoilerText text={row.notes} spoilerSafe={spoilerSafe} allowReveal />
                    ) : (
                      '—'
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {canToggle && (
        <div className="pt-1">
          <button
            type="button"
            aria-expanded={isExpanded}
            onClick={handleToggle}
            className="t0-btn-ghost t0-touch w-full px-3 text-xs font-semibold text-[var(--accent-steel-strong)]"
          >
            {isExpanded
              ? `Collapse Stock Table (showing all ${shop.stock.length} items)`
              : `Show All ${shop.stock.length} Stock Items (+${shop.stock.length - SHOP_PREVIEW_ROWS} more)`}
          </button>
        </div>
      )}
    </article>
  );
});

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
  const [weaponQuery, setWeaponQuery] = useState('');
  const [weaponCadet, setWeaponCadet] = useState<CadetFilter>('All');
  const [weaponVisibleCount, setWeaponVisibleCount] = useState(PAGE_SIZE);
  const [accessoryQuery, setAccessoryQuery] = useState('');
  const [accessoryCategory, setAccessoryCategory] = useState<AccessoryFilter>('All');
  const [accessoryVisibleCount, setAccessoryVisibleCount] = useState(PAGE_SIZE);
  const [spellQuery, setSpellQuery] = useState('');
  const [spellCategory, setSpellCategory] = useState<SpellFilter>('All');
  const [shopQuery, setShopQuery] = useState('');
  const [shopSubFilter, setShopSubFilter] = useState<ShopSubFilter>('all');
  const [itemCategory, setItemCategory] = useState<ItemCategoryFilter>('All');
  const [itemVisibleCount, setItemVisibleCount] = useState(PAGE_SIZE);
  const [expandedShops, setExpandedShops] = useState<Record<string, true>>({});

  const ultWeaponsDone = useMemo(
    () =>
      CADET_WEAPON_PROFILES.reduce(
        (count, profile) => count + (checked[profile.id] ? 1 : 0),
        0,
      ),
    [checked],
  );

  // Precompute all item/spoil -> Bestiary jump targets once via the isolated static lookup.
  const dropTargetsByItemId = useMemo(() => {
    const map = new Map<string, BestiaryDropTarget[]>();
    for (const item of CONSUMABLES_AND_SPOILS) {
      if (item.droppedBy?.length) {
        map.set(item.id, resolveBestiaryTargets(item.droppedBy));
      }
    }
    return map;
  }, []);

  const weaponHaystack = useMemo(() => {
    if (activeTab !== 'cadets') return EMPTY_STRINGS;
    return WEAPONS.map((w) =>
      foldSearch(
        cleanSpoilerText(
          `${w.name} ${w.cadet} ${w.weaponType} tier ${w.tier} atk ${w.attack} ${w.bonusEffect} ${w.acquisition}`,
          spoilerSafe,
        ),
      ),
    );
  }, [activeTab, spoilerSafe]);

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
      const targetNames = (dropTargetsByItemId.get(item.id) ?? EMPTY_DROP_TARGETS)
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

  const shopSearchData = useMemo((): readonly FoldedShopSearchData[] => {
    if (activeTab !== 'shops') return EMPTY_FOLDED_SHOPS;
    return ORIENCE_SHOPS.map((shop) => {
      const safeShopName = cleanSpoilerText(shop.name, spoilerSafe);
      const safeRowItems: string[] = [];
      const rowHaystacks: string[] = [];
      for (const row of shop.stock) {
        safeRowItems.push(cleanSpoilerText(row.item, spoilerSafe));
        rowHaystacks.push(
          foldSearch(cleanSpoilerText(`${row.item} ${row.price} ${row.notes ?? ''}`, spoilerSafe)),
        );
      }
      const header = foldSearch(
        cleanSpoilerText(`${shop.name} ${shop.region} ${shop.unlockWindow}`, spoilerSafe),
      );
      return {
        safeShopName,
        shopHaystack: `${header} ${rowHaystacks.join(' ')}`,
        rowHaystacks,
        safeRowItems,
      };
    });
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
      if (targetTab === 'cadets') {
        setWeaponQuery('');
        setWeaponCadet('All');
        if (anchorId.startsWith('wpn-')) {
          const idx = WEAPONS.findIndex((w) => w.id === anchorId);
          if (idx >= 0) {
            const needed = requiredVisibleCount(idx, WEAPONS.length);
            setWeaponVisibleCount((count) => Math.max(count, needed));
          }
        }
      } else if (targetTab === 'accessories') {
        setAccessoryQuery('');
        setAccessoryCategory('All');
        if (anchorId.startsWith('acc-')) {
          const idx = ACCESSORIES.findIndex((a) => a.id === anchorId);
          if (idx >= 0) {
            const needed = requiredVisibleCount(idx, ACCESSORIES.length);
            setAccessoryVisibleCount((count) => Math.max(count, needed));
          }
        }
      } else if (targetTab === 'magic') {
        setSpellQuery('');
        setSpellCategory('All');
      } else if (targetTab === 'shops') {
        setShopQuery('');
        setShopSubFilter('all');
        setItemCategory('All');
        if (
          anchorId.startsWith('item-') ||
          anchorId.startsWith('spoil-') ||
          anchorId.startsWith('cons-')
        ) {
          const idx = CONSUMABLES_AND_SPOILS.findIndex((item) => item.id === anchorId);
          if (idx >= 0) {
            const needed = requiredVisibleCount(idx, CONSUMABLES_AND_SPOILS.length);
            setItemVisibleCount((count) => Math.max(count, needed));
          }
        } else if (anchorId.startsWith('shop-')) {
          setExpandedShops((prev) => (prev[anchorId] ? prev : { ...prev, [anchorId]: true }));
        }
      }
    }

    return scheduleAnchorFocus(anchorId, onConsumeNav, { fallbackId: 'arsenal-heading' });
  }, [pendingNav, onConsumeNav]);

  const weaponTokens = useMemo(() => tokenizeQuery(weaponQuery), [weaponQuery]);
  const accessoryTokens = useMemo(() => tokenizeQuery(accessoryQuery), [accessoryQuery]);
  const spellTokens = useMemo(() => tokenizeQuery(spellQuery), [spellQuery]);
  const shopTokens = useMemo(() => tokenizeQuery(shopQuery), [shopQuery]);

  const filteredWeapons = useMemo(() => {
    if (activeTab !== 'cadets') return EMPTY_WEAPONS;
    if (weaponCadet === 'All' && weaponTokens.length === 0) return WEAPONS;
    return WEAPONS.filter(
      (w, index) =>
        (weaponCadet === 'All' || w.cadet === weaponCadet) &&
        weaponTokens.every((token) => weaponHaystack[index]?.includes(token)),
    );
  }, [activeTab, weaponCadet, weaponTokens, weaponHaystack]);

  const filteredAccessories = useMemo(() => {
    if (activeTab !== 'accessories') return EMPTY_ACCESSORIES;
    if (accessoryCategory === 'All' && accessoryTokens.length === 0) return ACCESSORIES;
    return ACCESSORIES.filter(
      (entry, index) =>
        (accessoryCategory === 'All' || entry.category === accessoryCategory) &&
        accessoryTokens.every((token) => accessoryHaystack[index]?.includes(token)),
    );
  }, [activeTab, accessoryCategory, accessoryTokens, accessoryHaystack]);

  const filteredSpells = useMemo(() => {
    if (activeTab !== 'magic') return EMPTY_SPELLS;
    if (spellCategory === 'All' && spellTokens.length === 0) return ALTOCRYSTARIUM_SPELLS;
    return ALTOCRYSTARIUM_SPELLS.filter(
      (spell, index) =>
        (spellCategory === 'All' || spell.category === spellCategory) &&
        spellTokens.every((token) => spellHaystack[index]?.includes(token)),
    );
  }, [activeTab, spellCategory, spellTokens, spellHaystack]);

  const filteredItems = useMemo(() => {
    if (activeTab !== 'shops' || shopSubFilter === 'shops') return EMPTY_ITEMS;
    if (itemCategory === 'All' && shopTokens.length === 0) return CONSUMABLES_AND_SPOILS;
    return CONSUMABLES_AND_SPOILS.filter(
      (item, index) =>
        (itemCategory === 'All' || item.category === itemCategory) &&
        shopTokens.every((token) => itemHaystack[index]?.includes(token)),
    );
  }, [activeTab, shopSubFilter, itemCategory, shopTokens, itemHaystack]);

  const filteredShopIndexes = useMemo(() => {
    if (activeTab !== 'shops' || shopSubFilter === 'items') return EMPTY_NUMBERS;
    if (shopTokens.length === 0) return ALL_SHOP_INDEXES;
    const out: number[] = [];
    for (let i = 0; i < ORIENCE_SHOPS.length; i += 1) {
      if (shopTokens.every((token) => shopSearchData[i]?.shopHaystack.includes(token))) {
        out.push(i);
      }
    }
    return out;
  }, [activeTab, shopSubFilter, shopTokens, shopSearchData]);

  const toggleShopExpanded = useCallback((shopId: string) => {
    setExpandedShops((prev) => {
      if (prev[shopId]) {
        const next = { ...prev };
        delete next[shopId];
        return next;
      }
      return { ...prev, [shopId]: true };
    });
  }, []);

  const hasWeaponFilters = weaponQuery.trim().length > 0 || weaponCadet !== 'All';
  const resetWeaponFilters = useCallback(() => {
    setWeaponQuery('');
    setWeaponCadet('All');
    setWeaponVisibleCount(PAGE_SIZE);
  }, []);

  const hasAccessoryFilters = accessoryQuery.trim().length > 0 || accessoryCategory !== 'All';
  const resetAccessoryFilters = useCallback(() => {
    setAccessoryQuery('');
    setAccessoryCategory('All');
    setAccessoryVisibleCount(PAGE_SIZE);
  }, []);

  const hasSpellFilters = spellQuery.trim().length > 0 || spellCategory !== 'All';
  const resetSpellFilters = useCallback(() => {
    setSpellQuery('');
    setSpellCategory('All');
  }, []);

  const hasShopFilters =
    shopQuery.trim().length > 0 || shopSubFilter !== 'all' || itemCategory !== 'All';
  const resetShopFilters = useCallback(() => {
    setShopQuery('');
    setShopSubFilter('all');
    setItemCategory('All');
    setItemVisibleCount(PAGE_SIZE);
  }, []);

  const shopsTabBothEmpty = filteredItems.length === 0 && filteredShopIndexes.length === 0;

  return (
    <div className="space-y-5">
      <header className="t0-dossier t0-brass-rule relative overflow-hidden p-4 sm:p-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 text-[var(--emblem-cog)] opacity-45"
        >
          <OrienceCogWatermark className="h-36 w-36" />
        </div>
        <p className="relative z-10 font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-crimson-strong)]">
          Dossier 05 // Rubrum Armory &amp; Supply
        </p>
        <h1
          id="arsenal-heading"
          tabIndex={-1}
          className="relative z-10 mt-1 flex scroll-mt-36 items-center gap-2.5 font-codex text-3xl font-bold"
        >
          <PhantomaShardIcon
            className="h-6 w-6 shrink-0 text-[var(--accent-crimson-strong)]"
            aria-hidden="true"
          />
          <span>Arsenal, Magic &amp; Shops</span>
        </h1>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Track all 14 Class Zero Ultimate Weapons, search the complete 224-weapon directory and all{' '}
          {ACCESSORIES.length} obtainable accessories, compare Altocrystarium spells and Phantoma
          routes, and look up every item, costume, enemy drop, and concrete Orience shop price.
        </p>

        <div className="mt-4 space-y-2 border-t border-dashed border-[var(--border-dashed)] pt-3">
          <p className="flex flex-wrap items-center justify-between gap-2 text-sm font-semibold">
            <span>Playthrough 3 True Gilgamesh Ultimate Weapons</span>
            <span
              className="font-mono text-xs tabular-nums text-[var(--accent-crimson-strong)]"
              aria-live="polite"
            >
              {ultWeaponsDone} / {CADET_WEAPON_PROFILES.length} claimed
            </span>
          </p>
          <TacticalSortieMeter
            value={ultWeaponsDone}
            max={CADET_WEAPON_PROFILES.length}
            segments={CADET_WEAPON_PROFILES.length}
            ariaLabel="Class Zero Ultimate Weapons progress"
          />
        </div>
      </header>

      <div
        role="tablist"
        aria-label="Arsenal, Magic, and Shops sections"
        onKeyDown={(e) => handleTabListKeyDown(e, ARSENAL_TABS, activeTab, setActiveTab, 'arsenal')}
        className="t0-dossier grid grid-cols-2 gap-1.5 p-2 sm:grid-cols-4"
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
              className="t0-tab-bevel t0-touch inline-flex min-w-0 scroll-mt-36 flex-wrap items-center justify-center gap-x-2 gap-y-0.5 px-3 py-2 text-center text-xs font-bold sm:text-sm"
            >
              {selected && <Type0TargetCursor active className="hidden h-3 w-4 shrink-0 sm:block" />}
              <span>{TAB_META[tab].label}</span>
              <span
                className={`font-mono text-[11px] ${
                  selected ? 'text-white/90' : 'text-[var(--text-muted)]'
                }`}
              >
                {TAB_META[tab].count}
              </span>
            </button>
          );
        })}
      </div>

      <section
        id="arsenal-panel-cadets"
        role="tabpanel"
        aria-labelledby="arsenal-tab-cadets"
        hidden={activeTab !== 'cadets'}
        className="space-y-4"
      >
        {activeTab === 'cadets' && (
          <>
            <article className="t0-callout-crimson space-y-3 p-4 sm:p-5">
              <div className="flex items-start gap-2.5">
                <AlertTriangle
                  className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-crimson-strong)]"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <h2 className="font-codex text-lg font-bold text-[var(--accent-crimson-strong)]">
                    <SpoilerText text={TRUE_GILGAMESH_GUIDE.title} spoilerSafe={spoilerSafe} />
                  </h2>
                  <p className="text-xs font-bold uppercase tracking-wide text-[var(--accent-brass-strong)]">
                    {TRUE_GILGAMESH_GUIDE.minimumPlaythrough}
                  </p>
                  <p className="text-sm text-[var(--text-primary)]">
                    <SpoilerText
                      text={TRUE_GILGAMESH_GUIDE.whyPlaythrough3}
                      spoilerSafe={spoilerSafe}
                      allowReveal
                    />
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
                        <SpoilerText text={step} spoilerSafe={spoilerSafe} allowReveal />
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
                        <SpoilerText text={rule} spoilerSafe={spoilerSafe} allowReveal />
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
              {CADET_WEAPON_PROFILES.map((profile) => (
                <CadetProfileCard
                  key={profile.id}
                  profile={profile}
                  isChecked={Boolean(checked[profile.id])}
                  spoilerSafe={spoilerSafe}
                  onToggle={toggleChecked}
                />
              ))}
            </div>

            <section
              id="weapons-directory"
              tabIndex={-1}
              className="scroll-mt-36 space-y-4 border-t border-[var(--border-subtle)] pt-5"
            >
              <div className="t0-dossier space-y-3 p-3.5 sm:p-4">
                <div>
                  <h2 className="flex items-center gap-2 font-codex text-lg font-bold">
                    <Swords
                      className="h-5 w-5 shrink-0 text-[var(--accent-crimson-strong)]"
                      aria-hidden="true"
                    />
                    Complete {WEAPONS.length}-Weapon Directory (16 Tiers × 14 Cadets)
                  </h2>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    Every equippable Class Zero weapon from Tier 1 starter arms through Tier 16 True
                    Gilgamesh ultimates, with exact Attack ratings, bonus effects, and shop or
                    Special Order unlock requirements.
                  </p>
                </div>

                <div className="flex flex-wrap items-end gap-2">
                  <label className="min-w-0 flex-1 space-y-1">
                    <span className="block text-xs font-semibold text-[var(--text-secondary)]">
                      Search all {WEAPONS.length} weapons
                    </span>
                    <span className="relative block">
                      <Search
                        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                        aria-hidden="true"
                      />
                      <input
                        type="search"
                        value={weaponQuery}
                        onChange={(e) => {
                          setWeaponQuery(e.currentTarget.value);
                          setWeaponVisibleCount(PAGE_SIZE);
                        }}
                        placeholder="Weapon name, cadet, bonus effect, shop, or Special Order…"
                        className="t0-control t0-touch w-full py-2 pl-9 pr-3 text-sm"
                      />
                    </span>
                  </label>
                  {hasWeaponFilters && <ResetFiltersButton onClick={resetWeaponFilters} />}
                </div>

                <div
                  role="group"
                  aria-label="Filter weapons by cadet"
                  className="flex flex-wrap gap-1.5"
                >
                  {CADET_FILTERS.map((cadet) => (
                    <button
                      key={cadet}
                      type="button"
                      aria-pressed={weaponCadet === cadet}
                      onClick={() => {
                        setWeaponCadet(cadet);
                        setWeaponVisibleCount(PAGE_SIZE);
                      }}
                      className={`t0-touch px-3 text-xs font-semibold ${
                        weaponCadet === cadet ? 't0-btn-active' : 't0-btn-ghost'
                      }`}
                    >
                      {cadet === 'All' ? `All (${WEAPONS.length})` : `${cadet} (16)`}
                    </button>
                  ))}
                </div>
              </div>

              {filteredWeapons.length === 0 ? (
                <div
                  role="status"
                  className="t0-inset flex flex-wrap items-center justify-between gap-3 p-3.5 text-xs text-[var(--text-muted)]"
                >
                  <span>No weapons match these filters.</span>
                  <ResetFiltersButton onClick={resetWeaponFilters} />
                </div>
              ) : (
                <>
                  <p role="status" className="text-xs font-medium text-[var(--text-muted)]">
                    Showing {Math.min(weaponVisibleCount, filteredWeapons.length)} of{' '}
                    {filteredWeapons.length} weapons
                  </p>

                  <div className="grid gap-3 lg:grid-cols-2">
                    {filteredWeapons.slice(0, weaponVisibleCount).map((weapon) => (
                      <WeaponCard key={weapon.id} weapon={weapon} spoilerSafe={spoilerSafe} />
                    ))}
                  </div>

                  {weaponVisibleCount < filteredWeapons.length && (
                    <div className="flex flex-wrap justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => setWeaponVisibleCount((count) => count + PAGE_SIZE)}
                        className="t0-btn-primary t0-touch px-4 text-sm"
                      >
                        Show More
                      </button>
                      <button
                        type="button"
                        onClick={() => setWeaponVisibleCount(filteredWeapons.length)}
                        className="t0-btn-ghost t0-touch px-4 text-sm font-semibold"
                      >
                        Show All ({filteredWeapons.length})
                      </button>
                    </div>
                  )}
                </>
              )}
            </section>
          </>
        )}
      </section>

      <section
        id="arsenal-panel-accessories"
        role="tabpanel"
        aria-labelledby="arsenal-tab-accessories"
        hidden={activeTab !== 'accessories'}
        className="space-y-4"
      >
        {activeTab === 'accessories' && (
          <>
            <div className="t0-dossier space-y-3 p-3.5 sm:p-4">
              <div className="flex flex-wrap items-end gap-2">
                <label className="min-w-0 flex-1 space-y-1">
                  <span className="block text-xs font-semibold text-[var(--text-secondary)]">
                    Search all {ACCESSORIES.length} obtainable accessories
                  </span>
                  <span className="relative block">
                    <Search
                      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={accessoryQuery}
                      onChange={(e) => {
                        setAccessoryQuery(e.currentTarget.value);
                        setAccessoryVisibleCount(PAGE_SIZE);
                      }}
                      placeholder="Name, stat effect, tome, shop, or unlock source…"
                      className="t0-control t0-touch w-full py-2 pl-9 pr-3 text-sm"
                    />
                  </span>
                </label>
                {hasAccessoryFilters && <ResetFiltersButton onClick={resetAccessoryFilters} />}
              </div>

              <div role="group" aria-label="Accessory categories" className="flex flex-wrap gap-1.5">
                {ACCESSORY_CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={accessoryCategory === category}
                    onClick={() => {
                      setAccessoryCategory(category);
                      setAccessoryVisibleCount(PAGE_SIZE);
                    }}
                    className={`t0-touch px-3 text-xs font-semibold ${
                      accessoryCategory === category ? 't0-btn-active' : 't0-btn-ghost'
                    }`}
                  >
                    {category === 'All'
                      ? `All (${ACCESSORIES.length})`
                      : `${category} (${ACCESSORY_COUNTS_BY_CATEGORY[category]})`}
                  </button>
                ))}
              </div>
            </div>

            {filteredAccessories.length === 0 ? (
              <div
                role="status"
                className="t0-inset flex flex-wrap items-center justify-between gap-3 p-3.5 text-xs text-[var(--text-muted)]"
              >
                <span>No accessories match these filters.</span>
                <ResetFiltersButton onClick={resetAccessoryFilters} />
              </div>
            ) : (
              <>
                <p role="status" className="text-xs font-medium text-[var(--text-muted)]">
                  Showing {Math.min(accessoryVisibleCount, filteredAccessories.length)} of{' '}
                  {filteredAccessories.length} obtainable accessories
                </p>

                <div className="grid gap-3 lg:grid-cols-2">
                  {filteredAccessories.slice(0, accessoryVisibleCount).map((entry) => (
                    <AccessoryCard key={entry.id} entry={entry} spoilerSafe={spoilerSafe} />
                  ))}
                </div>

                {accessoryVisibleCount < filteredAccessories.length && (
                  <div className="flex flex-wrap justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => setAccessoryVisibleCount((count) => count + PAGE_SIZE)}
                      className="t0-btn-primary t0-touch px-4 text-sm"
                    >
                      Show More
                    </button>
                    <button
                      type="button"
                      onClick={() => setAccessoryVisibleCount(filteredAccessories.length)}
                      className="t0-btn-ghost t0-touch px-4 text-sm font-semibold"
                    >
                      Show All ({filteredAccessories.length})
                    </button>
                  </div>
                )}
              </>
            )}

            <aside className="t0-callout-steel space-y-2 p-3.5 text-xs sm:p-4">
              <h2 className="flex items-center gap-1.5 font-codex text-sm font-bold text-[var(--accent-steel-strong)]">
                <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
                Unobtainable Reference Entries ({UNOBTAINABLE_ACCESSORIES.length} Story / SP-Only)
              </h2>
              <p className="text-[var(--text-secondary)]">
                Final Fantasy Type-0 HD contains {ACCESSORIES.length} obtainable accessories plus{' '}
                {UNOBTAINABLE_ACCESSORIES.length} scenario/guest-only accessories that cannot be
                kept in player inventory:
              </p>
              <ul className="list-disc space-y-1 pl-4 text-[var(--text-secondary)]">
                {UNOBTAINABLE_ACCESSORIES.map((entry) => (
                  <li key={entry.name}>
                    <strong className="text-[var(--text-primary)]">
                      <SpoilerText text={entry.name} spoilerSafe={spoilerSafe} />
                    </strong>{' '}
                    (
                    <span className="font-semibold text-[var(--accent-crystal-strong)]">
                      <SpoilerText text={entry.statsAndEffects} spoilerSafe={spoilerSafe} />
                    </span>
                    ) — <SpoilerText text={entry.notes} spoilerSafe={spoilerSafe} allowReveal />
                  </li>
                ))}
              </ul>
            </aside>
          </>
        )}
      </section>

      <section
        id="arsenal-panel-magic"
        role="tabpanel"
        aria-labelledby="arsenal-tab-magic"
        hidden={activeTab !== 'magic'}
        className="space-y-5"
      >
        {activeTab === 'magic' && (
          <>
            <div className="t0-callout-steel space-y-1 p-3.5 text-xs text-[var(--text-primary)] sm:p-4">
              <h2 className="flex items-center gap-1.5 font-codex text-sm font-bold text-[var(--accent-steel-strong)]">
                <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                Altocrystarium Spell Roster ({PERMANENT_SPELL_COUNT} Permanent +{' '}
                {SP_CLASS_SPELL_COUNT} Temporary SP Class = {ALTOCRYSTARIUM_SPELLS.length} Total)
              </h2>
              <p className="text-[var(--text-secondary)]">
                There is <strong className="text-[var(--text-primary)]">no Thunder RF-II</strong> in
                Final Fantasy Type-0 HD—Lightning has 9 permanent spells while Fire and Ice each
                have 10. The 16 SP Class spells apply only while holding that matching Support
                Personnel class.
              </p>
            </div>

            <div className="t0-dossier space-y-3 p-3.5 sm:p-4">
              <div className="flex flex-wrap items-end gap-2">
                <label className="min-w-0 flex-1 space-y-1">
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
                {hasSpellFilters && <ResetFiltersButton onClick={resetSpellFilters} />}
              </div>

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

            {filteredSpells.length === 0 ? (
              <div
                role="status"
                className="t0-inset flex flex-wrap items-center justify-between gap-3 p-3.5 text-xs text-[var(--text-muted)]"
              >
                <span>No spells match these filters.</span>
                <ResetFiltersButton onClick={resetSpellFilters} />
              </div>
            ) : (
              <>
                <p role="status" className="text-xs font-medium text-[var(--text-muted)]">
                  Showing {filteredSpells.length} of {ALTOCRYSTARIUM_SPELLS.length} spells
                </p>

                <div className="grid gap-3 lg:grid-cols-2">
                  {filteredSpells.map((spell) => (
                    <SpellCard key={spell.id} spell={spell} spoilerSafe={spoilerSafe} />
                  ))}
                </div>
              </>
            )}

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
                  Match your finishing blow to the Phantoma color you need in the Altocrystarium,
                  then spend surplus Phantoma on permanent stat enhancers.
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
                        className={`${PHANTOMA_BADGE_CLASS[entry.color]} px-2 py-0.5 font-mono text-[11px] font-bold`}
                      >
                        {entry.mpRecovery}
                      </span>
                    </div>
                    <p className="font-medium text-[var(--text-primary)]">
                      <SpoilerText text={entry.tiers} spoilerSafe={spoilerSafe} allowReveal />
                    </p>
                    <p>
                      <strong className="text-[var(--text-primary)]">Primary uses: </strong>
                      <SpoilerText text={entry.primaryUse} spoilerSafe={spoilerSafe} allowReveal />
                    </p>
                    <p>
                      <strong className="text-[var(--text-primary)]">Best farming spots: </strong>
                      <SpoilerText text={entry.bestFarm} spoilerSafe={spoilerSafe} allowReveal />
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
                        <SpoilerText
                          text={rule.dropBehavior}
                          spoilerSafe={spoilerSafe}
                          allowReveal
                        />
                      </p>
                      <p>
                        <SpoilerText
                          text={rule.tacticalNote}
                          spoilerSafe={spoilerSafe}
                          allowReveal
                        />
                      </p>
                    </article>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="font-codex text-base font-bold">
                  40× Phantoma Permanent Stat Enhancer Trades (All {PHANTOMA_ENHANCER_TRADES.length}
                  )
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
                            <SpoilerText text={trade.enhancer} spoilerSafe={spoilerSafe} />
                          </td>
                          <td className="whitespace-nowrap py-2 pr-3 font-mono font-bold text-[var(--accent-crystal-strong)]">
                            <SpoilerText text={trade.statGain} spoilerSafe={spoilerSafe} />
                          </td>
                          <td className="whitespace-nowrap py-2 pr-3 font-medium text-[var(--accent-brass-strong)]">
                            <SpoilerText text={trade.cost} spoilerSafe={spoilerSafe} />
                          </td>
                          <td className="py-2">
                            <span className="text-[var(--text-primary)]">
                              <SpoilerText
                                text={trade.location}
                                spoilerSafe={spoilerSafe}
                                allowReveal
                              />
                            </span>
                            {trade.notes && (
                              <span className="block text-[11px] text-[var(--text-muted)]">
                                <SpoilerText
                                  text={trade.notes}
                                  spoilerSafe={spoilerSafe}
                                  allowReveal
                                />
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
          </>
        )}
      </section>

      <section
        id="arsenal-panel-shops"
        role="tabpanel"
        aria-labelledby="arsenal-tab-shops"
        hidden={activeTab !== 'shops'}
        className="space-y-5"
      >
        {activeTab === 'shops' && (
          <>
            <div className="t0-dossier space-y-3 p-3.5 sm:p-4">
              <div className="flex flex-wrap items-end gap-2">
                <label className="min-w-0 flex-1 space-y-1">
                  <span className="block text-xs font-semibold text-[var(--text-secondary)]">
                    Search items, monster spoils, costumes, and Orience shops
                  </span>
                  <span className="relative block">
                    <Search
                      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={shopQuery}
                      onChange={(e) => {
                        setShopQuery(e.currentTarget.value);
                        setItemVisibleCount(PAGE_SIZE);
                      }}
                      placeholder="Item, enemy dropper, costume, green, town, or shop stock…"
                      className="t0-control t0-touch w-full py-2 pl-9 pr-3 text-sm"
                    />
                  </span>
                </label>
                {hasShopFilters && <ResetFiltersButton onClick={resetShopFilters} />}
              </div>

              <div role="group" aria-label="Items and shops filter" className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  aria-pressed={shopSubFilter === 'all'}
                  onClick={() => {
                    setShopSubFilter('all');
                    setItemVisibleCount(PAGE_SIZE);
                  }}
                  className={`t0-touch px-3 text-xs font-semibold ${
                    shopSubFilter === 'all' ? 't0-btn-active' : 't0-btn-ghost'
                  }`}
                >
                  All ({CONSUMABLES_AND_SPOILS.length} Items &amp; {ORIENCE_SHOPS.length} Shops)
                </button>
                <button
                  type="button"
                  aria-pressed={shopSubFilter === 'items'}
                  onClick={() => {
                    setShopSubFilter('items');
                    setItemVisibleCount(PAGE_SIZE);
                  }}
                  className={`t0-touch px-3 text-xs font-semibold ${
                    shopSubFilter === 'items' ? 't0-btn-active' : 't0-btn-ghost'
                  }`}
                >
                  Items, Spoils &amp; Costumes ({CONSUMABLES_AND_SPOILS.length})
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

              {shopSubFilter !== 'shops' && (
                <div
                  role="group"
                  aria-label="Item categories"
                  className="flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-2.5"
                >
                  {ITEM_CATEGORIES.map((category) => (
                    <button
                      key={category}
                      type="button"
                      aria-pressed={itemCategory === category}
                      onClick={() => {
                        setItemCategory(category);
                        setItemVisibleCount(PAGE_SIZE);
                      }}
                      className={`t0-touch px-3 text-xs font-semibold ${
                        itemCategory === category ? 't0-btn-active' : 't0-btn-ghost'
                      }`}
                    >
                      {category === 'All'
                        ? `All Categories (${CONSUMABLES_AND_SPOILS.length})`
                        : `${category} (${ITEM_COUNTS_BY_CATEGORY[category]})`}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {shopsTabBothEmpty ? (
              <div
                role="status"
                className="t0-inset flex flex-wrap items-center justify-between gap-3 p-3.5 text-xs text-[var(--text-muted)]"
              >
                <span>No items or shops match these filters.</span>
                <ResetFiltersButton onClick={resetShopFilters} />
              </div>
            ) : (
              <>
                <p role="status" className="text-xs font-medium text-[var(--text-muted)]">
                  Showing {Math.min(itemVisibleCount, filteredItems.length)} of{' '}
                  {filteredItems.length} items and {filteredShopIndexes.length} shops
                </p>

                {shopSubFilter !== 'shops' && (
                  <section className="space-y-3">
                    <h2 className="flex items-center gap-2 font-codex text-lg font-bold">
                      <Package
                        className="h-5 w-5 shrink-0 text-[var(--accent-brass-strong)]"
                        aria-hidden="true"
                      />
                      Items, {SPOIL_COUNT} Monster Spoils, Enhancers, Greens, Key Items &amp;
                      Costumes
                    </h2>

                    {filteredItems.length === 0 ? (
                      <div className="t0-inset flex flex-wrap items-center justify-between gap-3 p-3 text-xs text-[var(--text-muted)]">
                        <span>No items match your search and category filters.</span>
                        <ResetFiltersButton onClick={resetShopFilters} />
                      </div>
                    ) : (
                      <>
                        <div className="grid gap-3 lg:grid-cols-2">
                          {filteredItems.slice(0, itemVisibleCount).map((item) => (
                            <ItemCard
                              key={item.id}
                              item={item}
                              dropTargets={dropTargetsByItemId.get(item.id) ?? EMPTY_DROP_TARGETS}
                              spoilerSafe={spoilerSafe}
                              onNavigateToTarget={onNavigateToTarget}
                            />
                          ))}
                        </div>

                        {itemVisibleCount < filteredItems.length && (
                          <div className="flex flex-wrap justify-center gap-2">
                            <button
                              type="button"
                              onClick={() => setItemVisibleCount((count) => count + PAGE_SIZE)}
                              className="t0-btn-primary t0-touch px-4 text-sm"
                            >
                              Show More
                            </button>
                            <button
                              type="button"
                              onClick={() => setItemVisibleCount(filteredItems.length)}
                              className="t0-btn-ghost t0-touch px-4 text-sm font-semibold"
                            >
                              Show All ({filteredItems.length})
                            </button>
                          </div>
                        )}
                      </>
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
                      Orience Shops ({ORIENCE_SHOPS.length} Concrete Stock Tables)
                    </h2>

                    {filteredShopIndexes.length === 0 ? (
                      <div className="t0-inset flex flex-wrap items-center justify-between gap-3 p-3 text-xs text-[var(--text-muted)]">
                        <span>No Orience shops match your search.</span>
                        <ResetFiltersButton onClick={resetShopFilters} />
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {filteredShopIndexes.map((shopIdx) => {
                          const shop = ORIENCE_SHOPS[shopIdx];
                          const searchData = shopSearchData[shopIdx];
                          if (!shop || !searchData) return null;
                          return (
                            <ShopCard
                              key={shop.id}
                              shop={shop}
                              rowTargets={SHOP_ROW_TARGETS[shopIdx] ?? EMPTY_STRINGS}
                              searchData={searchData}
                              queryTokens={shopTokens}
                              isExpanded={Boolean(expandedShops[shop.id])}
                              spoilerSafe={spoilerSafe}
                              onToggleExpanded={toggleShopExpanded}
                              onNavigateToTarget={onNavigateToTarget}
                            />
                          );
                        })}
                      </div>
                    )}
                  </section>
                )}
              </>
            )}
          </>
        )}
      </section>

      <ScratchpadBox
        noteKey="arsenal-notes"
        label="Arsenal & Shopping Notes"
        placeholder="Track remaining Gilgamesh portals, Phantoma counts for stat enhancers, or gear to buy next…"
      />
    </div>
  );
}
