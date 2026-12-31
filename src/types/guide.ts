export type ActiveView =
  | 'hub'
  | 'walkthrough'
  | 'freetime'
  | 'collectibles'
  | 'bestiary'
  | 'arsenal'
  | 'trophies';

export type GuidePlatform = 'ps4' | 'xbox' | 'steam';

export type GuideScopeTag =
  | 'story'
  | 'missable'
  | 'code-crimson'
  | 'finis'
  | 'endgame'
  | 'platform-specific';

export type PlaystyleMode = 'story' | 'platinum' | '100%';

export type RecoveryStatus =
  | 'permanent'
  | 'next-playthrough'
  | 'mission-replay'
  | 'new-game-plus'
  | 'postgame';

export interface GuidePreferences {
  spoilerSafe: boolean;
  theme: 'dark' | 'light';
  platform: GuidePlatform;
  reviewedWatchpoints: string[];
  activeChapter: number; // 1..8
  routeBookmark: string; // '' or 'ch-1:step-01'
  hideCompleted: boolean;
  activeScopes: GuideScopeTag[];
}

export interface GuidePersistedState {
  schemaVersion: 2;
  guideSlug: 'ff-type-0';
  checked: Record<string, true>;
  notes: Record<string, string>;
  preferences: GuidePreferences;
}

export type SyncStatus =
  | 'local-only'
  | 'loading-cloud'
  | 'saved'
  | 'saving'
  | 'conflict'
  | 'error';

export interface SyncConflict {
  localState: GuidePersistedState;
  cloudState: GuidePersistedState;
  addedLocalIds: string[];
  addedCloudIds: string[];
  differingNoteKeys: string[];
  differingWatchpointIds: string[];
}

export interface CriticalWatchpoint {
  id: string;
  chapter: number;
  title: string;
  severity: 'critical' | 'warning';
  recoveryStatus: RecoveryStatus;
  cutoff: string;
  summary: string;
  action: string;
  targetView: ActiveView;
  targetAnchorId?: string;
  targetChapter?: number;
}

export interface ChapterMeta {
  chapter: number;
  shortLabel: string;
  title: string;
  spoilerSafeTitle?: string;
  freeTimeBreaks: string;
  freeTimeTotalHours: number;
  primaryMissions: string;
  codeCrimsonMission?: string;
  summary: string;
}

export interface MissionRankProfile {
  clearTime: string; // MM:SS or Fixed
  target: number; // Minimum Phantoma, or completed objectives for RTS sorties
  casualties: number; // Maximum for an A sub-rank
  firstClear: readonly {
    condition?: string;
    officer: string;
    agito: string;
    finis: string;
  }[];
  commonUnlock?: string;
  note?: string;
}

export interface WalkthroughRouteEntry {
  title: string;
  instructions?: string;
  warning?: boolean;
  orders?: readonly {
    objective: string;
    time: string;
    effect?: string;
    reward: string;
  }[];
}

export interface WalkthroughMechanicIntro {
  title: string;
  text: string;
}

export interface ShopRecommendedBuy {
  item: string;
  cost: string;
  reason: string;
  condition?: string;
  afterStoryClear?: boolean;
}

export interface WalkthroughShopUnlock {
  shopId: string;
  shopName: string;
  region: string;
  unlockCondition: string;
  recoveryStatus?: RecoveryStatus;
  afterStoryClear?: boolean;
  recommendedBuys: readonly ShopRecommendedBuy[];
  notableStock?: readonly { item: string; price: string; notes?: string; afterStoryClear?: boolean }[];
}

export interface BossQuickCard {
  bestiaryId: string;
  bossName: string;
  spoilerSafeName?: string;
  hp?: string;
  encounterNote?: string;
  weakness: string;
  immuneResist: string;
  keyDropOrReward: string;
  sightTrigger: string;
  killMoveWarning: string;
  playstyleMin?: PlaystyleMode;
  afterStoryClear?: boolean;
}

export interface WalkthroughFieldNote {
  title: string;
  category: 'Field Pickup' | 'NPC Chain' | 'Cactuar' | 'Moogle Reward' | 'Missable Warning';
  recoveryStatus: RecoveryStatus;
  summary: string;
  items?: readonly { label: string; detail: string }[];
}

export interface PreCutoffGateConfig {
  id: string;
  chapter: number;
  title: string;
  cutoffLabel: string;
  recoveryStatus: RecoveryStatus;
  summary: string;
  trackableIds: readonly string[];
  replayOnlyTrackableIds?: readonly string[];
  platinumTrackableIds?: readonly string[];
  storyTrackableIds?: readonly string[];
  manualReminders?: readonly string[];
}

