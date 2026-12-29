import { memo } from 'react';

export type SortieMeterTone = 'crimson' | 'brass' | 'crystal' | 'steel';

interface TacticalSortieMeterProps {
  value: number;
  max: number;
  tone?: SortieMeterTone;
  segments?: number;
  size?: 'sm' | 'md';
  ariaLabel?: string;
  ariaHidden?: boolean;
  className?: string;
}

const TONE_FILL: Record<SortieMeterTone, string> = {
  crimson: 'var(--vermilion)',
  brass: 'var(--accent-brass)',
  crystal: 'var(--accent-crystal)',
  steel: 'var(--accent-steel)',
};

/**
 * Zero-inline-style SVG segmented military sortie bar with razor-sharp 0px block
 * divisions and quarter-grid tactical ticks. Strictly CSP-compliant (no style=).
 */
export const TacticalSortieMeter = memo(function TacticalSortieMeter({
  value,
  max,
  tone = 'crimson',
  segments = 20,
  size = 'sm',
  ariaLabel,
  ariaHidden = false,
  className = 'w-full',
}: TacticalSortieMeterProps) {
  const safeMax = max > 0 ? max : 1;
  const safeSegments = Math.max(1, Math.min(40, Math.round(segments)));
  const clamped = Math.max(0, Math.min(value, safeMax));
  const exactFilled = (clamped / safeMax) * safeSegments;
  const fullSegments = Math.floor(exactFilled);
  const partialFraction = exactFilled - fullSegments;

  const cellWidth = 8;
  const gap = 2;
  const step = cellWidth + gap;
  const totalWidth = safeSegments * cellWidth + (safeSegments - 1) * gap;
  const viewHeight = 10;
  const fillColor = TONE_FILL[tone];
  const heightClass = size === 'md' ? 'h-3' : 'h-2.5';
  const isAccessibleBar = !ariaHidden && Boolean(ariaLabel);
  const quarterStep = safeSegments >= 12 ? Math.round(safeSegments / 4) : 0;

  return (
    <span
      role={isAccessibleBar ? 'progressbar' : undefined}
      aria-hidden={isAccessibleBar ? undefined : true}
      aria-label={isAccessibleBar ? ariaLabel : undefined}
      aria-valuemin={isAccessibleBar ? 0 : undefined}
      aria-valuemax={isAccessibleBar ? Math.round(safeMax) : undefined}
      aria-valuenow={isAccessibleBar ? Math.round(clamped) : undefined}
      className={`t0-meter-housing ${heightClass} ${className}`}
    >
      <svg
        viewBox={`0 0 ${totalWidth} ${viewHeight}`}
        preserveAspectRatio="none"
        shapeRendering="crispEdges"
        aria-hidden="true"
        focusable="false"
        className="block h-full w-full"
      >
        {Array.from({ length: safeSegments }, (_, index) => {
          const x = index * step;
          const isFull = index < fullSegments;
          const isPartial = index === fullSegments && partialFraction > 0.01;
          const partialWidth = isPartial
            ? Math.max(1.2, Number((cellWidth * partialFraction).toFixed(2)))
            : 0;
          const isQuarterDivider = quarterStep > 0 && index > 0 && index % quarterStep === 0;

          return (
            <g key={index}>
              {isQuarterDivider && (
                <rect
                  x={x - gap}
                  y={0}
                  width={gap}
                  height={viewHeight}
                  fill="var(--border-control)"
                />
              )}
              <rect
                x={x}
                y={0}
                width={cellWidth}
                height={viewHeight}
                fill="var(--meter-slot)"
              />
              {isFull && (
                <rect
                  x={x}
                  y={0}
                  width={cellWidth}
                  height={viewHeight}
                  fill={fillColor}
                />
              )}
              {isPartial && (
                <rect
                  x={x}
                  y={0}
                  width={partialWidth}
                  height={viewHeight}
                  fill={fillColor}
                />
              )}
            </g>
          );
        })}
      </svg>
    </span>
  );
});

interface FreeTimeBlockMeterProps {
  usableHours: number;
  trialsHours: number;
  worldExitsHours: number;
  npcEventsHours: number;
  lecturesHours: number;
  ariaLabel: string;
}

interface AllocationSlice {
  hours: number;
  fill: string;
}

/**
 * Akademeia Free Time 2h / 6h / 12h segmented military sortie clock meter.
 * Visualizes planned Trials (12h), World Map Exits (6h), NPC Events (2h),
 * and Moglin Lectures (2h) across discrete tactical blocks with 12h (1-day)
 * brass command dividers and zero inline style attributes.
 */
