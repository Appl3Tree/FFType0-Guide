import { useId } from 'react';

interface ChapterBudgetBar {
  label: string;
  hours: number;
  detail: string;
  highlight?: boolean;
}

const CHAPTER_BUDGETS: readonly ChapterBudgetBar[] = [
  { label: 'Ch. 1', hours: 0, detail: 'None' },
  { label: 'Ch. 2', hours: 42, detail: '6 · 12 · 24h' },
  { label: 'Ch. 3', hours: 96, detail: '48 · 48h (4 Trials)' },
  { label: 'Ch. 4', hours: 20, detail: '12 · 8h (Ingram)' },
  { label: 'Ch. 5', hours: 120, detail: '60 · 60h (4 Trials)' },
  { label: 'Ch. 6', hours: 0, detail: 'No Break' },
  { label: 'Ch. 7', hours: 168, detail: '96 · 72h (12 Trials)', highlight: true },
  { label: 'Ch. 8', hours: 0, detail: '6 Events = 0h' },
];

const MAX_HOURS = 168;
const MAX_BAR_HEIGHT = 46;

/**
 * Verified Akademeia Free Time Clock & Chapter 7 Allocation Schematic.
 * Shows 1d = 12h clock costs, all 8 chapter budgets (446h total),
 * and the Ch. 7 168h vs 144h Expert Trials = 24h PT1 surplus breakdown.
 */
