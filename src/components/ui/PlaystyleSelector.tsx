import { Compass } from 'lucide-react';
import { PLAYSTYLE_MODES_META } from '../../data/progressIds';
import type { PlaystyleMode } from '../../types/guide';

interface PlaystyleSelectorProps {
  value: PlaystyleMode;
  onChange: (mode: PlaystyleMode) => void;
  compact?: boolean;
  showDescription?: boolean;
  className?: string;
}

export function PlaystyleSelector({
  value,
  onChange,
  compact = false,
  showDescription = false,
  className = '',
}: PlaystyleSelectorProps) {
  const activeMeta =
    PLAYSTYLE_MODES_META.find((mode) => mode.id === value) ?? PLAYSTYLE_MODES_META[2]!;

  if (compact) {
    return (
      <div className={`space-y-1.5 ${className}`}>
        <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-[var(--accent-brass-strong)]">
          <Compass className="h-3 w-3 shrink-0" aria-hidden="true" />
          <span>Playstyle Route</span>
        </p>
        <div
          role="group"
          aria-label="Playstyle mode selector"
          className="grid grid-cols-3 gap-1"
        >
          {PLAYSTYLE_MODES_META.map((mode) => {
            const active = mode.id === value;
            return (
              <button
                key={mode.id}
                type="button"
                aria-pressed={active}
                onClick={() => onChange(mode.id)}
                className="t0-tab-bevel t0-touch flex flex-col items-center justify-center px-1.5 py-1 text-center"
              >
                <span className="font-mono text-[10px] font-bold leading-tight">
                  {mode.id === 'story' ? 'STORY' : mode.id === 'platinum' ? 'PLATINUM' : '100%'}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className={`space-y-2 ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-widest text-[var(--accent-crimson-strong)]">
          <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Playstyle Route Mode</span>
        </span>
        <span className="font-mono text-[11px] text-[var(--text-muted)]">
          Permanent missables &amp; Points of No Return never hide
        </span>
      </div>

      <div
        role="group"
        aria-label="Playstyle mode selector"
        className="grid gap-1.5 sm:grid-cols-3"
      >
        {PLAYSTYLE_MODES_META.map((mode) => {
          const active = mode.id === value;
          return (
            <button
              key={mode.id}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(mode.id)}
              className="t0-tab-bevel t0-touch flex flex-col items-start justify-center px-3.5 py-2 text-left"
            >
              <span className="font-codex text-sm font-bold leading-tight">
                {mode.shortLabel}
              </span>
              <span
                className={`mt-0.5 font-mono text-[10px] ${
                  active ? 'text-white/90' : 'text-[var(--text-muted)]'
                }`}
              >
                {mode.tagline}
              </span>
            </button>
          );
        })}
      </div>

      {showDescription && (
        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
          <span className="font-mono font-bold uppercase text-[var(--accent-brass-strong)]">
            Active Track:{' '}
          </span>
          {activeMeta.description}
        </p>
      )}
    </div>
  );
}