export interface WalkthroughStep {
  id: string; // step-01..step-32
  chapter: number;
  order: number;
  kind: 'mission' | 'freetime' | 'code-crimson' | 'rts' | 'finale';
  title: string;
  spoilerSafeTitle?: string;
  recommendedLevel?: string;
  freeTimeHours?: number;
  freeTimeLabel?: string;
  scopes: GuideScopeTag[];
  recoveryStatus?: RecoveryStatus;
  summary: string;
  mechanicIntroductions?: readonly WalkthroughMechanicIntro[];
  objectives: string[];
  tactics?: string;
  replayNotes?: readonly string[];
  warningBanner?: string;
  tacticalCallout?: {
    label: string;
    tone: 'crimson' | 'brass';
    text: string;
  };
  sRank?: MissionRankProfile;
  route?: readonly WalkthroughRouteEntry[];
  bossQuickCards?: readonly BossQuickCard[];
  shopUnlocks?: readonly WalkthroughShopUnlock[];
  fieldNotes?: readonly WalkthroughFieldNote[];
  preCutoffGate?: PreCutoffGateConfig;
  linkedTrialIds?: string[];
  linkedTaskIds?: string[];
  linkedLectureIds?: string[];
  linkedRecruitIds?: string[];
  linkedCh8SceneIds?: string[];
  linkedCrystalIds?: string[];
  linkedEidolonIds?: string[];
  linkedBestiaryIds?: string[];
  linkedAchievementIds?: string[];
  linkedEndgameIds?: string[];
}

export interface FreeTimeBreakPlan {
  id: string;
  chapter: number;
  breakNumber: number;
  label: string;
  inGameTimer: string;
  usableHours: number;
  location: string;
  worldMapOpen: boolean;
  trialsAvailable: number;
  warningBanner?: string;
  pt1Recommendations: string[];
  pt2Recommendations: string[];
  keyEvents: {
    npc: string;
    location: string;
    window: string;
    reward: string;
    priority: 'PT1' | 'PT2' | 'NG+ Exclusive' | 'PT1 Mandatory';
  }[];
}

export interface ExpertTrialEntry {
  id: string; // trial-01..trial-20
  number: number;
  chapter: number;
  ft1Only?: boolean;
  name: string;
  level: number;
  maxParty: number;
  combatType: 'Combat' | 'RTS';
  regionUnlock: string;
  officerReward: string;
  agitoReward: string;
  finisReward: string;
  notes?: string;
}

export interface TaskEntry {
  id: string; // task-01..task-77
  number: number;
  chapter: number;
  breakLabel: string;
  category: 'Akademeia' | 'Ingram' | 'Town';
  name: string;
  location: string;
  client: string;
  objective: string;
  reward: string;
  missableWarning?: string;
  notes?: string;
}

export interface MoglinLectureEntry {
  id: string; // lec-pt1-01..30 | lec-ng-01..30
  playthrough: 'PT1' | 'NG+';
  chapter: number;
  breakLabel: string;
  code: string;
  reward: string;
  isSpellUnlock?: boolean;
}

export interface RecruitEntry {
  id: string; // rec-01..rec-05
  name: string;
  stepsSummary: string;
  finalReward: string;
  ch8SceneId?: string;
  ch8SceneTitle?: string;
}

export interface Ch8MissableScene {
  id: string; // ch8-01..ch8-04
  npc: string;
  location: string;
  annalsTitle: string;
  reward: string;
  hdWarning: string;
}

export interface LcieCrystalEntry {
  id: string; // crys-01..crys-43
  number: number;
  name: string;
  spoilerSafeName?: string;
  area: string;
  chapterGate: string;
  acquisition: string;
  requiresSetzer?: boolean;
  spoiler?: boolean;
  notes?: string;
}

export interface EidolonEntry {
  id: string; // eid-01..eid-22
  number: number;
  eidolonClass: 'Ifrit' | 'Shiva' | 'Golem' | 'Diabolos' | 'Odin' | 'Bahamut';
  name: string;
  unlockMethod: string;
  requiresNgPlus?: boolean;
  difficulty: 'Story' | 'Officer' | 'Agito' | 'SO';
  notes?: string;
}

export interface EndgameMilestoneEntry {
  id: string; // end-01..end-08
  title: string;
  spoilerSafeTitle?: string;
  category: 'Airship' | 'Superboss' | 'Questline' | 'Breeding' | 'SPP' | 'Finis';
  unlockWindow: string;
  reward: string;
  summary: string;
  steps: string[];
}

