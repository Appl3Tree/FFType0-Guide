import { memo } from 'react';
import { AlertTriangle, Award, Flame, Shield, Skull, Target } from 'lucide-react';
import type { BossQuickCard, PlaystyleMode } from '../../types/guide';
import { SpoilerRevealTitle, SpoilerText } from './SpoilerText';

interface BossQuickCardPanelProps {
  cards: readonly BossQuickCard[];
  playstyle: PlaystyleMode;
  showLaterRuns?: boolean;
}

const MODE_ORDER: Record<PlaystyleMode, number> = {
  story: 0,
  platinum: 1,
  '100%': 2,
};

export const BossQuickCardPanel = memo(function BossQuickCardPanel({
  cards,
  playstyle,
  showLaterRuns = true,
}: BossQuickCardPanelProps) {
  const visibleCards = cards.filter(
    (card) =>
      (!card.afterStoryClear || showLaterRuns) &&
      (!card.playstyleMin || MODE_ORDER[playstyle] >= MODE_ORDER[card.playstyleMin]),
  );
  if (visibleCards.length === 0) return null;

  return (
    <section
      aria-label="Mid-combat boss quick-cards"
      className="mt-3.5 space-y-2.5"
    >
      <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-widest text-[var(--accent-crimson-strong)]">
        <Skull className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>Mid-Combat Boss Quick-Card</span>
      </p>

      <div className="space-y-2.5">
        {visibleCards.map((card) => (
          <div
            key={`${card.bestiaryId}-${card.bossName}`}
            className="t0-inset border-l-[4px] border-l-[var(--vermilion)] p-3 text-xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-[var(--border-dashed)] pb-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="t0-stamp-crimson px-2 py-0.5 text-[11px]">
                  Boss Intel
                </span>
                <h4 className="text-[var(--text-primary)]">
                  <SpoilerRevealTitle
                    safeText={card.spoilerSafeName}
                    realText={card.bossName}
                    itemLabel="Boss Target"
                    className="font-codex text-base font-bold"
                  />
                </h4>
              </div>
              {(card.hp || card.encounterNote) && (
                <span className="t0-badge-steel px-2 py-0.5 font-mono text-[11px] font-bold">
                  {card.hp ?? card.encounterNote}
                </span>
              )}
            </div>

            <dl className="mt-2.5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              <div className="bg-[var(--bg-dossier)] p-2 border border-[var(--border-subtle)]">
                <dt className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--accent-brass-strong)]">
                  <Flame className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>Weakness</span>
                </dt>
                <dd className="mt-1 font-semibold text-[var(--text-primary)]">
                  <SpoilerText text={card.weakness} />
                </dd>
              </div>

              <div className="bg-[var(--bg-dossier)] p-2 border border-[var(--border-subtle)]">
                <dt className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--accent-steel-strong)]">
                  <Shield className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>Immune / Resist</span>
                </dt>
                <dd className="mt-1 text-[var(--text-secondary)]">
                  <SpoilerText text={card.immuneResist} />
                </dd>
              </div>

              <div className="bg-[var(--bg-dossier)] p-2 border border-[var(--border-subtle)] sm:col-span-2 lg:col-span-1">
                <dt className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--accent-crystal-strong)]">
                  <Award className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>Key Drop / Reward</span>
                </dt>
                <dd className="mt-1 text-[var(--text-primary)]">
                  <SpoilerText text={card.keyDropOrReward} />
                </dd>
              </div>

              <div className="bg-[var(--bg-dossier)] p-2 border border-[var(--border-subtle)] sm:col-span-2 lg:col-span-3">
                <dt className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--accent-crimson-strong)]">
                  <Target className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>Killsight / Breaksight Window</span>
                </dt>
                <dd className="mt-1 font-medium text-[var(--text-primary)]">
                  <SpoilerText text={card.sightTrigger} />
                </dd>
              </div>

              <div className="t0-callout-crimson p-2 sm:col-span-2 lg:col-span-3">
                <dt className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--accent-crimson-strong)]">
                  <AlertTriangle className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>Kill-Move / Trap Warning</span>
                </dt>
                <dd className="mt-1 font-bold text-[var(--text-primary)]">
                  <SpoilerText text={card.killMoveWarning} />
                </dd>
              </div>
            </dl>
          </div>
        ))}
      </div>
    </section>
  );
});
