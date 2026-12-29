import { RotateCcw, ShieldAlert, Sparkles } from 'lucide-react';
import type { RecoveryStatus } from '../../types/guide';

interface RecoveryBadgeProps {
  status: RecoveryStatus;
  compact?: boolean;
}

const RECOVERY_META: Record<
  RecoveryStatus,
  {
    label: string;
    compactLabel: string;
    badgeClass: string;
    kind: 'permanent' | 'recoverable' | 'ngplus';
  }
> = {
  permanent: {
    label: 'Permanent — Gone Forever',
    compactLabel: 'Permanent (PT1 Only)',
    badgeClass: 't0-stamp-crimson',
    kind: 'permanent',
  },
  'next-playthrough': {
    label: 'Recoverable in NG+',
    compactLabel: 'Recoverable (NG+)',
    badgeClass: 't0-stamp-brass',
    kind: 'recoverable',
  },
  'mission-replay': {
    label: 'Recoverable via Mission Replay',
    compactLabel: 'Mission Replay',
    badgeClass: 't0-badge-steel',
    kind: 'recoverable',
  },
  'new-game-plus': {
    label: 'NG+ / Multi-Run Unlock',
    compactLabel: 'NG+ Unlock',
    badgeClass: 't0-stamp-steel',
    kind: 'ngplus',
  },
  postgame: {
    label: 'Recoverable Anytime',
    compactLabel: 'Anytime',
    badgeClass: 't0-badge-crystal',
    kind: 'recoverable',
  },
};

export function RecoveryBadge({ status, compact = false }: RecoveryBadgeProps) {
  const meta = RECOVERY_META[status];
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-bold ${meta.badgeClass}`}
    >
      {meta.kind === 'permanent' ? (
        <ShieldAlert className="h-3 w-3 shrink-0" aria-hidden="true" />
      ) : meta.kind === 'ngplus' ? (
        <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
      ) : (
        <RotateCcw className="h-3 w-3 shrink-0" aria-hidden="true" />
      )}
      <span>{compact ? meta.compactLabel : meta.label}</span>
    </span>
  );
}