export type BestiaryCategory =
  | 'Militesi Infantry'
  | 'Militesi Magitek Armor'
  | 'Concordia & Draconic'
  | 'Dominion & Constructs'
  | 'Wild Beasts & Elementals'
  | 'Apex Monsters'
  | 'Superboss & Rursus'
  | 'Historical Personae (Lookup Only)';

export interface BestiaryEntry {
  id: string; // best-01..best-81 or persona-01..03
  rubicusNumber?: number; // 1..81 for tracked Rubicus entries
  lookupOnly?: boolean;
  name: string;
  spoilerSafeName?: string;
  variants?: string;
  category: BestiaryCategory;
  locations: string;
  baseHp?: string;
  affinities: string;
  statusImmunities: string;
  sightWindow: string;
  dropsAndPhantoma: string;
  tactics: string;
  isBoss?: boolean;
}

export interface CadetWeaponProfile {
  id: string; // ult-01..ult-14
  cadet: string;
  weaponType: string;
  role: string;
  signatureAbilities: string;
  armory200Ks: string;
  spp300KsDoubleExp: string;
  finisArmory: string;
  ultimateWeapon: string;
  ultimateStats: string;
  uniqueAccessory800Phantoma: string;
}

export interface WeaponEntry {
  id: string; // wpn-001..wpn-224
  cadet: string;
  tier: number; // 1..16
  weaponType: string;
  name: string;
  attack: number;
  bonusEffect: string;
  acquisition: string;
}

export type AccessoryCategory =
  | 'Bangles & Bracelets'
  | 'Rings'
  | 'Gloves & Gauntlets'
  | 'Shields & Targes'
  | 'Magic Tomes'
  | 'Elemental & Wyrm Armlets'
  | 'Headgear, Armor & Footwear'
  | 'Status & Weather Gear'
  | 'Breakable & After-Dark'
  | 'SP Rank Ladder'
  | 'Character-Unique'
  | 'Endgame & Unique';

export interface AccessoryEntry {
  id: string; // acc-001..acc-253
  name: string;
  category: AccessoryCategory;
  statsAndEffects: string;
  acquisition: string;
  notes?: string;
}

export interface UnobtainableAccessoryEntry {
  name: string;
  statsAndEffects: string;
  notes: string;
}

export interface SpellEntry {
  id: string;
  name: string;
  category: 'Fire' | 'Ice' | 'Lightning' | 'Defense & Support' | 'Unique' | 'SP Class (Temporary)';
  archetype: string;
  unlockMethod: string;
  notes?: string;
}

export interface PhantomaEntry {
  id: string;
  color: 'Red' | 'Blue' | 'Yellow' | 'Green' | 'Purple' | 'White & Special';
  tiers: string;
  mpRecovery: string;
  primaryUse: string;
  bestFarm: string;
}

export type ItemCatalogCategory =
  | 'Recovery'
  | 'Militesi & Concordian'
  | 'Monster Spoil'
  | 'Resale & Collector'
  | 'Stat Enhancer'
  | 'Present & Green'
  | 'Key Item'
  | 'Costume';

export interface ConsumableOrSpoilEntry {
  id: string;
  name: string;
  category: ItemCatalogCategory;
  effect: string;
  sources: string;
  droppedBy?: string[];
}

export interface ShopEntry {
  id: string;
  name: string;
  region: string;
  unlockWindow: string;
  stock: { item: string; price: string; notes?: string }[];
}

export interface AchievementEntry {
  id: string; // ach-01..ach-50
  number: number;
  name: string;
  description: string;
  psGrade: 'Platinum' | 'Gold' | 'Silver' | 'Bronze';
  xboxGamerscore: number; // 0 for Platinum, 80/30/15 for 49 others (= 1000G)
  platforms: GuidePlatform[];
  tag: 'Story' | 'Replay' | 'Ch. 7 Cutoff' | 'Cumulative';
  guideTip: string;
  targetView?: ActiveView;
  targetAnchorId?: string;
  targetChapter?: number;
}

export interface SearchResultItem {
  id: string;
  kind:
    | 'Chapter'
    | 'Walkthrough Step'
    | 'Expert Trial'
    | 'Task'
    | 'Moglin Lecture'
    | 'Recruit'
    | 'Ch. 8 Missable'
    | "l'Cie Crystal"
    | 'Eidolon'
    | 'Endgame'
    | 'Rubicus Bestiary'
    | 'Cadet & Weapon'
    | 'Weapon'
    | 'Accessory'
    | 'Altocrystarium Spell'
    | 'Phantoma'
    | 'Item & Spoil'
    | 'Shop'
    | 'Trophy / Achievement';
  title: string;
  subtitle: string;
  keywords: string;
  targetView: ActiveView;
  targetChapter?: number;
  targetAnchorId?: string;
}
