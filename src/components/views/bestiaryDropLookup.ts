export interface BestiaryDropTarget {
  id: string;
  name: string;
  spoilerSafeName?: string;
}

// Zero-prose static index mirroring all 84 entries of RUBICUS_BESTIARY (81 tracked + 3 Historical Personae)
// so ArsenalAndShopsView never transitively imports the full rubicusBestiary catalog chunk.
export const BESTIARY_TARGET_RECORDS: readonly BestiaryDropTarget[] = [
  { id: 'best-01', name: 'Imperial Trooper' },
  { id: 'best-02', name: 'Supersoldier' },
  { id: 'best-03', name: 'Imperial Officer' },
  { id: 'best-04', name: 'Heavy Gunner' },
  { id: 'best-05', name: 'RPG-155 Gunner' },
  { id: 'best-06', name: 'Shock Trooper' },
  { id: 'best-07', name: 'Sniper' },
  { id: 'best-08', name: 'Freak' },
  { id: 'best-09', name: 'Militesi Coeurl' },
  { id: 'best-10', name: 'Airborne Trooper' },
  { id: 'best-11', name: 'Nymurod' },
  { id: 'best-12', name: 'Striker' },
  { id: 'best-13', name: 'Warrior' },
  { id: 'best-14', name: 'Prometheus' },
  { id: 'best-15', name: 'Striker Transport' },
  { id: 'best-16', name: 'Colossus' },
  { id: 'best-17', name: 'Helldiver' },
  { id: 'best-18', name: 'Blackburn' },
  { id: 'best-19', name: 'Gabriel' },
  { id: 'best-20', name: 'Gabriel (Omega Model)' },
  { id: 'best-21', name: 'Vajra' },
  { id: 'best-22', name: 'Dáinsleif' },
  { id: 'best-23', name: 'Balmung' },
  { id: 'best-24', name: 'Brionac' },
  { id: 'best-25', name: 'Martinet' },
  { id: 'best-26', name: 'Panjandrum' },
  { id: 'best-27', name: 'Nomad' },
  { id: 'best-28', name: 'Mid-sized Carrier' },
  { id: 'best-29', name: 'Dracoknight' },
  { id: 'best-30', name: 'Wingvern' },
  { id: 'best-31', name: 'Skyvern' },
  { id: 'best-32', name: 'Diepvern' },
  { id: 'best-33', name: 'Brontovern' },
  { id: 'best-34', name: 'Flyvern' },
  { id: 'best-35', name: 'Shinryu Celestia' },
  { id: 'best-36', name: 'Dracobaltian' },
  { id: 'best-37', name: 'Channelgate' },
  { id: 'best-38', name: 'Golem' },
  { id: 'best-39', name: 'Hundlegs' },
  { id: 'best-40', name: 'Ankheg' },
  { id: 'best-41', name: 'Capparwire' },
  { id: 'best-42', name: 'Mandragora' },
  { id: 'best-43', name: 'Flame Flan' },
  { id: 'best-44', name: 'Ice Flan' },
  { id: 'best-45', name: 'Electric Flan' },
  { id: 'best-46', name: 'Aqua Flan' },
  { id: 'best-47', name: 'Evil Eye' },
  { id: 'best-48', name: 'Bat Eye' },
  { id: 'best-49', name: 'Dark Eye' },
  { id: 'best-50', name: 'Floating Eye' },
  { id: 'best-51', name: 'Bomb' },
  { id: 'best-52', name: 'Ice Bomb' },
  { id: 'best-53', name: 'Thunder Bomb' },
  { id: 'best-54', name: 'Doublicorn' },
  { id: 'best-55', name: 'Diceratops' },
  { id: 'best-56', name: 'Wendigo' },
  { id: 'best-57', name: 'Snow Giant' },
  { id: 'best-58', name: 'Lesser Coeurl' },
  { id: 'best-59', name: 'Coeurl' },
  { id: 'best-60', name: 'Marduk' },
  { id: 'best-61', name: 'Mushussu' },
  { id: 'best-62', name: 'Behemoth' },
  { id: 'best-63', name: 'Behemoth King' },
  { id: 'best-64', name: 'Malboro' },
  { id: 'best-65', name: 'Great Malboro' },
  { id: 'best-66', name: 'Cosmic Malboro' },
  { id: 'best-67', name: 'Adamantortoise' },
  { id: 'best-68', name: 'Adamantoise' },
  { id: 'best-69', name: 'Sandworm' },
  { id: 'best-70', name: 'Landworm' },
  { id: 'best-71', name: 'Iron Giant' },
  { id: 'best-72', name: 'Red Giant' },
  { id: 'best-73', name: 'Cactuar' },
  { id: 'best-74', name: 'Kactuar' },
  { id: 'best-75', name: 'Blooming Cactuar' },
  { id: 'best-76', name: 'Tonberry' },
  { id: 'best-77', name: 'The Nox Suzaku', spoilerSafeName: 'Crimson Sky Superboss' },
  { id: 'best-78', name: 'Cube' },
  {
    id: 'best-79',
    name: 'Rursan Reaver (1)',
    spoilerSafeName: 'Final Dungeon Armored Reaver (Type I)',
  },
  {
    id: 'best-80',
    name: 'Rursan Reaver (2)',
    spoilerSafeName: 'Final Dungeon Armored Reaver (Type II)',
  },
  { id: 'best-81', name: 'The Rursan Arbiter', spoilerSafeName: 'Final Mission Antagonist' },
  { id: 'persona-01', name: 'Gilgamesh' },
  { id: 'persona-02', name: 'Nimbus' },
  { id: 'persona-03', name: "Qun'mi" },
];

let entriesByName: Map<string, BestiaryDropTarget> | undefined;

export function resolveBestiaryTargets(names?: string[]): BestiaryDropTarget[] {
  if (!names?.length) return [];

  if (!entriesByName) {
    entriesByName = new Map();
    for (const entry of BESTIARY_TARGET_RECORDS) {
      entriesByName.set(entry.name.trim().normalize('NFC').toLowerCase(), entry);
    }
  }

  const targets: BestiaryDropTarget[] = [];
  const seen = new Set<string>();
  for (const name of names) {
    const entry = entriesByName.get(name.trim().normalize('NFC').toLowerCase());
    if (!entry || seen.has(entry.id)) continue;

    seen.add(entry.id);
    targets.push(entry);
  }
  return targets;
}
