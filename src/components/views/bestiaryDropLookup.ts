import { RUBICUS_BESTIARY } from '../../data/rubicusBestiary';

type BestiaryEntry = (typeof RUBICUS_BESTIARY)[number];

export interface BestiaryDropTarget {
  id: string;
  name: string;
  spoilerSafeName?: string;
}

let entriesByName: Map<string, BestiaryEntry> | undefined;

export function resolveBestiaryTargets(names?: string[]): BestiaryDropTarget[] {
  if (!names?.length) return [];

  if (!entriesByName) {
    entriesByName = new Map();
    for (const entry of RUBICUS_BESTIARY) {
      entriesByName.set(entry.name.trim().normalize('NFC').toLowerCase(), entry);
    }
  }

  const targets: BestiaryDropTarget[] = [];
  const seen = new Set<string>();
  for (const name of names) {
    const entry = entriesByName.get(name.trim().normalize('NFC').toLowerCase());
    if (!entry || seen.has(entry.id)) continue;

    const { id, name: matchedName, spoilerSafeName } = entry;
    seen.add(id);
    targets.push(spoilerSafeName === undefined ? { id, name: matchedName } : { id, name: matchedName, spoilerSafeName });
  }
  return targets;
}
