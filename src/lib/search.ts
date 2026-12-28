import {
  ACCESSORIES,
  ALTOCRYSTARIUM_SPELLS,
  CADET_WEAPON_PROFILES,
  CONSUMABLES_AND_SPOILS,
  ORIENCE_SHOPS,
  PHANTOMA_CATALOG,
} from '../data/arsenalAndShops';
import { CAMPAIGN_WALKTHROUGH } from '../data/campaignWalkthrough';
import { CHAPTER_META } from '../data/chapterMeta';
import {
  EIDOLONS,
  ENDGAME_MILESTONES,
  LCIE_CRYSTALS,
} from '../data/collectiblesAndEndgame';
import {
  CH8_MISSABLE_SCENES,
  CLASS_ZERO_RECRUITS,
  EXPERT_TRIALS,
  MOGLIN_LECTURES,
  TASKS,
} from '../data/freeTimeAndTasks';
import { RUBICUS_BESTIARY } from '../data/rubicusBestiary';
import { TYPE0_ACHIEVEMENTS } from '../data/trophiesAndEditions';
import type { ActiveView, SearchResultItem } from '../types/guide';
import { cleanSpoilerText, safeTitle } from './spoiler';

interface FoldedSearchEntry {
  item: SearchResultItem;
  foldedTitle: string;
  haystack: string;
}

const foldedCache = new WeakMap<readonly SearchResultItem[], FoldedSearchEntry[]>();

function foldSearch(text: string): string {
  return text
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .replace(/[æǽ]/gi, 'ae')
    .replace(/œ/gi, 'oe')
    .replace(/[‘’]/g, "'")
    .replace(/[‐‑–—]/g, '-')
    .toLowerCase();
}

function getFoldedEntries(index: readonly SearchResultItem[]): FoldedSearchEntry[] {
  let cached = foldedCache.get(index);
  if (!cached) {
    cached = index.map((item) => ({
      item,
      foldedTitle: foldSearch(item.title),
      haystack: foldSearch(`${item.title} ${item.subtitle} ${item.kind} ${item.keywords}`),
    }));
    foldedCache.set(index, cached);
  }
  return cached;
}

function formatStepKind(kind: (typeof CAMPAIGN_WALKTHROUGH)[number]['kind']): string {
  switch (kind) {
    case 'code-crimson':
      return 'NG+ Code Crimson';
    case 'freetime':
      return 'Free Time';
    case 'rts':
      return 'RTS Sortie';
    case 'finale':
      return 'Finale';
    default:
      return 'Story Mission';
  }
}