export function FreeTimeClockBudgetSvg() {
  const uid = useId();
  const titleId = `${uid}-title`;
  const descId = `${uid}-desc`;

  return (
    <div
      tabIndex={0}
      role="region"
      aria-label="Akademeia Free Time clock rules and chapter budget schematic (scroll horizontally on small screens)"
      className="overflow-x-auto pb-1"
    >
      <svg
        role="img"
        aria-labelledby={`${titleId} ${descId}`}
        viewBox="0 0 1160 320"
        className="h-auto w-full min-w-[760px]"
        fill="none"
      >
        <title id={titleId}>
          Akademeia Free Time Clock Rules and Chapter Budget Allocation Schematic
        </title>
        <desc id={descId}>
          Akademeia clock rules showing 1 displayed day equals 12 usable hours, NPC Events
          and Moglin Lectures cost 2 hours, World Map exits cost 6 hours, Expert Trials cost
          12 hours with no extra exit fee, and Tasks and Chapter 8 events cost 0 hours.
          Chapter budgets total 446 hours across Chapters 2, 3, 4, 5, and 7, with Chapter 7
          offering 168 hours against 144 hours of 12 Expert Trials leaving a 24-hour
          Playthrough 1 surplus.
        </desc>

        {/* Outer dossier plate — razor-sharp 0px military dossier */}
        <rect
          x="14"
          y="14"
          width="1132"
          height="292"
          fill="var(--bg-dossier)"
          stroke="var(--border-subtle)"
          strokeWidth="1.5"
        />
        <rect x="14" y="14" width="1132" height="3" fill="var(--vermilion)" />
        {/* Tactical L-bracket corner ticks */}
        <path
          d="M14 28 V14 H28 M1132 14 H1146 V28 M14 292 V306 H28 M1132 306 H1146 V292"
          stroke="var(--accent-brass)"
          strokeWidth="1.5"
        />

        {/* Header */}
        <text
          x="32"
          y="38"
          fill="var(--text-primary)"
          fontFamily="'Barlow Condensed', 'IBM Plex Sans', sans-serif"
          fontSize="16"
          fontWeight="700"
          letterSpacing="0.07em"
        >
          AKADEMEIA FREE TIME CLOCK &amp; CHAPTER ALLOCATION
        </text>
        <text
          x="1128"
          y="37"
          textAnchor="end"
          fill="var(--text-muted)"
          fontFamily="'IBM Plex Mono', monospace"
          fontSize="10.5"
          fontWeight="600"
          letterSpacing="0.04em"
        >
          1 DISPLAYED DAY = 12 USABLE HOURS // CAMPAIGN TOTAL: 446H
        </text>
        <line
          x1="30"
          y1="47"
          x2="1130"
          y2="47"
          stroke="var(--border-dashed)"
          strokeWidth="1"
          strokeDasharray="6 4"
        />

        {/* Row 1: Five Clock Cost Rule Chips */}
        {[
          {
            x: 30,
            accent: 'var(--accent-brass)',
            title: '1 DAY = 12 HOURS',
            sub: 'Ticks on actions only (not idle)',
          },
          {
            x: 252.5,
            accent: 'var(--accent-crimson)',
            title: 'EVENT / LECTURE = 2H',
            sub: 'NG+ seen events = 0h (green ✓)',
          },
          {
            x: 475,
            accent: 'var(--accent-steel)',
            title: 'WORLD MAP EXIT = 6H',
            sub: 'Return = 0h · Opens Ch. 2 FT3',
          },
          {
            x: 697.5,
            accent: 'var(--accent-crimson-strong)',
            title: 'EXPERT TRIAL = 12H',
            sub: 'Covers exit (no extra +6h fee)',
          },
          {
            x: 920,
            accent: 'var(--accent-crystal)',
            title: 'TASKS / CH. 8 = 0H',
            sub: 'Arena = 0h · Breeding: 6h elapsed',
          },
        ].map((chip) => (
          <g key={chip.title}>
            <rect
              x={chip.x}
              y="58"
              width="210"
              height="48"
              fill="var(--bg-elevated)"
              stroke="var(--border-subtle)"
              strokeWidth="1.1"
            />
            <rect x={chip.x} y="58" width="4" height="48" fill={chip.accent} />
            <text
              x={chip.x + 14}
              y="77"
              fill="var(--text-primary)"
              fontFamily="'IBM Plex Mono', monospace"
              fontSize="10.5"
              fontWeight="700"
              letterSpacing="0.03em"
            >
              {chip.title}
            </text>
            <text
              x={chip.x + 14}
              y="95"
              fill="var(--text-muted)"
              fontSize="10"
            >
              {chip.sub}
            </text>
          </g>
        ))}

        {/* Row 2: All Chapter Budgets Bar Chart */}
        <rect
          x="30"
          y="118"
          width="1100"
          height="108"
          fill="var(--bg-inset)"
          stroke="var(--border-subtle)"
          strokeWidth="1.1"
        />
        <line
          x1="46"
          y1="190"
          x2="1114"
          y2="190"
          stroke="var(--border-dashed)"
          strokeWidth="1"
          strokeDasharray="4 3"
        />

        {CHAPTER_BUDGETS.map((ch, idx) => {
          const colWidth = 133.5;
          const centerX = 46 + idx * colWidth + colWidth / 2;
          const barW = 54;
          const barH = ch.hours > 0 ? Math.max(8, Math.round((ch.hours / MAX_HOURS) * MAX_BAR_HEIGHT)) : 2;
          const barY = 190 - barH;
          const fill = ch.highlight
            ? 'var(--accent-crimson)'
            : ch.hours > 0
              ? 'var(--accent-brass)'
              : 'var(--border-subtle)';

          return (
            <g key={ch.label}>
              <rect
                x={centerX - barW / 2}
                y={barY}
                width={barW}
                height={barH}
                fill={fill}
              />
              <text
                x={centerX}
                y={barY - 5}
                textAnchor="middle"
                fill={ch.highlight ? 'var(--accent-crimson-strong)' : 'var(--text-primary)'}
                fontFamily="'IBM Plex Mono', monospace"
                fontSize="11"
                fontWeight="700"
              >
                {ch.hours}h
              </text>
              <text
                x={centerX}
                y="205"
                textAnchor="middle"
                fill="var(--text-primary)"
                fontFamily="'IBM Plex Mono', monospace"
                fontSize="11"
                fontWeight="700"
              >
                {ch.label}
              </text>
              <text
                x={centerX}
                y="219"
                textAnchor="middle"
                fill="var(--text-muted)"
                fontSize="9.8"
              >
                {ch.detail}
              </text>
            </g>
          );
        })}

        {/* Row 3: Chapter 7 Segmented 14 × 12h Day-Block Allocation Callout */}
        <g>
          <rect
            x="30"
            y="238"
            width="1100"
            height="54"
            fill="var(--bg-elevated)"
            stroke="var(--border-subtle)"
            strokeWidth="1.2"
          />
          <rect x="30" y="238" width="4" height="54" fill="var(--vermilion)" />

          <text
            x="46"
            y="259"
            fill="var(--accent-crimson-strong)"
            fontFamily="'Barlow Condensed', 'IBM Plex Sans', sans-serif"
            fontSize="14"
            fontWeight="700"
            letterSpacing="0.05em"
          >
            CH. 7 BUDGET CRUNCH: 168H (96H + 72H) − 144H (12 TRIALS) = 24H PT1 SURPLUS
          </text>
          <text x="46" y="279" fill="var(--text-secondary)" fontSize="10.8">
            6 FT1-only trials · Kazusa/Emina at 2h–6h left · Skip PT2 trials (+144h).
          </text>

          {/* Segmented 14 × 12h Tactical Sortie Block Bar (12 Crimson Trial Days + 2 Crystal Surplus Days) */}
          <rect
            x="724"
            y="249"
            width="392"
            height="32"
            fill="var(--bg-inset)"
            stroke="var(--border-control)"
            strokeWidth="1.2"
          />
          {Array.from({ length: 14 }, (_, blockIdx) => {
            const isTrial = blockIdx < 12;
            const bx = 728 + blockIdx * 27.5;
            return (
              <rect
                key={blockIdx}
                x={bx}
                y="253"
                width="24.5"
                height="24"
                fill={isTrial ? 'var(--accent-crimson)' : 'var(--accent-crystal)'}
              />
            );
          })}
          <text
            x="891"
            y="269"
            textAnchor="middle"
            fill="var(--accent-crimson-ink)"
            fontFamily="'IBM Plex Mono', monospace"
            fontSize="10"
            fontWeight="700"
            letterSpacing="0.04em"
          >
            12 × 12H TRIAL BLOCKS (144H)
          </text>
          <text
            x="1086"
            y="269"
            textAnchor="middle"
            fill="var(--accent-crimson-ink)"
            fontFamily="'IBM Plex Mono', monospace"
            fontSize="10"
            fontWeight="700"
          >
            24H
          </text>
        </g>
      </svg>
    </div>
  );
}
