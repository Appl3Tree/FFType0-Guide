import { ALL_SCOPES } from '../../lib/storage';
import type { GuideScopeTag } from '../../types/guide';

export interface ScopeOption {
  id: GuideScopeTag;
  label: string;
  shortLabel: string;
}

export const SCOPE_OPTIONS: readonly ScopeOption[] = [
  { id: 'story', label: 'Primary Story', shortLabel: 'Story' },
  { id: 'missable', label: 'Missables & Cutoffs', shortLabel: 'Missable' },
  { id: 'code-crimson', label: 'Code Crimson (NG+)', shortLabel: 'Code Crimson' },
  { id: 'finis', label: 'Finis Difficulty', shortLabel: 'Finis' },
  { id: 'endgame', label: 'Endgame & Postgame', shortLabel: 'Endgame' },
  { id: 'platform-specific', label: 'Platform Notes', shortLabel: 'Platform' },
];

export function matchesScope(
  tags: readonly GuideScopeTag[],
  activeScopes: readonly GuideScopeTag[],
): boolean {
  if (activeScopes.length >= ALL_SCOPES.length) return true;
  if (tags.length === 0) return true;
  return tags.some((tag) => activeScopes.includes(tag));
}