export const FreeTimeBlockMeter = memo(function FreeTimeBlockMeter({
  usableHours,
  trialsHours,
  worldExitsHours,
  npcEventsHours,
  lecturesHours,
  ariaLabel,
}: FreeTimeBlockMeterProps) {
  const plannedHours = trialsHours + worldExitsHours + npcEventsHours + lecturesHours;
  const overBudget = plannedHours > usableHours;

  if (usableHours === 0) {
    return (
      <div className="t0-inset flex flex-wrap items-center justify-between gap-2 border-l-[4px] border-l-[var(--accent-crystal)] px-3 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider">
        <span className="text-[var(--accent-crystal-strong)]">
          0H FREE CLOCK // ALL 6 CH. 8 FAREWELL EVENTS COST 0H
        </span>
        {overBudget && (
          <span className="t0-stamp-crimson px-2 py-0.5 text-xs">
            OVER BY {plannedHours}H
          </span>
        )}
      </div>
    );
  }

  // Divide cleanly into 2h blocks (<= 24h breaks) or 6h blocks (> 24h breaks)
  const blockHours = usableHours <= 24 ? 2 : 6;
  const blockCount = Math.max(1, Math.round(usableHours / blockHours));
  const blocksPerDay = Math.round(12 / blockHours); // 6 blocks (2h) or 2 blocks (6h)
  const subUnitsPerBlock = blockHours / 2; // 1 for 2h blocks, 3 for 6h blocks

  const slices: AllocationSlice[] = [
    { hours: trialsHours, fill: 'var(--vermilion)' },
    { hours: worldExitsHours, fill: 'var(--accent-steel)' },
    { hours: npcEventsHours, fill: 'var(--accent-brass)' },
    { hours: lecturesHours, fill: 'var(--accent-crystal)' },
  ];

  // Expand into 2h units while preserving category colors even when over budget
  const unitFills: string[] = [];
  for (const slice of slices) {
    const units = Math.round(slice.hours / 2);
    for (let u = 0; u < units; u += 1) {
      unitFills.push(slice.fill);
    }
  }

  const blockWidth = 24;
  const regularGap = 3;
  const dayGap = 6;

  const blockPositions: { x: number; dayBoundaryBefore: boolean }[] = [];
  let cursor = 0;
  for (let i = 0; i < blockCount; i += 1) {
    const isDayBoundary = i > 0 && i % blocksPerDay === 0;
    if (i > 0) {
      cursor += isDayBoundary ? dayGap : regularGap;
    }
    blockPositions.push({ x: cursor, dayBoundaryBefore: isDayBoundary });
    cursor += blockWidth;
  }
  const totalWidth = cursor;
  const viewHeight = 16;

  return (
    <div className="space-y-1.5">
      <div
        role="progressbar"
        aria-label={ariaLabel}
        aria-valuemin={0}
        aria-valuemax={usableHours}
        aria-valuenow={Math.min(plannedHours, usableHours)}
        className={`t0-meter-housing h-4 w-full ${overBudget ? 't0-meter-over' : ''}`}
      >
        <svg
          viewBox={`0 0 ${totalWidth} ${viewHeight}`}
          preserveAspectRatio="none"
          shapeRendering="crispEdges"
          aria-hidden="true"
          focusable="false"
          className="block h-full w-full"
        >
          {blockPositions.map((pos, blockIdx) => {
            const subW = blockWidth / subUnitsPerBlock;
            return (
              <g key={blockIdx}>
                {pos.dayBoundaryBefore && (
                  <rect
                    x={pos.x - dayGap + 2}
                    y={0}
                    width={2}
                    height={viewHeight}
                    fill="var(--accent-brass)"
                  />
                )}
                <rect
                  x={pos.x}
                  y={0}
                  width={blockWidth}
                  height={viewHeight}
                  fill="var(--meter-slot)"
                />
                {Array.from({ length: subUnitsPerBlock }, (_, subIdx) => {
                  const unitIdx = blockIdx * subUnitsPerBlock + subIdx;
                  const fill = unitFills[unitIdx];
                  if (!fill) return null;
                  return (
                    <rect
                      key={subIdx}
                      x={pos.x + subIdx * subW}
                      y={0}
                      width={subIdx === subUnitsPerBlock - 1 ? subW : subW - 0.5}
                      height={viewHeight}
                      fill={fill}
                    />
                  );
                })}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Tactical Block Scale & Category Legend */}
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1">
            <span className="inline-block h-2.5 w-2.5 bg-[var(--vermilion)]" aria-hidden="true" />
            <span>Trials ({trialsHours}h)</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="inline-block h-2.5 w-2.5 bg-[var(--accent-steel)]" aria-hidden="true" />
            <span>Exits ({worldExitsHours}h)</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="inline-block h-2.5 w-2.5 bg-[var(--accent-brass)]" aria-hidden="true" />
            <span>Events ({npcEventsHours}h)</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="inline-block h-2.5 w-2.5 bg-[var(--accent-crystal)]" aria-hidden="true" />
            <span>Lectures ({lecturesHours}h)</span>
          </span>
        </div>
        <span>
          {overBudget ? `OVER BY ${plannedHours - usableHours}H // ` : ''}
          {blockCount} × {blockHours}H BLOCKS · BRASS TICKS = 12H (1 DAY)
        </span>
      </div>
    </div>
  );
});
