interface VermilionCrestSvgProps {
  size?: number;
  className?: string;
}

/**
 * Compact Dominion Rubrum / Class Zero Vermilion Bird military crest.
 * Strictly uses Orience Crimson Codex CSS custom properties.
 */
export function VermilionCrestSvg({
  size = 32,
  className = '',
}: VermilionCrestSvgProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {/* Outer Rubrum military diamond shield */}
      <polygon
        points="32,3 61,32 32,61 3,32"
        fill="var(--bg-elevated)"
        stroke="var(--border-brass)"
        strokeWidth="2.2"
      />
      <polygon
        points="32,8 56,32 32,56 8,32"
        fill="var(--bg-inset)"
        stroke="var(--border-subtle)"
        strokeWidth="1"
      />

      {/* Cardinal brass tactical ticks */}
      <line x1="32" y1="3" x2="32" y2="10" stroke="var(--accent-brass)" strokeWidth="2" />
      <line x1="32" y1="54" x2="32" y2="61" stroke="var(--accent-brass)" strokeWidth="2" />
      <line x1="3" y1="32" x2="10" y2="32" stroke="var(--accent-brass)" strokeWidth="2" />
      <line x1="54" y1="32" x2="61" y2="32" stroke="var(--accent-brass)" strokeWidth="2" />

      {/* Left Vermilion Bird splayed wing */}
      <path
        d="M30 33 L12 20 L16 27 L9 27 L17 34 L12 37 L24 41 Z"
        fill="var(--accent-crimson)"
        stroke="var(--accent-crimson-strong)"
        strokeWidth="1"
        strokeLinejoin="miter"
      />

      {/* Right Vermilion Bird splayed wing */}
      <path
        d="M34 33 L52 20 L48 27 L55 27 L47 34 L52 37 L40 41 Z"
        fill="var(--accent-crimson)"
        stroke="var(--accent-crimson-strong)"
        strokeWidth="1"
        strokeLinejoin="miter"
      />

      {/* Vermilion Bird crest plume & tail */}
      <polygon
        points="32,12 36,22 32,20 28,22"
        fill="var(--accent-brass)"
      />
      <polygon
        points="32,52 36,42 32,45 28,42"
        fill="var(--accent-crimson-strong)"
      />

      {/* Class Zero central diamond seal */}
      <polygon
        points="32,22 42,32 32,42 22,32"
        fill="var(--bg-dossier)"
        stroke="var(--accent-brass)"
        strokeWidth="2"
      />
      <polygon
        points="32,26.5 37.5,32 32,37.5 26.5,32"
        fill="none"
        stroke="var(--accent-crimson)"
        strokeWidth="2.2"
      />
      <circle cx="32" cy="32" r="2" fill="var(--accent-brass)" />
    </svg>
  );
}
