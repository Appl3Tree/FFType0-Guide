import { memo, useMemo } from 'react';
import { AlertTriangle, CheckCircle2, ShieldAlert } from 'lucide-react';
import { evaluatePreCutoffGate } from '../../lib/cutoffGates';
import type { PlaystyleMode, PreCutoffGateConfig } from '../../types/guide';
import { RecoveryBadge } from './RecoveryBadge';
import { SpoilerText } from './SpoilerText';
import { T0Checkbox } from './T0Checkbox';

interface PreCutoffGateProps {
  gate: PreCutoffGateConfig;
  checkedMap: Record<string, true>;
  playstyle: PlaystyleMode;
  spoilerSafe: boolean;
  showLaterRuns?: boolean;
  resolveLabel: (id: string, spoilerSafe: boolean) => string;
  onToggleChecked: (id: string) => void;
}

export const PreCutoffGate = memo(function PreCutoffGate({
  gate,
  checkedMap,
  playstyle,
  spoilerSafe,
  showLaterRuns = true,
  resolveLabel,
  onToggleChecked,
}: PreCutoffGateProps) {
  const evaluation = useMemo(
    () => evaluatePreCutoffGate(gate, checkedMap, playstyle, { showLaterRuns }),
    [gate, checkedMap, playstyle, showLaterRuns],
  );

  const isPermanent = evaluation.recoveryStatus === 'permanent';
  const remainingCount = evaluation.remainingItems.length;
  const hasTrackedItems = evaluation.totalTracked > 0;

  return (
    <section
      aria-label={`Pre-cutoff readiness gate: ${evaluation.title}`}
      className={`mt-4 space-y-3 p-3.5 text-xs sm:p-4 ${
        !hasTrackedItems
          ? 't0-callout-brass'
          : evaluation.safeToAdvance
            ? 't0-callout-crystal'
            : isPermanent
              ? 't0-callout-crimson t0-cutoff-ornament'
              : 't0-callout-brass t0-cutoff-ornament'
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-1.5">
            {!hasTrackedItems ? (
              <span className="t0-stamp-brass inline-flex items-center gap-1 px-2 py-0.5 text-xs">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Safe to Advance · Review Reminders</span>
              </span>
            ) : evaluation.safeToAdvance ? (
              <span className="t0-stamp-crystal inline-flex items-center gap-1 px-2 py-0.5 text-xs">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Safe to Advance</span>
              </span>
            ) : (
              <span
                className={`inline-flex items-center gap-1 px-2 py-0.5 text-xs ${
                  isPermanent ? 't0-stamp-crimson' : 't0-stamp-brass'
                }`}
              >
                {isPermanent ? (
                  <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                ) : (
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                )}
                <span>Before You Leave · {remainingCount} Open</span>
              </span>
            )}
            <RecoveryBadge status={evaluation.recoveryStatus} />
          </div>

          <h4 className="font-codex text-base font-bold text-[var(--text-primary)]">
            <SpoilerText text={evaluation.title} />
          </h4>
          <p className="font-mono text-[11px] font-semibold text-[var(--text-secondary)]">
            <SpoilerText text={evaluation.cutoffLabel} />
          </p>
        </div>

        <span
          className={`shrink-0 px-2.5 py-1 font-mono text-xs font-bold tabular-nums ${
            !hasTrackedItems
              ? 't0-badge-brass'
              : evaluation.safeToAdvance
                ? 't0-badge-crystal'
                : isPermanent
                  ? 't0-badge-crimson'
                  : 't0-badge-brass'
          }`}
        >
          {hasTrackedItems
            ? `${evaluation.completedCount}/${evaluation.totalTracked} Cleared`
            : '0 Mandatory Checkboxes'}
        </span>
      </div>

      <p className="leading-relaxed text-[var(--text-primary)]">
        <SpoilerText text={evaluation.summary} />
      </p>

      {!hasTrackedItems ? (
        <div className="border-t border-dashed border-[var(--border-dashed)] pt-2.5 font-semibold text-[var(--accent-brass-strong)]">
          No tracked checklist items block advancing in this playstyle — review the quick field reminders below before leaving.
        </div>
      ) : evaluation.safeToAdvance ? (
        <div className="border-t border-dashed border-[var(--border-dashed)] pt-2.5 font-semibold text-[var(--accent-crystal-strong)]">
          All tracked pre-cutoff items for your active playstyle are checked off — Safe to Advance!
        </div>
      ) : (
        <div className="space-y-1.5 border-t border-dashed border-[var(--border-dashed)] pt-2.5">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--text-primary)]">
            Still Unchecked Before This Cutoff ({remainingCount}):
          </p>
          <ul className="grid gap-1.5 sm:grid-cols-2">
            {evaluation.remainingItems.map((item) => {
              const label = resolveLabel(item.id, spoilerSafe);
              return (
                <li
                  key={item.id}
                  className="flex items-center gap-2 border border-[var(--border-subtle)] bg-[var(--bg-dossier)] p-2"
                >
                  <T0Checkbox
                    checked={false}
                    onChange={() => onToggleChecked(item.id)}
                    ariaLabel={`Mark pre-cutoff item complete: ${label}`}
                  />
                  <div className="min-w-0 flex-1">
                    {item.isPermanentMissable && (
                      <span className="t0-stamp-crimson mb-0.5 mr-1 inline-block px-1.5 py-0.5 text-[10px]">
                        Permanent PT1
                      </span>
                    )}
                    <span className="font-medium leading-snug text-[var(--text-primary)]">
                      {label}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {evaluation.manualReminders.length > 0 && (
        <div className="space-y-1 border-t border-dashed border-[var(--border-dashed)] pt-2.5">
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
            Pre-Exit Field Reminders (Non-Checkbox Checks)
          </p>
          <ul className="list-disc space-y-1 pl-4 text-[var(--text-secondary)]">
            {evaluation.manualReminders.map((reminder, idx) => (
              <li key={idx}>
                <SpoilerText text={reminder} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
});