export function buildSearchIndex(spoilerSafe: boolean): SearchResultItem[] {
  const items: SearchResultItem[] = [];

  function add(
    id: string,
    kind: SearchResultItem['kind'],
    rawTitle: string,
    rawSubtitle: string,
    rawKeywords: string,
    targetView: ActiveView,
    targetChapter?: number,
    targetAnchorId?: string,
    spoilerSafeTitle?: string,
  ): void {
    const title = safeTitle(rawTitle, spoilerSafeTitle, spoilerSafe);
    const subtitle = cleanSpoilerText(rawSubtitle, spoilerSafe);
    const keywords = cleanSpoilerText(rawKeywords, spoilerSafe);
    items.push({
      id,
      kind,
      title,
      subtitle,
      keywords,
      targetView,
      ...(targetChapter !== undefined ? { targetChapter } : {}),
      ...(targetAnchorId !== undefined ? { targetAnchorId } : {}),
    });
  }

  // 1. 8 Chapters (Quick Chapter Jump)
  for (const ch of CHAPTER_META) {
    const resolved = safeTitle(ch.title, ch.spoilerSafeTitle, spoilerSafe);
    const chapterTitle = resolved.startsWith(`Chapter ${ch.chapter}`)
      ? resolved
      : `Chapter ${ch.chapter} — ${resolved}`;
    const ftNote =
      ch.freeTimeTotalHours > 0
        ? ` · ${ch.freeTimeTotalHours}h Free Time`
        : ` · ${ch.freeTimeBreaks}`;
    add(
      `chapter-${ch.chapter}`,
      'Chapter',
      chapterTitle,
      `${ch.primaryMissions}${ftNote}`,
      `${ch.shortLabel} chapter ${ch.chapter} ${ch.freeTimeBreaks} ${ch.codeCrimsonMission ?? ''} ${ch.summary}`,
      'walkthrough',
      ch.chapter,
    );
  }

  // 2. 32 Walkthrough Steps
  for (const step of CAMPAIGN_WALKTHROUGH) {
    const kindLabel =
      step.kind === 'freetime' && step.freeTimeLabel
        ? `Free Time (${step.freeTimeLabel})`
        : formatStepKind(step.kind);
    const levelLabel = step.recommendedLevel ? ` · ${step.recommendedLevel}` : '';
    add(
      `search-${step.id}`,
      'Walkthrough Step',
      step.title,
      `Ch. ${step.chapter} · ${kindLabel}${levelLabel}`,
      `${step.summary} ${step.objectives.join(' ')} ${step.tactics ?? ''} ${step.warningBanner ?? ''} ${step.scopes.join(' ')}`,
      'walkthrough',
      step.chapter,
      step.id,
      step.spoilerSafeTitle,
    );
  }

  // 3. 20 Expert Trials
  for (const trial of EXPERT_TRIALS) {
    add(
      `search-${trial.id}`,
      'Expert Trial',
      trial.name,
      `Trial #${trial.number} · Ch. ${trial.chapter}${trial.ft1Only ? ' (FT1 Only)' : ''} · Lv. ${trial.level} · ${trial.combatType} · ${trial.regionUnlock}`,
      `expert trial #${trial.number} ch ${trial.chapter} ${trial.regionUnlock} ${trial.officerReward} ${trial.agitoReward} ${trial.finisReward} ${trial.notes ?? ''}`,
      'freetime',
      trial.chapter,
      trial.id,
    );
  }

  // 4. 77 Tasks
  for (const task of TASKS) {
    add(
      `search-${task.id}`,
      'Task',
      task.name,
      `Task #${task.number} · ${task.breakLabel} · ${task.category} (${task.location}) · ${task.reward}`,
      `task #${task.number} ${task.category} ${task.location} ${task.client} ${task.objective} ${task.reward} ${task.missableWarning ?? ''} ${task.notes ?? ''}`,
      'freetime',
      task.chapter,
      task.id,
    );
  }

  // 5. 60 Moglin Lectures
  for (const lec of MOGLIN_LECTURES) {
    add(
      `search-${lec.id}`,
      'Moglin Lecture',
      `${lec.code} (${lec.playthrough})`,
      `${lec.breakLabel} · ${lec.reward}${lec.isSpellUnlock ? ' · Spell Unlock' : ''}`,
      `moglin lecture classroom zero ${lec.playthrough} ${lec.breakLabel} ${lec.code} ${lec.reward}`,
      'freetime',
      lec.chapter,
      lec.id,
    );
  }

  // 6. 5 Class Zero Recruits
  for (const rec of CLASS_ZERO_RECRUITS) {
    add(
      `search-${rec.id}`,
      'Recruit',
      `${rec.name} (Class Zero Recruit)`,
      rec.finalReward,
      `recruit class zero ${rec.name} ${rec.stepsSummary} ${rec.ch8SceneTitle ?? ''} akatoki amethyst`,
      'freetime',
      undefined,
      rec.id,
    );
  }

  // 7. 4 Ch. 8 Missable Scenes
  for (const sc of CH8_MISSABLE_SCENES) {
    add(
      `search-${sc.id}`,
      'Ch. 8 Missable',
      `${sc.annalsTitle} (${sc.npc})`,
      `Ch. 8 PT1 Mandatory Rubicus Scene · ${sc.location} · ${sc.reward}`,
      `chapter 8 missable rubicus scene annals ${sc.npc} ${sc.location} ${sc.reward} ${sc.hdWarning}`,
      'freetime',
      8,
      sc.id,
    );
  }

  // 8. 43 l'Cie Crystals
  for (const crys of LCIE_CRYSTALS) {
    const num = String(crys.number).padStart(2, '0');
    const fullCrystalName = crys.name.endsWith("'s") ? `${crys.name} Crystal` : crys.name;
    const displayName = safeTitle(fullCrystalName, crys.spoilerSafeName, spoilerSafe);
    const title =
      spoilerSafe && crys.spoilerSafeName
        ? `${displayName} (#${num})`
        : `${displayName} — l'Cie Crystal #${num}`;
    add(
      `search-${crys.id}`,
      "l'Cie Crystal",
      title,
      `${crys.area} · ${crys.chapterGate}${crys.requiresSetzer ? ' · Airship Setzer' : ''}`,
      `l'cie crystal #${crys.number} atra ${displayName} ${crys.area} ${crys.chapterGate} ${crys.acquisition} ${crys.notes ?? ''}`,
      'collectibles',
      undefined,
      crys.id,
    );
  }

  // 9. 22 Eidolons
  for (const eid of EIDOLONS) {
    const bahamutNote =
      eid.eidolonClass === 'Bahamut' ? ' Bahamut ZERO scripted Shinryu Celestia' : '';
    add(
      `search-${eid.id}`,
      'Eidolon',
      eid.name,
      `Eidolon #${String(eid.number).padStart(2, '0')} · ${eid.eidolonClass} Class · ${eid.difficulty}${eid.requiresNgPlus ? ' · NG+' : ''}`,
      `eidolon summon covenant ${eid.eidolonClass} #${eid.number} ${eid.unlockMethod} ${eid.notes ?? ''}${bahamutNote}`,
      'collectibles',
      undefined,
      eid.id,
    );
  }

  // 10. 8 Endgame Milestones
  for (const end of ENDGAME_MILESTONES) {
    add(
      `search-${end.id}`,
      'Endgame',
      end.title,
      `${end.category} · ${end.unlockWindow} · ${end.reward}`,
      `endgame ${end.category} ${end.unlockWindow} ${end.reward} ${end.summary} ${end.steps.join(' ')}`,
      'collectibles',
      undefined,
      end.id,
      end.spoilerSafeTitle,
    );
  }

  // 11. 84 Rubicus Bestiary + Historical Personae
  for (const entry of RUBICUS_BESTIARY) {
    const displayName = safeTitle(entry.name, entry.spoilerSafeName, spoilerSafe);
    const numLabel = entry.lookupOnly
      ? 'Historical Personae (Lookup Only)'
      : `Rubicus #${String(entry.rubicusNumber).padStart(2, '0')}`;
    add(
      `search-${entry.id}`,
      'Rubicus Bestiary',
      displayName,
      `${numLabel} · ${entry.category}${entry.isBoss ? ' · Boss' : ''}${entry.baseHp ? ` · HP ${entry.baseHp}` : ''}`,
      `bestiary rubicus ${numLabel} ${entry.category} ${entry.variants ?? ''} ${entry.locations} ${entry.affinities} ${entry.statusImmunities} ${entry.sightWindow} ${entry.dropsAndPhantoma} ${entry.tactics}`,
      'bestiary',
      undefined,
      entry.id,
    );
  }

  // 12. 14 Cadets & Ultimate Weapons
  for (const c of CADET_WEAPON_PROFILES) {
    add(
      `search-${c.id}`,
      'Cadet & Weapon',
      `${c.cadet} — ${c.ultimateWeapon}`,
      `${c.weaponType} · ${c.role} · Ultimate: ${c.ultimateStats}`,
      `class zero cadet ultimate weapon true gilgamesh ${c.cadet} ${c.weaponType} ${c.role} ${c.signatureAbilities} ${c.armory200Ks} ${c.spp300KsDoubleExp} ${c.finisArmory} ${c.ultimateWeapon} ${c.uniqueAccessory800Phantoma}`,
      'arsenal',
      undefined,
      c.id,
    );
  }

  // 13. 48 Accessories
  for (const a of ACCESSORIES) {
    add(
      `search-${a.id}`,
      'Accessory',
      a.name,
      `${a.category} · ${a.statsAndEffects}`,
      `accessory gear ${a.category} ${a.statsAndEffects} ${a.acquisition} ${a.notes ?? ''}`,
      'arsenal',
      undefined,
      a.id,
    );
  }

  // 14. 60 Altocrystarium Spells
  for (const s of ALTOCRYSTARIUM_SPELLS) {
    add(
      `search-${s.id}`,
      'Altocrystarium Spell',
      s.name,
      `${s.category} · ${s.archetype} · ${s.unlockMethod}`,
      `spell magic altocrystarium ${s.category} ${s.archetype} ${s.unlockMethod} ${s.notes ?? ''}`,
      'arsenal',
      undefined,
      s.id,
    );
  }

  // 15. 6 Phantoma Families
  for (const p of PHANTOMA_CATALOG) {
    add(
      `search-${p.id}`,
      'Phantoma',
      `${p.color} Phantoma`,
      `${p.tiers} · ${p.mpRecovery}`,
      `phantoma harvest upgrade ${p.color} ${p.tiers} ${p.mpRecovery} ${p.primaryUse} ${p.bestFarm}`,
      'arsenal',
      undefined,
      p.id,
    );
  }

  // 16. 45 Consumables & Monster Spoils
  for (const item of CONSUMABLES_AND_SPOILS) {
    add(
      `search-${item.id}`,
      'Item & Spoil',
      item.name,
      `${item.category} · ${item.effect}`,
      `item consumable monster spoil ${item.category} ${item.effect} ${item.sources} ${item.droppedBy?.join(' ') ?? ''}`,
      'arsenal',
      undefined,
      item.id,
    );
  }

  // 17. 23 Orience Shops
  for (const shop of ORIENCE_SHOPS) {
    const stockSummary = shop.stock
      .map((row) => `${row.item} ${row.notes ?? ''}`)
      .join(' ');
    add(
      `search-${shop.id}`,
      'Shop',
      shop.name,
      `${shop.region} · ${shop.unlockWindow} · ${shop.stock.length} items`,
      `shop store merchant ${shop.region} ${shop.unlockWindow} ${stockSummary}`,
      'arsenal',
      undefined,
      shop.id,
    );
  }

  // 18. 50 Trophies / Achievements
  for (const ach of TYPE0_ACHIEVEMENTS) {
    const scoreLabel = ach.xboxGamerscore > 0 ? ` · ${ach.xboxGamerscore}G` : '';
    add(
      `search-${ach.id}`,
      'Trophy / Achievement',
      ach.name,
      `${ach.psGrade}${scoreLabel} · ${ach.tag} · ${ach.description}`,
      `trophy achievement #${ach.number} ${ach.psGrade} ${ach.tag} ${ach.platforms.join(' ')} ${ach.description} ${ach.guideTip}`,
      'trophies',
      ach.targetChapter,
      ach.id,
    );
  }

  return items;
}

const cachedIndexes: [SearchResultItem[]?, SearchResultItem[]?] = [];

export function getSearchIndex(spoilerSafe: boolean): SearchResultItem[] {
  const slot = spoilerSafe ? 0 : 1;
  return (cachedIndexes[slot] ??= buildSearchIndex(spoilerSafe));
}

export interface SearchRunResult {
  items: SearchResultItem[];
  total: number;
}

export function runSearchWithTotal(
  index: readonly SearchResultItem[],
  rawQuery: string,
  limit = 40,
): SearchRunResult {
  const folded = foldSearch(rawQuery.trim().slice(0, 120));
  if (!folded) {
    const chapters = index.filter((item) => item.kind === 'Chapter');
    return {
      items: chapters.slice(0, limit),
      total: chapters.length,
    };
  }

  const tokens = folded.split(/\s+/);
  const entries = getFoldedEntries(index);
  const ranked: { item: SearchResultItem; score: number }[] = [];

  for (const entry of entries) {
    if (!tokens.every((token) => entry.haystack.includes(token))) continue;
    const title = entry.foldedTitle;
    const score =
      title === folded
        ? 5
        : title.startsWith(folded)
          ? 4
          : title.includes(folded)
            ? 3
            : tokens.every((token) => title.includes(token))
              ? 2
              : entry.haystack.includes(folded)
                ? 1
                : 0;
    ranked.push({ item: entry.item, score });
  }

  ranked.sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title));

  return {
    items: ranked.slice(0, limit).map(({ item }) => item),
    total: ranked.length,
  };
}
